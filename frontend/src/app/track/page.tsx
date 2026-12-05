import { Suspense } from 'react';
import { TrackOrderClient } from '@/components/sections/TrackOrderClient';

export default function TrackPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#060E21] pt-36 px-6 text-[#FFFFFF]">
          <div className="mx-auto max-w-4xl font-serif text-3xl font-light">
            Loading Concierge Telemetry...
          </div>
        </div>
      }
    >
      <TrackOrderClient />
    </Suspense>
  );
}
