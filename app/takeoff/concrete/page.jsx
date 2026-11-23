import TakeoffPage, { takeoffMetadata } from '@/components/takeoff/TakeoffPage';

export const metadata = takeoffMetadata('concrete');

export default function Page() {
    return <TakeoffPage pageKey="concrete" />;
}
