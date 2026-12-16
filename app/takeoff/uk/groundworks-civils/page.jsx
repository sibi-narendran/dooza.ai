import UkTradeTakeoffPage, { ukTakeoffMetadata } from '@/components/takeoff/UkTradeTakeoffPage';

export const dynamic = 'force-static';
export const metadata = ukTakeoffMetadata('groundworks-civils');

export default function Page() {
    return <UkTradeTakeoffPage slug="groundworks-civils" />;
}
