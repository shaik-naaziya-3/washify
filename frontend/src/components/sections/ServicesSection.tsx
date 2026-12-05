'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock } from 'lucide-react';
import { WashifyService, formatPrice } from '@/lib/data';
import { fetchServices } from '@/lib/api';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { SafeImage } from '@/components/ui/SafeImage';
import { SectionBackground } from '@/components/backgrounds';
import { ServiceVisualAnimation } from '@/components/laundry';
import { useReducedMotionConfig } from '@/hooks/useReducedMotionConfig';

interface ServicesSectionProps {
  services: WashifyService[];
}

export function ServicesSection({ services }: ServicesSectionProps) {
  const { prefersReducedMotion } = useReducedMotionConfig();
  const [items, setItems] = useState<WashifyService[]>(services);

  useEffect(() => {
    fetchServices().then(setItems);
  }, []);

  const displayed = items.slice(0, 6);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section className="relative overflow-hidden border-t border-[#0A1633]/[0.07] bg-[#F4F8FF] py-24 sm:py-32">
      <SectionBackground preset="services" tone="light" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <ScrollReveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#2563EB]">
              02 / Curated Care Menu
            </p>
            <h2 className="mt-4 font-serif text-4xl font-light leading-tight text-[#0A1633] sm:text-5xl">
              Six signature protocols for <span className="italic text-[#2563EB]">every textile.</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 rounded-full border border-[#0A1633]/18 bg-[#FFFFFF] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#0A1633] transition-all hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-[#FFFFFF]"
            >
              <span>View Full Menu &amp; Estimator</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </ScrollReveal>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          {displayed.map((service, idx) => (
            <motion.article
              key={service.slug}
              variants={cardVariants}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#0A1633]/10 bg-[#FFFFFF]/90 backdrop-blur-md transition-all duration-500 hover:border-[#2563EB]/30 hover:shadow-[0_24px_60px_rgba(37,99,235,0.12)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E6EEFA]">
                <SafeImage
                  src={service.image_url}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060E21]/55 via-transparent to-transparent opacity-75" />
                <ServiceVisualAnimation slug={service.slug} />
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="rounded-full bg-[#FFFFFF]/95 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#0A1633] backdrop-blur-md">
                    0{idx + 1} · {service.title}
                  </span>
                </div>
                <div className="absolute bottom-3 right-4 flex items-center gap-1.5 rounded-full bg-[#060E21]/80 px-3 py-1 font-mono text-[11px] text-[#FFFFFF] backdrop-blur-md">
                  <Clock className="h-3 w-3 text-[#60A5FA]" />
                  <span>{service.turnaround_hours}h</span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-2xl font-normal text-[#0A1633]">
                      {service.title}
                    </h3>
                    <div className="shrink-0 text-right">
                      <span className="font-serif text-2xl text-[#0A1633]">
                        {formatPrice(service.price_cents)}
                      </span>
                      <p className="font-mono text-[10px] text-[#4B5B76]">{service.unit_label}</p>
                    </div>
                  </div>
                  <p className="mt-1.5 text-[11px] uppercase tracking-[0.14em] text-[#2563EB]">
                    {service.subtitle}
                  </p>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#4B5B76]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#0A1633]/10 pt-4">
                  <span className="truncate pr-4 font-mono text-[11px] text-[#4B5B76]">
                    {service.care_method}
                  </span>
                  <Link
                    href={`/book?service=${service.slug}`}
                    className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium uppercase tracking-[0.15em] text-[#0A1633] transition-colors group-hover:text-[#2563EB]"
                  >
                    <span>Reserve</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
