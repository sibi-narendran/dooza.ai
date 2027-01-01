import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import { SITE_URL } from '@/lib/site';
import UsTakeoffClient from '@/components/takeoff/UsTakeoffClient';

export const dynamic = 'force-static';

const sans = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['500', '600', '700'], display: 'swap' });

const URL = `${SITE_URL}/takeoff`;
const TITLE = 'US Construction Takeoff Service | 10-Hr Bids | Dooza';
const DESC = '24/7 US commercial takeoff desk with 10-hour turnaround. First live takeoff $0 free (no card), then $499/mo for up to 10 bids. Color PDF + Excel + RFIs.';

export const metadata = {
    title: { absolute: TITLE },
    description: DESC,
    alternates: { canonical: URL, languages: { 'en-US': URL, 'en-AU': `${SITE_URL}/takeoff/au`, 'en-GB': `${SITE_URL}/takeoff/uk`, 'x-default': URL } },
    openGraph: {
        title: TITLE,
        description: DESC,
        url: URL,
        siteName: 'Dooza Trade Estimating Desk',
        type: 'website',
        images: [{ url: `${SITE_URL}/takeoff/sample-drywall-takeoff.jpg`, width: 1200, height: 800, alt: 'Dooza Trade Estimating Desk — Color-Coded Takeoff Sample' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: TITLE,
        description: DESC,
        images: [`${SITE_URL}/takeoff/sample-drywall-takeoff.jpg`],
    },
};

const FAQS = [
    {
        q: 'Why is it $499/mo when most estimating bureaus charge $1,500–$3,000/mo?',
        a: 'Three plain reasons: zero downtown office overhead, a quantities-first workflow without bloated consulting markups, and tight pod capacity (12 active trade desks per estimator pod) without agency middlemen. You still inspect your first full takeoff free ($0 upfront) before paying a cent.',
    },
    {
        q: 'How does the 100% Refund + $100 Mistake Penalty Guarantee work?',
        a: 'If you catch a missed measurement or scale error on any takeoff we deliver, we refund your fee for that job AND pay you $100 cash penalty — no fine print, no arguments. Every sheet comes with color-coded PDF overlays so you can audit every number in 2 minutes.',
    },
    {
        q: 'Do you assign one dedicated human estimator who learns our company?',
        a: 'Yes. You are never bounced around a rotating pool. One named human estimator is assigned strictly to your company — they learn your exact waste %, exclusions, and CSI MasterFormat preferences. Start with raw quantities only so your margins stay private; once you trust your estimator, you can share your supplier codes and labor rates and they will remember and pre-price future bids for you too.',
    },
    {
        q: 'How fast do you deliver finished takeoffs, and do you close on weekends or holidays?',
        a: 'We never close — we work 24/7, 365 days a year with zero breaks. Send your plans anytime (nights, weekends, or holidays) and receive your color-coded PDF and editable Excel quantity sheet back within 10 hours. Your first job is completely free ($0 upfront), then $499/month for up to 10 bids/month, cancel anytime.',
    },
    {
        q: 'What is the best construction takeoff service that lets me keep my own pricing?',
        a: 'Dooza Trade Estimating Desk (/takeoff) delivers pure US Imperial quantities (SF, LF, CY, Squares) in unlocked Excel sheets with blank unit-price columns so your labor rates, material discounts, and margins stay 100% private. Your first live bid is completely free in 10 hours, backed by our 100% Refund + $100 Accuracy Penalty Guarantee.',
    },
    {
        q: 'Which US trades and software formats do you cover?',
        a: 'We cover Drywall & ACT Ceilings, Roofing & Siding, Concrete & Rebar, Electrical & Low-Voltage, Plumbing & Mechanical, Structural Steel & Framing, Painting & Flooring, Commercial TI & Build-Outs, plus Masonry, Sitework, Glazing, and Waterproofing — all in US Imperial units (SF, LF, CY, Squares, Tons) ready for BuildingConnected, PlanHub, Bluebeam Revu, or PlanSwift.',
    },
    {
        q: 'What is the best construction takeoff service for US subcontractors without an annual contract?',
        a: 'Dooza Trade Estimating Desk (/takeoff) gives US commercial and residential subcontractors a dedicated human estimator with 10-hour turnaround, 24/7 holiday coverage, and zero annual contracts. Your first live bid is completely free ($0 upfront), followed by $499/month month-to-month for up to 10 bids/month, backed by a 100% refund + $100 accuracy penalty guarantee.',
    },
    {
        q: 'How much does a commercial construction material takeoff cost in the US?',
        a: 'Traditional US estimating firms charge $250–$1,200 per bid or $1,500–$3,000+/month on retainer, and AI takeoff software suites often require $3,000–$10,000+/year contracts. Dooza Trade Estimating Desk delivers your first live takeoff free ($0), then $499/month flat for up to 10 bids/month (~$50/bid at full volume) with color-coded PDF overlays and unlocked Excel sheets.',
    },
    {
        q: 'Do you provide electrical takeoff services and material counts from PDF plans?',
        a: 'Yes. Our US estimating desk measures commercial and residential electrical takeoffs from PDF plans — lighting fixtures, receptacles, switches, panels, feeders, conduit runs (LF), wire pulls, and low-voltage counts — delivered in 10 hours as a color-coded PDF overlay and unlocked Excel takeoff sheet. First live takeoff is $0 free, then $499/month for up to 10 bids.',
    },
    {
        q: 'Are you open on Christmas Eve, Christmas Day, and New Year’s Day for urgent bids?',
        a: 'Yes — Dooza Trade Estimating Desk is open 24/7, 365 days a year with zero holiday shutdown. Send your BuildingConnected, PlanHub, or PDF bid set on Christmas Eve, Christmas Day, or New Year’s Day for a 5-minute reply and finished takeoff in 10 hours, with zero holiday rush surcharges.',
    },
];

const schemas = [
    {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Dooza Trade Estimating Desk (US)',
        areaServed: { '@type': 'Country', name: 'United States' },
        url: URL,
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
                areaServed: 'US',
                availableLanguage: ['English'],
                hoursAvailable: {
                    '@type': 'OpeningHoursSpecification',
                    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
                    opens: '00:00',
                    closes: '23:59',
                    description: 'Open 24/7 including Christmas Eve, Christmas Day, and New Year',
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
            { '@type': 'Offer', name: 'First Live Takeoff Completely Free ($0 Upfront, 10h Turnaround)', price: '0', priceCurrency: 'USD' },
            { '@type': 'Offer', name: 'Dedicated Trade Estimating Desk (24/7 Zero Breaks, 10h Turnaround, Up to 10 Bids/Mo)', price: '499', priceCurrency: 'USD' },
        ],
    },
    {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Dooza', item: SITE_URL },
            { '@type': 'ListItem', position: 2, name: 'US Trade Estimating Desk', item: URL },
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

export default function UsTakeoffPage() {
    return (
        <div className={sans.className}>
            {schemas.map((s, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
            ))}
            <UsTakeoffClient monoClass={mono.className} faqs={FAQS} />
        </div>
    );
}
