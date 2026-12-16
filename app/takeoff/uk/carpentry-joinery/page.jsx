import UkTradeTakeoffPage, { ukTakeoffMetadata } from '@/components/takeoff/UkTradeTakeoffPage';

export const dynamic = 'force-static';
export const metadata = ukTakeoffMetadata('carpentry-joinery');

export default function Page() {
    return <UkTradeTakeoffPage slug="carpentry-joinery" />;
}
