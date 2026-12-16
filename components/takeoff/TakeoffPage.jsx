import Link from 'next/link';
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google';
import { TAKEOFF_PAGES, TAKEOFF_PRICE } from '@/lib/takeoffPages';
import TakeoffQuoteCalculator from './TakeoffQuoteCalculator';

const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['600', '700', '800'], display: 'swap' });
const body = Instrument_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], display: 'swap' });
const D = display.className;

const URL = 'https://www.dooza.ai';
const ck = <span aria-hidden="true" className="mt-0.5 text-[#0F766E] font-bold">✓</span>;

const SPECIMENS = {
    roofing: {
        label: 'Leon County 2025 Roof · Sheet R-2.0',
        img: '/takeoff/sample-roofing-takeoff-annex.jpg',
        alt: 'Sample roofing takeoff: Annex 1 roof plan with measured planes marked in colour',
        pdf: '/takeoff/sample-roofing-takeoff-markup.pdf',
        xlsx: '/takeoff/sample-roofing-takeoff.xlsx',
        rows: [
            ['Roof planes measured', '7 planes (6,535 SF sloped)'],
            ['Squares (incl. 10% waste)', '65.4 sq (71.9 sq w/ waste)'],
            ['Linear trim & edges', 'Ridge 39 LF · Eaves 78 LF · Rakes 155.5 LF'],
        ],
    },
    drywall: {
        label: 'Highline College Bldg 23 · Sheet A3.01',
        img: '/takeoff/sample-drywall-takeoff.jpg',
        alt: 'Sample drywall takeoff: Level 3 floor plan with A1 partitions in blue and F4 furring in green',
        pdf: '/takeoff/sample-drywall-takeoff-markup.pdf',
        xlsx: '/takeoff/sample-drywall-takeoff.xlsx',
        rows: [
            ['A1 partitions (5/8" Type X)', '521.8 LF · 13,650 SF board'],
            ['F4 exterior furring', '144.2 LF · 1,886 SF board'],
            ['Sheets & framing', '357 sheets (4x12) · 699 studs · 1,332 LF track'],
        ],
    },
};

const AU_EQUIV = {
    drywall: '/takeoff/au/gyprock-ceilings',
    roofing: '/takeoff/au/colorbond-roofing',
    concrete: '/takeoff/au/concrete-formwork',
    electrical: '/takeoff/au/electrical',
    plumbing: '/takeoff/au/plumbing-hydraulics',
    framing: '/takeoff/au/carpentry-framing',
    painting: '/takeoff/au/painting-finishes',
    flooring: '/takeoff/au/flooring-tiling',
    masonry: '/takeoff/au/brickwork-masonry',
    sitework: '/takeoff/au/earthworks-civil',
};

const UK_EQUIV = {
    drywall: '/takeoff/uk/drywall',
    roofing: '/takeoff/uk/roofing',
    concrete: '/takeoff/uk/concrete-groundworks',
    electrical: '/takeoff/uk/electrical',
    plumbing: '/takeoff/uk/plumbing-mechanical',
    framing: '/takeoff/uk/carpentry-joinery',
    painting: '/takeoff/uk/painting-decorating',
    flooring: '/takeoff/uk/flooring',
    masonry: '/takeoff/uk/brickwork-masonry',
    sitework: '/takeoff/uk/groundworks-civils',
};

export function takeoffMetadata(key) {
    const p = TAKEOFF_PAGES[key];
    const auPath = AU_EQUIV[key];
    const ukPath = UK_EQUIV[key];
    const languages = { 'en-US': `${URL}${p.path}`, 'x-default': `${URL}${p.path}` };
    if (auPath) languages['en-AU'] = `${URL}${auPath}`;
    if (ukPath) languages['en-GB'] = `${URL}${ukPath}`;
    const alternates = (auPath || ukPath)
        ? { canonical: `${URL}${p.path}`, languages }
        : { canonical: `${URL}${p.path}` };
    return { title: p.title, description: p.description, alternates, openGraph: { title: p.title, description: p.description, url: `${URL}${p.path}`, type: 'website' } };
}

export default function TakeoffPage({ pageKey }) {
    const p = TAKEOFF_PAGES[pageKey];
    const spec = p.trade === 'roofing' ? SPECIMENS.roofing : SPECIMENS.drywall;
    const smsHref = `sms:+18555946841?&body=${encodeURIComponent(`Hi Dooza, I want to claim my free first ${p.trade} takeoff.`)}`;
    const mailHref = `mailto:hercules@dooza.org?subject=${encodeURIComponent(`Free First Takeoff — ${p.trade} plan set`)}`;
    const schema = [
        { '@context': 'https://schema.org', '@type': 'Service', name: p.h1.replace(/\. First Plan Free\./, ''), serviceType: 'Construction quantity takeoff', url: `${URL}${p.path}`, description: p.description, areaServed: { '@type': 'Country', name: 'United States' },
            provider: { '@type': 'Organization', name: 'Dooza', url: URL },
            offers: [{ '@type': 'Offer', name: 'First Live Takeoff Completely Free ($0 Upfront, 10h Turnaround)', price: '0', priceCurrency: 'USD' }, { '@type': 'Offer', name: 'Dedicated Trade Estimating Desk (24/7 Zero Breaks, 10h Turnaround, Up to 10 Jobs/Mo)', price: '499', priceCurrency: 'USD' }] },
        { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ];
    const others = Object.entries(TAKEOFF_PAGES).filter(([k]) => k !== pageKey);

    return (
        <main className={`min-h-screen bg-white text-[#14213D] ${body.className}`}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-sm">
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
                    <Link href="/takeoff" className={`text-lg font-bold tracking-tight text-[#14213D] ${D}`}>Dooza Takeoff</Link>
                    <nav aria-label="Takeoff navigation" className="flex items-center gap-4 text-[14px]">
                        <Link href="/free-takeoff-tool" className="hidden font-semibold text-[#0F766E] hover:text-[#14213D] sm:inline">Free PDF Tool</Link>
                        <Link href="/takeoff/audit" className="hidden font-semibold text-[#0F766E] hover:text-[#14213D] sm:inline">Free Double-Check</Link>
                        <Link href="/takeoff/example" className="hidden font-medium text-[#4B5567] hover:text-[#14213D] sm:inline">Sample takeoffs</Link>
                        <Link href="/takeoff/cost" className="hidden font-medium text-[#4B5567] hover:text-[#14213D] sm:inline">Pricing</Link>
                        <Link href="/permits" className="hidden font-medium text-[#4B5567] hover:text-[#14213D] sm:inline">Permits</Link>
                        <a href={smsHref} data-offer="takeoff-sms" data-source={`${pageKey}-nav`} className="inline-flex min-h-[44px] items-center rounded-lg bg-[#14213D] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#0F766E]">Free Test · Text Now</a>
                    </nav>
                </div>
            </header>

            <section className="relative overflow-hidden border-b border-[#E2E8F0]" style={{ backgroundImage: 'linear-gradient(to right, rgba(20,33,61,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,33,61,0.035) 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
                <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
                    <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                        <div className="lg:col-span-6">
                            <p className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0F766E]">
                                <span className="h-2 w-2 rounded-full bg-[#F2B53A]" aria-hidden="true" />
                                Trusted by Empire Plastering Corp &amp; Apollo Electrotech
                            </p>
                            <h1 className={`mt-3 text-4xl font-extrabold leading-[1.06] tracking-tight text-[#14213D] sm:text-5xl ${D}`}>{p.h1}</h1>
                            <p className="mt-4 max-w-[54ch] text-[18px] leading-relaxed text-[#334155]">{p.lead}</p>

                            <div className="mt-6 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4">
                                <p className="text-[13px] font-bold uppercase tracking-wide text-[#0F766E]">Your First Takeoff Is Completely Free ($0 · 10 Hours)</p>
                                <ul className="mt-2 space-y-1 text-[15px] text-[#14213D]">
                                    <li>✓ <strong>Any job</strong> — live bid or past job</li>
                                    <li>✓ <strong>Back in 10 hours</strong> — marked plans + Excel count + missing items</li>
                                    <li>✓ <strong>$0</strong> — no card, no contract</li>
                                </ul>
                                <div className="mt-4 flex flex-wrap items-center gap-3">
                                    <a href={smsHref} data-offer="takeoff-sms" data-source={pageKey} className="inline-flex min-h-[48px] items-center rounded-lg bg-[#14213D] px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#0F766E]">Get First Takeoff Free (Text)</a>
                                    <a href={mailHref} data-offer="takeoff-email" data-source={pageKey} className="inline-flex min-h-[48px] items-center rounded-lg border border-[#14213D] bg-white px-6 py-3 text-[15px] font-semibold text-[#14213D] transition-colors hover:border-[#0F766E] hover:text-[#0F766E]">Email Your First Plan</a>
                                </div>
                                <p className="mt-2.5 text-[13px] text-[#475569]">
                                    Email: <a href={mailHref} className="font-semibold text-[#14213D] underline hover:text-[#0F766E]">hercules@dooza.org</a> · Text: <a href={smsHref} className="font-semibold text-[#14213D] underline hover:text-[#0F766E]">+1 (855) 594-6841</a>
                                </p>
                            </div>

                            <dl className="mt-7 grid grid-cols-1 gap-4 border-t border-[#CBD5E1] pt-6 sm:grid-cols-3">
                                <div>
                                    <dt className="text-[13px] font-medium text-[#64748B]">What You Get</dt>
                                    <dd className="mt-0.5 text-[15px] font-bold text-[#14213D]">Marked Plans + Excel + Notes</dd>
                                </div>
                                <div>
                                    <dt className="text-[13px] font-medium text-[#64748B]">Turnaround</dt>
                                    <dd className="mt-0.5 text-[15px] font-bold text-[#14213D]">10 Hours</dd>
                                </div>
                                <div>
                                    <dt className="text-[13px] font-medium text-[#64748B]">Your Prices</dt>
                                    <dd className="mt-0.5 text-[15px] font-bold text-[#14213D]">We count · You price</dd>
                                </div>
                            </dl>
                        </div>

                        <aside className="lg:col-span-6">
                            <div className="overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-sm">
                                <div className="flex items-center justify-between gap-2 bg-[#14213D] px-4 py-2.5 text-[13px] text-white">
                                    <span className="truncate font-semibold">{spec.label}</span>
                                    <span className="shrink-0 rounded bg-[#F2B53A] px-2 py-0.5 text-[11px] font-bold text-[#14213D]">SAMPLE OUTPUT</span>
                                </div>
                                <a href={spec.img} className="block bg-white">
                                    <img src={spec.img} alt={spec.alt} width="1600" height="1067" className="h-auto max-h-[300px] w-full object-cover object-top" />
                                </a>
                                <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
                                    <p className="text-[12px] font-semibold text-[#4B5567]">Quantity sheet preview (.xlsx)</p>
                                    <div className="mt-2 divide-y divide-[#E2E8F0] text-[13px] tabular-nums">
                                        {spec.rows.map(([k, v]) => (
                                            <div key={k} className="flex items-baseline justify-between gap-3 py-1.5">
                                                <span className="text-[#4B5567]">{k}</span>
                                                <span className="text-right font-semibold text-[#14213D]">{v}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-[#E2E8F0] pt-2.5 text-[13px] font-semibold text-[#0F766E]">
                                        <a href={spec.pdf} className="underline hover:text-[#14213D]">Download Marked-Up PDF</a>
                                        <a href={spec.xlsx} className="underline hover:text-[#14213D]">Download Excel (.xlsx)</a>
                                        <Link href="/takeoff/templates" className="underline hover:text-[#14213D]">Free CSI BoQ Templates</Link>
                                        <Link href="/takeoff/example" className="underline hover:text-[#14213D]">All samples</Link>
                                    </div>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            <section aria-label="Free Takeoff Audit service" className="border-b border-[#CBD5E1] bg-[#ECFDF5]">
                <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 py-6 sm:flex-row sm:items-center sm:px-6">
                    <div>
                        <p className="text-[12px] font-bold uppercase tracking-wider text-[#0F766E]">Separate Service · 2–4 Hour Turnaround</p>
                        <h2 className={`mt-0.5 text-xl font-bold text-[#14213D] ${D}`}>Already counted your plans? Get a Free 2–4 Hour Double-Check.</h2>
                        <p className="mt-1 max-w-[68ch] text-[14px] text-[#334155]">
                            Remove your prices first — send only your count sheet and plans. In 2–4 hours, we double-check for missed pages, plan changes, and hidden traps before you send your bid.
                        </p>
                    </div>
                    <Link href="/takeoff/audit" className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg bg-[#0F766E] px-5 py-2.5 text-[14px] font-bold text-white transition-colors hover:bg-[#14213D]">
                        Free Double-Check →
                    </Link>
                </div>
            </section>

            <section aria-label="Verified commercial subcontractor customers" className="border-b border-[#E2E8F0] bg-white">
                <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h2 className={`text-2xl font-bold text-[#14213D] ${D}`}>Real customers we count for</h2>
                        <span className="text-[13px] font-semibold text-[#0F766E]">Paid commercial jobs</span>
                    </div>
                    <div className="mt-5 grid gap-5 md:grid-cols-2">
                        <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-5">
                            <div className="flex items-center justify-between gap-2">
                                <h3 className={`text-lg font-bold text-[#14213D] ${D}`}>Empire Plastering Corp</h3>
                                <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[12px] font-semibold text-[#0F766E]">Drywall &amp; Plastering · Monthly Client</span>
                            </div>
                            <p className="mt-2 text-[15px] leading-relaxed text-[#334155]">
                                Massachusetts drywall and plastering company on our monthly plan. We have counted 5+ jobs for them, including a 3-building job totaling <strong>27,761 sq ft / 609 boards</strong> plus 14-page commercial plans.
                            </p>
                            <p className="mt-2 text-[13px] font-medium text-[#4B5567]">Sent: Color-marked blueprint PDFs + Excel count sheets + missing-detail notes.</p>
                        </div>
                        <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-5">
                            <div className="flex items-center justify-between gap-2">
                                <h3 className={`text-lg font-bold text-[#14213D] ${D}`}>Apollo Electrotech</h3>
                                <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[12px] font-semibold text-[#0F766E]">Electrical · Paid Client</span>
                            </div>
                            <p className="mt-2 text-[15px] leading-relaxed text-[#334155]">
                                Commercial electrical and lighting contractor. We counted their full <strong>34-page Camco Factory M</strong> job (electrical, lighting, and security) with an 8-tab Excel sheet and color-marked plans.
                            </p>
                            <p className="mt-2 text-[13px] font-medium text-[#4B5567]">Sent: 8-tab Excel count sheet + color-marked blueprint PDF + missing-detail notes.</p>
                        </div>
                    </div>
                </div>
            </section>

            <TakeoffQuoteCalculator defaultTrade={p.trade} />

            <section aria-label="How Dooza Takeoff works" className="border-b border-[#D5E0DC] bg-[#EEF3F1]">
                <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
                    <div className="grid gap-8 sm:grid-cols-3 sm:divide-x sm:divide-[#CBD5E1]">
                        <div className="sm:pr-6">
                            <p className={`text-lg font-bold text-[#14213D] ${D}`}>1. Send any plan set ($0)</p>
                            <p className="mt-1.5 text-[15px] leading-relaxed text-[#334155]">Text +1 (855) 594-6841 or email hercules@dooza.org any job — a live bid or an old set of plans. Completely free, no card, no contract.</p>
                        </div>
                        <div className="sm:px-6">
                            <p className={`text-lg font-bold text-[#14213D] ${D}`}>2. We count &amp; check for traps</p>
                            <p className="mt-1.5 text-[15px] leading-relaxed text-[#334155]">We mark up your plans in color, build a clean Excel count sheet, and write a 1-page list of any missing details or plan changes.</p>
                        </div>
                        <div className="sm:pl-6">
                            <p className={`text-lg font-bold text-[#14213D] ${D}`}>3. Check in 5 min &amp; add prices</p>
                            <p className="mt-1.5 text-[15px] leading-relaxed text-[#334155]">Compare our numbers to yours in 10 hours. Add your own prices and use us whenever you get busy.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
                <section className="border-b border-[#E2E8F0] pb-10">
                    <h2 className={`text-2xl font-bold text-[#14213D] ${D}`}>What you get in every takeoff</h2>
                    <ul className="mt-5 grid gap-3 text-[16px] text-[#334155] sm:grid-cols-2">
                        {p.bullets.map((d) => <li key={d} className="flex items-start gap-2.5">{ck}<span>{d}</span></li>)}
                    </ul>
                </section>

                {p.trade === 'drywall' && (
                    <section className="mt-12 border-b border-[#E2E8F0] pb-12">
                        <h2 className={`text-2xl font-bold text-[#14213D] ${D}`}>Sample drywall takeoff</h2>
                        <p className="mt-3 max-w-[70ch] text-[16px] leading-relaxed text-[#334155]">A real takeoff from a public plan set: Highline College Building 23 tenant improvement, Level 3 (sheet A3.01, design development set, 1/8&quot; = 1&apos;-0&quot;). Blue = new A1 partitions, green = F4 exterior furring.</p>
                        <a href="/takeoff/sample-drywall-takeoff.jpg" className="mt-5 block overflow-hidden rounded-xl border border-[#CBD5E1] bg-white"><img src="/takeoff/sample-drywall-takeoff.jpg" alt="Sample drywall takeoff: marked-up Level 3 floor plan with partitions in blue and furring in green" width="1600" height="1428" loading="lazy" className="h-auto w-full" /></a>
                        <ul className="mt-4 grid gap-2 text-[15px] text-[#334155] sm:grid-cols-2">
                            <li>A1 partitions: 522 LF, 5/8&quot; Type X both sides, 13&apos;-1&quot; to deck (assumed) = 13,650 SF board</li>
                            <li>F4 exterior furring: 144 LF = 1,886 SF board (total 15,536 SF)</li>
                            <li>About 357 sheets of 4x12 incl. 10% waste, 699 studs, 1,332 LF track</li>
                            <li>Openings not deducted (noted on the sheet)</li>
                        </ul>
                        <p className="mt-4 flex flex-wrap gap-5 text-[15px] font-semibold text-[#0F766E]">
                            <a href="/takeoff/sample-drywall-takeoff-markup.pdf" className="underline">Download marked-up plan (PDF)</a>
                            <a href="/takeoff/sample-drywall-takeoff.xlsx" className="underline">Download quantity sheet (Excel)</a>
                        </p>
                        <p className="mt-2 text-[13px] text-[#64748B]">Sample. Not an accuracy claim. Check any takeoff against your bid set before pricing.</p>
                    </section>
                )}

                {p.trade === 'roofing' && (
                    <section className="mt-12 border-b border-[#E2E8F0] pb-12">
                        <h2 className={`text-2xl font-bold text-[#14213D] ${D}`}>Sample roofing takeoff</h2>
                        <p className="mt-3 max-w-[70ch] text-[16px] leading-relaxed text-[#334155]">A real takeoff from a public bid set: Leon County (TX) 2025 Roof Improvements, construction drawings dated 2025-09-30, sheets R-2.0 (Annex 1) and R-2.2 (Probation), 1/4&quot; = 1&apos;-0&quot;. Each colour is one measured roof plane.</p>
                        <div className="mt-5 grid gap-4 sm:grid-cols-2">
                            <a href="/takeoff/sample-roofing-takeoff-annex.jpg" className="block overflow-hidden rounded-xl border border-[#CBD5E1] bg-white"><img src="/takeoff/sample-roofing-takeoff-annex.jpg" alt="Sample roofing takeoff: Annex 1 roof plan with three low-slope planes and a lower standing-seam roof marked in colour" width="1600" height="1067" loading="lazy" className="h-auto w-full" /></a>
                            <a href="/takeoff/sample-roofing-takeoff-probation.jpg" className="block overflow-hidden rounded-xl border border-[#CBD5E1] bg-white"><img src="/takeoff/sample-roofing-takeoff-probation.jpg" alt="Sample roofing takeoff: Probation building roof plan with a 1:12 plane in green and a 3:12 plane in purple" width="1600" height="1067" loading="lazy" className="h-auto w-full" /></a>
                        </div>
                        <ul className="mt-4 grid gap-2 text-[15px] text-[#334155] sm:grid-cols-2">
                            <li>7 roof planes: 6,503 SF plan, 6,535 SF sloped = 65.4 squares (71.9 with 10% waste)</li>
                            <li>Probation: ridge 39 LF, eaves 78 LF, rakes 155.5 LF (sloped), wall panel top closures 232 LF</li>
                            <li>Annex 1: perimeter edge and sealant 256 LF, lower-roof flashing 85 LF; 6 vents, 2 curbs, 1 pipe penetration</li>
                            <li>Slopes not printed on the sheet are marked &quot;assumed&quot; on the plan and in the Excel</li>
                        </ul>
                        <p className="mt-4 flex flex-wrap gap-5 text-[15px] font-semibold text-[#0F766E]">
                            <a href="/takeoff/sample-roofing-takeoff-markup.pdf" className="underline">Download marked-up plan (PDF)</a>
                            <a href="/takeoff/sample-roofing-takeoff.xlsx" className="underline">Download quantity sheet (Excel)</a>
                        </p>
                        <p className="mt-2 text-[13px] text-[#64748B]">Sample. Not an accuracy claim. Check any takeoff against your bid set before pricing.</p>
                    </section>
                )}

                <div className="mt-12 space-y-10 max-w-[72ch]">
                    {p.sections.map(([h, t]) => (
                        <section key={h}>
                            <h2 className={`text-2xl font-bold text-[#14213D] ${D}`}>{h}</h2>
                            <p className="mt-3 text-[16px] leading-relaxed text-[#334155]">{t}</p>
                        </section>
                    ))}
                </div>

                {(p.tables || (p.table ? [p.table] : [])).map((t) => (
                    <section key={t.h} className="mt-14">
                        <h2 className={`text-2xl font-bold text-[#14213D] ${D}`}>{t.h}</h2>
                        <p className="mt-3 max-w-[70ch] text-[16px] leading-relaxed text-[#334155]">{t.intro}</p>
                        <div className="mt-4 overflow-x-auto rounded-xl border border-[#CBD5E1] bg-white">
                            <table className="w-full min-w-[640px] text-left text-[15px] tabular-nums">
                                <thead><tr className="border-b border-[#CBD5E1] bg-[#EEF3F1]">{t.head.map((c) => <th key={c} className="p-3.5 font-semibold text-[#14213D]">{c}</th>)}</tr></thead>
                                <tbody>{t.rows.map((r, i) => <tr key={r[0]} className={i < t.rows.length - 1 ? 'border-b border-[#E2E8F0]' : 'font-semibold bg-[#F8FAFC]'}>{r.map((c, j) => <td key={j} className={`p-3.5 align-top ${j === 0 ? 'font-semibold text-[#14213D]' : 'text-[#334155]'}`}>{c}</td>)}</tr>)}</tbody>
                            </table>
                        </div>
                        <p className="mt-2 text-[14px] text-[#64748B]">{t.sourcesLabel || 'Sources'}: {t.sources.map(([n, u], i) => <span key={u}>{i ? ', ' : ''}<a href={u} rel={u.startsWith('/') ? undefined : 'nofollow noopener'} className="underline">{n}</a></span>)}</p>
                    </section>
                ))}

                <section className="mt-14">
                    <h2 className={`text-2xl font-bold text-[#14213D] ${D}`}>How it works and what it costs</h2>
                    <div className="mt-4 overflow-hidden rounded-xl border border-[#CBD5E1] bg-white">
                        <table className="w-full text-left text-[16px] tabular-nums"><tbody>
                            {TAKEOFF_PRICE.map(([a, b], i) => <tr key={a} className={i < TAKEOFF_PRICE.length - 1 ? 'border-b border-[#E2E8F0]' : ''}><td className="p-4 text-[#334155]">{a}</td><td className="p-4 font-bold text-[#14213D]">{b}</td></tr>)}
                        </tbody></table>
                    </div>
                </section>

                <section className="mt-14 max-w-[72ch]">
                    <h2 className={`text-2xl font-bold text-[#14213D] ${D}`}>Questions</h2>
                    <div className="mt-5 space-y-6">
                        {p.faq.map(([q, a]) => (
                            <div key={q} className="border-b border-[#E2E8F0] pb-5 last:border-b-0">
                                <h3 className={`text-lg font-bold text-[#14213D] ${D}`}>{q}</h3>
                                <p className="mt-2 text-[16px] leading-relaxed text-[#334155]">{a}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mt-14 rounded-xl bg-[#14213D] p-6 text-white sm:p-8">
                    <h2 className={`text-2xl font-bold text-white sm:text-3xl ${D}`}>Your first takeoff is completely free</h2>
                    <p className="mt-2 max-w-[60ch] text-[16px] text-[#CBD5E1]">Send us any set of plans — live bid or past job. In 10 hours, we send back the color-marked plans, Excel count sheet, and a list of anything missing — completely free.</p>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                        <a href={smsHref} data-offer="takeoff-sms" data-source={`${pageKey}-footer`} className="inline-flex min-h-[48px] items-center rounded-lg bg-[#F2B53A] px-6 py-3 text-[15px] font-bold text-[#14213D] hover:bg-[#eab034]">Try Free Test (Text)</a>
                        <a href={mailHref} data-offer="takeoff-email" data-source={`${pageKey}-footer`} className="inline-flex min-h-[48px] items-center rounded-lg border border-white/40 px-6 py-3 text-[15px] font-semibold text-white hover:border-white">Email hercules@dooza.org</a>
                    </div>
                    <p className="mt-6 border-t border-white/15 pt-4 text-[14px] text-[#CBD5E1]">Trades: {others.map(([k, o], i) => <span key={k}>{i ? ', ' : ''}<Link href={o.path} className="underline hover:text-white">{o.h1.replace(/\. First Plan Free\./, '')}</Link></span>)}</p>
                    <p className="mt-2 text-[14px] text-[#CBD5E1]">Free Tools: <Link href="/free-takeoff-tool" className="underline hover:text-white">Free PDF Takeoff Tool (Browser)</Link>, <Link href="/takeoff/templates" className="underline hover:text-white">Free CSI BoQ Templates (.xlsx)</Link>, <Link href="/takeoff/audit" className="underline hover:text-white">Free 2–4h Blueprint Double-Check</Link> · Permitting: <Link href="/permits" className="underline hover:text-white">Construction Permitting Desk (First Permit Free)</Link>, <Link href="/permitflow-alternatives" className="underline hover:text-white">PermitFlow Alternatives</Link>, <Link href="/best-construction-takeoff-services" className="underline hover:text-white">Compare Construction Takeoff Services</Link></p>
                </section>

                <p className="mt-6 text-[13px] text-[#64748B]">Comparing DIY tools by trade before outsourcing? <a href="https://getninja.us/construction-takeoff-software" target="_blank" rel="noopener noreferrer" className="underline text-[#14213D]">GetNinja&apos;s construction takeoff software guide</a> compares Bluebeam, PlanSwift, On-Screen Takeoff, STACK, Togal.AI, and Kreo alongside when to hire an estimator.</p>

                <footer className="mt-12 text-[13px] text-[#64748B]">
                    Dooza is a brand of Adam Laboratory Inc., 1111b S Governors Ave Ste 34259, Dover, DE 19904. <a href="mailto:hercules@dooza.org" className="underline">hercules@dooza.org</a>, <Link href="/privacy" className="underline">Privacy</Link>, <Link href="/terms" className="underline">Terms</Link>.
                </footer>
            </section>
        </main>
    );
}
