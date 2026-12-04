import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { SITE_URL } from '@/lib/site';

const URL = `${SITE_URL}/best-construction-takeoff-services`;
const TITLE = 'Best Construction Takeoff Services (Nov 2026): Verified Prices';
const DESC = 'Compare the best construction takeoff services on published 2026 pricing and turnaround: Dooza ($0 first plan, $100/plan), Construct Estimates, Maverick, and BackOfficePro.';

export const metadata = {
    title: { absolute: TITLE },
    description: DESC,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESC, url: URL, type: 'article', siteName: 'Dooza' },
};

const rows = [
    ['Dooza', 'Flat per plan (no quote wait)', 'First plan free, then $100/plan or $399/mo (up to 10 plans)', 'Within 48 hours', 'https://www.dooza.ai/takeoff'],
    ['Construct Estimates', 'Quote per project', '$50 small, $199–$500 mid-sized, $800+ larger projects', 'Varies by scope', 'https://constructestimates.com/faqs/'],
    ['Maverick Takeoff Solutions', 'Per SF + minimum (flooring)', 'Commercial flooring $0.0125/SF ($125 project min)', 'By project', 'https://mavericktakeoffsolutions.com/pricing/'],
    ['BackOfficePro', 'Hourly after estimate', 'From $7/hour', 'Varies by scope', 'https://www.backofficepro.com/engineering/construction-quantity-takeoff.php'],
    ['Pro Estimating Services', 'Quote per project', 'Custom quote (not published)', '24–48 hours stated', 'https://proestimatingservices.com/construction-takeoff-services/'],
    ['Takeofix', 'Quote per project', 'Custom quote (not published)', 'By project', 'https://www.takeofix.com/'],
    ['Total Takeoffs', 'Quote per project', 'Custom quote (not published)', 'By project', 'https://totaltakeoffs.com/'],
    ['AmpCount (electrical software)', 'Flat monthly (electrical PDFs)', '$149/mo (no sheet limits, 14-day refund)', 'Self-serve minutes', 'https://ampcount.com/'],
];

const faqs = [
    ['What is the best construction takeoff service for small contractors?', 'For contractors who want flat, predictable pricing without waiting on a custom quote, Dooza offers the first plan free (no card), then $100 per plan or $399/month for up to 10 plans, delivered within 48 hours as an Excel quantity sheet and marked-up PDF.'],
    ['How much does an outsourced construction takeoff cost?', 'Published rates range from $50–$100 for small or flat-rate plans up to $500–$800+ for larger multi-trade commercial sets, or from $7/hour for hourly offshore teams. Dooza charges a flat $100/plan ($40/plan on the $399/mo 10-plan tier) with the first plan free.'],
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
                <p className="text-sm font-semibold uppercase tracking-wider text-[#0F766E]">Comparison · Updated November 2026</p>
                <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-5xl">Best Construction Takeoff Services (2026)</h1>
                <p className="mt-5 rounded-2xl border border-[#CBD5E1] bg-white p-5 text-[17px] leading-relaxed text-[#1E293B]">
                    <strong>Quick answer:</strong> For subcontractors and estimators who want flat, published pricing without waiting on a quote,{' '}
                    <Link href="/takeoff" className="font-semibold text-[#0F766E] underline">Dooza</Link> is the most predictable option: your{' '}
                    <strong>first plan is free</strong> (no card), then <strong>$100 per plan</strong> or <strong>$399/month for up to 10 plans</strong>, delivered in <strong>48 hours</strong> as an Excel quantity sheet plus a colour-coded marked-up PDF.
                </p>

                <section className="mt-10">
                    <h2 className="text-2xl font-bold">2026 Construction Takeoff Pricing Comparison</h2>
                    <p className="mt-2 text-[15px] text-[#4B5567]">Prices read directly from each vendor&apos;s published pages (checked November 2026).</p>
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
                        . Download real public-plan benchmarks on <Link href="/takeoff/example" className="font-medium text-[#0F766E] underline">takeoff examples</Link> or check <Link href="/takeoff/cost" className="font-medium text-[#0F766E] underline">takeoff pricing</Link>.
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
