export interface WashifyService {
  id: number;
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  price_cents: number;
  unit_label: string;
  turnaround_hours: number;
  care_method: string;
  image_url: string;
  featured: boolean;
}

export interface WashifyTestimonial {
  id: number;
  author_name: string;
  author_role: string;
  city: string;
  quote: string;
  service_used: string;
  rating: number;
}

export interface BookingItemInput {
  serviceSlug: string;
  quantity: number;
}

export interface BookingCreatePayload {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  streetAddress: string;
  city: string;
  postalCode: string;
  serviceTier: 'Signature Atelier' | 'Express 12h Concierge' | 'Weekly Residence';
  pickupDate: string;
  pickupWindow: '08:00 - 10:00' | '11:00 - 13:00' | '15:00 - 17:00' | '19:00 - 21:00';
  garmentNotes: string;
  items: BookingItemInput[];
}

export interface WashifyBooking {
  id: number;
  tracking_code: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  street_address: string;
  city: string;
  postal_code: string;
  service_tier: string;
  pickup_date: string;
  pickup_window: string;
  garment_notes: string;
  estimated_total_cents: number;
  status: string;
  created_at: string;
  items: Array<{
    service_slug: string;
    service_title: string;
    quantity: number;
    unit_price_cents: number;
  }>;
}

export const DEFAULT_SERVICES: WashifyService[] = [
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
  },
];

export const DEFAULT_TESTIMONIALS: WashifyTestimonial[] = [
  {
    id: 1,
    author_name: 'Claire Beaumont',
    author_role: 'Creative Director',
    city: 'New York',
    quote:
      'Washify treats an unstructured wool blazer and a simple white tee with the exact same reverence. My garments return smelling like rain-washed stone—never heavy chemical perfume.',
    service_used: 'Bespoke Dry Cleaning',
    rating: 5,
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
  },
];

export const PROCESS_STAGES = [
  {
    step: '01',
    title: 'Doorstep Collection',
    duration: '15-min arrival precision',
    summary:
      'A uniformed garment valet collects your breathable canvas Washify tote at your chosen window—contactless or in-person.',
    detail: 'RFID-tagged per garment with high-resolution intake inspection before leaving your residence.',
  },
  {
    step: '02',
    title: 'Fiber & Dye Diagnostics',
    duration: 'Micro-weave grading',
    summary:
      'Textiles are sorted not merely by light and dark, but by yarn twist, protein vs. cellulose composition, and dye stability.',
    detail: 'Stain chemistry is mapped for targeted enzymatic or mineral spot-pre-treatment.',
  },
  {
    step: '03',
    title: 'Soft-Water Botanical Wash',
    duration: 'pH 7.0 reverse osmosis',
    summary:
      'De-ionized, mineral-balanced water activates cold botanical surfactants free of optical brighteners, phosphates, or synthetic musk.',
    detail: 'Dissolved ozone sanitization eliminates 99.9% of microbes at low energy-saving temperatures.',
  },
  {
    step: '04',
    title: 'Anatomical Steam Finishing',
    duration: 'Zero-crush tensioning',
    summary:
      'Garments are cured in humidity-controlled chambers and tension-steamed on bespoke shoulder forms to restore architectural drape.',
    detail: 'Every seam, lapel roll, and mother-of-pearl button is hand-checked under daylight lamps.',
  },
  {
    step: '05',
    title: 'Climate-Controlled Return',
    duration: '24–48h doorstep delivery',
    summary:
      'Presented in archival matte alabaster boxes or breathable organic cotton covers—zero single-use dry-cleaning polybags.',
    detail: 'Real-time SMS and concierge portal updates right to your wardrobe door.',
  },
];

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(cents % 100 === 0 ? 0 : 2)}`;
}
