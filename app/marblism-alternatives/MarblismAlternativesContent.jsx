'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
    CheckCircle2, XCircle, ArrowRight, Sparkles, Star,
    DollarSign, Puzzle, Shield, Users, Bot, AlertTriangle, Clock
} from 'lucide-react';
import BookingModalProvider from '@/components/BookingModalProvider';
import FAQAccordion from '@/components/FAQAccordion';
import ScrollReveal, { StaggerContainer, StaggerItem } from '@/components/ScrollReveal';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { trackFBViewContent } from '@/lib/analytics';
import { crewSignupUrl } from '@/lib/crewUrl';
import SmsCopyButton from '@/components/SmsCopyButton';

const marblismPainPoints = [
    { icon: Users, title: 'Self-Serve Setup', desc: 'Marblism is self-serve: you set up and manage the AI employees yourself. If you would rather brief a lead agent and let it build the helpers, look at Dooza Crew below.' },
    { icon: Bot, title: 'Need Custom Agents', desc: 'Every Marblism plan includes the same 7 AI employees (Eva, Sonny, Stan, Penny, Rachel, Walter, Linda). If your workflow needs an agent outside that roster, look at platforms that build the agents for each job.' },
    { icon: Puzzle, title: 'Specific Integrations', desc: 'If you depend on a particular tool, check Marblism\'s site for the tools it connects to before you commit, and compare it with the alternatives below.' },
    { icon: Shield, title: 'How You Evaluate It', desc: 'Marblism\'s pricing page (checked October 7, 2026) does not mention a free trial but offers a 7-day money-back guarantee. Some alternatives offer free trials or free tiers.' },
    { icon: DollarSign, title: 'Hours Included', desc: 'Every Marblism plan includes 50 hours of work. If you expect heavier use, compare how each alternative meters work.' },
    { icon: Clock, title: 'Time to Set It Up', desc: 'A low price is good value only if you have time to set up and tune the AI employees. If you do not, weigh that time against a platform where you only describe the job.' },
];

const alternatives = [
    {
        rank: 1,
        name: 'Dooza Crew',
        tagline: 'Our product, top pick: a hosted team of AI agents for small businesses',
        bestFor: 'Small businesses that want AI employees doing the work for free, with approval before every send',
        price: 'Free: install the app and start',
        trial: 'Free: install the app and start',
        agents: 'You tell Dooza, your master agent, the job in plain words from the web or your phone; it plans it, builds the helper agents it needs (a researcher, a writer, an outreach agent) and reports back',
        integrations: 'Every agent has its own computer and browser in a private, isolated workspace',
        creditSystem: false,
        namedAgents: false,
        highlight: true,
        topPickReasons: [
            'Free: install the app and start.',
            'You stay in control: before it clicks Send or Pay, it asks you to Approve, Edit or Reject in chat.',
            'Real tools: every agent has its own computer and browser in a private, isolated workspace, and agents take phone calls, included.',
            'Works with your team: your staff join the same chat and watch every step live.',
            'Low-cost start: free to use.',
        ],
        pros: [
            'One plan for the whole organization: no per-seat fees',
            'You watch every step live in chat, from the web or your phone',
        ],
        cons: [
            'No ready-made roster like Marblism\'s 7 named employees: you brief the master agent and it builds the helpers',
            'Newer platform with a smaller user base',
            'You approve drafts before sending rather than running blind autopilot',
        ],
    },
    {
        rank: 2,
        name: 'Sintra AI',
        tagline: 'Largest named agent roster with 12+ helpers',
        bestFor: 'Users who want the widest variety of pre-built AI helpers',
        price: '~$48.50/mo (50% discount from $97) or $15.60/mo yearly (checked October 7, 2026)',
        trial: '14-day money-back guarantee',
        agents: '12+ named helpers — Vizzy, Milli, Soshie, Seomi, Penn, Emmie, and more',
        integrations: '15+ direct integrations',
        creditSystem: true,
        namedAgents: true,
        highlight: false,
        pros: [
            'Largest roster — 12+ named AI helpers that call on each other automatically',
            'Brain AI knowledge base personalizes all helpers to your brand',
            'Helper Builder for creating your own custom helpers',
            '14-day money-back guarantee',
        ],
        cons: [
            '250 credits a month on every plan, with paid top-ups when you run out',
            'The lowest rate ($15.60/mo) needs a year paid up front',
            'Self-serve app: after a specialist call and two weeks of hands-on help, you run it yourself',
        ],
    },
    {
        rank: 3,
        name: 'Motion',
        tagline: 'Project management and calendar suite with AI built in',
        bestFor: 'Teams already using Motion for PM/calendar who want AI features added',
        price: 'Pro AI from $19/seat/mo (yearly) or $29/seat/mo (monthly) (checked October 7, 2026)',
        trial: 'Free trial (length not stated on its pricing page)',
        agents: 'AI Workflows for repeatable projects and SOPs, plus AI Project Manager and AI Calendar',
        integrations: 'Google, Outlook and iCloud calendars, Outlook 365 email forwarding, and more',
        creditSystem: true,
        namedAgents: false,
        highlight: false,
        pros: [
            'Raised $60M across Series B, C and C2 ($75M total), per Motion\'s blog',
            'AI Workflows for repeatable projects and SOPs',
            'Strong project management and calendar as a foundation',
            'Free trial, cancel anytime',
        ],
        cons: [
            'Credit-based AI usage (7,500 credits/seat/month on Pro AI, 15,000 on Business AI)',
            'Per-seat pricing — cost scales with team size',
            'Built around project management and calendar — the AI works inside that tool',
        ],
    },
    {
        rank: 4,
        name: 'NoimosAI',
        tagline: 'Marketing-focused AI agent (deep but narrow)',
        bestFor: 'Marketing teams and agencies who only need marketing automation',
        price: 'From $99/user/mo (Pro), $249/user/mo (Team) or $499/user/mo (Advanced) (checked October 7, 2026)',
        trial: 'No free plan; free trial available',
        agents: 'One AI agent with marketing capabilities — Growth Metrics, Competitor Strategy, Social Listening, SEO, GEO, CVR Optimization, and more',
        integrations: 'Marketing-focused — social platforms, analytics tools',
        creditSystem: true,
        namedAgents: false,
        highlight: false,
        pros: [
            'Deep marketing coverage — growth, competitors, SEO, GEO, outreach and CVR',
            'GEO capability for AI search visibility',
            'Social Listening finds high-intent conversations online',
            'Free trial to test it',
        ],
        cons: [
            'Marketing-focused — no email management, legal, receptionist, or general business agents',
            'Higher starting point at $99 per user per month',
            'Credits are used for AI features like chat, document processing and automation tasks',
        ],
    },
    {
        rank: 5,
        name: 'Lindy AI',
        tagline: 'Self-serve AI teammate with a large integration library',
        bestFor: 'Teams who want a self-serve AI teammate in Slack and are happy to configure it themselves',
        price: 'From $49.99/user/mo for 5,000 credits; 15,000 credits for $99.99, 35,000 for $199.99, plus Enterprise (checked October 21, 2026)',
        trial: '$50 in free credits, valid for 7 days',
        agents: '40+ skills, plus create your own; ready-made templates',
        integrations: '1,500+ (pricing page); 1,000+ (integrations page)',
        creditSystem: true,
        namedAgents: false,
        highlight: false,
        pros: [
            '1,000+ integrations (1,500+ on its pricing page)',
            'Setup in about 2 minutes, per Lindy',
            'SOC 2 and GDPR; Enterprise adds SSO, audit logs and HIPAA with a signed BAA',
            '$50 in free credits to try it for 7 days',
        ],
        cons: [
            'Credit-based: when credits run out, Lindy pauses until they reset or you top up ($10 per 1,000 credits)',
            'Per-user pricing adds up for larger teams',
            'No named AI employees — you configure the skills yourself (Lindy offers live onboarding sessions)',
        ],
    },
    {
        rank: 6,
        name: 'Relevance AI',
        tagline: 'Enterprise-grade AI workforce platform',
        bestFor: 'Mid-market and enterprise GTM teams (Canva and Autodesk case studies on its site)',
        price: 'Enterprise plan only, through sales (checked October 7, 2026)',
        trial: 'No self-serve plan listed — talk to sales',
        agents: 'Custom agent builder — design your own AI workforce',
        integrations: '2,000+ integrations, including CRM and sales tools',
        creditSystem: true,
        namedAgents: false,
        highlight: false,
        pros: [
            'Case studies with Canva and Autodesk on its site',
            '$24M Series B led by Bessemer, per its blog',
            'Multi-agent orchestration ("Unlimited Workforces")',
            '2,000+ integrations',
        ],
        cons: [
            'Two usage meters to track (actions and LLM vendor credits)',
            'Enterprise-focused — pricing only through sales',
        ],
    },
    {
        rank: 7,
        name: 'Cubeo AI',
        tagline: 'No-code AI agent and chatbot builder with a free plan',
        bestFor: 'Businesses wanting simple AI chatbots on their website',
        price: 'From €17/mo (€14.17/mo billed yearly) — pricing in euros (checked October 7, 2026)',
        trial: 'Free plan with 100 credits',
        agents: 'No-code builder — create AI assistants and chatbots, with agent triggers',
        integrations: 'Zapier and Make webhooks, CRM connections (see cubeo.ai)',
        creditSystem: true,
        namedAgents: false,
        highlight: false,
        pros: [
            'Affordable entry point (€17/mo, or €14.17/mo yearly)',
            'No-code builder — easy for non-technical users',
            'Free plan available with no credit card required',
            'GPT-4 and Claude models under the hood',
        ],
        cons: [
            'You build and configure the agents yourself',
            'Credit-based system (1,200 credits on Starter) limits heavy usage',
            'Pricing in euros',
        ],
    },
];

const decisionGuide = [
    { need: 'Best overall alternative (our top pick)', pick: 'Dooza Crew', reason: 'Free: install the app and start, and it asks you to Approve, Edit or Reject before it clicks Send or Pay; free to use' },
    { need: 'Most AI agents', pick: 'Sintra AI', reason: '12+ named helpers that work together; 250 credits a month on every plan, with paid top-ups' },
    { need: 'AI teammate in Slack', pick: 'Lindy AI', reason: '1,000+ integrations (1,500+ on its pricing page), 40+ skills, setup in about 2 minutes, per Lindy' },
    { need: 'Enterprise scale', pick: 'Relevance AI', reason: 'Canva and Autodesk case studies, multi-agent workforces, 2,000+ integrations. Pricing through sales' },
    { need: 'Marketing only', pick: 'NoimosAI', reason: 'Marketing-focused AI agent with GEO and Social Listening' },
    { need: 'Small service business (calls, bookings, follow-ups)', pick: 'Dooza Crew or Lindy AI (DIY)', reason: 'Dooza Crew agents take phone calls, included in your Crew plan. Lindy connects to Calendly, Google Calendar and Outlook if you build the workflows yourself. Marblism itself already includes Eva (emails, meetings booked) and Rachel (calls answered, jobs booked into your calendar), checked October 21, 2026' },
    { need: 'Ecommerce store', pick: 'Sintra AI or Lindy AI', reason: 'Sintra\'s Commet helper creates landing pages and improves product pages; Lindy lists a Shopify integration. Marblism lists Shopify among the tools it works with but has no store-support employee (checked October 21, 2026)' },
    { need: 'Social media and content', pick: 'NoimosAI or Sintra AI', reason: 'NoimosAI has a Social Listening Agent and drafts posts; Sintra\'s Soshie writes and schedules social posts. If social is your only gap, note Marblism already includes Sonny, an AI Social Media Manager (checked October 21, 2026)' },
    { need: 'PM + AI in one tool', pick: 'Motion', reason: 'Calendar, tasks, and AI Workflows in one platform. Per-seat pricing' },
    { need: 'Lowest-cost self-serve AI employees', pick: 'Marblism ($24/mo yearly)', reason: 'All 7 AI employees, 50 hours of work, unlimited team members — if you are happy to set it up yourself' },
];

export default function MarblismAlternativesContent({ faqData }) {
    const [jsLoaded, setJsLoaded] = useState(false);

    useEffect(() => {
        setJsLoaded(true);
        trackFBViewContent('marblism_alternatives', 'alternatives_page');
    }, []);

    return (
        <BookingModalProvider>
            <Navbar />

            <main className={jsLoaded ? 'js-loaded' : ''}>
                {/* ── Hero ── */}
                <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-teal-50 pt-36 pb-24 lg:pt-48 lg:pb-36">
                    <div className="absolute inset-0 hero-grid pointer-events-none" aria-hidden="true" />
                    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
                        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary-200/30 blur-3xl animate-blob" />
                        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-teal-200/20 blur-3xl animate-blob animation-delay-2000" />
                    </div>

                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-4xl mx-auto text-center">
                            <div className="hero-entrance hero-delay-1">
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold mb-6">
                                    <Sparkles className="w-4 h-4" />
                                    Updated November 24, 2026
                                </div>
                            </div>

                            <h1 className="hero-entrance hero-delay-2 text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                                Marblism Pricing &amp; 7 Best <span className="bg-gradient-to-r from-primary-600 via-teal-500 to-primary-600 bg-clip-text text-transparent animate-gradient">Marblism Alternatives</span> (Nov 2026)
                            </h1>

                            <p className="hero-entrance hero-delay-3 text-xl sm:text-2xl text-slate-500 font-serif italic mb-4">
                                Want agents that do the work for you, or need agents Marblism does not offer? Here are your options.
                            </p>

                            <p className="hero-entrance hero-delay-3 text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
                                Marblism is a low-cost, self-serve AI employee platform: $24/mo billed yearly or $44/mo monthly for all 7 AI employees (pricing checked October 7, 2026). We compared 7 alternatives on pricing, integrations, setup, pros, and cons — so you do not have to. Our top pick, Dooza Crew, is our own product; we say why, and where the others fit better.
                            </p>

                            <p id="short-answer" className="hero-entrance hero-delay-3 text-base text-slate-700 mb-8 max-w-2xl mx-auto text-left sm:text-center">
                                <strong>Short answer:</strong> for a small business, our top pick is <a href={crewSignupUrl('marblism_alt_short')} data-offer="crew" className="font-semibold text-primary-700 underline">Dooza Crew</a> (our product): you tell Dooza, your master agent, the job in plain words from the web or your phone; it plans it, builds the helper agents it needs (a researcher, a writer, an outreach agent) and reports back, and you watch every step live in chat. It is free to use. Keep Marblism if you want many AI employees cheaply and will run them yourself. If you mainly need missed calls answered, <a href={crewSignupUrl('marblism-alternatives-calls')} data-offer="crew" className="font-semibold text-primary-700 underline">Dooza Crew</a> agents take phone calls too, included in the plan, so there is no separate phone service to buy. Need AI outreach across LinkedIn and email? See <a href="/sales" className="font-semibold text-primary-700 underline">Dooza for Sales</a>.
                            </p>

                            <div className="hero-entrance hero-delay-4 rounded-2xl border border-slate-200 bg-white/95 p-5 text-left max-w-2xl mx-auto mb-6 shadow-sm">
                                <p className="text-xs font-bold uppercase tracking-wider text-primary-700 mb-1.5">Example Dooza Crew output (what you get before sending)</p>
                                <p className="text-sm font-semibold text-slate-900">You text: &ldquo;Follow up on my 12 quiet leads from last week and summarize missed calls.&rdquo;</p>
                                <p className="text-sm text-slate-600 mt-1.5">Dooza Crew drafts 12 plain-text follow-ups from your notes + a missed-call log, then pauses in chat with <strong>Approve / Edit / Reject</strong> buttons before anything sends.</p>
                            </div>

                            <div className="hero-entrance hero-delay-4 flex flex-col items-center gap-3">
                                <div className="flex flex-wrap items-center justify-center gap-3">
                                    <a href="sms:+18555946841" data-offer="crew-sms" data-source="marblism-hero-sms" className="inline-flex min-h-[50px] items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors">Text Dooza Crew (+1 855-594-6841) <ArrowRight size={16} /></a>
                                    <SmsCopyButton />
                                </div>
                                <p className="text-xs text-slate-500">
                                    Free to use &middot; No card required &middot; Approve before Send or Pay &middot; <a href={crewSignupUrl('marblism-hero')} data-offer="crew" data-source="marblism-hero-app" className="underline font-medium text-primary-700 hover:text-primary-800">or get the app</a>
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── Why People Look for Marblism Alternatives ── */}
                <section className="py-20 lg:py-28 bg-gradient-to-b from-white to-slate-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <ScrollReveal>
                            <div className="text-center mb-16">
                                <p className="section-label mb-3">The Problem</p>
                                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">Why People Look for Marblism Alternatives</h2>
                                <p className="text-lg text-slate-500 mt-4 max-w-2xl mx-auto">
                                    Marblism is a popular, low-cost option, but it is not the right fit for everyone. These are the common reasons people compare alternatives.
                                </p>
                            </div>
                        </ScrollReveal>

                        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {marblismPainPoints.map((item, i) => (
                                <StaggerItem key={i}>
                                    <div className="card-shadow bg-white rounded-2xl border border-slate-100 p-8 h-full hover:border-red-200 transition-colors">
                                        <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center mb-5">
                                            <item.icon className="w-6 h-6 text-red-500" />
                                        </div>
                                        <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                                        <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                                    </div>
                                </StaggerItem>
                            ))}
                        </StaggerContainer>
                    </div>
                </section>

                {/* ── Quick Comparison Table ── */}
                <section className="py-20 lg:py-28 bg-white">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <ScrollReveal>
                            <div className="text-center mb-12">
                                <p className="section-label mb-3">At a Glance</p>
                                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">Quick Comparison — All 7 Alternatives</h2>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal>
                            <div className="overflow-x-auto -mx-4 px-4">
                                <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white min-w-[780px] card-shadow">
                                    <table className="w-full border-collapse text-left">
                                        <thead>
                                            <tr className="bg-slate-50">
                                                <th className="p-4 md:p-5 border-b font-bold text-slate-900 w-[18%]">Platform</th>
                                                <th className="p-4 md:p-5 border-b font-bold text-slate-600 w-[28%]">Best For</th>
                                                <th className="p-4 md:p-5 border-b font-bold text-slate-600 w-[22%]">Starting Price</th>
                                                <th className="p-4 md:p-5 border-b font-bold text-slate-600 w-[16%] text-center">Credits?</th>
                                                <th className="p-4 md:p-5 border-b font-bold text-slate-600 w-[16%] text-center">Named Agents?</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-sm text-slate-600">
                                            {alternatives.map((alt, i) => (
                                                <tr key={i} className={`border-b border-slate-100 last:border-0 ${alt.highlight ? 'bg-primary-50/30' : ''}`}>
                                                    <td className="p-4 md:p-5 font-bold text-slate-900">
                                                        <div className="flex items-center gap-2">
                                                            {alt.highlight && <span className="text-xs bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full font-bold">#1</span>}
                                                            {alt.name}
                                                        </div>
                                                    </td>
                                                    <td className="p-4 md:p-5">{alt.bestFor}</td>
                                                    <td className="p-4 md:p-5 font-medium text-slate-800">{alt.price}</td>
                                                    <td className="p-4 md:p-5 text-center">
                                                        {alt.creditSystem
                                                            ? <XCircle size={18} className="text-red-400 mx-auto" />
                                                            : <CheckCircle2 size={18} className="text-green-500 mx-auto" />
                                                        }
                                                    </td>
                                                    <td className="p-4 md:p-5 text-center">
                                                        {alt.namedAgents
                                                            ? <CheckCircle2 size={18} className="text-green-500 mx-auto" />
                                                            : <XCircle size={18} className="text-red-400 mx-auto" />
                                                        }
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <p className="text-sm text-slate-500 mt-4 italic text-center">
                                Prices checked October 7, 2026 on each platform&apos;s pricing page. Visit each platform for current rates. Green check = no credit system / has named agents. Red X = uses credits / no named agents.
                            </p>
                        </ScrollReveal>
                    </div>
                </section>

                {/* ── Detailed Alternative Cards ── */}
                <section className="py-20 lg:py-28 bg-gradient-to-b from-white to-slate-50">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <ScrollReveal>
                            <div className="text-center mb-16">
                                <p className="section-label mb-3">Detailed Breakdown</p>
                                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">7 Best Marblism Alternatives — In Detail</h2>
                                <p className="text-lg text-slate-500 mt-4 max-w-2xl mx-auto">
                                    Honest pros and cons for each platform. Yes, including ours.
                                </p>
                            </div>
                        </ScrollReveal>

                        {alternatives.map((alt) => (
                            <ScrollReveal key={alt.rank}>
                                <div className={`card-shadow bg-white rounded-2xl border p-8 md:p-10 mb-8 ${
                                    alt.highlight
                                        ? 'ring-2 ring-primary-200 border-primary-200'
                                        : 'border-slate-100'
                                }`}>
                                    {/* Header */}
                                    <div className="flex items-start gap-4 mb-6">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                                            alt.highlight ? 'bg-primary-600' : 'bg-slate-100'
                                        }`}>
                                            <span className={`font-bold text-sm ${alt.highlight ? 'text-white' : 'text-slate-600'}`}>{alt.rank}</span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 id={alt.name.toLowerCase().replace(/\s+/g, '-')} className="text-2xl font-bold text-slate-900">{alt.name}</h3>
                                            <p className="text-slate-500">{alt.tagline}</p>
                                        </div>
                                        {alt.highlight && (
                                            <span className="bg-primary-100 text-primary-700 text-xs font-bold px-3 py-1 rounded-full shrink-0">
                                                OUR PRODUCT · TOP PICK
                                            </span>
                                        )}
                                    </div>

                                    {/* Best For */}
                                    <div className="inline-flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg text-sm text-slate-600 mb-6">
                                        <Star size={14} className="text-yellow-500" />
                                        <span><strong>Best for:</strong> {alt.bestFor}</span>
                                    </div>

                                    {/* Price + Trial */}
                                    <div className="grid sm:grid-cols-2 gap-4 mb-6">
                                        <div className="bg-slate-50 rounded-xl p-4">
                                            <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">Pricing</p>
                                            <p className="font-bold text-slate-900 text-sm">{alt.price}</p>
                                        </div>
                                        <div className="bg-slate-50 rounded-xl p-4">
                                            <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">Trial</p>
                                            <p className="font-bold text-slate-900 text-sm">{alt.trial}</p>
                                        </div>
                                    </div>

                                    {/* Agents + Integrations */}
                                    <div className="mb-6 space-y-1.5">
                                        <p className="text-sm text-slate-600"><strong className="text-slate-900">AI Agents:</strong> {alt.agents}</p>
                                        <p className="text-sm text-slate-600"><strong className="text-slate-900">Integrations:</strong> {alt.integrations}</p>
                                    </div>

                                    {/* Why it is our top pick (Dooza Crew only) */}
                                    {alt.topPickReasons && (
                                        <div className="bg-primary-50/40 border border-primary-100 rounded-xl p-5 mb-6">
                                            <h4 className="font-bold text-primary-700 text-sm uppercase tracking-wider mb-3">Why it is our top pick for a small business</h4>
                                            <ul className="space-y-2.5">
                                                {alt.topPickReasons.map((reason, i) => (
                                                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                                                        <CheckCircle2 size={16} className="text-primary-500 shrink-0 mt-0.5" />
                                                        {reason}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {/* Pros and Cons */}
                                    <div className="grid md:grid-cols-2 gap-6 mb-2">
                                        <div>
                                            <h4 className="font-bold text-green-700 text-sm uppercase tracking-wider mb-3">Pros</h4>
                                            <ul className="space-y-2.5">
                                                {alt.pros.map((pro, i) => (
                                                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                                                        <CheckCircle2 size={16} className="text-green-500 shrink-0 mt-0.5" />
                                                        {pro}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-red-600 text-sm uppercase tracking-wider mb-3">Cons</h4>
                                            <ul className="space-y-2.5">
                                                {alt.cons.map((con, i) => (
                                                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                                                        <XCircle size={16} className="text-red-400 shrink-0 mt-0.5" />
                                                        {con}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    {/* CTA for Dooza only */}
                                    {alt.highlight && (
                                        <div className="flex flex-wrap items-center gap-3 pt-6 mt-6 border-t border-slate-100">
                                            <a href="sms:+18555946841" data-offer="crew-sms" data-source="marblism-card-sms" className="inline-flex min-h-[50px] items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors">Text Dooza Crew (+1 855-594-6841) <ArrowRight size={16} /></a>
                                            <SmsCopyButton />
                                        </div>
                                    )}
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </section>

                {/* ── Marblism Pricing (Dark) ── */}
                <section className="py-20 lg:py-28 bg-gradient-to-br from-slate-900 via-slate-800 to-primary-900 overflow-hidden relative">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl" />

                    <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                        <ScrollReveal>
                            <div className="text-center mb-16">
                                <p className="section-label mb-3">Pricing</p>
                                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">Marblism Pricing (Checked October 7, 2026)</h2>
                                <p className="text-lg text-slate-400 mt-4 max-w-2xl mx-auto">
                                    From Marblism&apos;s own <a href="https://www.marblism.com/pricing" target="_blank" rel="noopener noreferrer" className="underline text-primary-300">pricing page</a>.
                                </p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal>
                            <div className="overflow-x-auto -mx-4 px-4">
                                <div className="border border-white/10 rounded-2xl overflow-hidden min-w-[500px]">
                                    <table className="w-full border-collapse text-left">
                                        <thead>
                                            <tr className="bg-white/5">
                                                <th className="p-4 md:p-5 border-b border-white/10 font-bold text-white">What you get</th>
                                                <th className="p-4 md:p-5 border-b border-white/10 font-bold text-slate-400">Marblism</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-sm">
                                            {[
                                                { item: 'Price (billed yearly)', value: '$24/mo' },
                                                { item: 'Price (billed monthly)', value: '$44/mo' },
                                                { item: 'AI employees', value: 'All 7 (Eva, Sonny, Stan, Penny, Rachel, Walter, Linda)' },
                                                { item: 'Work included', value: '50 hours' },
                                                { item: 'Team members', value: 'Unlimited' },
                                                { item: 'Businesses', value: 'Unlimited' },
                                                { item: 'Free trial', value: 'Not mentioned on the pricing page' },
                                                { item: 'Guarantee', value: '7-day money-back guarantee' },
                                            ].map((row, i) => (
                                                <tr key={i} className="border-b border-white/5 last:border-0">
                                                    <td className="p-4 md:p-5 text-white font-medium">{row.item}</td>
                                                    <td className="p-4 md:p-5 text-slate-300">{row.value}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <p className="text-base text-slate-400 mt-8 max-w-3xl mx-auto text-center leading-relaxed">
                                For a self-serve user who wants many AI employees at a low price, Marblism is good value. Dooza Crew fits when you would rather describe the job than set up each employee: free to use. See <Link href="/pricing" className="underline text-primary-300">/pricing</Link>.
                            </p>
                        </ScrollReveal>
                    </div>
                </section>

                {/* ── Decision Guide ── */}
                <section className="py-20 lg:py-28 bg-gradient-to-b from-white to-slate-50">
                    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                        <ScrollReveal>
                            <div className="text-center mb-16">
                                <p className="section-label mb-3">Decision Guide</p>
                                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">Which Alternative Is Right for You?</h2>
                                <p className="text-lg text-slate-500 mt-4 max-w-2xl mx-auto">
                                    Match your needs to the right platform. No one tool fits everyone.
                                </p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal>
                            <div className="grid gap-4">
                                {decisionGuide.map((item, i) => (
                                    <div key={i} className="card-shadow bg-white rounded-xl border border-slate-100 p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-primary-200 transition-colors">
                                        <div className="sm:w-1/4">
                                            <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">If you need</p>
                                            <p className="font-bold text-slate-900">{item.need}</p>
                                        </div>
                                        <div className="sm:w-1/4">
                                            <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">Choose</p>
                                            <p className="font-bold text-primary-600">{item.pick}</p>
                                        </div>
                                        <div className="sm:w-1/2">
                                            <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">Why</p>
                                            <p className="text-slate-600 text-sm">{item.reason}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </ScrollReveal>
                    </div>
                </section>

                {/* ── FAQ ── */}
                <section className="py-20 lg:py-28 bg-white">
                    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                        <ScrollReveal>
                            <div className="text-center mb-12">
                                <p className="section-label mb-3">Frequently Asked Questions</p>
                                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">Got Questions?</h2>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal>
                            <FAQAccordion items={faqData} />
                        </ScrollReveal>
                    </div>
                </section>

                {/* ── CTA Banner ── */}
                <section className="relative py-20 lg:py-28 bg-gradient-to-br from-primary-50 via-teal-50 to-primary-50 overflow-hidden">
                    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                        <div className="cta-blob-1 absolute -top-20 -right-20 w-72 h-72 rounded-full bg-primary-200/20 blur-3xl" />
                        <div className="cta-blob-2 absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-teal-200/20 blur-3xl" />
                    </div>

                    <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <ScrollReveal>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Ready to Try the Best Marblism Alternative?</h2>
                            <p className="text-lg text-slate-600 mb-8 max-w-xl mx-auto">
                                Text Dooza Crew (+1 855-594-6841).
                            </p>
                            <div className="flex flex-wrap items-center justify-center gap-3">
                                <a href="sms:+18555946841" data-offer="crew-sms" data-source="marblism-bottom-sms" className="inline-flex min-h-[50px] items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors">Text Dooza Crew (+1 855-594-6841) <ArrowRight size={16} /></a>
                                <SmsCopyButton />
                            </div>
                        </ScrollReveal>
                    </div>
                </section>

                {/* ── Related Comparisons ── */}
                <section className="py-12 bg-white border-t border-slate-100">
                    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h3 className="font-bold text-slate-900 mb-4">Related Comparisons</h3>
                        <div className="flex flex-wrap gap-3">
                            <Link href="/dooza-vs-marblism" className="text-sm text-primary-600 hover:text-primary-700 bg-primary-50 border border-primary-100 px-4 py-2 rounded-lg hover:border-primary-200 transition-colors">
                                Dooza vs Marblism →
                            </Link>
                            <Link href="/sintra-alternatives" className="text-sm text-primary-600 hover:text-primary-700 bg-primary-50 border border-primary-100 px-4 py-2 rounded-lg hover:border-primary-200 transition-colors">
                                Sintra AI Alternatives →
                            </Link>
                            <Link href="/dooza-vs-sintra" className="text-sm text-primary-600 hover:text-primary-700 bg-primary-50 border border-primary-100 px-4 py-2 rounded-lg hover:border-primary-200 transition-colors">
                                Dooza vs Sintra AI →
                            </Link>
                            <Link href="/lindy-alternatives" className="text-sm text-primary-600 hover:text-primary-700 bg-primary-50 border border-primary-100 px-4 py-2 rounded-lg hover:border-primary-200 transition-colors">
                                Lindy Alternatives →
                            </Link>
                            <Link href="/relevance-ai-alternatives" className="text-sm text-primary-600 hover:text-primary-700 bg-primary-50 border border-primary-100 px-4 py-2 rounded-lg hover:border-primary-200 transition-colors">
                                Relevance AI Alternatives →
                            </Link>
                            <Link href="/" className="text-sm text-primary-600 hover:text-primary-700 bg-primary-50 border border-primary-100 px-4 py-2 rounded-lg hover:border-primary-200 transition-colors">
                                Dooza Crew AI employees →
                            </Link>
                            <Link href="/alternatives" className="text-sm text-primary-600 hover:text-primary-700 bg-primary-50 border border-primary-100 px-4 py-2 rounded-lg hover:border-primary-200 transition-colors">
                                All Comparisons →
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </BookingModalProvider>
    );
}
