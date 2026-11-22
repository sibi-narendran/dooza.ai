import BookingModalProvider from '@/components/BookingModalProvider';
import Footer from '@/components/Footer';
import CustomModelsLanding, { customModelsFaq } from '@/components/custom-models/CustomModelsLanding';
import { SITE_URL } from '@/lib/site';

const URL = `${SITE_URL}/custom-models`;
const TITLE = 'Custom AI Model Training & Open-Weight Agents | Dooza';
const DESC = 'Train, post-train, route, and serve custom open-weight AI models on your own data—serverless or in your VPC. Book a free 30-min call or text +1 (855) 594-6841. 14-day refundable pilot.';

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
        images: [{ url: `${SITE_URL}/logo.png`, width: 512, height: 512, alt: 'Dooza Custom AI Models' }],
    },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: [`${SITE_URL}/logo.png`] },
};

const schemas = [
    {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Dooza Custom AI Models (Open-Weight Training, Post-Training & Serving)',
        serviceType: 'Custom open-weight AI model post-training, reinforcement learning, routing, evaluation, and VPC serving',
        url: URL,
        provider: { '@type': 'Organization', name: 'Dooza', url: SITE_URL },
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
            description: 'Free 30-minute architecture call. Scoped custom projects start with a 14-day refundable pilot (100% refund within 14 days).',
        },
    },
    {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: customModelsFaq.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
    },
];

export default function CustomModelsPage() {
    return (
        <BookingModalProvider>
            {schemas.map((s, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
            ))}
            <CustomModelsLanding />
            <Footer />
        </BookingModalProvider>
    );
}
