import AuTradeTakeoffPage, { auTakeoffMetadata } from '@/components/takeoff/AuTradeTakeoffPage';

export const dynamic = 'force-static';
export const metadata = auTakeoffMetadata('brickwork-masonry');

export default function Page() {
    return <AuTradeTakeoffPage slug="brickwork-masonry" />;
}
