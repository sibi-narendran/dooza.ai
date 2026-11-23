import TakeoffPage, { takeoffMetadata } from '@/components/takeoff/TakeoffPage';

export const metadata = takeoffMetadata('masonry');

export default function Page() {
    return <TakeoffPage pageKey="masonry" />;
}
