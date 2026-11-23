import TakeoffPage, { takeoffMetadata } from '@/components/takeoff/TakeoffPage';

export const metadata = takeoffMetadata('flooring');

export default function Page() {
    return <TakeoffPage pageKey="flooring" />;
}
