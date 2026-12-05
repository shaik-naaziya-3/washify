import { Suspense } from 'react';
import { ServicesCatalogClient } from '@/components/sections/ServicesCatalogClient';

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#060E21] pt-36 px-6 text-[#FFFFFF]">
          <div className="mx-auto max-w-7xl font-serif text-3xl font-light">
            Loading Atelier Menu...
          </div>
        </div>
      }
    >
      <ServicesCatalogClient />
    </Suspense>
  );
}
