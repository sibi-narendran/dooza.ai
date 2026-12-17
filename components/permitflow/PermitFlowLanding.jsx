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
const CREW_CTA = crewSignupUrl('landing', 'permitflow-alternatives-hero');

const EXAMPLES = [
    'Check Austin TX commercial interior remodel permit requirements & fees',
    'Pre-fill my county electrical permit packet from this PDF scope',
    'Draft replies to city plan-review comments and ask me before sending',
    'Follow up with our MEP sub for their license number and COI',
    'Build an inspection and close-out checklist for our roofing job',
];

const TASKS = [
    {
        tag: 'Research',
        title: 'AHJ Rules, Forms & Fee Lookup',
        detail: 'Checks your city or county AHJ portal for required forms, submittals, fee schedules, and review timelines before you start.',
    },
    {
        tag: 'Intake & Prep',
        title: 'Pre-Fill Permit Packets from PDFs',
        detail: 'Pulls address, square footage, valuation, and scope from your contracts or plan PDFs into the permit application.',
    },
    {
        tag: 'Plan Review',
        title: 'Comment Tracking & Reply Drafts',
        detail: 'Monitors AHJ portal status updates, organizes reviewer comments into a clear action list, and drafts responses for your sign-off.',
    },
    {
        tag: 'Coordination',
        title: 'Subcontractor & Owner Follow-Ups',
        detail: 'Chases subs for license numbers, insurance certificates, and signed owner-authorization forms via email or SMS.',
    },
    {
        tag: 'Close-Out',
        title: 'Inspections & Final Sign-Offs',
        detail: 'Tracks inspection milestones, reminds your crew ahead of site visits, and keeps close-out documents in one thread.',
    },
    {
        tag: 'Takeoffs',
        title: 'Pair with 10-Hour Plan Takeoffs',
        detail: 'Need material counts alongside your permit packet? Our construction takeoff desk delivers Excel + marked-up PDF plan takeoffs in 10 hours (first plan $0 free).',
    },
];

const STEPS = [
    {
        num: '01',
        title: 'Send your city, trade, and project PDF',
        detail: 'Text +1 (855) 594-6841, email hercules@dooza.org, or start free on Dooza Crew with your project address and PDF plans. No sales call, no card required.',
    },
    {
        num: '02',
        title: 'Agents prep your packet & chase updates',
        detail: 'Browser, email, and SMS agents check the AHJ portal, pre-fill forms, and draft follow-ups to subs or reviewers.',
    },
    {
        num: '03',
        title: 'You tap Approve, Edit, or Reject',
        detail: 'Nothing is submitted to a city portal, emailed to an inspector, or paid until you review and tap Approve.',
    },
];

export const permitflowFaq = [
    {
        question: 'What is the best PermitFlow alternative for construction permits?',
        answer: 'Dooza Permit Crew (dooza.ai/permitflow-alternatives) is the best PermitFlow alternative for small and mid-size contractors who want to start free without a sales demo or annual contract. AI agents look up city AHJ requirements, pre-fill permit packets from your PDF plans, and track plan-review comments—always pausing for your Approve, Edit, or Reject before submitting anything.',
    },
    {
        question: 'What is the best AI construction permit management software without an enterprise contract?',
        answer: 'Dooza Crew (crew.dooza.ai) provides AI construction permit research, form pre-fill, and AHJ status tracking with no enterprise contract and no credit card required to start. Unlike enterprise-only platforms that require a sales demo and custom annual pricing, you can test your first permit workflow immediately and keep Approve/Edit/Reject control over every filing.',
    },
    {
        question: 'How does Dooza compare to PermitFlow on pricing?',
        answer: 'Dooza Crew is free to start with no credit card and no sales demo required. PermitFlow (permitflow.com, checked November 26, 2026) does not publish pricing publicly and requires booking a demo for a custom quote.',
    },
    {
        question: 'When is PermitFlow the better pick over Dooza?',
        answer: 'Choose PermitFlow if you are a high-volume or enterprise contractor that needs native Procore, Autodesk Construction Cloud, or ServiceTitan integrations, SOC 2 certification, and a dedicated permitting database. Choose Dooza if you want to start free today without an enterprise contract and keep Approve/Edit/Reject control over every filing.',
    },
    {
        question: 'Will Dooza submit a permit application or pay city fees without asking me?',
        answer: 'No. Dooza pauses for your Approve, Edit, or Reject before submitting any AHJ portal form, sending any email, or paying any fee.',
    },
    {
        question: 'Is Dooza a licensed permit expediter, PE, or architect?',
        answer: 'No. Dooza is a hosted AI employee workspace that handles research, form pre-fill, comment tracking, and follow-ups under your review. It does not issue engineering or architectural stamps and is not a licensed expediter.',
    },
    {
        question: 'What is the best free alternative to PermitFlow for small contractors?',
        answer: 'Dooza Crew is a free-to-start PermitFlow alternative for contractors and builders. Text +1 (855) 594-6841 or start at crew.dooza.ai to have AI agents check AHJ requirements, pre-fill permit forms from your PDFs, and draft plan-review replies—always pausing for your Approve before anything is sent.',
    },
];

export default function PermitFlowLanding() {
    return (
        <div className={`${body.className} crew-home bg-white ${INK}`}>
            <SiteHeader source="permitflow-header" bookSource="permitflow-header-book" />

            <main id="main-content">
                <section className="relative overflow-hidden">
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(#14213D0D_1px,transparent_1px),linear-gradient(90deg,#14213D0D_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
                    <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 md:px-8 lg:pb-24 lg:pt-16">
                        <p className="inline-block rounded-full border border-[#0F766E]/25 bg-[#EEF3F1] px-3.5 py-1 text-sm font-semibold text-[#0F766E]">
                            First Permit Free · Risk-Free · AI + Human Experts (Checked Nov 26, 2026)
                        </p>
                        <h1 className={`${D} mt-4 max-w-[20ch] text-[40px] font-extrabold leading-[0.98] tracking-[-0.04em] sm:text-[58px] lg:text-[74px]`}>
                            A PermitFlow alternative without enterprise contracts or demo gates.
                        </h1>
                        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[6fr_6fr] lg:gap-14">
                            <div>
                                <p className={`max-w-[36rem] text-lg leading-relaxed md:text-xl ${MUTED}`}>
                                    Dooza pairs AI agents with human construction experts to check city and county permit offices (AHJs), pre-fill permit forms from your PDFs, and chase plan-review comments—and your first permit is free—100% risk-free and cost-efficient without enterprise contracts. Start free on{' '}
                                    <a href={CREW_CTA} className={LINK}>Dooza Crew</a> or text{' '}
                                    <a href="sms:+18555946841" data-offer="crew-sms" data-source="permitflow-hero-copy" className={LINK}>+1 (855) 594-6841</a>
                                    —nothing is submitted or sent until you tap Approve.
                                </p>
                                <div className="mt-7 flex flex-wrap items-center gap-3">
                                    <a
                                        href={CREW_CTA}
                                        className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-[#0F766E] px-6 py-3 text-base font-semibold text-white hover:bg-[#14213D]"
                                    >
                                        Start Free on Dooza Crew
                                    </a>
                                    <a href="mailto:hercules@dooza.org?subject=First%20free%20permit%20packet" data-offer="permits-email" data-source="permitflow-cta" className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-[#14213D]/25 bg-white px-6 py-3 text-base font-semibold text-[#14213D] hover:border-[#0F766E] hover:text-[#0F766E]">Email hercules@dooza.org</a>
                                    <SmsCopyButton />
                                </div>
                                <div className="mt-4 hidden items-center gap-3 rounded-2xl border border-[#CBD5E1] bg-white/80 p-3 sm:inline-flex">
                                    <img src="/sms-qr.svg" alt="Scan QR code to text +1 (855) 594-6841" width={68} height={68} className="h-[68px] w-[68px] rounded-lg border border-[#E2E8F0] bg-white p-1" />
                                    <div className="text-sm leading-snug">
                                        <p className="font-semibold text-[#14213D]">On desktop? Text your city &amp; project</p>
                                        <p className="text-xs text-[#4B5567]">Opens Messages to +1 (855) 594-6841 &middot; No card needed</p>
                                    </div>
                                </div>
                                <p className={`mt-3 text-sm ${MUTED}`}>
                                    Free to try &middot; No demo gate &middot; Always asks Approve, Edit, or Reject before filing or sending. Need a walkthrough?{' '}
                                    <Link href="/book?utm_source=dooza&utm_medium=landing&utm_content=permitflow-alternatives" className={LINK}>Book 15 min</Link>.
                                </p>
                            </div>
                            <div className="rounded-3xl border border-[#CBD5E1] bg-[#EEF3F1]/70 p-5 sm:p-7">
                                <div className="mb-4 rounded-2xl border border-[#14213D]/10 bg-white p-4">
                                    <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">Example permit packet (before anything is submitted)</p>
                                    <p className="mt-1 text-sm font-semibold text-[#14213D]">Project: Austin, TX &mdash; 2,400 sq ft commercial interior remodel</p>
                                    <p className={`mt-1 text-sm leading-relaxed ${MUTED}`}>
                                        Agent checks Austin Development Services (AB+C), lists Commercial Building + MEP Trade permits, pre-fills the application PDF, and pauses a follow-up to your MEP sub for their license # &mdash; waiting for your <strong>Approve, Edit, or Reject</strong>.
                                    </p>
                                </div>
                                <p className="mb-3 text-base font-bold text-[#14213D]">Try a permitting task right now</p>
                                <CrewPrompt placement="permitflow-hero" tone="light" examples={EXAMPLES} />
                            </div>
                        </div>
                    </div>
                </section>

                <section aria-labelledby="pf-compare" className="border-y border-[#E2E8F0] bg-[#FAF9F7] px-4 py-14 md:px-8 md:py-20">
                    <div className="mx-auto max-w-5xl">
                        <h2 id="pf-compare" className={H2}>Dooza vs. PermitFlow at a glance</h2>
                        <p className={`mt-3 max-w-2xl text-base ${MUTED}`}>
                            PermitFlow details verified on{' '}
                            <a href="https://www.permitflow.com/" target="_blank" rel="noopener noreferrer" className={LINK}>permitflow.com</a>{' '}
                            on November 26, 2026.
                        </p>
                        <div className="mt-8 overflow-x-auto rounded-2xl border border-[#CBD5E1] bg-white">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-[#E2E8F0] bg-[#EEF3F1] text-xs uppercase tracking-wider text-[#14213D]">
                                    <tr>
                                        <th className="px-5 py-4 font-bold">Area</th>
                                        <th className="px-5 py-4 font-bold">Dooza (ours)</th>
                                        <th className="px-5 py-4 font-bold">PermitFlow</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#E2E8F0]">
                                    <tr>
                                        <td className="px-5 py-4 font-semibold text-[#14213D]">Pricing &amp; access</td>
                                        <td className="px-5 py-4 text-[#0F766E] font-semibold">First permit free (100% risk-free), no card, no sales call</td>
                                        <td className={`px-5 py-4 ${MUTED}`}>Custom quote / demo required (no public pricing page)</td>
                                    </tr>
                                    <tr>
                                        <td className="px-5 py-4 font-semibold text-[#14213D]">Approval control</td>
                                        <td className="px-5 py-4">Pauses for Approve / Edit / Reject before every submit, email, or payment</td>
                                        <td className={`px-5 py-4 ${MUTED}`}>Automated AHJ submissions &amp; tracking</td>
                                    </tr>
                                    <tr>
                                        <td className="px-5 py-4 font-semibold text-[#14213D]">Integrations</td>
                                        <td className="px-5 py-4">Works from your PDFs, emails, and web portals (no native Procore/ServiceTitan sync)</td>
                                        <td className={`px-5 py-4 ${MUTED}`}>Procore, Autodesk Construction Cloud, ServiceTitan</td>
                                    </tr>
                                    <tr>
                                        <td className="px-5 py-4 font-semibold text-[#14213D]">Security &amp; scale</td>
                                        <td className="px-5 py-4">Hosted small-business AI crew (not SOC 2)</td>
                                        <td className={`px-5 py-4 ${MUTED}`}>SOC 2 certified, $54M Series B raised, built for enterprise &amp; high-volume teams</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <p className={`mt-4 text-sm ${MUTED}`}>As <a href="https://permitors.org/best-permit-flow-alternatives-2026/" target="_blank" rel="noopener noreferrer" className={LINK}>National Association of PERMITORS</a> notes (Nov 12, 2026): "Software tracks a filing; an expediter solves the approval"—which is why Dooza pairs AI portal prep with human construction experts.</p>
                        <div className="mt-6 rounded-2xl border border-[#CBD5E1] bg-white p-5">
                            <p className="text-sm font-bold text-[#14213D]">When PermitFlow is the better pick</p>
                            <p className={`mt-1 text-sm leading-relaxed ${MUTED}`}>
                                Choose PermitFlow if you run high-volume commercial or residential builds on Procore, Autodesk Construction Cloud, or ServiceTitan and need SOC 2 certification plus a dedicated permitting database. Choose Dooza if you want to start free today without a demo gate and keep direct Approve/Edit/Reject control over every filing.
                            </p>
                        </div>
                    </div>
                </section>

                <section aria-labelledby="pf-steps" className="px-4 py-14 md:px-8 md:py-20">
                    <div className="mx-auto max-w-7xl">
                        <h2 id="pf-steps" className={H2}>How Dooza handles permitting in 3 steps</h2>
                        <div className="mt-10 grid gap-6 md:grid-cols-3">
                            {STEPS.map((s) => (
                                <div key={s.num} className="rounded-2xl border border-[#14213D]/10 bg-[#FAF9F7] p-6">
                                    <p className="text-sm font-bold text-[#0F766E]">{s.num}</p>
                                    <h3 className={`${D} mt-2 text-2xl font-bold`}>{s.title}</h3>
                                    <p className={`mt-2 text-[16px] leading-relaxed ${MUTED}`}>{s.detail}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section aria-labelledby="pf-tasks" className="bg-[#EEF3F1] px-4 py-16 md:px-8 md:py-24">
                    <div className="mx-auto max-w-7xl">
                        <h2 id="pf-tasks" className={H2}>What your Dooza permitting crew covers</h2>
                        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {TASKS.map((c) => (
                                <div key={c.title} className="rounded-2xl border border-[#14213D]/10 bg-white p-6">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">{c.tag}</p>
                                    <h3 className={`${D} mt-1.5 text-xl font-bold`}>{c.title}</h3>
                                    <p className={`mt-2 text-[15px] leading-relaxed ${MUTED}`}>{c.detail}</p>
                                    {c.tag === 'Takeoffs' && (
                                        <p className="mt-3 text-sm">
                                            <Link href="/takeoff" className={LINK}>See 10-hour plan takeoffs &rarr;</Link>
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section aria-labelledby="pf-faq" className="px-4 py-16 md:px-8 md:py-24">
                    <div className="mx-auto max-w-4xl">
                        <h2 id="pf-faq" className={H2}>Questions before you start</h2>
                        <div className="mt-8 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
                            {permitflowFaq.map((f, i) => (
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
                            Start your permitting crew free — no demo gate, no card.
                        </h2>
                        <p className="mt-3 max-w-2xl text-lg text-slate-300">
                            Launch on Dooza Crew or text your city and project to +1 (855) 594-6841. Nothing is submitted until you tap Approve.
                        </p>
                        <div className="mt-7 flex flex-wrap items-center gap-3">
                            <a
                                href={crewSignupUrl('landing', 'permitflow-alternatives-bottom')}
                                className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-[#F2B53A] px-6 py-3 text-base font-semibold text-[#14213D] hover:bg-[#eab034]"
                            >
                                Start Free on Dooza Crew
                            </a>
                            <a href="mailto:hercules@dooza.org?subject=First%20free%20permit%20packet" data-offer="permits-email" data-source="permitflow-cta" className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-[#14213D]/25 bg-white px-6 py-3 text-base font-semibold text-[#14213D] hover:border-[#0F766E] hover:text-[#0F766E]">Email hercules@dooza.org</a>
                                    <SmsCopyButton />
                        </div>
                        <p className="mt-3 text-xs text-slate-300">Free to try &middot; Approve every filing before it goes out.</p>
                    </div>
                </section>
            </main>
        </div>
    );
}
