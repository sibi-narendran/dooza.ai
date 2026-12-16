import UkTradeTakeoffPage, { ukTakeoffMetadata } from '@/components/takeoff/UkTradeTakeoffPage';

export const dynamic = 'force-static';
export const metadata = ukTakeoffMetadata('flooring');

export default function Page() {
    return <UkTradeTakeoffPage slug="flooring" />;
}
