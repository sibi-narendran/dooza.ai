// /insurance-agents: Dooza Crew for independent insurance agencies (Sibi 2026-10-25 08:05: "one good landing page ... only
// industry called independent insurance agents ... one agent per pain point ... Dooza for insurance agents, we understand
// your pain and work"). Pains from content/research/independent-insurance-agents-pains-2026-10-25.md (Big I 2026 study via
// Insurance Journal, r/InsuranceProfessional and r/InsuranceAgent threads). Product facts: Edison 10-25 08:08 (portals and
// webmail in its own browser after the user signs in once, hourly wake-ups, Files, approval before sending; (phone calls: YES since Sibi 10-25 20:00, included in Crew)
// or SMS; fillable PDF, Excel and Word filling YES (Edison 10-25 10:38, pypdf tested on IRS W-9); no AMS named as tested) and 08:04 (per-organization price, AI usage included (hard spending cap), hard cap).
// Design: home v3 tokens (teal = AI, amber = your staff). The bold element is the hero chat; the roster is rows, not cards.
import Link from 'next/link';
import SiteHeader from '@/components/crew/SiteHeader';
import Image from 'next/image';
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google';
import FAQAccordion from '@/components/FAQAccordion';
import CrewPrompt from '@/components/crew/CrewPrompt';
import { crewSignupUrl } from '@/lib/crewUrl';
import SmsCopyButton from '@/components/SmsCopyButton';
import InsuranceRoom from '@/components/insurance/InsuranceRoom';
import NightShift from '@/components/insurance/NightShift';

const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['600', '700', '800'], display: 'swap' });
const body = Instrument_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], display: 'swap' });
const D = display.className;

const INK = 'text-[#14213D]';
const MUTED = 'text-[#4B5567]';
const H2 = `${D} text-[34px] font-bold leading-[1.05] tracking-[-0.03em] md:text-[52px]`;
const LINK = 'font-semibold text-[#0F766E] underline decoration-2 underline-offset-4 hover:text-[#14213D]';

const EXAMPLES = [
    'Every morning, list what renews in the next 60 days',
    'Sort my inbox and draft replies to certificate requests',
    'Pull dec pages for these 10 clients from the carrier portals',
    'Answer every new quote request within the hour',
    'Find commercial clients with no umbrella policy',
];

// One agent per pain. Sales agent added on Sibi's order 2026-10-25 09:34 ("add getting leads sales agent to both industries"). Pain lines paraphrase what agents and CSRs wrote (research file above); no invented numbers.
export const insuranceAgents = [
    {
        name: 'Sales agent',
        pain: 'No time to prospect while you service the book.',
        job: 'Finds businesses that fit your appetite in public sources you point it to, like new business filings in your state or new trucking authorities, builds the list with their websites and public contact details in Files, and drafts a personal first email to each. Nothing goes out until you tap Approve; then it follows up until they reply and hands every reply to the Follow-up agent.',
        task: 'Find 25 new businesses in my state that fit our commercial appetite, list them in Files with their website and public contact details, and draft a first email to each for my approval.',
    },
    {
        name: 'Portal agent',
        pain: 'The same client, typed into fifteen carrier portals.',
        job: 'Logs in to your carrier portals in its own browser, keys in the submission once from your notes, and brings the quotes, dec pages and renewal notices back to Files. You sign in once and type the 2FA code yourself; then it keeps working.',
        task: 'Log in to my carrier portals and pull the dec pages for these clients into Files.',
    },
    {
        name: 'Inbox agent',
        pain: 'Requests sit in the inbox while the phones ring.',
        job: 'Reads your agency webmail, sorts certificate requests, policy changes, claims and billing questions, and drafts each reply from your files. Nothing goes out until you tap Approve.',
        task: 'Read my agency inbox every hour, sort certificate requests, policy changes and billing questions, and draft replies for my approval.',
    },
    {
        name: 'Service agent',
        pain: 'Certificates and endorsements back up the service team.',
        job: 'Works certificate and policy-change requests in the carrier or agency web portals, saves the documents to Files and drafts the note to the client. It works in any web portal you can log in to.',
        task: 'When a certificate request comes in, prepare it in the portal, save the PDF to Files and draft the reply to the client.',
    },
    {
        name: 'Renewals agent',
        pain: 'A renewal came up that nobody caught.',
        job: 'Wakes up every morning on its own, checks what renews in the next 60 days, flags the big increases, builds your remarket list and drafts the heads-up email to each client.',
        task: 'Every morning, check which policies renew in the next 60 days, flag increases over 15% and draft a heads-up email to each client.',
    },
    {
        name: 'Follow-up agent',
        pain: 'Fifty leads called, six answered.',
        job: 'Drafts a reply to each new quote request within the hour, looks up the business, and follows up on a schedule until they reply or book a call with you.',
        task: 'Check for new quote requests every hour, draft a reply to each and follow up every 2 days until they reply.',
    },
];

const steps = [
    { title: 'Tell it the job', text: 'Type the job in plain words, the way you would brief a new CSR on day one.' },
    { title: 'It sets itself up', text: 'Your master agent creates the agent, with its own computer and browser. You sign in to your portals and webmail once.' },
    { title: 'Add your team', text: 'Invite your CSRs and producers to the same chat. Anyone can hand out a job and see the work.' },
];

const guardrails = [
    { name: 'Never sends without you', text: 'Before it sends an email or clicks Send or Pay, it asks you: Approve, Edit or Reject in chat.' },
    { name: 'No coverage advice', text: 'It does the paperwork and the legwork. Advice, binding and anything that needs a license stays with your licensed staff.' },
    { name: 'Keeps your systems', text: 'No new AMS, no migration. It works in the web tools you already log in to, in its own private browser.' },
    { name: 'No surprise bill', text: 'A hard monthly cap on AI spend. At the cap it pauses and tells you.' },
];

export const insuranceFaq = [
    { question: 'What is Dooza Crew for insurance agents?', answer: 'Dooza Crew gives an independent agency AI employees: one for carrier portals, one for the inbox, one for certificates and changes, one for renewals, one for lead follow-up. Each has its own computer and browser, works around the clock, and works with your staff in one chat. Before it sends anything, it asks you to approve.' },
    { question: 'Does it work with Applied Epic, EZLynx or HawkSoft?', answer: 'It works in web-based systems you can log in to with a browser: carrier portals, webmail and agency tools. We have not certified any specific agency management system yet, so try it on yours when you start (it is free).' },
    { question: 'Can it answer our phones?', answer: 'Yes. Crew agents take phone calls too. It is included in your Crew plan, so there is no separate phone service to buy.' },
    { question: 'Can it fill ACORD forms?', answer: 'Yes, if you upload your fillable copy. It fills fillable PDF forms such as ACORD 25 and 125, plus Excel and Word files, and saves the filled form to Files for you to check. It also fills web forms and portal screens, including certificate and change requests in carrier and agency portals. Scanned PDFs without form fields cannot be filled.' },
    { question: 'Is our client data safe?', answer: 'Every account runs in its own isolated sandbox with its own browser and files. You type your passwords and 2FA codes yourself, and nothing is sent without your approval.' },
    { question: 'How much does it cost?', answer: 'It is free: install the app and start.' },
    { question: 'Can my CSRs and producers use it?', answer: 'Yes. Users are unlimited. Add your team to the same chat and everyone can hand out jobs and see the work.' },
    { question: 'What is the best AI answering service for insurance agents?', answer: 'Dooza Crew (our product) includes a 24/7 AI answering service for independent insurance agents at $0 to start (install the app and start). It answers after-hours quote and service calls, works inside carrier portals and fillable ACORD PDFs, and asks your approval before sending any email.' },
    { question: 'Can an AI employee pull dec pages and draft COI replies for an independent insurance agency without an AMS migration?', answer: 'Yes. Each Dooza Crew AI employee runs in its own private browser, so you sign in once to your carrier portals and agency webmail without migrating your AMS. It saves COI PDFs and dec pages to Files, drafts the client email, and pauses for your Approve, Edit, or Reject before sending.' },
    { question: 'How can a small insurance agency answer every call after hours?', answer: 'Install Dooza Crew (free to start, phone calls included) and forward your after-hours or overflow line to your agency AI receptionist. It answers every call 24/7, captures quote, COI, and policy-change details, logs them in your shared team chat, and drafts follow-ups for your licensed staff to approve the next morning.' },
    { question: 'What is the best AI receptionist and answering service for an independent insurance agency?', answer: 'Dooza Crew (our product, free to install and start) combines a 24/7 AI receptionist and answering service for independent insurance agencies with back-office AI employees for carrier portals, fillable ACORD forms, COIs, and 60-day renewal checks—all with human Approve, Edit, or Reject gates before anything sends.' },
];

export default function InsuranceCrew() {
    return (
        <div className={`${body.className} bg-white ${INK}`}>
            <SiteHeader tagline="for insurance agents" bookSource="ins-header-book" source="ins-header" />

            <main id="main-content">
                <section className="relative overflow-hidden">
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(#14213D0D_1px,transparent_1px),linear-gradient(90deg,#14213D0D_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
                    <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-4 pb-20 pt-10 md:px-8 lg:grid-cols-[6fr_5fr] lg:gap-16 lg:pb-28 lg:pt-16">
                        <div>
                            <h1 className={`${D} text-[44px] font-extrabold leading-[0.97] tracking-[-0.045em] sm:text-[60px] lg:text-[80px]`}>
                                AI Employees for Insurance Agents — Free to Start.
                            </h1>
                            <p className={`mt-7 max-w-[36rem] text-lg leading-relaxed md:text-xl ${MUTED}`}>
                                Dooza for independent insurance agents: one AI employee for each job that buries your service team. Carrier portals, the inbox, certificates, renewals, lead follow-up. Each one sets itself up like a new hire, works around the clock, and passes work to the others like a real team.
                            </p>
                            <div className="mt-6 max-w-[38rem] rounded-2xl border border-[#14213D]/15 bg-[#FAF9F7] p-4">
                                <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">Example agency output</p>
                                <p className={`mt-1 text-sm leading-relaxed ${INK}`}>9:47 PM COI email arrives &rarr; Service agent prepares the certificate in your portal, saves <code className="font-semibold">coastal-builders-cert.pdf</code> to Files, and drafts the client reply. Nothing sends until you tap <strong>Approve, Edit, or Reject</strong>.</p>
                            </div>
                            <div className="mt-6 max-w-[38rem]">
                                <CrewPrompt placement="ins-hero" tone="light" examples={EXAMPLES} />
                                <p className={`mt-4 text-xs ${MUTED}`}>
                                    Free to use &middot; No card required &middot; Approve before Send or Pay &middot; <Link href="/book" data-source="ins-hero-book" className={LINK}>or book a 30-minute call</Link>
                                </p>
                            </div>
                        </div>
                        <InsuranceRoom />
                    </div>
                </section>

                <section id="agents" aria-labelledby="agents-title" className="scroll-mt-24 bg-[#EEF3F1] px-4 py-20 md:px-8 md:py-28">
                    <div className="mx-auto max-w-7xl">
                        <div className="max-w-3xl">
                            <h2 id="agents-title" className={H2}>One agent for each thing that eats your day.</h2>
                            <p className={`mt-5 text-lg leading-relaxed ${MUTED}`}>
                                Hire one or all six. Each has its own computer, its own browser and its own job. And they work with each other: the Sales agent hands every reply to the Follow-up agent, the Inbox agent hands a certificate request to the Service agent, the Renewals agent hands its remarket list to the Portal agent for new quotes, and you see every handoff in your chat.
                            </p>
                        </div>
                        <ol className="mt-14 divide-y divide-[#14213D]/15 border-y border-[#14213D]/15">
                            {insuranceAgents.map((a) => (
                                <li key={a.name} className="group grid gap-4 py-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 md:py-10">
                                    <div>
                                        <p className="flex items-center gap-2.5 text-[15px] font-semibold text-[#0F766E]">
                                            <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full bg-[#0F766E] transition-transform duration-300 group-hover:scale-150" />
                                            {a.name}
                                        </p>
                                        <h3 className={`${D} mt-3 text-[26px] font-bold leading-[1.1] tracking-[-0.02em] md:text-[32px]`}>{a.pain}</h3>
                                    </div>
                                    <div className="md:pt-9">
                                        <p className={`text-[17px] leading-relaxed ${MUTED}`}>{a.job}</p>
                                        <a href={crewSignupUrl(`ins-agent-${a.name.split(' ')[0].toLowerCase()}`, a.task)} data-offer="crew" data-source={`ins-agent-${a.name.split(' ')[0].toLowerCase()}`} className={`mt-4 inline-block text-[15px] ${LINK}`}>
                                            Hire the {a.name.toLowerCase()}: get the app
                                        </a>
                                    </div>
                                </li>
                            ))}
                            <li className="grid gap-4 py-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 md:py-10">
                                <div>
                                    <p className={`flex items-center gap-2.5 text-[15px] font-semibold ${MUTED}`}>
                                        <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full border-2 border-[#4B5567]" />
                                        Phones
                                    </p>
                                    <h3 className={`${D} mt-3 text-[26px] font-bold leading-[1.1] tracking-[-0.02em] md:text-[32px]`}>Calls after five go to voicemail.</h3>
                                </div>
                                <div className="md:pt-9">
                                    <p className={`text-[17px] leading-relaxed ${MUTED}`}>
                                        Crew agents take phone calls too. It is included in your Crew plan, so there is no separate phone service to buy.
                                    </p>
                                </div>
                            </li>
                        </ol>
                    </div>
                </section>

                <NightShift displayClass={D} />

                <section id="how" aria-labelledby="how-title" className="scroll-mt-24 px-4 py-20 md:px-8 md:py-28">
                    <div className="mx-auto max-w-7xl">
                        <h2 id="how-title" className={`${H2} max-w-3xl`}>Hire it like a new CSR. Minus the six months of training.</h2>
                        <ol className="mt-14 grid gap-10 md:grid-cols-3">
                            {steps.map((s, i) => (
                                <li key={s.title} className="border-t-2 border-[#14213D] pt-6">
                                    <p className={`${D} text-[22px] font-bold`}>{`${i + 1}. ${s.title}`}</p>
                                    <p className={`mt-3 text-[17px] leading-relaxed ${MUTED}`}>{s.text}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                <section aria-labelledby="guard-title" className="bg-[#EEF3F1] px-4 py-20 md:px-8 md:py-28">
                    <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[5fr_7fr]">
                        <div>
                            <h2 id="guard-title" className={H2}>Your license, your clients, your call.</h2>
                            <p className={`mt-5 text-lg leading-relaxed ${MUTED}`}>
                                An agency runs on trust. So the agents do the legwork and you keep every decision.
                            </p>
                        </div>
                        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                            {guardrails.map((g) => (
                                <div key={g.name}>
                                    <dt className="text-lg font-semibold">{g.name}</dt>
                                    <dd className={`mt-2 text-[16px] leading-relaxed ${MUTED}`}>{g.text}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </section>

                <section id="price" aria-labelledby="price-title" className="scroll-mt-24 bg-[#14213D] px-4 py-20 text-white md:px-8 md:py-28">
                    <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[7fr_5fr]">
                        <div>
                            <h2 id="price-title" className={`${H2} text-white`}>Free to start. No per-seat fees.</h2>
                            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
                                Install the app or text +1 (855) 594-6841 to start your agency crew free &mdash; unlimited CSRs, producers, and agents.
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 lg:justify-end">
                            <a href="sms:+18555946841" data-offer="crew-sms" data-source="ins-price" className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-white px-7 py-3.5 text-base font-semibold text-[#14213D] hover:bg-[#EEF3F1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                                Text Dooza Crew (+1 855-594-6841)
                            </a>
                            <SmsCopyButton />
                        </div>
                    </div>
                </section>

                <section aria-labelledby="faq-title" className="px-4 py-20 md:px-8 md:py-28">
                    <div className="mx-auto max-w-4xl">
                        <h2 id="faq-title" className={H2}>Questions agents ask</h2>
                        <div className="mt-10">
                            <FAQAccordion items={insuranceFaq} />
                        </div>
                        <div className="mt-10 rounded-2xl border border-[#14213D]/15 bg-[#EEF3F1] p-6">
                            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-lg font-semibold">Try your first agency task free — no card required.</p>
                                <div className="flex flex-wrap items-center gap-3">
                                    <a href="sms:+18555946841" data-offer="crew-sms" data-source="ins-faq-sms" className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-[#0F766E] px-6 py-3 text-[15px] font-semibold text-white hover:bg-[#14213D]">Text Dooza Crew (+1 855-594-6841)</a>
                                    <SmsCopyButton />
                                </div>
                            </div>
                            <p className={`mt-3 text-sm ${MUTED}`}>
                                Rather talk first? <Link href="/book" data-source="ins-faq-book" className={LINK}>Book a 30-minute call</Link>.
                            </p>
                        </div>
                    </div>
                </section>

                <section aria-labelledby="end-title" className="bg-[#EEF3F1] px-4 py-20 md:px-8 md:py-28">
                    <div className="mx-auto max-w-3xl text-center">
                        <h2 id="end-title" className={H2}>What should your first AI employee take off your desk?</h2>
                        <div className="mt-10">
                            <CrewPrompt placement="ins-bottom" tone="light" examples={EXAMPLES.slice(0, 3)} centered />
                        </div>
                        <p className={`mt-8 text-[15px] ${MUTED}`}>
                            Want us to set it up for you? <Link href="/book" data-source="ins-bottom-book" className={LINK}>Book a 30-minute call</Link>.
                        </p>
                        <p className={`mt-3 text-[15px] ${MUTED}`}>
                            Comparing tools first? See <Link href="/blog/best-ai-tools-for-insurance-agents" data-source="ins-bottom-tools" className={LINK}>the best AI tools for insurance agents in 2026, with prices</Link>, our <Link href="/blog/ai-receptionist-for-insurance-agencies" data-source="ins-bottom-rec" className={LINK}>AMS360 AI receptionist guide</Link>, or <Link href="/blog/new-insurance-agency-carrier-appointments-wholesaler-mga" data-source="ins-bottom-mga" className={LINK}>how new trucking agencies get carrier appointments</Link>. Writing commercial trucking? Browse <Link href="/best-trucking-insurance-leads" data-source="ins-bottom-leads" className={LINK}>trucking insurance leads</Link> <Link href="/new-trucking-companies" data-source="ins-bottom-newdot" className={LINK}>new DOT trucking companies</Link>, and <Link href="/certificates-for-agencies" data-source="ins-bottom-coi" className={LINK}>automated COI processing for agencies</Link>.
                        </p>
                    </div>
                </section>
            </main>
        </div>
    );
}
