import Link from 'next/link';
import { Barlow_Condensed, DM_Sans } from 'next/font/google';
import { SITE_URL } from '@/lib/site';

const display = Barlow_Condensed({ subsets: ['latin'], weight: ['600', '700', '800'], display: 'swap' });
const body = DM_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], display: 'swap' });

const URL = `${SITE_URL}/takeoff/au`;
const TITLE = 'Australian Construction Takeoff Service (10h) | First Plan Free | Dooza';
const DESC = 'Commercial blueprint takeoffs for Australian subcontractors in 10 hours. Colour-marked PDFs, clean Excel counts, and missing-item notes. Your first takeoff is completely free.';

export const metadata = {
    title: { absolute: TITLE },
    description: DESC,
    alternates: { canonical: URL },
    openGraph: {
        title: TITLE,
        description: DESC,
        url: URL,
        siteName: 'Dooza',
        type: 'website',
        images: [{ url: `${SITE_URL}/logo.png`, width: 512, height: 512, alt: 'Dooza Australia Construction Takeoffs' }],
    },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: [`${SITE_URL}/logo.png`] },
};

const faqs = [
    {
        q: 'How does the free first takeoff work?',
        a: 'Send us any commercial plan set — a live upcoming tender or a past job. Within 10 hours, we send back colour-marked PDF plans, a clean Excel quantity sheet ready for your own AUD rates, and a 1-page list of missing or unclear details. Completely free ($0 AUD), no credit card required.',
    },
    {
        q: 'How fast is turnaround for Australian tenders?',
        a: '10 hours. Send your PDF plans before you knock off and have your colour-marked plans and Excel count sheet ready the next morning.',
    },
    {
        q: 'Do you work with metric (mm / m / m²) Australian drawings?',
        a: 'Yes. Every Australian takeoff is measured in metric (mm, lm, m², m³, and each) matching Australian Standards and your tender schedule.',
    },
    {
        q: 'Do I have to share my labour rates or margins?',
        a: 'Never. We count quantities only and leave the pricing columns open so your AUD labour rates, supplier quotes, and margins stay 100% private.',
    },
];

const schemas = [
    {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Dooza Australia Construction Takeoff Service',
        areaServed: 'AU',
        url: URL,
        provider: { '@type': 'Organization', name: 'Dooza', url: SITE_URL },
        offers: [
            { '@type': 'Offer', name: 'First Takeoff Completely Free (Any Job, 10h)', price: '0', priceCurrency: 'AUD' },
            { '@type': 'Offer', name: 'Monthly Subcontractor Takeoff Plan', price: '299', priceCurrency: 'AUD' },
        ],
    },
    {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
    },
];

export default function AustraliaTakeoffPage() {
    const D = display.className;
    const mailHref = `mailto:odysseus@dooza.org?subject=${encodeURIComponent('Free First AU Takeoff — Commercial Plan Set')}`;
    const smsHref = `sms:+18555946841?&body=${encodeURIComponent('Hi Dooza, I want to claim my free first Australian takeoff.')}`;

    return (
        <div className={`${body.className} min-h-screen bg-white text-[#14213D]`}>
            {schemas.map((s, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
            ))}

            <header className="border-b border-[#E2E8F0] bg-white">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
                    <Link href="/" className={`text-xl font-extrabold tracking-tight text-[#14213D] ${D}`}>
                        DOOZA <span className="text-[#0F766E]">TAKEOFF · AU</span>
                    </Link>
                    <a href={mailHref} className="rounded-lg bg-[#14213D] px-4 py-2 text-[14px] font-semibold text-white hover:bg-[#0F766E]">
                        Email First Plan Free
                    </a>
                </div>
            </header>

            <section className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
                    <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                        <div className="lg:col-span-6">
                            <p className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0F766E]">
                                <span className="h-2 w-2 rounded-full bg-[#F2B53A]" aria-hidden="true" />
                                Australian Commercial Subcontractors · NSW, VIC, QLD, WA &amp; SA
                            </p>
                            <h1 className={`mt-3 text-4xl font-extrabold leading-[1.06] tracking-tight text-[#14213D] sm:text-5xl ${D}`}>
                                We Count Your Blueprints in 10 Hours. Check Every Number in 5 Minutes.
                            </h1>
                            <p className="mt-4 max-w-[54ch] text-[17px] leading-relaxed text-[#334155]">
                                Built for Australian commercial subbies in Electrical, Plastering &amp; Drywall, Roofing, Painting &amp; Flooring, and Concrete. Metric counts (lm / m² / each) — you add your own AUD rates.
                            </p>

                            <div className="mt-6 rounded-xl border border-[#CBD5E1] bg-white p-4 shadow-sm">
                                <p className="text-[13px] font-bold uppercase tracking-wide text-[#0F766E]">
                                    Your First Takeoff Is Completely Free ($0 AUD · 10 Hours)
                                </p>
                                <ul className="mt-2 space-y-1 text-[15px] text-[#14213D]">
                                    <li>✓ <strong>Any job</strong> — live tender or past project</li>
                                    <li>✓ <strong>Back in 10 hours</strong> — colour-marked PDFs + Excel BOQ + missing items</li>
                                    <li>✓ <strong>$0 AUD</strong> — no card, no lock-in contract</li>
                                </ul>
                                <div className="mt-4 flex flex-wrap items-center gap-3">
                                    <a href={mailHref} className="inline-flex min-h-[48px] items-center rounded-lg bg-[#14213D] px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#0F766E]">
                                        Email Your First Plan ($0)
                                    </a>
                                    <a href={smsHref} className="inline-flex min-h-[48px] items-center rounded-lg border border-[#14213D] bg-white px-6 py-3 text-[15px] font-semibold text-[#14213D] transition-colors hover:border-[#0F766E] hover:text-[#0F766E]">
                                        Text Us Your Plan
                                    </a>
                                </div>
                                <p className="mt-2.5 text-[13px] text-[#475569]">
                                    Email: <a href={mailHref} className="font-semibold text-[#14213D] underline hover:text-[#0F766E]">odysseus@dooza.org</a> · Text: <a href={smsHref} className="font-semibold text-[#14213D] underline hover:text-[#0F766E]">+1 (855) 594-6841</a>
                                </p>
                            </div>
                        </div>

                        <aside className="lg:col-span-6">
                            <div className="overflow-hidden rounded-xl border border-[#CBD5E1] bg-[#0F172A] shadow-md">
                                <video
                                    controls
                                    playsInline
                                    preload="metadata"
                                    className="aspect-video w-full bg-black"
                                    src="/videos/dooza-game-day.mp4"
                                >
                                    Your browser does not support HTML5 video.
                                </video>
                                <div className="flex items-center justify-between bg-[#14213D] px-4 py-2.5 text-[13px] text-[#CBD5E1]">
                                    <span className="font-semibold text-white">Dooza Game Day · Commercial Takeoffs</span>
                                    <span>10-Hour Turnaround · Metric (AU)</span>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
                <section>
                    <h2 className={`text-2xl font-bold text-[#14213D] sm:text-3xl ${D}`}>How It Works (3 Simple Steps)</h2>
                    <div className="mt-6 grid gap-5 sm:grid-cols-3">
                        <div className="rounded-xl border border-[#E2E8F0] p-5">
                            <p className={`text-lg font-bold text-[#14213D] ${D}`}>1. Send any plan set ($0)</p>
                            <p className="mt-1.5 text-[15px] text-[#334155]">Email PDF plans to odysseus@dooza.org or text +1 (855) 594-6841. Live tender or past job.</p>
                        </div>
                        <div className="rounded-xl border border-[#E2E8F0] p-5">
                            <p className={`text-lg font-bold text-[#14213D] ${D}`}>2. Back in 10 hours</p>
                            <p className="mt-1.5 text-[15px] text-[#334155]">We return colour-marked PDFs, a clean metric Excel count sheet, and a list of missing details.</p>
                        </div>
                        <div className="rounded-xl border border-[#E2E8F0] p-5">
                            <p className={`text-lg font-bold text-[#14213D] ${D}`}>3. You price &amp; submit</p>
                            <p className="mt-1.5 text-[15px] text-[#334155]">Check our colour markups in 5 minutes, drop in your AUD rates, and submit your tender.</p>
                        </div>
                    </div>
                </section>

                <section className="mt-12">
                    <h2 className={`text-2xl font-bold text-[#14213D] sm:text-3xl ${D}`}>Simple Australian Pricing</h2>
                    <div className="mt-6 grid gap-5 sm:grid-cols-2">
                        <div className="rounded-xl border-2 border-[#0F766E] bg-[#F8FAFC] p-6">
                            <p className="text-[13px] font-bold uppercase tracking-wide text-[#0F766E]">Start Risk-Free</p>
                            <p className={`mt-1 text-3xl font-extrabold text-[#14213D] ${D}`}>$0 AUD — First Takeoff Free</p>
                            <p className="mt-2 text-[15px] text-[#334155]">Test us on any real commercial job. 10-hour turnaround. No card, no contract.</p>
                        </div>
                        <div className="rounded-xl border border-[#E2E8F0] p-6">
                            <p className="text-[13px] font-bold uppercase tracking-wide text-[#64748B]">Ongoing Tenders</p>
                            <p className={`mt-1 text-3xl font-extrabold text-[#14213D] ${D}`}>AUD $299 / month</p>
                            <p className="mt-2 text-[15px] text-[#334155]">Month-to-month commercial takeoff support for busy subbies. Cancel anytime.</p>
                        </div>
                    </div>
                </section>

                <section className="mt-12">
                    <h2 className={`text-2xl font-bold text-[#14213D] sm:text-3xl ${D}`}>Quick Answers</h2>
                    <div className="mt-5 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
                        {faqs.map((f) => (
                            <div key={f.q} className="py-4">
                                <h3 className="text-[16px] font-bold text-[#14213D]">{f.q}</h3>
                                <p className="mt-1 text-[15px] text-[#334155]">{f.a}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mt-12 rounded-2xl bg-[#14213D] p-8 text-white">
                    <h2 className={`text-2xl font-bold sm:text-3xl ${D}`}>Your first takeoff is completely free</h2>
                    <p className="mt-2 max-w-[58ch] text-[16px] text-[#CBD5E1]">
                        Send any Australian commercial plan set. Colour-marked PDFs + metric Excel count sheet back in 10 hours.
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                        <a href={mailHref} className="inline-flex min-h-[48px] items-center rounded-lg bg-[#F2B53A] px-6 py-3 text-[15px] font-bold text-[#14213D] hover:bg-[#eab034]">
                            Email odysseus@dooza.org
                        </a>
                        <a href={smsHref} className="inline-flex min-h-[48px] items-center rounded-lg border border-white/40 px-6 py-3 text-[15px] font-semibold text-white hover:border-white">
                            Text +1 (855) 594-6841
                        </a>
                    </div>
                </section>

                <footer className="mt-10 text-[13px] text-[#64748B]">
                    Dooza is a brand of Adam Laboratory Inc. · <a href="mailto:odysseus@dooza.org" className="underline">odysseus@dooza.org</a> · <Link href="/takeoff" className="underline">US Takeoffs</Link> · <Link href="/privacy" className="underline">Privacy</Link> · <Link href="/terms" className="underline">Terms</Link>
                </footer>
            </main>
        </div>
    );
}
