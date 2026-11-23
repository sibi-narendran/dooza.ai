import TakeoffPage, { takeoffMetadata } from '@/components/takeoff/TakeoffPage';

export const metadata = takeoffMetadata('framing');

export default function Page() {
    return <TakeoffPage pageKey="framing" />;
}
