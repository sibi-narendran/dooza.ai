import TakeoffPage, { takeoffMetadata } from '@/components/takeoff/TakeoffPage';

export const metadata = takeoffMetadata('electrical');

export default function Page() {
    return <TakeoffPage pageKey="electrical" />;
}
