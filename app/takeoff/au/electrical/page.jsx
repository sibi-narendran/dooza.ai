import AuTradeTakeoffPage, { auTakeoffMetadata } from '@/components/takeoff/AuTradeTakeoffPage';

export const dynamic = 'force-static';
export const metadata = auTakeoffMetadata('electrical');

export default function Page() {
    return <AuTradeTakeoffPage slug="electrical" />;
}
