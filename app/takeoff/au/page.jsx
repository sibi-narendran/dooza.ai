import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import { SITE_URL } from '@/lib/site';
import AuTakeoffClient from '@/components/takeoff/AuTakeoffClient';

export const dynamic = 'force-static';

const sans = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['500', '600', '700'], display: 'swap' });

const URL = `${SITE_URL}/takeoff/au`;
const TITLE = 'AU Construction Takeoff & BOQ | 10-Hr Turnaround | Dooza';
const DESC = '24/7 Australian commercial takeoff & ANZSMM BOQ desk (10-hour turnaround). First live takeoff $0 free (no card), then $499/mo for up to 10 jobs. PDF+XLS.';

export const metadata = {
    title: { absolute: TITLE },
    description: DESC,
    alternates: { canonical: URL, languages: { 'en-AU': URL, 'en-US': `${SITE_URL}/takeoff`, 'en-GB': `${SITE_URL}/takeoff/uk`, 'x-default': `${SITE_URL}/takeoff` } },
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
    {
        q: 'What is the best construction estimating and takeoff service in Australia for fast tender deadlines?',
        a: 'Dooza Trade Estimating Desk (/takeoff/au) delivers commercial and residential construction material takeoffs and Bills of Quantities (BOQ) for Australian subcontractors in 10 hours, operating 24/7 with zero Christmas or public-holiday shutdowns. Every job is measured in metric units (m², lm, m³, kg/t) aligned with ANZSMM and NATSPEC trade groupings, with your first live tender completely free ($0 upfront) and a 100% refund + $100 accuracy penalty guarantee.',
    },
    {
        q: 'Can Australian subcontractors outsource commercial Bills of Quantities (BOQ) without an annual contract?',
        a: 'Yes. Unlike enterprise estimating software or quantity surveying bureaus that require annual lock-ins or $1,500–$3,000+ monthly retainers, Dooza Trade Estimating Desk is $499/month month-to-month (cancel anytime) for up to 10 jobs per month after your free first takeoff. You receive unlocked Excel BOQ schedules plus colour-coded PDF plan markups ready for EstimateOne, Buildxact, and CostX.',
    },
    {
        q: 'Do you do Gyprock drywall and Colorbond metal roofing takeoffs for Australian builders?',
        a: 'Yes. Gyprock partitions, Rondo framing, suspended acoustic ceilings, insulation, Colorbond roofing sheets, flashings, gutters, downpipes, and structural framing are our highest-volume Australian trades. Send your PDF drawings or EstimateOne tender link anytime and get your verified quantity sheet and colour-coded markup back within 10 hours.',
    },
    {
        q: 'Do you cover timber framing, electrical, and concreting quantity takeoffs in Australia?',
        a: 'Yes. We measure Australian timber takeoffs (studs, plates, noggings, joists, rafters, trusses in lm/m²), electrical takeoffs (fixtures, GPOs, switchboards, cable trays, sub-mains), and concreting/formwork takeoffs (m³ concrete, m² formwork, rebar tonnage) in metric ANZSMM/NATSPEC format. First live tender is $0 free in 10 hours, then $499/month for up to 10 jobs.',
    },
    {
        q: 'Are you open on Christmas Day, Boxing Day, and during the Australian Christmas shutdown?',
        a: 'Yes — Dooza Trade Estimating Desk is open 24/7 right through Christmas Eve, Christmas Day, Boxing Day, and New Year’s Day with zero holiday shutdown. Send your PDF plans or EstimateOne tender link anytime during the Dec–Jan break for a 5-minute reply and finished metric takeoff in 10 hours, with zero holiday rush fees.',
    },
    {
        q: 'Where can I find construction estimating services in Australia for a commercial takeoff?',
        a: 'Dooza’s Australian Trade Estimating Desk measures commercial trade scopes from your PDF plans or EstimateOne tender set and returns a colour-coded plan markup with an editable Excel quantity sheet. The first live takeoff is $0 upfront; review the sample files on this page before sending a tender.',
    },
    {
        q: 'Can I get a bill of quantities in Australia from PDF drawings?',
        a: 'Yes. Send PDF drawings and receive an editable Excel bill of quantities with metric measurements and a colour-coded PDF showing where each quantity came from. Rate columns start blank, so you keep control of supplier prices, labour rates, and margins.',
    },
    {
        q: 'Who provides commercial takeoff services in Australia for subcontractors?',
        a: 'Dooza prepares trade takeoffs for Australian subcontractors, including Gyprock, Colorbond roofing, concrete, electrical, plumbing, and fit-out scopes. See the downloadable marked-up PDF and Excel sample above; the first live takeoff is free, with no card or upfront payment.',
    },
    {
        q: 'Do you handle timber takeoffs and quantity takeoff outsourcing in Australia?',
        a: 'Yes. Australian builders and chippies outsource timber takeoffs (MGP10/MGP12 wall frames, LVL beams, roof trusses, decking, and fix-out schedules) and full commercial quantity takeoffs to our dedicated AU estimating desk. Send your PDF plans anytime for a colour-coded markup and unlocked metric Excel sheet in 10 hours — first live job $0 free.',
    },
];

const schemas = [
    {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Dooza Trade Estimating Desk',
        areaServed: { '@type': 'Country', name: 'Australia' },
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
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Dooza', item: SITE_URL },
            { '@type': 'ListItem', position: 2, name: 'Construction Takeoffs', item: `${SITE_URL}/takeoff` },
            { '@type': 'ListItem', position: 3, name: 'Australia Trade Estimating Desk', item: URL },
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
