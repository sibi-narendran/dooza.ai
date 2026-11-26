import BookingModalProvider from '@/components/BookingModalProvider';
import Footer from '@/components/Footer';
import PermitsLanding, { permitsFaq } from '@/components/permits/PermitsLanding';
import { SITE_URL } from '@/lib/site';

const URL = `${SITE_URL}/permits`;
const TITLE = 'Construction Permit Filing & Tracking | Free to Start | Dooza';
const DESC = 'Send your job address, trade, and PDF plans. Dooza AI agents check city permit offices, pre-fill permit packets, and track reviews—pausing for your Approve.';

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
        images: [{ url: `${SITE_URL}/logo.png`, width: 512, height: 512, alt: 'Dooza Construction Permitting' }],
    },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: [`${SITE_URL}/logo.png`] },
};

const schemas = [
    {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Dooza Construction Permitting Crew',
        serviceType: 'AI-assisted building permit research, application pre-fill, and AHJ tracking for contractors',
        url: URL,
        provider: { '@type': 'Organization', name: 'Dooza', url: SITE_URL },
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
            description: 'Free to start on Dooza Crew or via SMS (+1 855-594-6841); pauses for Approve/Edit/Reject before any submission.',
        },
    },
    {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: permitsFaq.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
    },
];

export default function PermitsPage() {
    return (
        <BookingModalProvider>
            {schemas.map((s, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
            ))}
            <PermitsLanding />
            <Footer />
        </BookingModalProvider>
    );
}
