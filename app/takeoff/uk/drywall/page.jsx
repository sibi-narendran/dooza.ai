import UkTradeTakeoffPage, { ukTakeoffMetadata } from '@/components/takeoff/UkTradeTakeoffPage';

export const dynamic = 'force-static';
export const metadata = ukTakeoffMetadata('drywall');

export default function Page() {
    return <UkTradeTakeoffPage slug="drywall" />;
}
