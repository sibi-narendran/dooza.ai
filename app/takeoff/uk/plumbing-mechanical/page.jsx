import UkTradeTakeoffPage, { ukTakeoffMetadata } from '@/components/takeoff/UkTradeTakeoffPage';

export const dynamic = 'force-static';
export const metadata = ukTakeoffMetadata('plumbing-mechanical');

export default function Page() {
    return <UkTradeTakeoffPage slug="plumbing-mechanical" />;
}
