import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import { SITE_URL } from '@/lib/site';
import UkTakeoffClient from '@/components/takeoff/UkTakeoffClient';

export const dynamic = 'force-static';

const sans = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['500', '600', '700'], display: 'swap' });

const URL = `${SITE_URL}/takeoff/uk`;
const TITLE = 'UK Construction Takeoff & BOQ Service | 10-Hr Turnaround | Dooza';
const DESC = 'Dedicated 24/7 UK subcontractor estimating desk with 10-hour turnaround. RICS NRM2 / SMM7 metric BOQs, £0 upfront first live takeoff, 100% refund + £80 penalty guarantee, £399/mo up to 10 jobs.';

export const metadata = {
    title: { absolute: TITLE },
    description: DESC,
    alternates: { canonical: URL, languages: { 'en-GB': URL, 'en-US': `${SITE_URL}/takeoff`, 'en-AU': `${SITE_URL}/takeoff/au`, 'x-default': `${SITE_URL}/takeoff` } },
    openGraph: {
        title: TITLE,
        description: DESC,
        url: URL,
        siteName: 'Dooza Trade Estimating Desk UK',
        type: 'website',
        images: [{ url: `${SITE_URL}/takeoff-au/plan-roof-markup.png`, width: 1200, height: 800, alt: 'Dooza Trade Estimating Desk UK — Colour-Coded NRM2 Takeoff Sample' }],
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
        q: 'Why is it £399/mo when most UK estimating bureaus charge £1,500–£3,000/mo?',
        a: 'Three plain reasons: zero London office overhead, a quantities-first workflow without bloated QS consulting markups, and tight pod capacity (12 active trade desks per estimator pod) without agency middlemen. You still inspect your first full takeoff free (£0 upfront) before paying a penny.',
    },
    {
        q: 'How does the 100% Refund + £80 Mistake Penalty Guarantee work?',
        a: 'If you catch a missed measurement or scale error on any takeoff we deliver, we refund your fee for that job AND pay you an £80 cash penalty — no fine print, no arguments. Every sheet comes with colour-coded PDF overlays so you can audit every figure in 2 minutes.',
    },
    {
        q: 'Do you measure to RICS NRM2 / SMM7 and NBS standards?',
        a: 'Yes. Every UK takeoff is delivered in metric units (m², lm, m³, kg/t, nr) aligned to RICS NRM2 / SMM7 work sections and NBS specifications — unlocked Excel (.xlsx) workbooks with blank pricing columns so your private labour rates and supplier discounts stay 100% in-house.',
    },
    {
        q: 'How fast do you deliver finished UK takeoffs, and do you close over Christmas?',
        a: 'We never close — we work 24/7, 365 days a year right through the UK Christmas and New Year shutdown. Send your tender PDFs anytime and receive your colour-coded PDF markups and editable Excel BOQ within 10 hours. First job is £0 free upfront, then £399/month flat for up to 10 jobs/month, cancel anytime.',
    },
    {
        q: 'Which UK trades and tender portals do you support?',
        a: 'We cover Drylining & Ceilings (British Gypsum, Metsec, MF), Roofing & Cladding (Kingspan, flat roofs, single-ply), Concreting & Groundworks, Electrical & Mechanical (M&E), Plumbing, Brickwork & Masonry, Painting & Decorating, Flooring, and Commercial Fit-Out — ready for CostX, Bluebeam Revu, PlanSwift, Conquest, or Excel.',
    },
];

const schemas = [
    {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Dooza Trade Estimating Desk UK',
        areaServed: { '@type': 'Country', name: 'United Kingdom' },
        url: URL,
        provider: {
            '@type': 'Organization',
            name: 'Dooza',
            legalName: 'Adam Laboratory Inc.',
            url: SITE_URL,
            contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'Estimating Desk',
                email: 'hercules@dooza.org',
                telephone: '+1-855-594-6841',
                areaServed: 'GB',
                availableLanguage: ['English'],
            },
        },
        offers: [
            { '@type': 'Offer', name: 'First Live UK Takeoff Completely Free (£0 Upfront, 10h Turnaround)', price: '0', priceCurrency: 'GBP' },
            { '@type': 'Offer', name: 'Dedicated UK Trade Estimating Desk (24/7, 10h Turnaround, Up to 10 Jobs/Mo)', price: '399', priceCurrency: 'GBP' },
        ],
    },
    {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Dooza', item: SITE_URL },
            { '@type': 'ListItem', position: 2, name: 'Construction Takeoffs', item: `${SITE_URL}/takeoff` },
            { '@type': 'ListItem', position: 3, name: 'UK Trade Estimating Desk', item: URL },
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

export default function UkTakeoffPage() {
    return (
        <div className={sans.className}>
            {schemas.map((s, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
            ))}
            <UkTakeoffClient monoClass={mono.className} faqs={FAQS} />
        </div>
    );
}
