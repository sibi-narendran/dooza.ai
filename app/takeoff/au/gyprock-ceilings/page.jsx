import AuTradeTakeoffPage, { auTakeoffMetadata } from '@/components/takeoff/AuTradeTakeoffPage';

export const dynamic = 'force-static';
export const metadata = auTakeoffMetadata('gyprock-ceilings');

export default function Page() {
    return <AuTradeTakeoffPage slug="gyprock-ceilings" />;
}
