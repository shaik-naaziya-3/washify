'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, CheckCircle2, Circle } from 'lucide-react';
import { fetchBookingByCode } from '@/lib/api';
import { PROCESS_STAGES, WashifyBooking, formatPrice } from '@/lib/data';
import { SectionBackground } from '@/components/backgrounds';

const STATUS_TO_STEP: Record<string, number> = {
  'Scheduled for Collection': 0,
  'Fiber & Dye Diagnostics': 1,
  'Bespoke Wash & Steam': 2,
  'Anatomical Steam Finishing': 3,
  'Climate-Controlled Return': 4,
};

export function TrackOrderClient() {
  const searchParams = useSearchParams();
  const initialCode = searchParams.get('code') || 'WSH-8492';

  const [codeInput, setCodeInput] = useState(initialCode);
  const [booking, setBooking] = useState<WashifyBooking | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const lookup = async (code: string) => {
    if (!code.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetchBookingByCode(code);
      setBooking(res.booking);
    } catch (err) {
      setBooking(null);
      setError(err instanceof Error ? err.message : 'Unable to locate order.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetchBookingByCode(initialCode)
      .then((res) => {
        if (!active) return;
        setBooking(res.booking);
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setBooking(null);
        setError(err instanceof Error ? err.message : 'Unable to locate order.');
      });
    return () => {
      active = false;
    };
  }, [initialCode]);

  const activeStep = booking ? (STATUS_TO_STEP[booking.status] ?? 0) : 0;

  return (
    <div className="min-h-screen bg-[#FFFFFF]">
      <section className="relative overflow-hidden bg-[#060E21] pt-36 pb-16 text-[#FFFFFF]">
        <SectionBackground preset="water" tone="dark" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#60A5FA]">
            Live Concierge Telemetry
          </p>
          <h1 className="mt-3 font-serif text-5xl font-light sm:text-6xl">
            Track your <span className="italic text-[#93C5FD]">garments.</span>
          </h1>
          <p className="mt-4 text-sm text-[#FFFFFF]/75">
            Enter your Washify reference (for example, <span className="font-mono text-white">WSH-8492</span>)
            to inspect real-time atelier progress.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              lookup(codeInput);
            }}
            className="mt-8 flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#60A5FA]" />
              <input
                type="text"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                placeholder="WSH-8492"
                className="w-full rounded-full border border-[#60A5FA]/35 bg-white/10 py-3.5 pl-11 pr-5 font-mono text-sm text-white placeholder:text-white/40 focus:border-[#60A5FA] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="rounded-full bg-[#2563EB] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FFFFFF] hover:bg-[#3B82F6] transition-colors cursor-pointer shadow-[0_8px_24px_rgba(37,99,235,0.35)]"
            >
              {loading ? 'Locating...' : 'Inspect Status'}
            </button>
          </form>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#FFFFFF]">
        <SectionBackground preset="manifesto" tone="light" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 py-16 lg:px-10">
          {error && (
            <div className="rounded-2xl border border-[#0A1633]/15 bg-[#F4F8FF]/90 backdrop-blur-md p-6 text-sm text-[#4B5B76]">
              {error}
            </div>
          )}

          {booking && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-[#0A1633]/10 bg-[#FFFFFF]/92 backdrop-blur-md p-8 sm:p-10 shadow-[0_20px_60px_rgba(6,14,33,0.06)]"
            >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#0A1633]/10 pb-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#2563EB]">
                  {booking.tracking_code}
                </span>
                <h2 className="mt-1 font-serif text-3xl text-[#0A1633]">
                  {booking.customer_name}
                </h2>
                <p className="mt-1 text-xs text-[#4B5B76]">
                  {booking.street_address}, {booking.city} {booking.postal_code}
                </p>
              </div>

              <div className="text-left sm:text-right">
                <span className="inline-block rounded-full bg-[#2563EB] px-4 py-1.5 text-xs uppercase tracking-[0.14em] text-white">
                  {booking.status}
                </span>
                <p className="mt-2 font-mono text-xs text-[#4B5B76]">
                  {booking.service_tier} · {formatPrice(booking.estimated_total_cents)}
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-5">
              {PROCESS_STAGES.map((stage, idx) => {
                const complete = idx <= activeStep;
                return (
                  <div key={stage.step} className="flex items-start gap-4">
                    {complete ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" />
                    ) : (
                      <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#0A1633]/20" />
                    )}
                    <div className={complete ? 'opacity-100' : 'opacity-45'}>
                      <p className="font-serif text-xl text-[#0A1633]">
                        {stage.step} — {stage.title}
                      </p>
                      <p className="text-xs text-[#4B5B76]">{stage.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {booking.items?.length > 0 && (
              <div className="mt-8 border-t border-[#0A1633]/10 pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#4B5B76]">
                  Garment Manifest
                </p>
                <div className="mt-3 space-y-2 text-sm">
                  {booking.items.map((item) => (
                    <div key={item.service_slug} className="flex justify-between">
                      <span>
                        {item.quantity}× {item.service_title}
                      </span>
                      <span className="font-mono">
                        {formatPrice(item.unit_price_cents * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
