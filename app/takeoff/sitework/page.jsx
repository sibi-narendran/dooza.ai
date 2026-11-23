import TakeoffPage, { takeoffMetadata } from '@/components/takeoff/TakeoffPage';

export const metadata = takeoffMetadata('sitework');

export default function Page() {
    return <TakeoffPage pageKey="sitework" />;
}
