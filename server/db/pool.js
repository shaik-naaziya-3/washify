const { Pool } = require('pg');
require('dotenv').config();

const SERVICES_FALLBACK = [
  {
    id: 1,
    slug: 'wash-and-fold',
    category: 'Wash and Fold',
    title: 'Wash and Fold',
    subtitle: 'Botanical pH-neutral cleansing',
    description:
      'Precision-sorted by color, fiber weight, and weave density. Washed in soft filtered water with biodegradable alpine botanicals and folded to museum-grade symmetry.',
    price_cents: 3400,
    unit_label: 'per bag (up to 12 lb)',
    turnaround_hours: 24,
    care_method: 'Reverse-Osmosis Soft Wash + Low-Heat Air Dry',
    image_url: '/images/service-wash-fold.jpg',
    featured: true,
    sort_order: 1,
  },
  {
    id: 2,
    slug: 'wash-and-iron',
    category: 'Wash and Iron',
    title: 'Wash and Iron',
    subtitle: 'Egyptian & Sea Island cotton care',
    description:
      'Full botanical wash followed by collar-stay care, pearl-button shielding, and calibrated mist pressing. Delivered crisp on cedar-toned hangers or boxed flat.',
    price_cents: 1400,
    unit_label: 'per garment',
    turnaround_hours: 24,
    care_method: 'Soft-Water Wash + Mist Press Finish',
    image_url: '/images/service-wash-iron.jpg',
    featured: true,
    sort_order: 2,
  },
  {
    id: 3,
    slug: 'iron-only',
    category: 'Iron Only',
    title: 'Iron Only',
    subtitle: 'Precision steam & architectural crease',
    description:
      'Already-laundered shirts, trousers, and table linens finished under humidity-controlled steam irons for sharp plackets, clean pleats, and zero shine marks.',
    price_cents: 850,
    unit_label: 'per piece',
    turnaround_hours: 12,
    care_method: 'Calibrated Mist Press + Cedar Presentation',
    image_url: '/images/service-iron-only.jpg',
    featured: true,
    sort_order: 3,
  },
  {
    id: 4,
    slug: 'dry-cleaning',
    category: 'Dry Cleaning',
    title: 'Dry Cleaning',
    subtitle: 'Solvent-free hydrocarbon & wet care',
    description:
      'Designed for structured wool suiting, tailored outerwear, and evening silhouettes. Hand-spotted by textile specialists and tension-steamed on anatomical forms.',
    price_cents: 2800,
    unit_label: 'per garment',
    turnaround_hours: 36,
    care_method: 'Eco-Hydrocarbon & Hand Steam Finishing',
    image_url: '/images/service-dry-cleaning.jpg',
    featured: true,
    sort_order: 4,
  },
  {
    id: 5,
    slug: 'shoe-cleaning',
    category: 'Shoe Cleaning',
    title: 'Shoe Cleaning',
    subtitle: 'Suede revival & sole brightening',
    description:
      'Micro-foam surface restoration, cedar tree reshaping, water-repellent mineral sealing, and lace renewal for artisanal leather footwear and luxury sneakers.',
    price_cents: 6500,
    unit_label: 'per pair',
    turnaround_hours: 72,
    care_method: 'Micro-Foam Cleanse + Mineral Shield',
    image_url: '/images/service-shoe-cleaning.jpg',
    featured: true,
    sort_order: 5,
  },
  {
    id: 6,
    slug: 'special-fabric-care',
    category: 'Special Fabric Care',
    title: 'Special Fabric Care',
    subtitle: 'Cashmere, silk & protein fiber spa',
    description:
      'Ultra-gentle cold immersion with natural lanolin conditioning, delicate depilling, and flat mesh air-curing to preserve loft, drape, and natural luster.',
    price_cents: 3600,
    unit_label: 'per piece',
    turnaround_hours: 48,
    care_method: 'Cold Lanolin Immersion + Flat Mesh Cure',
    image_url: '/images/service-special-fabric.jpg',
    featured: true,
    sort_order: 6,
  },
];

const TESTIMONIALS_FALLBACK = [
  {
    id: 1,
    author_name: 'Claire Beaumont',
    author_role: 'Creative Director',
    city: 'New York',
    quote:
      'Washify treats an unstructured wool blazer and a simple white tee with the exact same reverence. My garments return smelling like rain-washed stone—never heavy chemical perfume.',
    service_used: 'Bespoke Dry Cleaning',
    rating: 5,
    sort_order: 1,
  },
  {
    id: 2,
    author_name: 'Marcus Vance',
    author_role: 'Architectural Partner',
    city: 'San Francisco',
    quote:
      'The pickup feels invisible, and the presentation is extraordinary. Every dress shirt arrives crisp, uncreased, and ready for a flight without touching an iron.',
    service_used: 'Architectural Shirt Press',
    rating: 5,
    sort_order: 2,
  },
  {
    id: 3,
    author_name: 'Elena Rostova',
    author_role: 'Gallery Curator',
    city: 'London',
    quote:
      'I used to hesitate sending vintage cashmere anywhere. Washify restored the softness of a ten-year-old knit and returned it wrapped like a collector’s object.',
    service_used: 'Cashmere & Silk Spa',
    rating: 5,
    sort_order: 3,
  },
  {
    id: 4,
    author_name: 'Julian Mercer',
    author_role: 'Venture Founder',
    city: 'Chicago',
    quote:
      'Reclaiming four hours every Sunday changed my week. Seamless booking, precise arrival windows, and zero plastic clutter at my doorstep.',
    service_used: 'Atelier Wash & Fold',
    rating: 5,
    sort_order: 4,
  },
];

const memoryBookings = new Map([
  [
    'WSH-8492',
    {
      id: 1,
      tracking_code: 'WSH-8492',
      customer_name: 'Claire Beaumont',
      customer_email: 'claire@atelier-beaumont.example',
      customer_phone: '+1 (212) 555-0148',
      street_address: '418 Crosby Street, Apt 5B',
      city: 'New York',
      postal_code: '10012',
      service_tier: 'Signature Atelier',
      pickup_date: new Date().toISOString().slice(0, 10),
      pickup_window: '08:00 - 10:00',
      garment_notes: 'Two ivory cashmere sweaters; please finish flat in archival box.',
      estimated_total_cents: 7000,
      status: 'Bespoke Wash & Steam',
      created_at: new Date().toISOString(),
      items: [
        {
          service_slug: 'special-fabric-care',
          service_title: 'Special Fabric Care',
          quantity: 2,
          unit_price_cents: 3600,
        },
      ],
    },
  ],
]);

let pool = null;
let pgAvailable = false;

async function initPool() {
  if (!process.env.DATABASE_URL) {
    console.info('[washify-db] DATABASE_URL not set; running with resilient in-memory store (PostgreSQL-ready).');
    return false;
  }
  try {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 3000,
    });
    await pool.query('SELECT 1');
    pgAvailable = true;
    console.info('[washify-db] Connected to PostgreSQL.');
    return true;
  } catch (err) {
    console.warn(`[washify-db] PostgreSQL unavailable (${err.message}); using resilient fallback store.`);
    pool = null;
    pgAvailable = false;
    return false;
  }
}

module.exports = {
  initPool,
  isPgAvailable: () => pgAvailable,
  getPool: () => pool,
  fallback: {
    services: SERVICES_FALLBACK,
    testimonials: TESTIMONIALS_FALLBACK,
    bookings: memoryBookings,
  },
};
