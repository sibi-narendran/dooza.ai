import UkTradeTakeoffPage, { ukTakeoffMetadata } from '@/components/takeoff/UkTradeTakeoffPage';

export const dynamic = 'force-static';
export const metadata = ukTakeoffMetadata('electrical');

export default function Page() {
    return <UkTradeTakeoffPage slug="electrical" />;
}
