import AuTradeTakeoffPage, { auTakeoffMetadata } from '@/components/takeoff/AuTradeTakeoffPage';

export const dynamic = 'force-static';
export const metadata = auTakeoffMetadata('earthworks-civil');

export default function Page() {
    return <AuTradeTakeoffPage slug="earthworks-civil" />;
}
