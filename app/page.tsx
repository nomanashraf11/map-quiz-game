'use client';

import dynamic from 'next/dynamic';

// Dynamically import MapGame to avoid SSR issues with Leaflet
const MapGame = dynamic(() => import('@/components/MapGame'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-screen">
      <div className="text-xl">Loading map...</div>
    </div>
  )
});

export default function Home() {
  return (
    <main className="h-screen w-screen overflow-hidden">
      <MapGame />
    </main>
  );
}
