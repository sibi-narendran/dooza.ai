import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import { SITE_URL } from '@/lib/site';
import AuTakeoffClient from '@/components/takeoff/AuTakeoffClient';

export const dynamic = 'force-static';

const sans = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['500', '600', '700'], display: 'swap' });

const URL = `${SITE_URL}/takeoff/au`;
const TITLE = 'Trade Estimating Desk | 10-Hour Takeoffs | First Job Free | Dooza';
const DESC = 'Dedicated 24/7 commercial trade estimating desk with zero breaks and 10-hour turnaround. Dedicated human estimator, $0 upfront first live takeoff, 100% refund + $100 accuracy penalty guarantee, $499/mo up to 10 jobs.';

export const metadata = {
    title: { absolute: TITLE },
    description: DESC,
    alternates: { canonical: URL },
    openGraph: {
        title: TITLE,
        description: DESC,
        url: URL,
        siteName: 'Dooza Trade Estimating Desk',
        type: 'website',
        images: [{ url: `${SITE_URL}/takeoff-au/plan-roof-markup.png`, width: 1200, height: 800, alt: 'Dooza Trade Estimating Desk — Colour-Coded Takeoff Sample' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: TITLE,
        description: DESC,
        images: [`${SITE_URL}/takeoff-au/plan-roof-markup.png`],
    },
};

const FAQS = [
    {
        q: 'Why is it $499/mo when most estimating bureaus charge $1,500–$3,000/mo?',
        a: 'Three plain reasons: zero CBD office overhead, a quantities-first workflow without bloated QS consulting markups, and tight pod capacity (12 active trade desks per estimator pod) without agency middlemen. You still inspect your first full takeoff free ($0 upfront) before paying a cent.',
    },
    {
        q: 'How does the 100% Refund + $100 Mistake Penalty Guarantee work?',
        a: 'If you catch a missed measurement or scale error on any takeoff we deliver, we refund your fee for that job AND pay you $100 cash penalty — no fine print, no arguments. Every sheet comes with colour-coded PDF overlays so you can audit every number in 2 minutes.',
    },
    {
        q: 'Do you assign one dedicated human estimator who learns our company?',
        a: 'Yes. You are never bounced around a rotating pool. One named human estimator is assigned strictly to your company — they learn your exact waste %, exclusions, and NATSPEC/ANZSMM preferences. Start with raw quantities only so your margins stay private; once you trust your estimator, you can share your supplier codes and labour rates and they will remember and pre-price future jobs for you too.',
    },
    {
        q: 'How fast do you deliver finished takeoffs, and do you close on weekends or holidays?',
        a: 'We never close — we work 24/7, 365 days a year with zero breaks. Send your plans anytime (nights, weekends, or public holidays) and receive your colour-coded PDF and editable Excel quantity sheet back within 10 hours. Your first job is completely free ($0 upfront), then $499/month for up to 10 jobs/month, cancel anytime.',
    },
    {
        q: 'Which trades and software formats do you cover?',
        a: 'We cover Gyprock & Ceilings, Colorbond & Roofing, Concreting & Formwork, Electrical & Comms, Plumbing & Hydraulic, Structural Steel & Carpentry, Painting & Flooring, Commercial Fit-Out, plus HVAC, Tiling, Masonry, Civil, and Landscaping — all in metric units (m², lm, m³, kg/t, each) ready for EstimateOne, Buildxact, CostX, or PlanSwift.',
    },
];

const schemas = [
    {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Dooza Trade Estimating Desk',
        areaServed: 'AU',
        url: URL,
        provider: {
            '@type': 'Organization',
            name: 'Dooza',
            legalName: 'Adam Laboratory Inc.',
            url: SITE_URL,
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
        mainEntity: FAQS.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
    },
];

export default function AustraliaTakeoffPage() {
    return (
        <div className={sans.className}>
            {schemas.map((s, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
            ))}
            <AuTakeoffClient monoClass={mono.className} faqs={FAQS} />
        </div>
    );
}
