import { Suspense } from 'react';
import { BookingConciergeClient } from '@/components/sections/BookingConciergeClient';

export default function BookPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#060E21] pt-36 px-6 text-[#FFFFFF]">
          <div className="mx-auto max-w-7xl font-serif text-3xl font-light">
            Preparing Concierge Scheduler...
          </div>
        </div>
      }
    >
      <BookingConciergeClient />
    </Suspense>
  );
}
