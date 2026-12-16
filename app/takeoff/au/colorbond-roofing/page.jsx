import AuTradeTakeoffPage, { auTakeoffMetadata } from '@/components/takeoff/AuTradeTakeoffPage';

export const dynamic = 'force-static';
export const metadata = auTakeoffMetadata('colorbond-roofing');

export default function Page() {
    return <AuTradeTakeoffPage slug="colorbond-roofing" />;
}
