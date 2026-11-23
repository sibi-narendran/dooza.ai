import TakeoffPage, { takeoffMetadata } from '@/components/takeoff/TakeoffPage';

export const metadata = takeoffMetadata('plumbing');

export default function Page() {
    return <TakeoffPage pageKey="plumbing" />;
}
