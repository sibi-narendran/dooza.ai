import UkTradeTakeoffPage, { ukTakeoffMetadata } from '@/components/takeoff/UkTradeTakeoffPage';

export const dynamic = 'force-static';
export const metadata = ukTakeoffMetadata('painting-decorating');

export default function Page() {
    return <UkTradeTakeoffPage slug="painting-decorating" />;
}
