-- WASHIFY Curated Seed Data

INSERT INTO services (slug, category, title, subtitle, description, price_cents, unit_label, turnaround_hours, care_method, image_url, featured, sort_order)
VALUES
  (
    'wash-and-fold',
    'Wash and Fold',
    'Wash and Fold',
    'Botanical pH-neutral cleansing',
    'Precision-sorted by color, fiber weight, and weave density. Washed in soft filtered water with biodegradable alpine botanicals and folded to museum-grade symmetry.',
    3400,
    'per bag (up to 12 lb)',
    24,
    'Reverse-Osmosis Soft Wash + Low-Heat Air Dry',
    '/images/service-wash-fold.jpg',
    TRUE,
    1
  ),
  (
    'wash-and-iron',
    'Wash and Iron',
    'Wash and Iron',
    'Egyptian & Sea Island cotton care',
    'Full botanical wash followed by collar-stay care, pearl-button shielding, and calibrated mist pressing. Delivered crisp on cedar-toned hangers or boxed flat.',
    1400,
    'per garment',
    24,
    'Soft-Water Wash + Mist Press Finish',
    '/images/service-wash-iron.jpg',
    TRUE,
    2
  ),
  (
    'iron-only',
    'Iron Only',
    'Iron Only',
    'Precision steam & architectural crease',
    'Already-laundered shirts, trousers, and table linens finished under humidity-controlled steam irons for sharp plackets, clean pleats, and zero shine marks.',
    850,
    'per piece',
    12,
    'Calibrated Mist Press + Cedar Presentation',
    '/images/service-iron-only.jpg',
    TRUE,
    3
  ),
  (
    'dry-cleaning',
    'Dry Cleaning',
    'Dry Cleaning',
    'Solvent-free hydrocarbon & wet care',
    'Designed for structured wool suiting, tailored outerwear, and evening silhouettes. Hand-spotted by textile specialists and tension-steamed on anatomical forms.',
    2800,
    'per garment',
    36,
    'Eco-Hydrocarbon & Hand Steam Finishing',
    '/images/service-dry-cleaning.jpg',
    TRUE,
    4
  ),
  (
    'shoe-cleaning',
    'Shoe Cleaning',
    'Shoe Cleaning',
    'Suede revival & sole brightening',
    'Micro-foam surface restoration, cedar tree reshaping, water-repellent mineral sealing, and lace renewal for artisanal leather footwear and luxury sneakers.',
    6500,
    'per pair',
    72,
    'Micro-Foam Cleanse + Mineral Shield',
    '/images/service-shoe-cleaning.jpg',
    TRUE,
    5
  ),
  (
    'special-fabric-care',
    'Special Fabric Care',
    'Special Fabric Care',
    'Cashmere, silk & protein fiber spa',
    'Ultra-gentle cold immersion with natural lanolin conditioning, delicate depilling, and flat mesh air-curing to preserve loft, drape, and natural luster.',
    3600,
    'per piece',
    48,
    'Cold Lanolin Immersion + Flat Mesh Cure',
    '/images/service-special-fabric.jpg',
    TRUE,
    6
  )
ON CONFLICT (slug) DO NOTHING;

INSERT INTO testimonials (author_name, author_role, city, quote, service_used, rating, sort_order)
VALUES
  (
    'Claire Beaumont',
    'Creative Director',
    'New York',
    'Washify treats an unstructured wool blazer and a simple white tee with the exact same reverence. My garments return smelling like rain-washed stone—never heavy chemical perfume.',
    'Bespoke Dry Cleaning',
    5,
    1
  ),
  (
    'Marcus Vance',
    'Architectural Partner',
    'San Francisco',
    'The pickup feels invisible, and the presentation is extraordinary. Every dress shirt arrives crisp, uncreased, and ready for a flight without touching an iron.',
    'Architectural Shirt Press',
    5,
    2
  ),
  (
    'Elena Rostova',
    'Gallery Curator',
    'London',
    'I used to hesitate sending vintage cashmere anywhere. Washify restored the softness of a ten-year-old knit and returned it wrapped like a collector’s object.',
    'Cashmere & Silk Spa',
    5,
    3
  ),
  (
    'Julian Mercer',
    'Venture Founder',
    'Chicago',
    'Reclaiming four hours every Sunday changed my week. Seamless booking, precise arrival windows, and zero plastic clutter at my doorstep.',
    'Atelier Wash & Fold',
    5,
    4
  )
ON CONFLICT DO NOTHING;

INSERT INTO bookings (tracking_code, customer_name, customer_email, customer_phone, street_address, city, postal_code, service_tier, pickup_date, pickup_window, garment_notes, estimated_total_cents, status)
VALUES
  (
    'WSH-8492',
    'Claire Beaumont',
    'claire@atelier-beaumont.example',
    '+1 (212) 555-0148',
    '418 Crosby Street, Apt 5B',
    'New York',
    '10012',
    'Signature Atelier',
    CURRENT_DATE,
    '08:00 - 10:00',
    'Two ivory cashmere sweaters; please finish flat in archival box.',
    7000,
    'Bespoke Wash & Steam'
  )
ON CONFLICT (tracking_code) DO NOTHING;
