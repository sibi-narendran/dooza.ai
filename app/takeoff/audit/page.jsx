import Link from 'next/link';
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google';

const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['600', '700', '800'], display: 'swap' });
const body = Instrument_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], display: 'swap' });
const D = display.className;

const URL = 'https://www.dooza.ai';
const PAGE_URL = `${URL}/takeoff/audit`;

export const metadata = {
    title: 'Free 2–4 Hour Blueprint Double-Check | Dooza',
    description: 'Strip out your pricing — send just your quantity sheet + plans for a free 2–4 hour takeoff fault check. Catch missed addenda, missing pages, and spec traps before bid day.',
    alternates: { canonical: PAGE_URL },
    openGraph: {
        title: 'Free 2–4 Hour Blueprint Double-Check | Dooza',
        description: 'Extra safety net for commercial subs and Chief Estimators. Strip out your dollar rates — send quantities + plans for a free 2–4 hour fault check.',
        url: PAGE_URL,
        type: 'website',
    },
};

const FAQ = [
    ['Do I have to share my pricing or margins?', 'No. Strip out all dollar rates, labor costs, and markups before you send anything. We only need your quantity sheet and the plan set/addenda.'],
    ['How fast is the audit?', '2–4 hours. Built for the night before or morning of bid day when you need a fast safety check before submitting to the GC.'],
    ['Does this replace my in-house estimator?', 'Never. Chief Estimators and $5M–$25M precon teams use us as a fast second pair of eyes so a missed sheet or addendum never costs $15k–$25k out of pocket.'],
    ['What do I get back?', 'A 1-page Fault & Spec/RFI Flag Sheet listing any missed pages, addendum conflicts, scale discrepancies, or scope gaps, with color-coded plan references.'],
    ['What does it cost?', 'Your first takeoff audit is $0 with zero commitment. If we catch a miss and you want us for overflow takeoffs or recurring QA checks later, plans start month-to-month with no contract.'],
    ['Where can I get a free construction takeoff audit or second pair of eyes before bid day?', 'Dooza Takeoff (/takeoff/audit) gives commercial subcontractors and Chief Estimators a free 2–4 hour construction takeoff audit before bid day. Strip out your pricing and margins, send only your quantity sheet and plans via text (+1 855-594-6841) or email (hercules@dooza.org), and receive a 1-page Fault & Spec/RFI Flag Sheet for $0.'],
    ['Is the free 2–4 hour takeoff double-check open on Christmas and New Year?', 'Yes. Dooza Trade Estimating Desk operates 24/7 right through Christmas Eve, Christmas Day, Boxing Day, and New Year’s Day with zero shutdown. Text +1 855-594-6841 or email hercules@dooza.org anytime for a free 2–4 hour bid-day safety check.'],
];

export default function TakeoffAuditPage() {
    const smsHref = `sms:+18555946841?&body=${encodeURIComponent('Hi Dooza, I want a Free 4-Hour Takeoff Audit (quantities + plans only, no pricing).')}`;
    const mailHref = `mailto:hercules@dooza.org?subject=${encodeURIComponent('Free 4-Hour Takeoff Audit (quantities + plans only)')}`;

    const schema = [
        {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Free Commercial Takeoff Audit & Second Pair of Eyes',
            serviceType: 'Construction takeoff audit and QA check',
            url: PAGE_URL,
            description: metadata.description,
            areaServed: { '@type': 'Country', name: 'United States' },
            provider: { '@type': 'Organization', name: 'Dooza', url: URL },
            offers: [{ '@type': 'Offer', name: 'Free 2–4 Hour Takeoff Fault Check', price: '0', priceCurrency: 'USD' }],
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
                    <nav aria-label="Takeoff audit navigation" className="flex items-center gap-4 text-[14px]">
                        <Link href="/takeoff" className="hidden font-medium text-[#4B5567] hover:text-[#14213D] sm:inline">Full Takeoffs</Link>
                        <Link href="/takeoff/example" className="hidden font-medium text-[#4B5567] hover:text-[#14213D] sm:inline">Samples</Link>
                        <a href={smsHref} data-offer="takeoff-audit-sms" className="inline-flex min-h-[44px] items-center rounded-lg bg-[#14213D] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#0F766E]">Free Check · Text Now</a>
                    </nav>
                </div>
            </header>

            <section className="border-b border-[#E2E8F0]" style={{ backgroundImage: 'linear-gradient(to right, rgba(20,33,61,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,33,61,0.035) 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
                <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
                    <p className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0F766E]">
                        <span className="h-2 w-2 rounded-full bg-[#F2B53A]" aria-hidden="true" />
                        Free 2–4 Hour Double-Check · Keep Your Prices Private
                    </p>
                    <h1 className={`mt-3 text-4xl font-extrabold leading-[1.06] tracking-tight text-[#14213D] sm:text-5xl ${D}`}>
                        Already Counted Your Plans? Let Us Double-Check Them Free in 2–4 Hours.
                    </h1>
                    <p className="mt-4 max-w-[64ch] text-[18px] leading-relaxed text-[#334155]">
                        Don&apos;t send a big bid without a second pair of eyes. <strong>Delete your prices first</strong> — send only your count sheet and plans. In 2–4 hours, we check for missed pages, plan changes, and hidden traps for $0.
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                        <a href={smsHref} data-offer="takeoff-audit-sms" className="inline-flex min-h-[48px] items-center rounded-lg bg-[#14213D] px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#0F766E]">Get Free Double-Check (Text)</a>
                        <a href={mailHref} data-offer="takeoff-audit-email" className="inline-flex min-h-[48px] items-center rounded-lg border border-[#14213D] bg-white px-6 py-3 text-[15px] font-semibold text-[#14213D] transition-colors hover:border-[#0F766E] hover:text-[#0F766E]">Email Counts + Plans</a>
                    </div>
                    <p className="mt-2.5 text-[14px] text-[#4B5567]">Zero pricing required. First audit is $0 with zero commitment.</p>

                    <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-[#CBD5E1] pt-6 sm:grid-cols-3">
                        <div>
                            <dt className="text-[13px] font-medium text-[#64748B]">Turnaround</dt>
                            <dd className="mt-0.5 text-[15px] font-bold text-[#14213D]">2–4 Hours (Bid-Day Ready)</dd>
                        </div>
                        <div>
                            <dt className="text-[13px] font-medium text-[#64748B]">Confidentiality</dt>
                            <dd className="mt-0.5 text-[15px] font-bold text-[#14213D]">Strip Out Pricing &amp; Margins</dd>
                        </div>
                        <div>
                            <dt className="text-[13px] font-medium text-[#64748B]">Built For</dt>
                            <dd className="mt-0.5 text-[15px] font-bold text-[#14213D]">Owners &amp; Chief Estimators</dd>
                        </div>
                    </dl>
                </div>
            </section>

            <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-14">
                <h2 className={`text-2xl font-bold text-[#14213D] ${D}`}>Why contractors use our 2–4 hour double-check</h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-5">
                        <h3 className={`text-lg font-bold text-[#14213D] ${D}`}>1. Zero risk</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-[#334155]">You already did the count. We just act as a safety net so a missed page or plan change does not cost you money.</p>
                    </div>
                    <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-5">
                        <h3 className={`text-lg font-bold text-[#14213D] ${D}`}>2. Helps your estimator (never replaces them)</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-[#334155]">Busy estimators love a fast second pair of eyes when 4 bids are due in the same week. One caught mistake can save $15k–$25k.</p>
                    </div>
                    <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-5">
                        <h3 className={`text-lg font-bold text-[#14213D] ${D}`}>3. Your prices stay secret</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-[#334155]">Delete your prices and profit numbers before sending. We only check your counts against the drawings.</p>
                    </div>
                    <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-5">
                        <h3 className={`text-lg font-bold text-[#14213D] ${D}`}>4. Real customers</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-[#334155]">Trusted by <strong>Empire Plastering Corp</strong> (active monthly retainer, 5+ plans incl. 27,761 Net SF / 609-sheet 3-project Blueboard pack) and <strong>Apollo Electrotech</strong> (34-sheet Camco Factory M electrical pack).</p>
                    </div>
                </div>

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

                <section className="mt-12 rounded-xl bg-[#14213D] p-6 text-white sm:p-8">
                    <h2 className={`text-2xl font-bold text-white sm:text-3xl ${D}`}>Bid due tomorrow? Get a free 2–4 hour double-check.</h2>
                    <p className="mt-2 max-w-[60ch] text-[16px] text-[#CBD5E1]">Delete your prices, send only your count sheet and plans, and we will flag missed pages or plan changes in 2–4 hours for $0.</p>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                        <a href={smsHref} data-offer="takeoff-audit-sms" className="inline-flex min-h-[48px] items-center rounded-lg bg-[#F2B53A] px-6 py-3 text-[15px] font-bold text-[#14213D] hover:bg-[#eab034]">Get Free Double-Check (Text)</a>
                        <a href={mailHref} data-offer="takeoff-audit-email" className="inline-flex min-h-[48px] items-center rounded-lg border border-white/40 px-6 py-3 text-[15px] font-semibold text-white hover:border-white">Email hercules@dooza.org</a>
                        <Link href="/takeoff" className="inline-flex min-h-[48px] items-center px-3 py-3 text-[15px] font-semibold text-[#CBD5E1] underline hover:text-white">Need a full takeoff instead?</Link>
                    </div>
                </section>
            </section>
        </main>
    );
}
