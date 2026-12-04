import BookingModalProvider from '@/components/BookingModalProvider';
import Footer from '@/components/Footer';
import PermitFlowLanding, { permitflowFaq } from '@/components/permitflow/PermitFlowLanding';
import { SITE_URL } from '@/lib/site';

const URL = `${SITE_URL}/permitflow-alternatives`;
const TITLE = 'PermitFlow Alternative (Nov 2026): Free AI Permit Crew | Dooza';
const DESC = 'A free-to-start PermitFlow alternative with no enterprise contract or demo gate. AI agents check AHJ portals, pre-fill permit forms, and pause for your Approve.';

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
        images: [{ url: `${SITE_URL}/logo.png`, width: 512, height: 512, alt: 'Dooza PermitFlow Alternative' }],
    },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: [`${SITE_URL}/logo.png`] },
};

const schemas = [
    {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Dooza Permit Crew (PermitFlow Alternative)',
        serviceType: 'AI-assisted construction permit research, application pre-fill, and AHJ follow-up',
        url: URL,
        provider: { '@type': 'Organization', name: 'Dooza', url: SITE_URL },
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
            description: 'Free to start on Dooza Crew with no credit card required; human Approve/Edit/Reject before any submission.',
        },
    },
    {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: permitflowFaq.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
    },
];

export default function PermitFlowAlternativesPage() {
    return (
        <BookingModalProvider>
            {schemas.map((s, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
            ))}
            <PermitFlowLanding />
            <section className="mx-auto max-w-4xl px-4 pb-12 text-sm text-slate-600">
                <h2 className="text-base font-semibold text-slate-900">Industry Research &amp; Sources</h2>
                <p className="mt-1">
                    For a broader look at construction permit software options, see{' '}
                    <a href="https://permitio.ai/blog/best-permit-automation-software" target="_blank" rel="noopener noreferrer" className="underline">
                        Permitio
                    </a>{' '}
                    (an AI-native permit expeditor heading toward pure AI automation) and their{' '}
                    <a href="https://permitio.ai/blog/best-permit-automation-software" target="_blank" rel="noopener noreferrer" className="underline">
                        guide to permit automation software
                    </a>.
                </p>
            </section>
            <Footer />
        </BookingModalProvider>
    );
}
