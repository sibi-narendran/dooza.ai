import { Barlow_Condensed, DM_Sans, JetBrains_Mono } from 'next/font/google';
import { SITE_URL } from '@/lib/site';
import AuTakeoffClient from '@/components/takeoff/AuTakeoffClient';

const display = Barlow_Condensed({ subsets: ['latin'], weight: ['600', '700', '800'], display: 'swap' });
const body = DM_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['500', '600', '700'], display: 'swap' });

const URL = `${SITE_URL}/takeoff/au`;
const TITLE = 'Australian Trade Estimating Desk | 10h Takeoffs | First Job Free | Dooza';
const DESC = 'Dedicated Australian commercial estimating desk. Take your Christmas break while we measure your Jan tenders in 10 hours. Dedicated human estimator, $0 upfront first live takeoff, refund + AUD $100 accuracy penalty guarantee, billing starts Jan 11.';

export const metadata = {
    title: { absolute: TITLE },
    description: DESC,
    alternates: { canonical: URL },
    openGraph: {
        title: TITLE,
        description: DESC,
        url: URL,
        siteName: 'Dooza AU Estimating Desk',
        type: 'website',
        images: [{ url: `${SITE_URL}/takeoff-au/plan-roof-markup.png`, width: 1200, height: 800, alt: 'Dooza Australian Trade Estimating Desk — WA Colour-Coded Takeoff Sample' }],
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
        q: 'How does the $0 upfront first takeoff work?',
        a: 'Upload or email any live Australian tender or past job. Within 10 minutes (AEST) your dedicated estimator confirms scope, and within 10 hours you receive colour-coded PDF drawings, an editable metric Excel BoQ (EstimateOne/Buildxact ready), and a 1-page RFI list. Inspect every number first — you pay $0 upfront.',
    },
    {
        q: 'How does the Refund + AUD $100 Mistake Penalty Guarantee work?',
        a: 'If you catch a missed measurement or scale error on any takeoff we deliver, we refund your fee for that job AND pay you AUD $100 cash penalty — no fine print, no arguments. Every sheet goes through dual-pass QS verification with colour-coded plan overlays so you can audit every figure in 2 minutes.',
    },
    {
        q: 'Do you assign a dedicated human estimator who learns our company?',
        a: 'Yes. You are never bounced around a rotating pool. One named human estimator is assigned strictly to your company — they learn your exact waste %, exclusions, and NATSPEC/ANZSMM preferences. Start with raw quantities only so your margins stay private; once you trust your estimator, you can share your supplier codes and labour rates and they will remember and pre-price future jobs for you too.',
    },
    {
        q: 'What does "Close before Dec 23 — Billing starts Jan 11" mean?',
        a: 'Because every client gets a dedicated human estimator, we cap intake at 12 AU trade businesses before December 23. Go on your Christmas holiday while we measure your January tenders — lock in your AUD $499/mo desk spot (up to 10 jobs/month) now and your paid billing cycle does not start until sites reopen on January 11. Cancel anytime.',
    },
    {
        q: 'Which Australian trades and software formats do you support?',
        a: 'We measure Gyprock & Ceilings, Colorbond & Roofing, Concreting & Formwork, Electrical & Comms, Painting & Flooring, and Commercial Fit-Out in strict Australian metric units (m², lm, m³, kg/t, each). Every editable Excel BoQ drops straight into EstimateOne, Buildxact, CostX, or PlanSwift.',
    },
];

const schemas = [
    {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Dooza Australian Trade Estimating Desk',
        areaServed: 'AU',
        url: URL,
        provider: { '@type': 'Organization', name: 'Dooza', url: SITE_URL },
        offers: [
            { '@type': 'Offer', name: 'First Live Takeoff Completely Free ($0 Upfront, 10h Turnaround)', price: '0', priceCurrency: 'AUD' },
            { '@type': 'Offer', name: 'Dedicated AU Trade Estimating Desk (Up to 10 Jobs/Mo, Close Before Dec 23, Billing Jan 11)', price: '499', priceCurrency: 'AUD' },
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
        <div className={`${body.className} min-h-screen bg-white text-[#080D17] antialiased`}>
            {schemas.map((s, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
            ))}
            <AuTakeoffClient displayClass={display.className} monoClass={mono.className} faqs={FAQS} />
        </div>
    );
}
