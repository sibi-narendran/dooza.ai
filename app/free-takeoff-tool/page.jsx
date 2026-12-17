import Link from 'next/link';
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google';
import TakeoffForm from '../../components/takeoff/TakeoffForm';

const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['600', '700', '800'], display: 'swap' });
const body = Instrument_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], display: 'swap' });
const D = display.className;

const URL = 'https://www.dooza.ai';
const PAGE_URL = `${URL}/free-takeoff-tool`;
const TOOL_URL = 'https://takeoff.dooza.ai/';

export const metadata = {
    title: 'Free PDF Takeoff Tool: STACK & Togal Alt',
    description: 'Measure any PDF drawing free in your browser — upload nothing. Or hand off 1 commercial plan for a $0 free done-for-you takeoff in 10 hours (US, AU, UK).',
    alternates: { canonical: PAGE_URL },
    openGraph: {
        title: 'Free PDF Takeoff Tool | US Alternative to STACK, Togal & Beam AI | Dooza',
        description: 'Measure lengths and areas, auto-count symbols, compare revisions, and export to Excel — 100% free in your browser. Or let our 24/7 desk count your first live commercial plan free in 10 hours.',
        url: PAGE_URL,
        type: 'website',
    },
};

const SAAS_COMPARISON = [
    ['Dooza Free Browser Tool', '$0 forever (no card)', 'Browser DIY (scale, Magic Fill, auto-count, Excel/PDF)', 'US contractors wanting fast self-serve takeoffs without annual seat fees'],
    ['Dooza Done-For-You', 'First live job $0; then $499/mo flat (up to 10 jobs/mo)', '24/7 10-hour counts + color-marked PDFs + Excel + RFI flags + $100 penalty guarantee', 'US & AU commercial subs who want finished counts without a $3k–$10k+/yr contract'],
    ['STACK', 'From $299/user/mo ($3,588/yr)', 'Cloud takeoff SaaS', 'Cloud takeoff SaaS for US contractors with annual seat budgets'],
    ['Togal.AI', '~$3,000/yr', 'AI auto-takeoff SaaS', 'Estimating teams paying for automated AI area and wall detection'],
    ['Kreo', '~$1,500–$3,000/yr', 'AI auto-takeoff SaaS', 'Contractors looking for cloud AI takeoff software'],
    ['Beam AI', '~$10,000+/yr', 'AI + QA done-for-you SaaS', 'Closest direct competitor to Dooza\u2019s done-for-you model (annual contract)'],
    ['Autodesk Takeoff / ProEst', 'Enterprise custom pricing', 'Enterprise cloud suites', 'Large general contractors standardized on enterprise construction suites'],
];

const STEPS = [
    ['1. Open the drawing', 'Drop in any PDF, CAD drawing (DXF), scan, or screenshot at takeoff.dooza.ai. Multi-page sets keep a scale per sheet.'],
    ['2. Set the scale', 'Auto-read the scale from the title block, pick a standard US architectural/engineering scale, or calibrate from one known wall.'],
    ['3. Measure & auto-count', 'Measure lengths, areas (with one-click Magic Fill), perimeters, volumes, and angles. Click one symbol to auto-count every match.'],
    ['4. Export to Excel or PDF', 'Download a clean .xlsx spreadsheet or CSV in one click, or save color markups back into the PDF for Bluebeam or Acrobat.'],
];

const FAQ = [
    ['Is this PDF takeoff tool really free?', 'Yes. Open your blueprint PDF at takeoff.dooza.ai, set the scale, measure lengths and areas, count items, and export your numbers to Excel for $0. No account, no download, and no credit card.'],
    ['How does Dooza compare to STACK, Togal.AI, Kreo, Beam AI, and Autodesk Takeoff?', 'STACK (~$3,500/user/yr), Togal.AI (~$3,000/yr), Kreo (~$1,500–$3,000/yr), and Autodesk Takeoff / ProEst (enterprise) lock you into annual software seats. Dooza gives you a $0 browser PDF takeoff tool when you want to count yourself, and a month-to-month 24/7 done-for-you desk (first live job $0 free in 10 hours, then $499/mo flat up to 10 jobs/mo) as a flexible alternative to Beam AI (~$10k+/yr).'],
    ['Are my blueprint PDFs uploaded anywhere?', 'No. When you use the free browser app at takeoff.dooza.ai, your drawings stay on your computer and even work offline once loaded. If you upload a plan to our done-for-you team, we use it only for your takeoff and delete it on request.'],
    ['What if I have a 100-page commercial plan set and no time to count it myself?', 'Upload your plan right in the form on this page (or at dooza.ai/takeoff). Our 24/7 commercial takeoff desk counts your blueprints in 10 hours and sends back color-marked plans, an unlocked Excel sheet, and a 1-page list of missing details. Your first live takeoff is $0 free (no card), then $499/month flat for up to 10 jobs/month — backed by a 100% refund + $100 accuracy penalty guarantee.'],
    ['What trades can use Dooza Takeoff?', 'Electrical, Drywall & Plastering, Roofing, Painting & Flooring, Concrete & Masonry, Plumbing, HVAC, and General Contractors.'],
];

export default function FreeTakeoffToolPage() {
    const schema = [
        {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Dooza Free PDF Takeoff Tool',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web Browser',
            url: TOOL_URL,
            description: metadata.description,
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            publisher: { '@type': 'Organization', name: 'Dooza', url: URL },
        },
        {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
        },
    ];

    return (
        <main className={`min-h-screen bg-[#FAF9F6] text-slate-900 ${body.className}`}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* Top Done-For-You CTA Banner — Dooza Deep Teal */}
            <div className="border-b border-[#0F766E]/20 bg-[#134E4A] px-4 py-2 text-center text-[13px] text-[#F0FDF9]">
                <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-3">
                    <span>
                        <strong className="font-semibold text-[#5EEAD4]">Tired of manual takeoffs?</strong> Let Dooza do it for you — <strong className="font-semibold text-[#5EEAD4]">first live plan $0 free</strong> in 10 hours (open 24/7).
                    </span>
                    <a href="#done-for-you" className="inline-flex items-center rounded-full bg-[#5EEAD4] px-3 py-1 text-[12.5px] font-bold text-[#134E4A] transition hover:bg-[#99F6E4]">
                        Get My Free Takeoff &rarr;
                    </a>
                </div>
            </div>

            {/* Dooza Light Warm Header */}
            <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
                    <Link href="/free-takeoff-tool" className="flex items-center gap-2.5 text-[17px] font-bold tracking-tight text-slate-900">
                        <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
                            <rect width="64" height="64" rx="14" fill="#F0FDF9" stroke="#0F766E" strokeWidth="3" />
                            <path d="M19 45 L45 19" stroke="#0F766E" strokeWidth="4.5" strokeLinecap="round" />
                            <path d="M14 50 l10 -10 M40 24 l10 -10" stroke="#14B8A6" strokeWidth="3" strokeLinecap="round" opacity=".7" />
                            <circle cx="19" cy="45" r="5" fill="#0F766E" />
                            <circle cx="45" cy="19" r="5" fill="#0F766E" />
                        </svg>
                        <span className={D}>Dooza Takeoff</span>
                        <span className="hidden rounded-full border border-[#99F6E4] bg-[#F0FDF9] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F766E] sm:inline">100% Free &amp; Local</span>
                    </Link>
                    <nav aria-label="Main" className="hidden items-center gap-6 text-[14px] font-medium text-slate-600 md:flex">
                        <a href="#how" className="hover:text-[#0F766E]">How it works</a>
                        <a href="#us-saas-comparison" className="hover:text-[#0F766E]">Compare SaaS</a>
                        <a href="#done-for-you" className="hover:text-[#0F766E]">Done-For-You</a>
                        <Link href="/takeoff/templates" className="hover:text-[#0F766E]">Excel Templates</Link>
                        <Link href="/book" className="hover:text-[#0F766E]">Book a Call</Link>
                    </nav>
                    <a href={TOOL_URL} data-offer="free-takeoff-nav" className="inline-flex min-h-[40px] items-center rounded-lg bg-[#0F766E] px-4 py-2 text-[14px] font-bold text-white transition hover:bg-[#115E59]">
                        Open a drawing
                    </a>
                </div>
            </header>

            {/* Dooza Warm Cream + Emerald-Teal Hero */}
            <section className="border-b border-slate-200 bg-[#FAF9F6]" style={{ backgroundImage: 'linear-gradient(to right, rgba(15,118,110,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,118,110,0.04) 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
                <div className="mx-auto max-w-6xl px-4 pb-12 pt-12 sm:px-6 sm:pt-16">
                    <div className="grid items-center gap-10 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                            <p className="inline-flex items-center gap-2 rounded-full border border-[#99F6E4] bg-[#F0FDF9] px-3 py-1 text-[12.5px] font-bold text-[#0F766E]">
                                $0 US Alternative to STACK, Togal.AI, Kreo, Beam AI &amp; Autodesk Takeoff
                            </p>
                            <h1 className={`mt-4 text-4xl font-extrabold leading-[1.06] tracking-tight text-slate-900 sm:text-5xl ${D}`}>
                                Measure any PDF drawing. <span className="text-[#0F766E]">Upload nothing.</span>
                            </h1>
                            <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-slate-600">
                                Measure lengths and areas, auto-count symbols, compare revisions, and export to Excel or Bluebeam. Dooza Takeoff runs free in your browser — skip $3,000–$10,000+/yr SaaS seats, or hand us your plans for a $0 free first done-for-you takeoff in 10 hours (open 24/7).
                            </p>
                            <div className="mt-7 flex flex-wrap items-center gap-4">
                                <a href={TOOL_URL} data-offer="free-takeoff-hero-launch" className="inline-flex min-h-[48px] items-center rounded-lg bg-[#0F766E] px-6 py-3 text-[15px] font-bold text-white shadow-sm transition hover:bg-[#115E59]">
                                    Open a drawing (Free App) &rarr;
                                </a>
                                <a href="#done-for-you" data-offer="free-takeoff-hero-dfy" className="inline-flex min-h-[48px] items-center rounded-lg border border-slate-900 bg-white px-5 py-3 text-[15px] font-semibold text-slate-900 transition hover:border-[#0F766E] hover:text-[#0F766E]">
                                    Or We Count It Free (10h)
                                </a>
                            </div>
                        </div>

                        {/* Interactive-style Launch Card — Dooza White + Teal */}
                        <div className="lg:col-span-5">
                            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
                                <div className="rounded-xl border-2 border-dashed border-[#14B8A6]/60 bg-[#F0FDF9]/70 p-6 text-center">
                                    <svg className="mx-auto text-[#0F766E]" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                                        <path d="M14 3v5h5" />
                                        <path d="M12 11v6M9.5 14.5 12 17l2.5-2.5" />
                                    </svg>
                                    <strong className={`mt-3 block text-lg font-bold text-slate-900 ${D}`}>Launch the free browser app</strong>
                                    <p className="mt-1.5 text-[14px] leading-relaxed text-slate-600">
                                        PDFs, CAD drawings (DXF), scans, photos, and screenshots. Runs locally at <span className="font-semibold text-[#0F766E]">takeoff.dooza.ai</span>.
                                    </p>
                                    <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                                        <a href={TOOL_URL} data-offer="free-takeoff-card-launch" className="inline-flex min-h-[44px] items-center rounded-lg bg-[#0F766E] px-5 py-2.5 text-[14px] font-bold text-white transition hover:bg-[#115E59]">
                                            Choose a file in App
                                        </a>
                                        <a href="#done-for-you" className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-[14px] font-semibold text-slate-900 transition hover:border-[#0F766E] hover:text-[#0F766E]">
                                            Send Plan to Team
                                        </a>
                                    </div>
                                </div>
                                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-slate-600">
                                    <span>No account</span>
                                    <span>Nothing uploaded</span>
                                    <span>Excel .xlsx export</span>
                                    <Link href="/book" className="font-semibold text-[#0F766E] underline hover:text-[#134E4A]">Book a call</Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Dimension Flow Line — Dooza Teal */}
                    <div className="mt-10">
                        <svg className="h-16 w-full" viewBox="0 0 1280 120" preserveAspectRatio="none" aria-hidden="true">
                            <path d="M0 96 C 180 96, 260 30, 420 30 S 640 78, 760 60" fill="none" stroke="#14B8A6" strokeWidth="2" opacity=".5" />
                            <path d="M760 60 L 1240 60" fill="none" stroke="#0F766E" strokeWidth="2" />
                            <path d="M760 48 L 760 72 M1240 48 L 1240 72 M752 68 L 768 52 M1232 68 L 1248 52" stroke="#0F766E" strokeWidth="2" />
                            <rect x="958" y="44" width="84" height="32" rx="6" fill="#F0FDF9" stroke="#99F6E4" />
                            <text x="1000" y="66" textAnchor="middle" fill="#0F766E" fontFamily="sans-serif" fontSize="16" fontWeight="700">24&apos;-6&quot;</text>
                        </svg>
                    </div>

                    {/* 3-Column Proof Bar */}
                    <div className="mt-6 grid gap-6 border-t border-slate-200 pt-6 text-[14px] text-slate-600 sm:grid-cols-3">
                        <div>
                            <b className="block text-[15px] font-bold text-slate-900">Free, with no limits</b>
                            No account, no seat fees, no file caps. Skip $3,500/yr cloud SaaS.
                        </div>
                        <div>
                            <b className="block text-[15px] font-bold text-slate-900">Your drawings stay with you</b>
                            Everything runs in your browser at takeoff.dooza.ai. Nothing uploaded.
                        </div>
                        <div>
                            <b className="block text-[15px] font-bold text-slate-900">Done-For-You when you&apos;re slammed</b>
                            Upload 1 commercial plan below — we count it $0 free in 10 hours (open 24/7).
                        </div>
                    </div>
                </div>
            </section>

            {/* Done-For-You Lead Engine Section */}
            <section id="done-for-you" className="border-b border-slate-200 bg-[#F0FDF9]">
                <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:items-start">
                    <div className="lg:col-span-6">
                        <p className="text-[12px] font-bold uppercase tracking-wider text-[#0F766E]">
                            Skip $10,000+/yr Beam AI Contracts &amp; Late-Night Counting
                        </p>
                        <h2 className={`mt-2 text-3xl font-extrabold leading-tight text-slate-900 ${D}`}>
                            Too Busy to Count 100-Page Plans? Let Us Count Your First Job Free.
                        </h2>
                        <p className="mt-3 text-[16px] leading-relaxed text-slate-700">
                            When 4 commercial bids are due the same week, hand us the PDFs. Our commercial takeoff team — trusted by <strong>Empire Plastering Corp</strong> and <strong>Apollo Electrotech</strong> — returns your finished count in 10 hours, 24/7 (including nights, weekends, and holidays).
                        </p>
                        <ul className="mt-5 space-y-2.5 text-[15px] text-slate-800">
                            <li><strong>1. Color-marked blueprint PDFs</strong> — check every count in 5 minutes.</li>
                            <li><strong>2. Clean Excel count sheet</strong> — ready for your own labor &amp; material prices.</li>
                            <li><strong>3. 1-page Missing-Detail &amp; RFI List</strong> — plan changes flagged before you bid.</li>
                            <li><strong>4. No annual contract</strong> — first live job $0 free (no card), then $499/mo flat up to 10 jobs/mo with a 100% refund + $100 penalty guarantee.</li>
                        </ul>
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <Link href="/takeoff" className="inline-flex min-h-[44px] items-center rounded-lg bg-[#0F766E] px-5 py-2.5 text-[14px] font-bold text-white hover:bg-[#115E59]">
                                US Takeoff Desk &rarr;
                            </Link>
                            <Link href="/takeoff/au" className="inline-flex min-h-[44px] items-center rounded-lg border border-[#0F766E] bg-white px-4 py-2.5 text-[14px] font-semibold text-[#0F766E] hover:bg-[#F0FDF9]">
                                AU Takeoff Desk &rarr;
                            </Link>
                            <Link href="/book" className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-900 bg-white px-4 py-2.5 text-[14px] font-semibold text-slate-900 hover:border-[#0F766E] hover:text-[#0F766E]">
                                Book a 15-Min Call
                            </Link>
                        </div>
                    </div>
                    <div className="lg:col-span-6">
                        <TakeoffForm trade="electrical" />
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section id="how" className="bg-white">
                <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
                    <h2 className={`text-2xl font-extrabold text-slate-900 sm:text-3xl ${D}`}>How the free PDF takeoff app works</h2>
                    <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {STEPS.map(([title, desc]) => (
                            <div key={title} className="rounded-xl border border-slate-200 bg-[#FAF9F6] p-5">
                                <h3 className={`text-[17px] font-bold text-slate-900 ${D}`}>{title}</h3>
                                <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* US Cloud Takeoff SaaS Comparison Table */}
            <section id="us-saas-comparison" className="border-y border-slate-200 bg-[#FAF9F6]">
                <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
                    <h2 className={`text-2xl font-extrabold text-slate-900 sm:text-3xl ${D}`}>
                        Dooza vs. Major US Cloud Takeoff SaaS Tools
                    </h2>
                    <p className="mt-2 max-w-[68ch] text-[15.5px] leading-relaxed text-slate-600">
                        How Dooza&apos;s free browser app and no-contract done-for-you takeoff service stack up against the five major cloud takeoff platforms US contractors pay for:
                    </p>
                    <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
                        <table className="w-full min-w-[680px] border-collapse text-left text-[14px]">
                            <thead>
                                <tr className="border-b border-slate-200 bg-[#134E4A] text-white">
                                    <th className="px-4 py-3.5 font-bold">Platform</th>
                                    <th className="px-4 py-3.5 font-bold">Typical Cost</th>
                                    <th className="px-4 py-3.5 font-bold">Model</th>
                                    <th className="px-4 py-3.5 font-bold">Best For</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                                {SAAS_COMPARISON.map(([name, cost, model, bestFor], i) => (
                                    <tr key={name} className={i < 2 ? 'bg-[#F0FDF9] font-medium text-slate-900' : 'bg-white text-slate-700'}>
                                        <td className="px-4 py-3.5 font-bold text-slate-900">{name}</td>
                                        <td className="px-4 py-3.5">{cost}</td>
                                        <td className="px-4 py-3.5">{model}</td>
                                        <td className="px-4 py-3.5">{bestFor}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="mt-2.5 text-[12.5px] text-slate-500">
                        Competitor figures reflect typical US contractor annual pricing ranges; check each vendor for current seat quotes.
                    </p>
                </div>
            </section>

            {/* FAQ */}
            <section id="faq" className="bg-white">
                <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
                    <h2 className={`text-2xl font-extrabold text-slate-900 sm:text-3xl ${D}`}>Questions</h2>
                    <div className="mt-6 space-y-6">
                        {FAQ.map(([q, a]) => (
                            <div key={q} className="border-b border-slate-200 pb-5 last:border-b-0">
                                <h3 className={`text-lg font-bold text-slate-900 ${D}`}>{q}</h3>
                                <p className="mt-2 text-[15.5px] leading-relaxed text-slate-600">{a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Dooza Deep Teal Closing CTA */}
            <section className="bg-[#134E4A] text-white">
                <div className="mx-auto max-w-5xl px-4 py-14 text-center sm:px-6">
                    <h2 className={`text-3xl font-extrabold text-white ${D}`}>
                        Ready to measure a drawing — or hand it off?
                    </h2>
                    <p className="mx-auto mt-3 max-w-[54ch] text-[16px] text-[#CCFBF1]">
                        Open your blueprint PDF free at takeoff.dooza.ai, or upload 1 commercial plan and get your first live done-for-you takeoff $0 free in 10 hours (open 24/7).
                    </p>
                    <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                        <a href={TOOL_URL} className="inline-flex min-h-[48px] items-center rounded-lg bg-[#5EEAD4] px-6 py-3 text-[15px] font-bold text-[#134E4A] transition hover:bg-[#99F6E4]">
                            Open a drawing (Free App) &rarr;
                        </a>
                        <a href="#done-for-you" className="inline-flex min-h-[48px] items-center rounded-lg border border-[#5EEAD4]/50 bg-white/10 px-6 py-3 text-[15px] font-semibold text-white transition hover:border-[#5EEAD4] hover:bg-white/20">
                            Upload 1 Plan Free (Done-For-You)
                        </a>
                    </div>
                    <p className="mt-6 text-[13px] text-[#99F6E4]">
                        Done-for-you desks:{' '}
                        <Link href="/takeoff" className="underline hover:text-white">US CSI ($499/mo)</Link>
                        {' · '}
                        <Link href="/takeoff/au" className="underline hover:text-white">Australia ANZSMM ($499/mo)</Link>
                        {' · '}
                        <Link href="/takeoff/uk" className="underline hover:text-white">UK NRM2 (£399/mo)</Link>
                        {' · '}
                        <Link href="/takeoff/templates" className="underline hover:text-white">Free Excel BoQ Templates</Link>
                    </p>
                </div>
            </section>
        </main>
    );
}
