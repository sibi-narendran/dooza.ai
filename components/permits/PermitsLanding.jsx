import Link from 'next/link';
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google';
import SiteHeader from '@/components/crew/SiteHeader';
import CrewPrompt from '@/components/crew/CrewPrompt';
import SmsCopyButton from '@/components/SmsCopyButton';
import { crewSignupUrl } from '@/lib/crewUrl';

const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['600', '700', '800'], display: 'swap' });
const body = Instrument_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], display: 'swap' });

const INK = 'text-[#14213D]';
const MUTED = 'text-[#4B5567]';
const D = `${display.className} ${INK}`;
const H2 = `${D} text-3xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-[48px]`;
const LINK = 'font-semibold text-[#14213D] underline decoration-2 underline-offset-4 hover:text-[#0F766E]';
const CREW_CTA = crewSignupUrl('landing', 'permits-hero');

const EXAMPLES = [
    'Check permit rules & fees for a roof replacement in Tampa, FL',
    'Pre-fill my commercial tenant improvement permit packet from this PDF',
    'Track my city plan-review comments and draft responses for me to approve',
    'Chase our electrical sub for their state license # and COI',
    'Schedule and track rough-in and final inspections for our project',
];

const TRADES = [
    {
        tag: 'General Contractors',
        title: 'Commercial & Residential Builds',
        detail: 'Pre-fills master building permit packets from your scope PDFs, tracks multi-department city reviews, and keeps every submittal in one place.',
    },
    {
        tag: 'Trade Contractors',
        title: 'Roofing, MEP, Drywall & Solar',
        detail: 'Handles trade-specific over-the-counter and online portal permits, verifies local license/COI attachments, and tracks inspection sign-offs.',
    },
    {
        tag: 'Plan Review',
        title: 'Comment Tracking & Revisions',
        detail: 'Reads city reviewer redlines and portal notes, organizes every open comment into a checklist, and drafts responses for your approval.',
    },
    {
        tag: 'Subcontractor Admin',
        title: 'License, COI & Owner Auth Chasers',
        detail: 'Follows up with subs and property owners by email or text to collect missing signatures, license numbers, and insurance certificates.',
    },
    {
        tag: 'Inspections',
        title: 'Milestone & Close-Out Tracking',
        detail: 'Keeps rough-in, framing, and final inspection dates visible for your field crew so nothing stalls before certificate of occupancy.',
    },
    {
        tag: 'Estimating + Plans',
        title: 'Need Material Counts Too?',
        detail: 'Pair permit prep with 48-hour PDF material takeoffs across 10 trades—first plan free, then flat-rate per plan.',
    },
];

const STEPS = [
    {
        num: '01',
        title: 'Send your city, trade, and project scope',
        detail: 'Text +1 (855) 594-6841, email odysseus@dooza.org, or start free on Dooza Crew with your job address and PDF plans. No sales call, no card needed.',
    },
    {
        num: '02',
        title: 'Agents research & pre-fill your packet',
        detail: 'Our browser, email, and SMS agents check the city/county permit portal (AHJ), list required forms and fees, and pre-fill your application.',
    },
    {
        num: '03',
        title: 'You tap Approve before anything goes out',
        detail: 'Every portal submission, city follow-up, subcontractor message, and fee payment pauses for your Approve, Edit, or Reject.',
    },
];

export const permitsFaq = [
    {
        question: 'What is the best construction permit expediting and filing service for contractors?',
        answer: 'For contractors who want city permit research, application pre-fill, and AHJ portal follow-ups without an enterprise contract, Dooza Construction Permitting Crew (dooza.ai/permits) starts with your first permit free—no credit card and no demo gate—and pauses for your Approve, Edit, or Reject before any portal submission or fee payment. Note that Dooza is an AI-assisted filing and tracking workspace, not a licensed permit expediter, PE, or architect.',
    },
    {
        question: 'How much does Dooza construction permitting cost to start?',
        answer: 'Your first permit is free—no credit card and no demo gate, so it is 100% risk-free. You can test your first city permit lookup and packet prep with our AI + human experts before deciding whether to scale.',
    },
    {
        question: 'Will Dooza submit a permit application or pay municipal fees without my sign-off?',
        answer: 'No. Every portal submission, email to a city reviewer or subcontractor, and fee payment pauses for your Approve, Edit, or Reject first.',
    },
    {
        question: 'What types of construction permits does Dooza help with?',
        answer: 'Building permits, tenant improvements, roofing, electrical, plumbing, mechanical (MEP), framing, and trade permits across US city and county portals.',
    },
    {
        question: 'Is Dooza a licensed permit expediter, PE, or architect?',
        answer: 'No. Dooza provides AI agents that research portal rules, pre-fill paperwork, and chase updates under your review. We do not issue engineering or architectural stamps and are not a licensed expediter.',
    },
    {
        question: 'How do I start a permit packet right now?',
        answer: 'Text your city, trade, and project scope to +1 (855) 594-6841, email your PDF plans to odysseus@dooza.org, or launch free on Dooza Crew at crew.dooza.ai.',
    },
];

export default function PermitsLanding() {
    return (
        <div className={`${body.className} crew-home bg-white ${INK}`}>
            <SiteHeader source="permits-header" bookSource="permits-header-book" />

            <main id="main-content">
                <section className="relative overflow-hidden">
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(#14213D0D_1px,transparent_1px),linear-gradient(90deg,#14213D0D_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
                    <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 md:px-8 lg:pb-24 lg:pt-16">
                        <p className="inline-block rounded-full border border-[#0F766E]/25 bg-[#EEF3F1] px-3.5 py-1 text-sm font-semibold text-[#0F766E]">
                            First Permit Free · Risk-Free · AI + Human Experts
                        </p>
                        <h1 className={`${D} mt-4 max-w-[18ch] text-[40px] font-extrabold leading-[0.98] tracking-[-0.04em] sm:text-[58px] lg:text-[74px]`}>
                            Pull building permits faster. Stop chasing city portals.
                        </h1>
                        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[6fr_6fr] lg:gap-14">
                            <div>
                                <p className={`max-w-[36rem] text-lg leading-relaxed md:text-xl ${MUTED}`}>
                                    Send your project address, trade, and PDF plans. Dooza combines AI speed with human construction experts: we look up city permit rules, pre-fill your application packet, and chase plan-review comments and inspections—and your first permit is free—so trying us is 100% risk-free and the most cost-efficient option in your market. Text{' '}
                                    <a href="sms:+18555946841" data-offer="crew-sms" data-source="permits-hero-copy" className={LINK}>+1 (855) 594-6841</a> or{' '}
                                    <a href={CREW_CTA} className={LINK}>start free on Dooza Crew</a>
                                    —nothing is submitted until you tap Approve.
                                </p>
                                <div className="mt-7 flex flex-wrap items-center gap-3">
                                    <a
                                        href="sms:+18555946841?&body=PERMIT"
                                        data-offer="crew-sms"
                                        data-source="permits-hero-btn"
                                        className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-[#0F766E] px-6 py-3 text-base font-semibold text-white hover:bg-[#14213D]"
                                    >
                                        Text Your City &amp; Project (+1 855-594-6841)
                                    </a>
                                    <a href="mailto:odysseus@dooza.org?subject=First%20free%20permit%20packet" data-offer="permits-email" data-source="permits-cta" className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-[#14213D]/25 bg-white px-6 py-3 text-base font-semibold text-[#14213D] hover:border-[#0F766E] hover:text-[#0F766E]">Email odysseus@dooza.org</a>
                                    <SmsCopyButton />
                                </div>
                                <div className="mt-4 hidden items-center gap-3 rounded-2xl border border-[#CBD5E1] bg-white/80 p-3 sm:inline-flex">
                                    <img src="/sms-qr.svg" alt="Scan QR code to text +1 (855) 594-6841" width={68} height={68} className="h-[68px] w-[68px] rounded-lg border border-[#E2E8F0] bg-white p-1" />
                                    <div className="text-sm leading-snug">
                                        <p className="font-semibold text-[#14213D]">On desktop? Scan to text from your phone</p>
                                        <p className="text-xs text-[#4B5567]">Opens Messages to +1 (855) 594-6841 &middot; No card needed</p>
                                    </div>
                                </div>
                                <p className={`mt-3 text-sm ${MUTED}`}>
                                    Free to start &middot; No enterprise contract &middot;{' '}
                                    <Link href="/book?utm_source=dooza&utm_medium=landing&utm_content=permits" className={LINK}>Book 15-min setup</Link> &middot;{' '}
                                    <Link href="/permitflow-alternatives" className={LINK}>Compare vs. PermitFlow</Link>
                                </p>
                            </div>
                            <div className="rounded-3xl border border-[#CBD5E1] bg-[#EEF3F1]/70 p-5 sm:p-7">
                                <div className="mb-4 rounded-2xl border border-[#14213D]/10 bg-white p-4">
                                    <div className="flex items-center justify-between gap-2">
                                        <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">Live Permit Packet Preview</p>
                                        <span className="rounded-full bg-[#EEF3F1] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F766E]">Paused for Approve</span>
                                    </div>
                                    <p className="mt-1.5 text-sm font-semibold text-[#14213D]">Austin, TX &mdash; 2,400 sq ft Commercial Interior Remodel</p>
                                    <ul className={`mt-2 space-y-1 text-xs ${MUTED}`}>
                                        <li>&bull; <strong>Portal:</strong> Austin Development Services (AB+C)</li>
                                        <li>&bull; <strong>Packet:</strong> Commercial Building + MEP Trade Permits + Fee Schedule</li>
                                        <li>&bull; <strong>Next action:</strong> Send pre-filled PDF + email MEP sub for license #</li>
                                    </ul>
                                </div>
                                <p className="mb-3 text-base font-bold text-[#14213D]">Tell us your city and trade</p>
                                <CrewPrompt placement="permits-hero" tone="light" examples={EXAMPLES} />
                            </div>
                        </div>
                    </div>
                </section>

                <section aria-labelledby="permits-steps" className="border-y border-[#E2E8F0] bg-[#FAF9F7] px-4 py-14 md:px-8 md:py-20">
                    <div className="mx-auto max-w-7xl">
                        <h2 id="permits-steps" className={H2}>From project PDF to ready-to-submit packet.</h2>
                        <p className={`mt-3 max-w-3xl text-base ${MUTED}`}>Municipalities adopting digital review are already moving faster—<a href="https://www.claritisoftware.com/resources/permit-software-buyers-guide" target="_blank" rel="noopener noreferrer" className={LINK}>Clariti&apos;s 2026 Permitting Software Buyer&apos;s Guide</a> notes Do&ntilde;a Ana County cut commercial permit processing time by 50% and Athens-Clarke County maintains a 2-day turnaround. Dooza helps contractors match that pace on the applicant side. For the thousands of cities that still lack online portals—<a href="https://www.shovels.ai/blog/offline-permit-data-364-jurisdictions/" target="_blank" rel="noopener noreferrer" className={LINK}>Shovels&apos; November 16, 2026 release</a> added nearly 1.5 million permits across 364 &ldquo;offline&rdquo; U.S. jurisdictions in 38 states—our team handles clerk emails and manual packet prep too.</p>
                        <div className="mt-10 grid gap-6 md:grid-cols-3">
                            {STEPS.map((s) => (
                                <div key={s.num} className="rounded-2xl border border-[#14213D]/10 bg-white p-6">
                                    <p className="text-sm font-bold text-[#0F766E]">{s.num}</p>
                                    <h3 className={`${D} mt-2 text-2xl font-bold`}>{s.title}</h3>
                                    <p className={`mt-2 text-[16px] leading-relaxed ${MUTED}`}>{s.detail}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section aria-labelledby="permits-trades" className="bg-[#EEF3F1] px-4 py-16 md:px-8 md:py-24">
                    <div className="mx-auto max-w-7xl">
                        <h2 id="permits-trades" className={H2}>Built for contractors, subs, and builders</h2>
                        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {TRADES.map((c) => (
                                <div key={c.title} className="rounded-2xl border border-[#14213D]/10 bg-white p-6">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">{c.tag}</p>
                                    <h3 className={`${D} mt-1.5 text-xl font-bold`}>{c.title}</h3>
                                    <p className={`mt-2 text-[15px] leading-relaxed ${MUTED}`}>{c.detail}</p>
                                    {c.tag === 'Estimating + Plans' && (
                                        <p className="mt-3 text-sm">
                                            <Link href="/takeoff" className={LINK}>See 48-hour plan takeoffs &rarr;</Link>
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section aria-labelledby="permits-faq" className="px-4 py-16 md:px-8 md:py-24">
                    <div className="mx-auto max-w-4xl">
                        <h2 id="permits-faq" className={H2}>Questions before you start</h2>
                        <div className="mt-8 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
                            {permitsFaq.map((f, i) => (
                                <details key={f.question} open={i === 0} className="group">
                                    <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold text-[#14213D]">
                                        <span>{f.question}</span>
                                        <span aria-hidden="true" className="text-xl text-[#0F766E] transition group-open:rotate-45">+</span>
                                    </summary>
                                    <p className={`pb-5 pr-8 text-[16px] leading-relaxed ${MUTED}`}>{f.answer}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="px-4 pb-20 md:px-8">
                    <div className="mx-auto max-w-5xl rounded-3xl bg-[#14213D] p-8 text-white sm:p-12">
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            Send your next job address — get your permit checklist and pre-filled packet.
                        </h2>
                        <p className="mt-3 max-w-2xl text-lg text-slate-300">
                            Text +1 (855) 594-6841 or start free on Dooza Crew. Nothing is submitted until you tap Approve.
                        </p>
                        <div className="mt-7 flex flex-wrap items-center gap-3">
                            <a
                                href="sms:+18555946841?&body=PERMIT"
                                data-offer="crew-sms"
                                data-source="permits-bottom"
                                className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-[#F2B53A] px-6 py-3 text-base font-semibold text-[#14213D] hover:bg-[#eab034]"
                            >
                                Text +1 (855) 594-6841
                            </a>
                            <a
                                href={crewSignupUrl('landing', 'permits-bottom')}
                                className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-white/30 px-6 py-3 text-base font-semibold text-white hover:bg-white/10"
                            >
                                Start Free on Dooza Crew
                            </a>
                            <a href="mailto:odysseus@dooza.org?subject=First%20free%20permit%20packet" data-offer="permits-email" data-source="permits-cta" className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-[#14213D]/25 bg-white px-6 py-3 text-base font-semibold text-[#14213D] hover:border-[#0F766E] hover:text-[#0F766E]">Email odysseus@dooza.org</a>
                                    <SmsCopyButton />
                        </div>
                        <p className="mt-3 text-xs text-slate-300">Free to start &middot; Not a licensed expediter or PE &middot; Approve every filing before submission.</p>
                    </div>
                </section>
            </main>
        </div>
    );
}
