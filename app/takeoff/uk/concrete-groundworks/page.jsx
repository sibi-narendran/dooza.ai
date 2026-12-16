import UkTradeTakeoffPage, { ukTakeoffMetadata } from '@/components/takeoff/UkTradeTakeoffPage';

export const dynamic = 'force-static';
export const metadata = ukTakeoffMetadata('concrete-groundworks');

export default function Page() {
    return <UkTradeTakeoffPage slug="concrete-groundworks" />;
}
