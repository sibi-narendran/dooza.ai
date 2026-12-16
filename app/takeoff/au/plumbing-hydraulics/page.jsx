import AuTradeTakeoffPage, { auTakeoffMetadata } from '@/components/takeoff/AuTradeTakeoffPage';

export const dynamic = 'force-static';
export const metadata = auTakeoffMetadata('plumbing-hydraulics');

export default function Page() {
    return <AuTradeTakeoffPage slug="plumbing-hydraulics" />;
}
