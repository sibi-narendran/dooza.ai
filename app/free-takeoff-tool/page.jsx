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
    title: 'Free PDF Takeoff Tool | Alternative to STACK, Togal & Beam AI | Dooza',
    description: 'Free browser PDF takeoff tool for US contractors. Skip $1,500–$10,000+/yr SaaS like STACK, Togal.AI, Kreo, Beam AI & Autodesk Takeoff. Count it yourself for $0 or upload 1 plan for a free done-for-you takeoff.',
    alternates: { canonical: PAGE_URL },
    openGraph: {
        title: 'Free PDF Takeoff Tool | Alternative to STACK, Togal & Beam AI | Dooza',
        description: 'Open your blueprint PDF in your browser, set the scale, measure lengths and areas, count items, and export to Excel — 100% free. Or upload 1 plan and let our team count it free in 48h.',
        url: PAGE_URL,
        type: 'website',
    },
};

const SAAS_COMPARISON = [
    ['Dooza Free Browser Tool', '$0 forever (no card)', 'Browser DIY (scale, Magic Fill, auto-count, Excel/PDF)', 'US contractors wanting fast self-serve takeoffs without annual seat fees'],
    ['Dooza Done-For-You', 'First old job $0; pay per job or month-to-month', 'Done-for-you 24–48h counts + color-marked PDFs + Excel + RFI flags', 'Commercial subs who want finished counts without a $10k+/yr contract'],
    ['STACK', '~$3,500/user/yr', 'Cloud takeoff SaaS', '#1 cloud takeoff SaaS for US contractors with annual seat budgets'],
    ['Togal.AI', '~$3,000/yr', 'AI auto-takeoff SaaS', 'Estimating teams paying for automated AI area and wall detection'],
    ['Kreo', '~$1,500–$3,000/yr', 'AI auto-takeoff SaaS', 'Contractors looking for cloud AI takeoff software'],
    ['Beam AI', '~$10,000+/yr', 'AI + QA done-for-you SaaS', 'Closest direct competitor to Dooza\u2019s done-for-you model (annual contract)'],
    ['Autodesk Takeoff / ProEst', 'Enterprise custom pricing', 'Enterprise cloud suites', 'Large general contractors standardized on enterprise construction suites'],
];

const FAQ = [
    ['Is this PDF takeoff tool really free?', 'Yes. Open your blueprint PDF at takeoff.dooza.ai, set the scale, measure lengths and areas, count items, and export your numbers to Excel for $0. No download and no credit card.'],
    ['How does Dooza compare to STACK, Togal.AI, Kreo, Beam AI, and Autodesk Takeoff?', 'STACK (~$3,500/user/yr), Togal.AI (~$3,000/yr), Kreo (~$1,500–$3,000/yr), and Autodesk Takeoff / ProEst (enterprise) lock you into annual software seats. Dooza gives you a $0 browser PDF takeoff tool when you want to count yourself, and a month-to-month done-for-you service (first old job free) as a flexible alternative to Beam AI (~$10k+/yr).'],
    ['What trades can use this free online construction takeoff tool?', 'Electrical, Drywall & Plastering, Roofing, Painting & Flooring, Concrete & Masonry, Plumbing, and General Contractors.'],
    ['What if I have a huge 100-page plan set and no time to count it myself?', 'Upload your plan right in the form on this page (or at dooza.ai/takeoff). Our commercial takeoff team counts your blueprints in 24–48 hours and sends back color-marked plans, a clean Excel sheet, and a 1-page list of missing details. Your first old job test is free.'],
    ['Are my blueprint PDFs kept private?', 'Yes. Your plans stay private in your browser when using the free tool, and any plans you upload for our done-for-you service are used only for your takeoff and deleted on request.'],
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
        <main className={`min-h-screen bg-white text-[#14213D] ${body.className}`}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-sm">
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
                    <Link href="/takeoff" className={`text-lg font-bold tracking-tight text-[#14213D] ${D}`}>Dooza Takeoff</Link>
                    <nav aria-label="Free takeoff tool navigation" className="flex items-center gap-4 text-[14px]">
                        <Link href="/takeoff" className="hidden font-medium text-[#4B5567] hover:text-[#14213D] sm:inline">Done-For-You Counts</Link>
                        <Link href="/book" className="hidden font-medium text-[#4B5567] hover:text-[#14213D] sm:inline">Book a Call</Link>
                        <a href="#done-for-you" className="hidden rounded-lg border border-[#14213D] px-3 py-2 font-semibold text-[#14213D] hover:border-[#0F766E] hover:text-[#0F766E] md:inline-flex">Free Done-For-You Plan</a>
                        <a href={TOOL_URL} className="inline-flex min-h-[44px] items-center rounded-lg bg-[#0F766E] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#14213D]">Open Free Tool →</a>
                    </nav>
                </div>
            </header>

            <section className="border-b border-[#E2E8F0]" style={{ backgroundImage: 'linear-gradient(to right, rgba(20,33,61,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,33,61,0.035) 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
                <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
                    <p className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0F766E]">
                        <span className="h-2 w-2 rounded-full bg-[#F2B53A]" aria-hidden="true" />
                        $0 US Alternative to STACK, Togal.AI, Kreo, Beam AI &amp; Autodesk Takeoff
                    </p>
                    <h1 className={`mt-3 text-4xl font-extrabold leading-[1.06] tracking-tight text-[#14213D] sm:text-5xl ${D}`}>
                        Free PDF Takeoff Tool in Your Browser. Skip $3,000–$10,000/yr Takeoff SaaS.
                    </h1>
                    <p className="mt-4 max-w-[66ch] text-[18px] leading-relaxed text-[#334155]">
                        Built for US contractors tired of paying annual seat fees for STACK, Togal.AI, Kreo, Beam AI, or Autodesk Takeoff. Count plans yourself for <strong>$0</strong> at <strong>takeoff.dooza.ai</strong> — or upload 1 plan below and let our commercial team do the entire takeoff for you free in 48 hours.
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                        <a href={TOOL_URL} data-offer="free-takeoff-tool-launch" className="inline-flex min-h-[48px] items-center rounded-lg bg-[#0F766E] px-6 py-3 text-[15px] font-bold text-white transition-colors hover:bg-[#14213D]">Launch Free PDF Takeoff Tool →</a>
                        <a href="#done-for-you" data-offer="free-tool-jump-dfy" className="inline-flex min-h-[48px] items-center rounded-lg bg-[#14213D] px-6 py-3 text-[15px] font-bold text-white transition-colors hover:bg-[#0F766E]">Upload 1 Plan — We Count It Free (48h)</a>
                        <Link href="/book" className="inline-flex min-h-[48px] items-center rounded-lg border border-[#14213D] bg-white px-5 py-3 text-[15px] font-semibold text-[#14213D] transition-colors hover:border-[#0F766E] hover:text-[#0F766E]">Book a 15-Min Call</Link>
                    </div>
                    <p className="mt-2.5 text-[14px] text-[#4B5567]">No signup, no credit card, no annual contract. Works on Mac, Windows, and tablets.</p>

                    <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-[#CBD5E1] pt-6 sm:grid-cols-3">
                        <div>
                            <dt className="text-[13px] font-medium text-[#64748B]">DIY Browser Tool</dt>
                            <dd className="mt-0.5 text-[15px] font-bold text-[#14213D]">$0 Forever at takeoff.dooza.ai</dd>
                        </div>
                        <div>
                            <dt className="text-[13px] font-medium text-[#64748B]">Done-For-You Service</dt>
                            <dd className="mt-0.5 text-[15px] font-bold text-[#14213D]">First Plan Free · 24–48h Delivery</dd>
                        </div>
                        <div>
                            <dt className="text-[13px] font-medium text-[#64748B]">Exports</dt>
                            <dd className="mt-0.5 text-[15px] font-bold text-[#14213D]">Color-Marked PDF + Excel/CSV</dd>
                        </div>
                    </dl>
                </div>
            </section>

            <section id="done-for-you" className="border-b border-[#E2E8F0] bg-[#ECFDF5]/60">
                <div className="mx-auto grid max-w-5xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:items-start">
                    <div className="lg:col-span-6">
                        <p className="text-[12px] font-bold uppercase tracking-wider text-[#0F766E]">Don&apos;t Want to Click Blueprints Until 10 PM?</p>
                        <h2 className={`mt-1 text-3xl font-extrabold leading-tight text-[#14213D] ${D}`}>
                            Hand Us the Plans — Get Your First Done-For-You Takeoff Free
                        </h2>
                        <p className="mt-3 text-[16px] leading-relaxed text-[#334155]">
                            Skip the $10,000+/yr Beam AI contract and skip counting 100-page commercial plan sets yourself. Our commercial takeoff team — trusted by <strong>Empire Plastering Corp</strong> and <strong>Apollo Electrotech</strong> — returns your finished count in 24–48 hours.
                        </p>
                        <ul className="mt-4 space-y-2.5 text-[15px] text-[#14213D]">
                            <li><strong>1. Color-marked blueprint PDFs</strong> — check every count in 5 minutes.</li>
                            <li><strong>2. Clean Excel count sheet</strong> — ready for your own labor &amp; material prices.</li>
                            <li><strong>3. 1-page Missing-Detail &amp; RFI List</strong> — plan changes flagged before you bid.</li>
                            <li><strong>4. No annual contract</strong> — test us free on 1 old job, then pay per job or month-to-month.</li>
                        </ul>
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <Link href="/takeoff" className="inline-flex min-h-[44px] items-center rounded-lg border border-[#14213D] bg-white px-4 py-2 text-[14px] font-semibold text-[#14213D] hover:border-[#0F766E] hover:text-[#0F766E]">See Done-For-You Pricing &amp; Samples →</Link>
                            <Link href="/book" className="inline-flex min-h-[44px] items-center px-3 py-2 text-[14px] font-semibold text-[#0F766E] underline hover:text-[#14213D]">Or Book a 15-Min Walkthrough →</Link>
                        </div>
                    </div>
                    <div className="lg:col-span-6">
                        <TakeoffForm trade="electrical" />
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-14">
                <h2 className={`text-2xl font-bold text-[#14213D] ${D}`}>Why US contractors switch from expensive cloud takeoff SaaS</h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-5">
                        <h3 className={`text-lg font-bold text-[#14213D] ${D}`}>1. 100% private (no upload, no signup)</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-[#334155]">Open PDF plans, scans, images, or DXF files right in your browser. Your drawings never leave your computer and even work offline once loaded.</p>
                    </div>
                    <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-5">
                        <h3 className={`text-lg font-bold text-[#14213D] ${D}`}>2. Fast scale &amp; one-click measuring</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-[#334155]">Auto-read the drawing scale or set it from any known wall. Measure lengths, areas (with one-click Magic Fill), perimeters, volumes, and angles in seconds.</p>
                    </div>
                    <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-5">
                        <h3 className={`text-lg font-bold text-[#14213D] ${D}`}>3. Auto-count symbols &amp; compare revisions</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-[#334155]">Click one symbol to auto-count every match on the page, or lay two drawing versions on top of each other to spot changes fast.</p>
                    </div>
                    <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-5">
                        <h3 className={`text-lg font-bold text-[#14213D] ${D}`}>4. One-click Excel &amp; PDF markup export</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-[#334155]">Export your counts straight to Excel or CSV, or save your color markups back into the PDF so they open cleanly in any PDF viewer.</p>
                    </div>
                </div>

                <section className="mt-12" aria-labelledby="us-saas-comparison">
                    <h2 id="us-saas-comparison" className={`text-2xl font-bold text-[#14213D] ${D}`}>
                        Dooza vs. Major US Cloud Takeoff SaaS Tools
                    </h2>
                    <p className="mt-2 max-w-[68ch] text-[15px] leading-relaxed text-[#334155]">
                        How Dooza&apos;s free browser tool and no-contract done-for-you takeoff service stack up against the five major cloud takeoff platforms US contractors pay for:
                    </p>
                    <div className="mt-5 overflow-x-auto rounded-xl border border-[#CBD5E1]">
                        <table className="w-full min-w-[680px] border-collapse text-left text-[14px]">
                            <thead>
                                <tr className="border-b border-[#CBD5E1] bg-[#F8FAFC] text-[#14213D]">
                                    <th className="px-4 py-3 font-bold">Platform</th>
                                    <th className="px-4 py-3 font-bold">Typical Cost</th>
                                    <th className="px-4 py-3 font-bold">Model</th>
                                    <th className="px-4 py-3 font-bold">Best For</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0]">
                                {SAAS_COMPARISON.map(([name, cost, model, bestFor], i) => (
                                    <tr key={name} className={i < 2 ? 'bg-[#ECFDF5]/60 font-medium text-[#14213D]' : 'bg-white text-[#334155]'}>
                                        <td className="px-4 py-3 font-bold text-[#14213D]">{name}</td>
                                        <td className="px-4 py-3">{cost}</td>
                                        <td className="px-4 py-3">{model}</td>
                                        <td className="px-4 py-3">{bestFor}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="mt-2 text-[12px] text-[#64748B]">
                        Competitor figures reflect typical US contractor annual pricing ranges; check each vendor for current seat quotes.
                    </p>
                </section>

                <section className="mt-12 max-w-[72ch]">
                    <h2 className={`text-2xl font-bold text-[#14213D] ${D}`}>Questions</h2>
                    <div className="mt-5 space-y-6">
                        {FAQ.map(([q, a]) => (
                            <div key={q} className="border-b border-[#E2E8F0] pb-5 last:border-b-0">
                                <h3 className={`text-lg font-bold text-[#14213D] ${D}`}>{q}</h3>
                                <p className="mt-2 text-[16px] leading-relaxed text-[#334155]">{a}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </section>
        </main>
    );
}
