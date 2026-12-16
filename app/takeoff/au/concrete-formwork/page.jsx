import AuTradeTakeoffPage, { auTakeoffMetadata } from '@/components/takeoff/AuTradeTakeoffPage';

export const dynamic = 'force-static';
export const metadata = auTakeoffMetadata('concrete-formwork');

export default function Page() {
    return <AuTradeTakeoffPage slug="concrete-formwork" />;
}
