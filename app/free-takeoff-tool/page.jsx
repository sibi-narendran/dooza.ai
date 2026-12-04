import Link from 'next/link';
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google';

const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['600', '700', '800'], display: 'swap' });
const body = Instrument_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], display: 'swap' });
const D = display.className;

const URL = 'https://www.dooza.ai';
const PAGE_URL = `${URL}/free-takeoff-tool`;
const TOOL_URL = 'https://demo.dooza.ai/takeoff/';

export const metadata = {
    title: 'Free PDF Takeoff Tool Online | Free Bluebeam Alternative | Dooza',
    description: 'Measure and count construction blueprints free in your browser — no download, no credit card. A fast, free online construction takeoff tool and Bluebeam alternative.',
    alternates: { canonical: PAGE_URL },
    openGraph: {
        title: 'Free PDF Takeoff Tool Online | Free Bluebeam Alternative | Dooza',
        description: 'Open your blueprint PDF in your browser, set the scale, measure lengths and areas, count items, and export to Excel — 100% free.',
        url: PAGE_URL,
        type: 'website',
    },
};

const FAQ = [
    ['Is this PDF takeoff tool really free?', 'Yes. Open your blueprint PDF in your browser, set the scale, measure lengths and areas, count items, and export your numbers to Excel for $0. No download and no credit card.'],
    ['How is this a free Bluebeam alternative?', 'Bluebeam Revu costs $240–$440+ per user every year and only runs on Windows. Dooza gives you fast, browser-based blueprint measuring and counting for $0 on Mac, Windows, or tablet.'],
    ['What trades can use this free online construction takeoff tool?', 'Electrical, Drywall & Plastering, Roofing, Painting & Flooring, Concrete & Masonry, Plumbing, and General Contractors.'],
    ['What if I have a huge 100-page plan set and no time to count it myself?', 'Send it to our done-for-you team at dooza.ai/takeoff. We count your blueprints in 24–48 hours and send back color-marked plans, a clean Excel sheet, and a 1-page list of missing details. Your first old job test is free.'],
    ['Are my blueprint PDFs kept private?', 'Yes. Your plans stay in your browser and are never shared with anyone.'],
];

export default function FreeTakeoffToolPage() {
    const smsHref = `sms:+18555946841?&body=${encodeURIComponent('Hi Dooza, I tried the free PDF takeoff tool and want a free done-for-you takeoff on 1 plan.')}`;
    const mailHref = `mailto:odysseus@dooza.org?subject=${encodeURIComponent('Free done-for-you takeoff (from free PDF takeoff tool)')}`;

    const schema = [
        {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Dooza Free PDF Takeoff Tool',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web Browser',
            url: PAGE_URL,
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
                        <Link href="/takeoff/audit" className="hidden font-medium text-[#4B5567] hover:text-[#14213D] sm:inline">Free 2–4h Check</Link>
                        <a href={TOOL_URL} className="inline-flex min-h-[44px] items-center rounded-lg bg-[#0F766E] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#14213D]">Open Free Tool →</a>
                    </nav>
                </div>
            </header>

            <section className="border-b border-[#E2E8F0]" style={{ backgroundImage: 'linear-gradient(to right, rgba(20,33,61,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,33,61,0.035) 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
                <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
                    <p className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0F766E]">
                        <span className="h-2 w-2 rounded-full bg-[#F2B53A]" aria-hidden="true" />
                        100% Free Online Construction Takeoff · No Download · No Card
                    </p>
                    <h1 className={`mt-3 text-4xl font-extrabold leading-[1.06] tracking-tight text-[#14213D] sm:text-5xl ${D}`}>
                        Free PDF Takeoff Tool in Your Browser. A Simple, Free Bluebeam Alternative.
                    </h1>
                    <p className="mt-4 max-w-[64ch] text-[18px] leading-relaxed text-[#334155]">
                        Drop in any blueprint PDF, set your scale in 5 seconds, measure walls, roofs, and floors, count fixtures, and export to Excel — all inside your browser for <strong>$0</strong>.
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                        <a href={TOOL_URL} data-offer="free-takeoff-tool-launch" className="inline-flex min-h-[48px] items-center rounded-lg bg-[#0F766E] px-6 py-3 text-[15px] font-bold text-white transition-colors hover:bg-[#14213D]">Launch Free PDF Takeoff Tool →</a>
                        <Link href="/takeoff" className="inline-flex min-h-[48px] items-center rounded-lg border border-[#14213D] bg-white px-6 py-3 text-[15px] font-semibold text-[#14213D] transition-colors hover:border-[#0F766E] hover:text-[#0F766E]">Or Let Us Count It For You (First Plan Free)</Link>
                    </div>
                    <p className="mt-2.5 text-[14px] text-[#4B5567]">No signup, no credit card. Works on Mac, Windows, and tablets — nothing to install.</p>

                    <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-[#CBD5E1] pt-6 sm:grid-cols-3">
                        <div>
                            <dt className="text-[13px] font-medium text-[#64748B]">Price</dt>
                            <dd className="mt-0.5 text-[15px] font-bold text-[#14213D]">$0 Forever · No Card</dd>
                        </div>
                        <div>
                            <dt className="text-[13px] font-medium text-[#64748B]">What You Can Measure</dt>
                            <dd className="mt-0.5 text-[15px] font-bold text-[#14213D]">Lengths, Areas &amp; Item Counts</dd>
                        </div>
                        <div>
                            <dt className="text-[13px] font-medium text-[#64748B]">Export</dt>
                            <dd className="mt-0.5 text-[15px] font-bold text-[#14213D]">Color-Marked PDF + Excel/CSV</dd>
                        </div>
                    </dl>
                </div>
            </section>

            <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-14">
                <h2 className={`text-2xl font-bold text-[#14213D] ${D}`}>Why contractors switch from expensive takeoff software</h2>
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
                        <h3 className={`text-lg font-bold text-[#14213D] ${D}`}>4. One-click Excel &amp; Bluebeam export</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-[#334155]">Export your counts straight to Excel or CSV, or save your color markups back into the PDF so they open right in Bluebeam Revu and Adobe Acrobat.</p>
                    </div>
                </div>

                <section className="mt-12 rounded-2xl border-2 border-[#0F766E] bg-[#ECFDF5] p-6 sm:p-8">
                    <p className="text-[12px] font-bold uppercase tracking-wider text-[#0F766E]">Too Busy to Count 100-Page Plans Yourself?</p>
                    <h2 className={`mt-1 text-2xl font-bold text-[#14213D] sm:text-3xl ${D}`}>Hand Us the Plans — Get Your First Done-For-You Takeoff Free</h2>
                    <p className="mt-2 max-w-[64ch] text-[16px] leading-relaxed text-[#334155]">
                        When 4 bids are due the same week, don&apos;t stay up until 10 PM clicking blueprints. Our commercial takeoff team (trusted by <strong>Empire Plastering Corp</strong> and <strong>Apollo Electrotech</strong>) returns color-marked plans, a clean Excel sheet, and a 1-page list of missing details in 24–48 hours.
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                        <a href={smsHref} data-offer="free-tool-dfy-sms" className="inline-flex min-h-[48px] items-center rounded-lg bg-[#14213D] px-6 py-3 text-[15px] font-bold text-white hover:bg-[#0F766E]">Try Done-For-You Free (Text)</a>
                        <a href={mailHref} data-offer="free-tool-dfy-email" className="inline-flex min-h-[48px] items-center rounded-lg border border-[#14213D] bg-white px-6 py-3 text-[15px] font-semibold text-[#14213D] hover:border-[#0F766E] hover:text-[#0F766E]">Email 1 Plan Free</a>
                        <Link href="/takeoff/audit" className="inline-flex min-h-[48px] items-center px-3 py-3 text-[15px] font-semibold text-[#0F766E] underline hover:text-[#14213D]">Or get a Free 2–4h Double-Check →</Link>
                    </div>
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
