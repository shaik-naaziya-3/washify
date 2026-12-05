'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Clock, Minus, Plus, Sparkles } from 'lucide-react';
import { DEFAULT_SERVICES, WashifyService, formatPrice } from '@/lib/data';
import { fetchServices } from '@/lib/api';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { SafeImage } from '@/components/ui/SafeImage';
import { SectionBackground } from '@/components/backgrounds';
import { ServiceVisualAnimation } from '@/components/laundry';

const CATEGORIES = [
  'All',
  'Wash and Fold',
  'Wash and Iron',
  'Iron Only',
  'Dry Cleaning',
  'Shoe Cleaning',
  'Special Fabric Care',
];

export function ServicesCatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const paramCategory = searchParams.get('category') || 'All';
  const selectedCategory = CATEGORIES.includes(paramCategory) ? paramCategory : 'All';

  const [services, setServices] = useState<WashifyService[]>(DEFAULT_SERVICES);
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  useEffect(() => {
    fetchServices().then(setServices);
  }, []);

  const selectCategory = (category: string) => {
    const nextUrl =
      category === 'All' ? '/services' : `/services?category=${encodeURIComponent(category)}`;
    router.replace(nextUrl, { scroll: false });
  };

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return services;
    return services.filter((s) => s.category === selectedCategory);
  }, [services, selectedCategory]);

  const adjustQty = (slug: string, delta: number) => {
    setQuantities((prev) => {
      const next = Math.max(0, (prev[slug] || 0) + delta);
      const copy = { ...prev };
      if (next === 0) delete copy[slug];
      else copy[slug] = next;
      return copy;
    });
  };

  const estimatorSummary = useMemo(() => {
    let count = 0;
    let totalCents = 0;
    for (const [slug, qty] of Object.entries(quantities)) {
      const svc = services.find((s) => s.slug === slug);
      if (svc) {
        count += qty;
        totalCents += svc.price_cents * qty;
      }
    }
    return { count, totalCents };
  }, [quantities, services]);

  const proceedToBooking = () => {
    const encoded = Object.entries(quantities)
      .map(([slug, qty]) => `${slug}:${qty}`)
      .join(',');
    router.push(encoded ? `/book?items=${encodeURIComponent(encoded)}` : '/book');
  };

  return (
    <div className="bg-[#FFFFFF] min-h-screen">
      {/* Editorial Header */}
      <section className="relative overflow-hidden bg-[#060E21] text-[#FFFFFF] pt-36 pb-20">
        <SectionBackground preset="services" tone="dark" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#60A5FA]">
            Care Menu &amp; Estimator
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-5xl font-light leading-[1.06] sm:text-6xl">
            Precision protocols for <span className="italic text-[#93C5FD]">every garment.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FFFFFF]/75">
            Transparent, per-piece and per-bag care designed around fiber longevity. Build an
            instant estimate below or schedule directly.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-10 flex flex-wrap gap-2.5">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => selectCategory(category)}
                  className={`relative rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    active ? 'text-[#FFFFFF]' : 'text-[#FFFFFF]/75 hover:text-white border border-[#60A5FA]/25 hover:border-[#60A5FA]/60'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="services-filter-pill"
                      className="absolute inset-0 rounded-full bg-[#2563EB] shadow-[0_8px_24px_rgba(37,99,235,0.4)]"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="relative overflow-hidden">
        <SectionBackground preset="pricing" tone="light" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
          <motion.div layout className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((service) => {
              const qty = quantities[service.slug] || 0;
              return (
                <motion.article
                  layout
                  key={service.slug}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#0A1633]/10 bg-[#FFFFFF]/90 backdrop-blur-md transition-all duration-500 hover:border-[#2563EB]/30 hover:shadow-[0_24px_60px_rgba(37,99,235,0.1)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#E6EEFA]">
                    <SafeImage
                      src={service.image_url}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060E21]/45 via-transparent to-transparent" />
                    <ServiceVisualAnimation slug={service.slug} />
                    <div className="absolute left-4 top-4 rounded-full bg-[#FFFFFF]/95 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#0A1633]">
                      {service.category}
                    </div>
                    <div className="absolute bottom-3 right-4 flex items-center gap-1.5 rounded-full bg-[#060E21]/80 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md">
                      <Clock className="h-3 w-3 text-[#60A5FA]" />
                      <span>{service.turnaround_hours}h</span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <h2 className="font-serif text-2xl text-[#0A1633]">{service.title}</h2>
                        <span className="font-serif text-2xl text-[#0A1633]">
                          {formatPrice(service.price_cents)}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[11px] text-[#4B5B76]">
                        {service.unit_label}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#4B5B76]">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 space-y-4 border-t border-[#0A1633]/10 pt-5">
                      <p className="font-mono text-[11px] text-[#2563EB]">{service.care_method}</p>

                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-[0.14em] text-[#4B5B76]">
                          Add to Estimate
                        </span>
                        <div className="flex items-center gap-2 rounded-full border border-[#0A1633]/15 bg-[#F4F8FF] p-1">
                          <button
                            type="button"
                            aria-label={`Decrease ${service.title}`}
                            onClick={() => adjustQty(service.slug, -1)}
                            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white transition-colors cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center font-mono text-xs">{qty}</span>
                          <button
                            type="button"
                            aria-label={`Increase ${service.title}`}
                            onClick={() => adjustQty(service.slug, 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white transition-colors cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Sticky Bottom Estimator Bar */}
      <AnimatePresence>
        {estimatorSummary.count > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed bottom-5 inset-x-4 z-40 mx-auto max-w-4xl"
          >
            <div className="glass-panel-dark flex flex-col sm:flex-row items-center justify-between gap-4 rounded-full px-6 py-4 text-[#FFFFFF] shadow-2xl">
              <div className="flex items-center gap-3">
                <Sparkles className="h-4 w-4 text-[#60A5FA]" />
                <span className="text-xs uppercase tracking-[0.16em]">
                  {estimatorSummary.count} {estimatorSummary.count === 1 ? 'item' : 'items'} selected
                </span>
                <span className="font-mono text-sm text-[#93C5FD]">
                  Est. {formatPrice(estimatorSummary.totalCents)}
                </span>
              </div>
              <MagneticButton onClick={proceedToBooking} variant="electric" className="py-2.5 px-6">
                <span>Continue to Booking</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
