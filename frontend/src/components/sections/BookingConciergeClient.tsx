'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Minus, Plus, ArrowRight, ShieldCheck } from 'lucide-react';
import {
  BookingCreatePayload,
  DEFAULT_SERVICES,
  WashifyBooking,
  WashifyService,
  formatPrice,
} from '@/lib/data';
import { createBooking, fetchServices } from '@/lib/api';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { SectionBackground } from '@/components/backgrounds';

const TIERS = [
  {
    name: 'Signature Atelier' as const,
    delta: 0,
    note: '24–48h precision turnaround',
  },
  {
    name: 'Express 12h Concierge' as const,
    delta: 1800,
    note: 'Priority overnight finishing (+$18)',
  },
  {
    name: 'Weekly Residence' as const,
    delta: -500,
    note: 'Recurring ritual credit (-$5)',
  },
];

const WINDOWS = ['08:00 - 10:00', '11:00 - 13:00', '15:00 - 17:00', '19:00 - 21:00'] as const;

export function BookingConciergeClient() {
  const searchParams = useSearchParams();
  const [services, setServices] = useState<WashifyService[]>(DEFAULT_SERVICES);

  const [quantities, setQuantities] = useState<Record<string, number>>(() => {
    const itemsParam = searchParams.get('items');
    const singleService = searchParams.get('service');
    const initial: Record<string, number> = {};
    if (itemsParam) {
      for (const pair of itemsParam.split(',')) {
        const [slug, q] = pair.split(':');
        const qty = Number(q);
        if (slug && qty > 0) initial[slug] = qty;
      }
    } else if (singleService) {
      initial[singleService] = 1;
    } else {
      initial['wash-and-fold'] = 1;
    }
    return initial;
  });

  const [serviceTier, setServiceTier] =
    useState<BookingCreatePayload['serviceTier']>('Signature Atelier');
  const todayIso = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const [pickupDate, setPickupDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().slice(0, 10);
  });
  const [pickupWindow, setPickupWindow] =
    useState<BookingCreatePayload['pickupWindow']>('08:00 - 10:00');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [garmentNotes, setGarmentNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<WashifyBooking | null>(null);

  useEffect(() => {
    fetchServices().then(setServices);
  }, []);

  const adjustQty = (slug: string, delta: number) => {
    setQuantities((prev) => {
      const next = Math.max(0, (prev[slug] || 0) + delta);
      const copy = { ...prev };
      if (next === 0) delete copy[slug];
      else copy[slug] = next;
      return copy;
    });
  };

  const estimatedTotal = useMemo(() => {
    let sub = 0;
    for (const [slug, qty] of Object.entries(quantities)) {
      const svc = services.find((s) => s.slug === slug);
      if (svc) sub += svc.price_cents * qty;
    }
    const tierDelta = TIERS.find((t) => t.name === serviceTier)?.delta || 0;
    return Math.max(0, sub + tierDelta);
  }, [quantities, services, serviceTier]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const items = Object.entries(quantities).map(([serviceSlug, quantity]) => ({
      serviceSlug,
      quantity,
    }));

    if (items.length === 0) {
      setError('Please select at least one garment care service.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await createBooking({
        customerName,
        customerEmail,
        customerPhone,
        streetAddress,
        city,
        postalCode,
        serviceTier,
        pickupDate,
        pickupWindow,
        garmentNotes,
        items,
      });
      setConfirmed(result.booking);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to confirm booking right now.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmed) {
    return (
      <div className="relative overflow-hidden min-h-screen bg-[#FFFFFF] pt-36 pb-24 px-6">
        <SectionBackground preset="booking" tone="light" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 mx-auto max-w-2xl rounded-3xl border border-[#0A1633]/10 bg-[#FFFFFF]/92 backdrop-blur-md p-8 sm:p-12 shadow-[0_24px_70px_rgba(6,14,33,0.08)]"
        >
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-[0_8px_24px_rgba(37,99,235,0.35)]">
            <Check className="h-5 w-5" />
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.24em] text-[#2563EB]">
            Collection Confirmed
          </p>
          <h1 className="mt-2 font-serif text-4xl font-light text-[#0A1633]">
            Your valet is scheduled, {confirmed.customer_name.split(' ')[0]}.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#4B5B76]">
            Your breathable canvas Washify tote will arrive during your chosen window. Keep your
            concierge reference code below to follow every stage in real time.
          </p>

          <div className="mt-8 rounded-2xl bg-[#F4F8FF] border border-[#2563EB]/15 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#0A1633]/10 pb-3">
              <span className="text-xs uppercase tracking-[0.16em] text-[#4B5B76]">
                Tracking Code
              </span>
              <span className="font-mono text-lg font-medium text-[#2563EB]">
                {confirmed.tracking_code}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#4B5B76]">Pickup Schedule</span>
              <span className="font-mono text-[#0A1633]">
                {String(confirmed.pickup_date).slice(0, 10)} · {confirmed.pickup_window}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#4B5B76]">Service Tier</span>
              <span className="text-[#0A1633]">{confirmed.service_tier}</span>
            </div>
            <div className="flex items-center justify-between text-sm border-t border-[#0A1633]/10 pt-3">
              <span className="text-[#4B5B76]">Estimated Total</span>
              <span className="font-serif text-2xl text-[#0A1633]">
                {formatPrice(confirmed.estimated_total_cents)}
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <MagneticButton
              href={`/track?code=${encodeURIComponent(confirmed.tracking_code)}`}
              variant="electric"
            >
              <span>Track Live Order</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <Link
              href="/services"
              className="inline-flex items-center px-5 py-3 text-xs uppercase tracking-[0.16em] text-[#4B5B76] hover:text-[#0A1633]"
            >
              Return to Services
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF]">
      <section className="relative overflow-hidden bg-[#060E21] pt-36 pb-16 text-[#FFFFFF]">
        <SectionBackground preset="services" tone="dark" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#60A5FA]">
            Concierge Scheduling
          </p>
          <h1 className="mt-3 font-serif text-5xl font-light sm:text-6xl">
            Book your <span className="italic text-[#93C5FD]">doorstep pickup.</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#FFFFFF]/75 sm:text-base">
            Select your garment protocols, preferred arrival window, and special care instructions.
          </p>
        </div>
      </section>

      <section className="relative overflow-clip bg-[#FFFFFF]">
        <SectionBackground preset="booking" tone="light" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Form Columns */}
            <div className="lg:col-span-7 space-y-10">
              {/* Step 1: Select Services */}
              <div className="rounded-3xl border border-[#0A1633]/10 bg-[#FFFFFF]/90 backdrop-blur-md p-6 sm:p-8 shadow-[0_14px_40px_rgba(6,14,33,0.04)]">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#2563EB]">
                01 / Select Garments &amp; Protocols
              </p>
              <div className="mt-6 divide-y divide-[#0A1633]/10">
                {services.map((svc) => {
                  const qty = quantities[svc.slug] || 0;
                  return (
                    <div
                      key={svc.slug}
                      className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
                    >
                      <div>
                        <p className="font-serif text-xl text-[#0A1633]">{svc.title}</p>
                        <p className="font-mono text-[11px] text-[#4B5B76]">
                          {formatPrice(svc.price_cents)} {svc.unit_label}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 rounded-full border border-[#0A1633]/15 bg-[#F4F8FF] p-1">
                        <button
                          type="button"
                          onClick={() => adjustQty(svc.slug, -1)}
                          className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center font-mono text-xs">{qty}</span>
                        <button
                          type="button"
                          onClick={() => adjustQty(svc.slug, 1)}
                          className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Care Tier & Window */}
            <div className="rounded-3xl border border-[#0A1633]/10 bg-[#FFFFFF]/90 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-[0_14px_40px_rgba(6,14,33,0.04)]">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#2563EB]">
                02 / Care Speed &amp; Arrival Window
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {TIERS.map((tier) => {
                  const active = serviceTier === tier.name;
                  return (
                    <button
                      key={tier.name}
                      type="button"
                      onClick={() => setServiceTier(tier.name)}
                      className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#2563EB] bg-[#0A1633] text-[#FFFFFF] shadow-[0_10px_28px_rgba(37,99,235,0.2)]'
                          : 'border-[#0A1633]/12 bg-[#F4F8FF] text-[#0A1633] hover:border-[#2563EB]/45'
                      }`}
                    >
                      <p className="text-sm font-medium">{tier.name}</p>
                      <p
                        className={`mt-1 text-[11px] ${
                          active ? 'text-[#93C5FD]' : 'text-[#4B5B76]'
                        }`}
                      >
                        {tier.note}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs uppercase tracking-[0.14em] text-[#4B5B76]">
                    Pickup Date
                  </span>
                  <input
                    type="date"
                    required
                    min={todayIso}
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#0A1633]/15 bg-[#F4F8FF] px-4 py-3 text-sm text-[#0A1633] focus:border-[#2563EB] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs uppercase tracking-[0.14em] text-[#4B5B76]">
                    Arrival Window
                  </span>
                  <select
                    value={pickupWindow}
                    onChange={(e) =>
                      setPickupWindow(e.target.value as BookingCreatePayload['pickupWindow'])
                    }
                    className="mt-2 w-full rounded-xl border border-[#0A1633]/15 bg-[#F4F8FF] px-4 py-3 text-sm text-[#0A1633] focus:border-[#2563EB] focus:outline-none"
                  >
                    {WINDOWS.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            {/* Step 3: Residence & Notes */}
            <div className="rounded-3xl border border-[#0A1633]/10 bg-[#FFFFFF]/90 backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-[0_14px_40px_rgba(6,14,33,0.04)]">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#2563EB]">
                03 / Residence &amp; Care Notes
              </p>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs uppercase tracking-[0.14em] text-[#4B5B76]">
                    Full Name
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="Claire Beaumont"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#0A1633]/15 bg-[#F4F8FF] px-4 py-3 text-sm focus:border-[#2563EB] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-xs uppercase tracking-[0.14em] text-[#4B5B76]">
                    Email Address
                  </span>
                  <input
                    type="email"
                    required
                    placeholder="claire@atelier.com"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#0A1633]/15 bg-[#F4F8FF] px-4 py-3 text-sm focus:border-[#2563EB] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-xs uppercase tracking-[0.14em] text-[#4B5B76]">
                    Phone Number
                  </span>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (212) 555-0148"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#0A1633]/15 bg-[#F4F8FF] px-4 py-3 text-sm focus:border-[#2563EB] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-xs uppercase tracking-[0.14em] text-[#4B5B76]">
                    Street Address &amp; Suite
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="418 Crosby Street, Apt 5B"
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#0A1633]/15 bg-[#F4F8FF] px-4 py-3 text-sm focus:border-[#2563EB] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-xs uppercase tracking-[0.14em] text-[#4B5B76]">City</span>
                  <input
                    type="text"
                    required
                    placeholder="New York"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#0A1633]/15 bg-[#F4F8FF] px-4 py-3 text-sm focus:border-[#2563EB] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-xs uppercase tracking-[0.14em] text-[#4B5B76]">
                    Postal Code
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="10012"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#0A1633]/15 bg-[#F4F8FF] px-4 py-3 text-sm focus:border-[#2563EB] focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-xs uppercase tracking-[0.14em] text-[#4B5B76]">
                  Delicate Fabric &amp; Valet Instructions
                </span>
                <textarea
                  rows={3}
                  placeholder="Optional: Doorman instructions, delicate silk cuffs, or box vs. hanger preference..."
                  value={garmentNotes}
                  onChange={(e) => setGarmentNotes(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#0A1633]/15 bg-[#F4F8FF] px-4 py-3 text-sm focus:border-[#2563EB] focus:outline-none"
                />
              </label>
            </div>
          </div>

          {/* Right Summary Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-3xl bg-[#060E21] p-8 text-[#FFFFFF] shadow-2xl border border-[#60A5FA]/15">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#60A5FA]">
                Atelier Summary
              </p>
              <h2 className="mt-3 font-serif text-3xl font-light">Reservation Preview</h2>

              <div className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm">
                {Object.entries(quantities).length === 0 ? (
                  <p className="text-white/50">No services selected yet.</p>
                ) : (
                  Object.entries(quantities).map(([slug, qty]) => {
                    const svc = services.find((s) => s.slug === slug);
                    if (!svc) return null;
                    return (
                      <div key={slug} className="flex items-center justify-between gap-4">
                        <span className="text-white/80">
                          {qty}× {svc.title}
                        </span>
                        <span className="font-mono text-white">
                          {formatPrice(svc.price_cents * qty)}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="mt-6 space-y-2 border-t border-white/15 pt-5 text-xs text-white/70">
                <div className="flex justify-between">
                  <span>Care Tier</span>
                  <span className="text-white">{serviceTier}</span>
                </div>
                <div className="flex justify-between">
                  <span>Pickup</span>
                  <span className="font-mono text-white">
                    {pickupDate} · {pickupWindow}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-baseline justify-between border-t border-white/15 pt-5">
                <span className="text-xs uppercase tracking-[0.16em] text-white/60">
                  Estimated Total
                </span>
                <span className="font-serif text-4xl font-light">{formatPrice(estimatedTotal)}</span>
              </div>

              {error && (
                <p className="mt-4 rounded-xl border border-red-400/30 bg-red-500/15 px-4 py-3 text-xs text-red-200">
                  {error}
                </p>
              )}

              <div className="mt-7">
                <MagneticButton
                  type="submit"
                  variant="electric"
                  disabled={submitting}
                  fullWidth
                  className="w-full"
                >
                  <span>{submitting ? 'Confirming Collection...' : 'Confirm Pickup'}</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
              </div>

              <div className="mt-5 flex items-center gap-2.5 text-[11px] text-white/60">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#60A5FA]" />
                <span>Complimentary garment insurance &amp; zero cancellation fee up to 2h prior.</span>
              </div>
            </div>
          </div>
          </form>
        </div>
      </section>
    </div>
  );
}
