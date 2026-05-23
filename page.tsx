import HeadphoneScroll from '@/components/HeadphoneScroll';

export default function Home() {
  return (
    <main className="relative bg-black text-white">
      {/* Sticky scroll container with a large height to enable cinematic scrolling */}
      <div className="h-[400vh]">
        <HeadphoneScroll />
      </div>
    </main>
  );
}
