"use client";

import dynamic from 'next/dynamic';

const MapComponent = dynamic(() => import('@/components/CivicMap'), { 
  ssr: false,
  loading: () => <div className="h-[400px] w-full bg-surface-hover animate-pulse rounded-xl flex items-center justify-center text-text-muted">Loading Civic Map...</div>
});

export default function MapWrapper({ complaints }: { complaints: any[] }) {
  return <MapComponent complaints={complaints} />;
}
