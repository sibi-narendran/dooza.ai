import TakeoffPage, { takeoffMetadata } from '@/components/takeoff/TakeoffPage';

export const metadata = takeoffMetadata('painting');

export default function Page() {
    return <TakeoffPage pageKey="painting" />;
}
