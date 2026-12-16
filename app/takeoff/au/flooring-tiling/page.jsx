import AuTradeTakeoffPage, { auTakeoffMetadata } from '@/components/takeoff/AuTradeTakeoffPage';

export const dynamic = 'force-static';
export const metadata = auTakeoffMetadata('flooring-tiling');

export default function Page() {
    return <AuTradeTakeoffPage slug="flooring-tiling" />;
}
