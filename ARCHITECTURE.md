# WASHIFY — Architecture & Component Plan

> **Brand Vision:** Quiet-luxury garment care atelier combining museum-grade fabric preservation with effortless digital concierge logistics.
> **Design Language:** Warm alabaster (`#F8F7F4`), obsidian ink (`#111214`), glacial water mist (`#7BA3B5`), brushed silver (`#D8D4CC`), and frosted glass surfaces. Editorial serif display (`Cormorant Garamond`) paired with crisp grotesque body (`Plus Jakarta Sans`) and tabular monospace (`JetBrains Mono`) for care metrics & tracking codes.

---

## 1. System Architecture Overview

```text
washify/
├── frontend/                     # Next.js 15+ (App Router, TypeScript, Tailwind CSS)
│   ├── public/
│   │   ├── images/               # Bespoke luxury editorial photography & video poster
│   │   └── videos/               # Optimized seamless looping hero video (hero-silk.mp4/webm)
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx        # Root font loading, ReducedMotion provider, GlassNavbar, Footer
│   │   │   ├── template.tsx      # Smooth Framer Motion page transitions across routes
│   │   │   ├── page.tsx          # Home landing experience (7 curated editorial sections)
│   │   │   ├── services/page.tsx # Filterable garment care menu + interactive cost estimator
│   │   │   ├── process/page.tsx  # Deep-dive into water filtration, ozone & steam tensioning
│   │   │   ├── book/page.tsx     # Multi-step concierge pickup booking connected to Express/PG
│   │   │   └── track/page.tsx    # Live order tracking concierge via Washify ID
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── GlassNavbar.tsx       # Floating frosted glass header + mobile menu drawer
│   │   │   │   ├── LuxuryFooter.tsx      # Editorial footer with atelier hours & newsletter
│   │   │   │   └── PageTransition.tsx    # Curtain & opacity route transition wrapper
│   │   │   ├── three/
│   │   │   │   └── SilkWaterCanvas.tsx   # Lightweight Three.js GLSL silk/water caustic shader + particles
│   │   │   ├── motion/
│   │   │   │   ├── MagneticButton.tsx    # Tactile magnetic hover CTA button
│   │   │   │   ├── ScrollReveal.tsx      # GSAP ScrollTrigger reveal wrapper (respects reduced motion)
│   │   │   │   └── ParallaxImage.tsx     # Scrubbed GSAP parallax image frame
│   │   │   └── sections/
│   │   │       ├── HeroSection.tsx       # Full-screen video + Three.js silk/particles + headline/CTAs
│   │   │       ├── ManifestoSection.tsx  # Editorial philosophy & fabric care standard
│   │   │       ├── ServicesSection.tsx   # Staggered luxury service cards with hover sheen
│   │   │       ├── AtelierParallax.tsx   # Full-bleed parallax garment & steam craftsmanship band
│   │   │       ├── ProcessTimeline.tsx   # GSAP ScrollTrigger animated 5-stage care timeline
│   │   │       ├── MetricsStrip.tsx      # Precision telemetry (pH, water recovery, 24h turnaround)
│   │   │       ├── TestimonialCarousel.tsx # Smooth Framer Motion quote carousel with controls
│   │   │       └── ConciergeCTA.tsx      # Final editorial booking invitation
│   │   ├── hooks/
│   │   │   └── useReducedMotionConfig.ts # Unified media-query & device-capability check
│   │   └── lib/
│   │       ├── api.ts                    # Typed fetch client for Express backend
│   │       └── data.ts                   # Shared structured types & editorial defaults
└── server/                       # Node.js + Express + PostgreSQL API
    ├── db/
    │   ├── pool.js               # pg.Pool connection + automatic resilience fallback store
    │   ├── schema.sql            # Relational tables: services, bookings, testimonials, concierge_notes
    │   └── seed.sql              # Curated Washify services & verified client testimonials
    ├── routes/
    │   ├── services.js           # GET /api/services (category & search filters)
    │   ├── bookings.js           # POST /api/bookings, GET /api/bookings/:trackingCode
    │   └── testimonials.js       # GET /api/testimonials
    ├── middleware/
    │   └── validate.js           # Zod schema validation & structured error responses
    └── index.js                  # Express entrypoint (Helmet, CORS, rate-safe JSON API)
```

---

## 2. Animation & Performance Strategy

| Animation Requirement | Implementation Strategy | Performance & Accessibility Guardrail |
| :--- | :--- | :--- |
| 1. Seamless looping background video | HTML5 `<video autoPlay muted loop playsInline preload="metadata">` with `poster` frame | IntersectionObserver pauses video off-screen; hidden on `<768px` or `prefers-reduced-motion: reduce` in favor of crisp static poster |
| 2. Floating fabric & subtle particles | Dedicated `SilkWaterCanvas` (Three.js custom GLSL vertex wave + 48 low-opacity point particles) | Single plane geometry (`48x48` segments) + capped `devicePixelRatio <= 1.5`; completely unmounted on reduced motion or mobile save-data |
| 3. Smooth page transitions | Next.js `template.tsx` + Framer Motion subtle vertical lift & opacity dissolve | Fast `0.42s` cubic-bezier `[0.22, 1, 0.36, 1]` avoiding layout shift |
| 4. Scroll-triggered section reveals | GSAP `ScrollTrigger` via `useEffect` + `gsap.context()` cleanup | Wrapped in `gsap.matchMedia()` so reduced-motion users see immediate static clarity |
| 5. Parallax image movements | `ParallaxImage` scrubbing `yPercent` on inner `<img>` inside `overflow-hidden` mask | GPU-only `transform` property; disabled on mobile `<768px` for jitter-free touch scroll |
| 6. Staggered service card animations | Framer Motion `variants` with `staggerChildren: 0.09` + `viewport={{ once: true, amount: 0.2 }}` | Animates `opacity` and `transform` only |
| 7. Premium hover interactions | `MagneticButton` pointer offset + glass border sheen + subtle image `scale(1.04)` | Touch devices fall back to clean press state |
| 8. Animated laundry process timeline | GSAP `ScrollTrigger` `scrub: 0.6` driving vertical progress line scaleY & active step highlight | Works cleanly on both desktop split layout and mobile single-column |
| 9. Smooth testimonial carousel | Framer Motion `AnimatePresence mode="wait"` with spring slide/crossfade, pause-on-hover & keyboard arrows | Aria-live polite region + accessible previous/next controls |
| 10. Responsive mobile animations | Adaptive choreography via `matchMedia("(min-width: 768px)")` | Static high-res hero image on mobile, simplified reveal distances |

---

## 3. Database Schema (PostgreSQL)

1. **`services`** — `id`, `slug`, `category`, `title`, `subtitle`, `description`, `price_cents`, `unit_label`, `turnaround_hours`, `care_method`, `image_url`, `featured`
2. **`bookings`** — `id`, `tracking_code` (unique e.g. `WSH-XXXX`), `customer_name`, `customer_email`, `customer_phone`, `street_address`, `city`, `postal_code`, `service_tier`, `pickup_date`, `pickup_window`, `garment_notes`, `estimated_total_cents`, `status`, `created_at`
3. **`booking_items`** — `id`, `booking_id` (FK), `service_slug`, `quantity`, `unit_price_cents`
4. **`testimonials`** — `id`, `author_name`, `author_role`, `city`, `quote`, `service_used`, `rating`

---

## 4. Section-by-Section Implementation Order

1. **Foundation & Design Tokens**: Next.js Tailwind config, luxury palette, typography, API client, and Express + PostgreSQL backend.
2. **Hero & Glass Navigation**: `GlassNavbar`, `HeroSection` (video + Three.js silk/particles + headline `"Laundry Day? Leave It to Us."` + subtitle + `"Book Now"` & `"Explore Services"` CTAs).
3. **Editorial Manifesto & Services Grid**: `ManifestoSection` + staggered `ServicesSection` with category preview.
4. **Atelier Parallax & Animated Process Timeline**: `AtelierParallax`, `ProcessTimeline` (5-step scrubbed timeline), and `MetricsStrip`.
5. **Testimonials, Final CTA & Footer**: `TestimonialCarousel`, `ConciergeCTA`, `LuxuryFooter`.
6. **Multi-Page Experience**: `/services`, `/process`, `/book`, and `/track` maintaining unified luxury design language and live Express/PostgreSQL persistence.
