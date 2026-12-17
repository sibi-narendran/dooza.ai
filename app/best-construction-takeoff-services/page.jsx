import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { SITE_URL } from '@/lib/site';

const URL = `${SITE_URL}/best-construction-takeoff-services`;
const TITLE = 'Best Construction Takeoff Services (Dec 2026)';
const DESC = 'Compare construction takeoff services on 2026 pricing & speed: Dooza ($0 1st plan in 10h, $499/mo flat), Construct Estimates, Maverick & BackOfficePro.';

export const metadata = {
    title: { absolute: TITLE },
    description: DESC,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESC, url: URL, type: 'article', siteName: 'Dooza' },
};

const rows = [
    ['Dooza', 'Flat monthly (no contract, no quote wait)', '1st live plan $0 free, then $499/mo flat (up to 10 jobs/mo, ~$50/job)', '10 hours (24/7)', 'https://www.dooza.ai/takeoff'],
    ['Construct Estimates', 'Quote per project', '$50 small, $199–$500 mid-sized, $800+ larger projects', 'Varies by scope', 'https://constructestimates.com/faqs/'],
    ['Maverick Takeoff Solutions', 'Per SF + minimum (flooring)', 'Commercial flooring $0.0125/SF ($125 project min)', 'By project', 'https://mavericktakeoffsolutions.com/pricing/'],
    ['BackOfficePro', 'Hourly after estimate', 'From $7/hour', 'Varies by scope', 'https://www.backofficepro.com/engineering/construction-quantity-takeoff.php'],
    ['Pro Estimating Services', 'Quote per project', 'Custom quote (not published)', '24–48 hours stated', 'https://proestimatingservices.com/construction-takeoff-services/'],
    ['Takeofix', 'Quote per project', 'Custom quote (not published)', 'By project', 'https://www.takeofix.com/'],
    ['Total Takeoffs', 'Quote per project', 'Custom quote (not published)', 'By project', 'https://totaltakeoffs.com/'],
    ['AmpCount (electrical software)', 'Flat monthly (electrical PDFs)', '$149/mo (no sheet limits, 14-day refund)', 'Self-serve minutes', 'https://ampcount.com/'],
];

const faqs = [
    ['What is the best construction takeoff service for small contractors?', 'For contractors who want flat, predictable pricing without waiting on a custom quote, Dooza offers the first live plan $0 free (no card), then $499/month flat for up to 10 jobs/month (~$50/job), delivered in 10 hours (24/7) as an Excel quantity sheet and marked-up PDF, backed by a 100% refund + $100 accuracy penalty guarantee.'],
    ['How much does an outsourced construction takeoff cost?', 'Published rates range from $50–$200 for small single-trade plans up to $500–$800+ for larger multi-trade commercial sets, or from $7/hour for hourly offshore teams. Dooza charges a flat $499/month for up to 10 jobs/month (~$50/job; £399/mo in the UK) with the first live plan $0 free and zero annual contract.'],
    ['What deliverables should a construction takeoff include?', 'An editable Excel quantity workbook grouped by trade/sheet plus a colour-coded marked-up PDF plan showing every measured area, length, and assumption so your estimator can spot-check numbers before bidding.'],
];

const schemas = [
    {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Best Construction Takeoff Services (2026)',
        itemListElement: rows.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: r[0], url: r[4] })),
    },
    {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
];

export default function BestConstructionTakeoffServicesPage() {
    return (
        <div className="min-h-screen bg-[#F7F5F0] text-[#14213D]">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />
            <Navbar />
            <main className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#0F766E]">Comparison · Updated December 2026</p>
                <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-5xl">Best Construction Takeoff Services (2026)</h1>
                <p className="mt-5 rounded-2xl border border-[#CBD5E1] bg-white p-5 text-[17px] leading-relaxed text-[#1E293B]">
                    <strong>Quick answer:</strong> For subcontractors and estimators who want flat, published pricing without waiting on a quote,{' '}
                    <Link href="/takeoff" className="font-semibold text-[#0F766E] underline">Dooza</Link> is the most predictable option: your{' '}
                    <strong>first live plan is $0 free</strong> (no card), then <strong>$499/month flat for up to 10 jobs/month (~$50/job)</strong>, delivered in <strong>10 hours (24/7)</strong> as an unlocked Excel quantity sheet plus a colour-coded marked-up PDF, backed by a <strong>100% refund + $100 accuracy penalty guarantee</strong>.
                </p>

                <section className="mt-10">
                    <h2 className="text-2xl font-bold">2026 Construction Takeoff Pricing Comparison</h2>
                    <p className="mt-2 text-[15px] text-[#4B5567]">Prices read directly from each vendor&apos;s published pages (Dooza updated December 2026; third-party rates checked November 2026).</p>
                    <div className="mt-4 overflow-x-auto rounded-2xl border border-[#CBD5E1] bg-white">
                        <table className="w-full min-w-[680px] text-left text-[15px]">
                            <thead>
                                <tr className="border-b border-[#CBD5E1] bg-slate-50">
                                    <th className="p-3 font-semibold">Service</th>
                                    <th className="p-3 font-semibold">Billing model</th>
                                    <th className="p-3 font-semibold">Published price</th>
                                    <th className="p-3 font-semibold">Turnaround</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map(([name, model, price, turn, href], i) => (
                                    <tr key={name} className={i < rows.length - 1 ? 'border-b border-[#E2E8F0]' : ''}>
                                        <td className="p-3 font-semibold">
                                            {href.startsWith('https://www.dooza.ai') ? (
                                                <Link href="/takeoff" className="text-[#0F766E] underline">{name}</Link>
                                            ) : (
                                                <a href={href} target="_blank" rel="noopener noreferrer nofollow" className="underline">{name}</a>
                                            )}
                                        </td>
                                        <td className="p-3">{model}</td>
                                        <td className="p-3">{price}</td>
                                        <td className="p-3">{turn}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section className="mt-10">
                    <h2 className="text-2xl font-bold">Trades Covered by Dooza Takeoff</h2>
                    <p className="mt-2 text-[16px] text-[#334155]">
                        See dedicated takeoff specs and upload your first free plan across 10 trades:{' '}
                        {['drywall', 'roofing', 'concrete', 'painting', 'electrical', 'plumbing', 'framing', 'masonry', 'flooring', 'sitework'].map((t, i) => (
                            <span key={t}>
                                {i > 0 ? ' · ' : ''}
                                <Link href={`/takeoff/${t}`} className="font-medium text-[#0F766E] underline capitalize">{t}</Link>
                            </span>
                        ))}
                        . Download real public-plan benchmarks on <Link href="/takeoff/example" className="font-medium text-[#0F766E] underline">takeoff examples</Link>, grab unlocked regional Excel workbooks on our <Link href="/takeoff/templates" className="font-medium text-[#0F766E] underline">free BoQ templates hub</Link>, or check <Link href="/takeoff/cost" className="font-medium text-[#0F766E] underline">takeoff pricing</Link>. Bidding metric tenders outside the US? Use our <Link href="/takeoff/au" className="font-medium text-[#0F766E] underline">Australia ANZSMM desk</Link> ($499/mo flat) or <Link href="/takeoff/uk" className="font-medium text-[#0F766E] underline">UK RICS NRM2 desk</Link> (£399/mo flat).
                    </p>
                </section>

                <section className="mt-10">
                    <h2 className="text-2xl font-bold">Industry Research &amp; Sources</h2>
                    <p className="mt-2 text-[15px] text-[#334155]">
                        For broader context on AI and machine learning in construction preconstruction and estimating, see{' '}
                        <a href="https://www.aecplustech.com/blog/how-machine-learning-is-used-in-the-building-industy-today" target="_blank" rel="noopener noreferrer" className="underline">
                            AEC+Tech&apos;s overview of machine learning in the building industry
                        </a>,{' '}
                        <a href="https://rankite.com/blog/best-ai-construction-takeoff-software" target="_blank" rel="noopener noreferrer" className="underline">
                            Rankite&apos;s 2026 AI construction takeoff software comparison
                        </a>, and{' '}
                        <a href="https://ampcount.com/construction-takeoff-software" target="_blank" rel="noopener noreferrer" className="underline">
                            AmpCount&apos;s 14-tool construction takeoff software guide
                        </a>, and{' '}
                        <a href="https://konstruction.ca/construction-takeoff-toronto" target="_blank" rel="noopener noreferrer" className="underline">
                            Konstruction Group&apos;s commercial construction takeoff overview
                        </a>.
                    </p>
                </section>

                <section className="mt-10">
                    <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
                    {faqs.map(([q, a]) => (
                        <div key={q} className="mt-4">
                            <h3 className="text-lg font-semibold">{q}</h3>
                            <p className="mt-1 text-[16px] text-[#334155]">{a}</p>
                        </div>
                    ))}
                </section>
            </main>
            <Footer />
        </div>
    );
}
