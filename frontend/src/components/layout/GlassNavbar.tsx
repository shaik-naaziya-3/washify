'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { href: '/', label: 'Atelier' },
  { href: '/services', label: 'Services' },
  { href: '/process', label: 'Process' },
  { href: '/track', label: 'Track Order' },
];

export function GlassNavbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDarkHeroRoute = pathname === '/' && !scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8 sm:pt-5 pointer-events-none">
      <nav
        aria-label="Primary"
        className={`pointer-events-auto mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ${
          isDarkHeroRoute
            ? 'glass-panel-dark text-[#FFFFFF] shadow-[0_16px_48px_rgba(6,14,33,0.35)]'
            : 'glass-panel text-[#0A1633] shadow-[0_14px_40px_rgba(6,14,33,0.08)]'
        }`}
      >
        <Link href="/" className="group flex items-center gap-2.5">
          <span
            className={`inline-flex h-7 w-7 items-center justify-center rounded-full border text-xs font-medium tracking-widest transition-colors ${
              isDarkHeroRoute
                ? 'border-[#60A5FA]/45 bg-[#2563EB]/25 text-white'
                : 'border-[#0A1633]/15 bg-[#0A1633] text-[#FFFFFF] group-hover:bg-[#2563EB] group-hover:border-[#2563EB]'
            }`}
          >
            W
          </span>
          <span className="font-serif text-xl tracking-[0.22em] font-medium uppercase">
            Washify
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-xs uppercase tracking-[0.16em] transition-opacity duration-300 ${
                  active ? 'opacity-100 font-medium' : 'opacity-70 hover:opacity-100'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="washify-nav-indicator"
                    className={`absolute -bottom-1.5 left-0 right-0 h-[1.5px] ${
                      isDarkHeroRoute ? 'bg-[#60A5FA]' : 'bg-[#2563EB]'
                    }`}
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/book"
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-all duration-300 ${
              isDarkHeroRoute
                ? 'bg-[#2563EB] text-[#FFFFFF] hover:bg-[#3B82F6] shadow-[0_8px_24px_rgba(37,99,235,0.35)]'
                : 'bg-[#0A1633] text-[#FFFFFF] hover:bg-[#2563EB]'
            }`}
          >
            Book Now
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full md:hidden transition-colors ${
              isDarkHeroRoute ? 'hover:bg-white/15' : 'hover:bg-[#0A1633]/10'
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto mx-auto mt-3 max-w-7xl rounded-3xl glass-panel p-6 text-[#0A1633] shadow-2xl md:hidden"
          >
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between border-b border-[#0A1633]/10 pb-3 text-sm uppercase tracking-[0.16em] ${
                    pathname === item.href ? 'font-semibold text-[#2563EB]' : 'opacity-80'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-50" />
                </Link>
              ))}
              <Link
                href="/book"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FFFFFF]"
              >
                Book Now
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
