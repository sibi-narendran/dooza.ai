import Link from 'next/link';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import { SITE_URL } from '@/lib/site';
import { AU_TAKEOFF_PAGES, AU_TAKEOFF_PRICE_ROWS } from '@/lib/auTakeoffPages';

const sans = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['500', '600', '700'], display: 'swap' });

export function auTakeoffMetadata(slug) {
    const p = AU_TAKEOFF_PAGES[slug];
    const url = `${SITE_URL}${p.path}`;
    const usUrl = `${SITE_URL}${p.usPath}`;
    const ogImg = `${SITE_URL}${p.sampleImg.replace('.webp', '.png')}`;
    return {
        title: { absolute: p.title },
        description: p.description,
        alternates: {
            canonical: url,
            languages: {
                'en-AU': url,
                'en-US': usUrl,
                ...(p.ukPath ? { 'en-GB': `${SITE_URL}${p.ukPath}` } : {}),
                'x-default': usUrl,
            },
        },
        openGraph: {
            title: p.title,
            description: p.description,
            url,
            siteName: 'Dooza Trade Estimating Desk',
            type: 'website',
            images: [{ url: ogImg, width: 1200, height: 800, alt: p.sampleAlt }],
        },
        twitter: {
            card: 'summary_large_image',
            title: p.title,
            description: p.description,
            images: [ogImg],
        },
    };
}

export default function AuTradeTakeoffPage({ slug }) {
    const p = AU_TAKEOFF_PAGES[slug];
    const url = `${SITE_URL}${p.path}`;
    const mailHref = `mailto:hercules@dooza.org?subject=${encodeURIComponent(`AU Free 1st Takeoff — ${p.label}`)}`;
    const others = Object.values(AU_TAKEOFF_PAGES).filter((o) => o.slug !== slug);

    const schemas = [
        {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: `Dooza Trade Estimating Desk — ${p.label} (Australia)`,
            serviceType: `${p.label} construction material takeoff and BOQ`,
            areaServed: { '@type': 'Country', name: 'Australia' },
            url,
            description: p.description,
            provider: {
                '@type': 'Organization',
                name: 'Dooza',
                legalName: 'Adam Laboratory Inc.',
                url: SITE_URL,
                sameAs: [
                    'https://www.linkedin.com/company/dooza-ai',
                    'https://www.youtube.com/@dooza-ai',
                    'https://www.crunchbase.com/organization/dooza',
                ],
                contactPoint: {
                    '@type': 'ContactPoint',
                    contactType: 'Estimating Desk',
                    email: 'hercules@dooza.org',
                    telephone: '+1-855-594-6841',
                    areaServed: 'AU',
                    availableLanguage: ['English'],
                    hoursAvailable: {
                        '@type': 'OpeningHoursSpecification',
                        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
                        opens: '00:00',
                        closes: '23:59',
                        description: 'Open 24/7 including Christmas Eve, Christmas Day, Boxing Day, and New Year',
                    },
                },
                address: {
                    '@type': 'PostalAddress',
                    streetAddress: '131 Continental Dr, Suite 305',
                    addressLocality: 'Newark',
                    addressRegion: 'DE',
                    postalCode: '19713',
                    addressCountry: 'US',
                },
            },
            offers: [
                { '@type': 'Offer', name: 'First Live Takeoff Completely Free ($0 Upfront, 10h Turnaround)', price: '0', priceCurrency: 'AUD' },
                { '@type': 'Offer', name: 'Dedicated Trade Estimating Desk (24/7 Zero Breaks, 10h Turnaround, Up to 10 Jobs/Mo)', price: '499', priceCurrency: 'AUD' },
            ],
        },
        {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: p.faq.map(([q, a]) => ({
                '@type': 'Question',
                name: q,
                acceptedAnswer: { '@type': 'Answer', text: a },
            })),
        },
        {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Dooza', item: SITE_URL },
                { '@type': 'ListItem', position: 2, name: 'AU Trade Estimating Desk', item: `${SITE_URL}/takeoff/au` },
                { '@type': 'ListItem', position: 3, name: p.label, item: url },
            ],
        },
    ];

    return (
        <main className={`min-h-screen bg-white text-[#0F172A] ${sans.className}`}>
            {schemas.map((s, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
            ))}

            {/* Compact Holiday / 24/7 Banner */}
            <div className="bg-[#0F172A] px-4 py-2 text-center text-[13px] font-medium text-slate-100">
                <span className="mr-2 inline-block rounded-full bg-amber-400 px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-[#0F172A]">
                    Open 24/7
                </span>
                No Christmas or New Year shutdown — 10-hour turnaround right through Dec &amp; Jan.
            </div>

            {/* Header */}
            <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
                    <Link href="/takeoff/au" className="flex items-center gap-2 text-[16px] font-extrabold tracking-tight text-[#0F172A]">
                        <span>Dooza Estimating Desk</span>
                        <span className={`rounded bg-teal-50 px-1.5 py-0.5 text-[11px] font-bold text-[#0F766E] ${mono.className}`}>AU</span>
                    </Link>
                    <nav aria-label="AU Takeoff navigation" className="flex items-center gap-4 text-[14px]">
                        <Link href="/takeoff/au" className="hidden font-medium text-slate-600 hover:text-[#0F766E] sm:inline">All AU Trades</Link>
                        <Link href="/takeoff/templates" className="hidden font-medium text-slate-600 hover:text-[#0F766E] sm:inline">ANZSMM Templates</Link>
                        <Link href="/blog/construction-estimating-boq-services-australia-2026" className="hidden font-medium text-slate-600 hover:text-[#0F766E] sm:inline">AU BOQ Guide</Link>
                        <Link href="/takeoff/au#get-started" className="inline-flex min-h-[40px] items-center rounded-full bg-[#0F766E] px-4 py-2 font-bold text-white transition hover:bg-[#115E59]">
                            Free 1st Takeoff ($0)
                        </Link>
                    </nav>
                </div>
            </header>

            {/* Hero */}
            <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
                <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
                    <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-[13px] text-slate-500">
                        <Link href="/takeoff/au" className="hover:text-[#0F766E]">AU Estimating Desk</Link>
                        <span aria-hidden="true">/</span>
                        <span className="font-semibold text-[#0F172A]">{p.label}</span>
                    </nav>

                    <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                        <div className="lg:col-span-7">
                            <p className={`inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-[#0F766E] ${mono.className}`}>
                                {p.standard}
                            </p>
                            <h1 className="mt-3 text-3xl font-extrabold leading-[1.08] tracking-tight text-[#0F172A] sm:text-5xl">
                                {p.h1}
                            </h1>
                            <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-slate-600">
                                {p.lead}
                            </p>

                            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                                <p className={`text-[12px] font-bold uppercase tracking-wider text-[#0F766E] ${mono.className}`}>
                                    Zero-Risk Proof · First Live Tender Completely Free
                                </p>
                                <ul className="mt-2.5 space-y-1.5 text-[15px] text-slate-700">
                                    <li>✓ <strong>$0 upfront</strong> — no credit card, no lock-in contract</li>
                                    <li>✓ <strong>10-hour turnaround 24/7</strong> — colour-coded PDF + unlocked metric Excel BOQ</li>
                                    <li>✓ <strong>100% Refund + $100 Cash Penalty</strong> if you ever catch a missed measurement or scale error</li>
                                </ul>
                                <div className="mt-5 flex flex-wrap items-center gap-3">
                                    <Link
                                        href="/takeoff/au#get-started"
                                        className="inline-flex min-h-[48px] items-center rounded-full bg-[#0F766E] px-6 py-3 text-[15px] font-bold text-white shadow-sm transition hover:bg-[#115E59]"
                                    >
                                        Upload Plans — Free 1st Takeoff →
                                    </Link>
                                    <a
                                        href={mailHref}
                                        className="inline-flex min-h-[48px] items-center rounded-full border border-slate-300 bg-white px-5 py-3 text-[15px] font-semibold text-[#0F172A] transition hover:border-[#0F766E] hover:text-[#0F766E]"
                                    >
                                        Email hercules@dooza.org
                                    </a>
                                </div>
                                <p className="mt-3 text-[13px] text-slate-500">
                                    After your free first job: <strong>$499/mo flat</strong> for up to 10 jobs/month, cancel anytime.
                                </p>
                            </div>
                        </div>

                        <aside className="lg:col-span-5">
                            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                                <div className="flex items-center justify-between gap-2 bg-[#0F172A] px-4 py-2.5 text-[13px] text-white">
                                    <span className="truncate font-semibold">{p.sampleLabel}</span>
                                    <span className={`shrink-0 rounded bg-amber-400 px-2 py-0.5 text-[11px] font-bold text-[#0F172A] ${mono.className}`}>
                                        REAL SAMPLE
                                    </span>
                                </div>
                                <img
                                    src={p.sampleImg}
                                    alt={p.sampleAlt}
                                    width="1200"
                                    height="800"
                                    className="h-auto max-h-[280px] w-full object-cover object-top"
                                />
                                <div className="border-t border-slate-200 bg-slate-50 px-4 py-3.5">
                                    <p className={`text-[12px] font-bold uppercase tracking-wider text-slate-500 ${mono.className}`}>
                                        What You Inspect Inside (.pdf + .xlsx)
                                    </p>
                                    <div className="mt-2 divide-y divide-slate-200 text-[13px]">
                                        {p.sampleRows.map(([k, v]) => (
                                            <div key={k} className="flex items-baseline justify-between gap-3 py-1.5">
                                                <span className="text-slate-600">{k}</span>
                                                <span className="text-right font-semibold text-[#0F172A]">{v}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-2.5 text-[13px] font-bold text-[#0F766E]">
                                        <a href="/takeoff-au/AU_MarkedUp_Takeoff_Sample_WA-10-2026.pdf" className="underline hover:text-[#0F172A]">
                                            Download Marked PDF
                                        </a>
                                        <a href="/takeoff-au/AU_Metric_BoQ_Sample_WA-10-2026.xlsx" className="underline hover:text-[#0F172A]">
                                            Download Metric Excel (.xlsx)
                                        </a>
                                        <a href="/takeoff/templates/AU_ANZSMM_Metric_BoQ_Template_Dooza.xlsx" download className="underline hover:text-[#0F172A]">
                                            Blank ANZSMM Template (.xlsx)
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            {/* Scope Checklist */}
            <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
                <div className="border-b border-slate-200 pb-10">
                    <p className={`text-[12px] font-bold uppercase tracking-widest text-[#0F766E] ${mono.className}`}>
                        Metric Deliverables
                    </p>
                    <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                        What we measure in every {p.label} takeoff
                    </h2>
                    <ul className="mt-6 grid gap-3.5 text-[15px] leading-relaxed text-slate-700 sm:grid-cols-2">
                        {p.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                                <span aria-hidden="true" className="mt-0.5 font-bold text-[#0F766E]">✓</span>
                                <span>{b}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Deep Trade Sections */}
                <div className="mt-12 max-w-[74ch] space-y-10">
                    {p.sections.map(([h, t]) => (
                        <section key={h}>
                            <h2 className="text-2xl font-extrabold tracking-tight text-[#0F172A]">{h}</h2>
                            <p className="mt-3 text-[16px] leading-relaxed text-slate-600">{t}</p>
                        </section>
                    ))}
                </div>

                {/* Transparent Pricing Table */}
                <section className="mt-14">
                    <h2 className="text-2xl font-extrabold tracking-tight text-[#0F172A]">
                        Straight Australian pricing &amp; turnaround
                    </h2>
                    <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                        <table className="w-full text-left text-[15px]">
                            <tbody>
                                {AU_TAKEOFF_PRICE_ROWS.map(([k, v], i) => (
                                    <tr key={k} className={i < AU_TAKEOFF_PRICE_ROWS.length - 1 ? 'border-b border-slate-200' : ''}>
                                        <td className="p-4 text-slate-600">{k}</td>
                                        <td className="p-4 font-bold text-[#0F172A]">{v}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* FAQs */}
                <section className="mt-14 max-w-[74ch]">
                    <h2 className="text-2xl font-extrabold tracking-tight text-[#0F172A]">
                        Frequently Asked Questions
                    </h2>
                    <div className="mt-5 divide-y divide-slate-200 border-y border-slate-200">
                        {p.faq.map(([q, a]) => (
                            <div key={q} className="py-5">
                                <h3 className="text-[16px] font-bold text-[#0F172A]">{q}</h3>
                                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{a}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Bottom CTA + Cross-Links */}
                <section className="mt-14 rounded-2xl bg-[#0F172A] p-6 text-white sm:p-8">
                    <h2 className="text-2xl font-extrabold sm:text-3xl">
                        Test us on your next {p.label} tender — $0 upfront
                    </h2>
                    <p className="mt-2 max-w-[62ch] text-[15px] leading-relaxed text-slate-300">
                        Send your PDF plans or EstimateOne link anytime (nights, weekends, or right through the Christmas shutdown). Get your colour-coded PDF markup and unlocked metric Excel BOQ back in 10 hours.
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                        <Link
                            href="/takeoff/au#get-started"
                            className="inline-flex min-h-[48px] items-center rounded-full bg-amber-400 px-6 py-3 text-[15px] font-extrabold text-[#0F172A] hover:bg-amber-300"
                        >
                            Claim Free 1st Takeoff →
                        </Link>
                        <a
                            href={mailHref}
                            className="inline-flex min-h-[48px] items-center rounded-full border border-white/30 px-5 py-3 text-[15px] font-semibold text-white hover:border-white"
                        >
                            Email hercules@dooza.org
                        </a>
                    </div>
                    <p className="mt-6 border-t border-white/15 pt-4 text-[13px] text-slate-300">
                        Other AU trades:{' '}
                        {others.map((o, i) => (
                            <span key={o.slug}>
                                {i ? ' · ' : ''}
                                <Link href={o.path} className="underline hover:text-white">{o.label}</Link>
                            </span>
                        ))}
                        {' · '}
                        <Link href="/takeoff/au" className="underline hover:text-white">All AU Trades</Link>
                        {' · '}
                        <Link href="/takeoff/templates" className="underline hover:text-white">Free ANZSMM BoQ Templates</Link>
                    </p>
                    <p className="mt-2 text-[13px] text-slate-300">
                        AU Guides:{' '}
                        <Link href="/blog/construction-estimating-boq-services-australia-2026" className="underline hover:text-white">AU BOQ Guide</Link>
                        {' · '}
                        <Link href="/blog/buildxact-vs-costx-vs-outsourced-takeoffs-australia-2026" className="underline hover:text-white">Buildxact vs. CostX</Link>
                        {' · '}
                        <Link href="/blog/buildsoft-cubit-vs-buildxact-vs-outsourced-takeoffs-australia-2026" className="underline hover:text-white">Cubit vs. Buildxact</Link>
                        {' · '}
                        <Link href="/blog/groundplan-vs-buildxact-vs-outsourced-takeoffs-australia-2026" className="underline hover:text-white">Groundplan vs. Buildxact</Link>
                        {' · '}
                        <Link href="/blog/buildxact-alternatives-australia-2026" className="underline hover:text-white">Buildxact Alternatives</Link>
                        {' · '}
                        <Link href="/blog/buildsoft-cubit-alternatives-australia-2026" className="underline hover:text-white">Cubit Alternatives</Link>
                        {' · '}
                        <Link href="/blog/groundplan-alternatives-australia-2026" className="underline hover:text-white">Groundplan Alternatives</Link>
                        {' · '}
                        <Link href="/blog/rib-costx-alternatives-australia-uk-2026" className="underline hover:text-white">RIB CostX Alternatives</Link>
                        {' · '}
                        <Link href="/blog/livecosts-alternatives-uk-australia-2026" className="underline hover:text-white">LiveCosts Alternatives</Link>
                        {' · '}
                        <Link href="/blog/quantity-surveyor-cost-vs-outsourced-estimating-australia-2026" className="underline hover:text-white">QS Cost vs. Desk</Link>
                        {' · '}
                        <Link href={p.usPath} className="underline hover:text-white">US Imperial Version</Link>
                        {p.ukPath && (
                            <>
                                {' · '}
                                <Link href={p.ukPath} className="underline hover:text-white">UK NRM2 Version</Link>
                            </>
                        )}
                    </p>
                </section>

                <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-[13px] text-slate-500">
                    <span>Dooza Trade Estimating Desk · Adam Laboratory Inc. · 131 Continental Dr, Suite 305, Newark, DE 19713</span>
                    <div className="flex flex-wrap gap-5">
                        <a href="mailto:hercules@dooza.org" className="underline hover:text-[#0F172A]">hercules@dooza.org</a>
                        <a href="tel:+18555946841" className="underline hover:text-[#0F172A]">+1 (855) 594-6841</a>
                        <Link href="/privacy" className="underline hover:text-[#0F172A]">Privacy</Link>
                        <Link href="/terms" className="underline hover:text-[#0F172A]">Terms</Link>
                    </div>
                </footer>
            </section>
        </main>
    );
}
