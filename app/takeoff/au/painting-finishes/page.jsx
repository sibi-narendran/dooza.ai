import AuTradeTakeoffPage, { auTakeoffMetadata } from '@/components/takeoff/AuTradeTakeoffPage';

export const dynamic = 'force-static';
export const metadata = auTakeoffMetadata('painting-finishes');

export default function Page() {
    return <AuTradeTakeoffPage slug="painting-finishes" />;
}
