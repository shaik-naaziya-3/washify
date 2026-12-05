const express = require('express');
const crypto = require('crypto');
const db = require('../db/pool');
const { bookingSchema, validateBody } = require('../middleware/validate');

const router = express.Router();

const TIER_SURCHARGE = {
  'Signature Atelier': 0,
  'Express 12h Concierge': 1800,
  'Weekly Residence': -500,
};

function generateTrackingCode() {
  const num = crypto.randomInt(1000, 9999);
  return `WSH-${num}`;
}

router.post('/', validateBody(bookingSchema), async (req, res, next) => {
  try {
    const data = req.validated;
    const trackingCode = generateTrackingCode();

    if (db.isPgAvailable()) {
      const pool = db.getPool();
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        const slugs = data.items.map((i) => i.serviceSlug);
        const { rows: catalog } = await client.query(
          'SELECT slug, title, price_cents FROM services WHERE slug = ANY($1)',
          [slugs]
        );
        const catalogMap = new Map(catalog.map((c) => [c.slug, c]));

        let subtotal = 0;
        const resolvedItems = data.items.map((item) => {
          const svc = catalogMap.get(item.serviceSlug);
          if (!svc) {
            const err = new Error(`Unknown service slug: ${item.serviceSlug}`);
            err.status = 400;
            throw err;
          }
          subtotal += svc.price_cents * item.quantity;
          return {
            service_slug: svc.slug,
            service_title: svc.title,
            quantity: item.quantity,
            unit_price_cents: svc.price_cents,
          };
        });

        const estimatedTotal = Math.max(0, subtotal + (TIER_SURCHARGE[data.serviceTier] || 0));

        const { rows: inserted } = await client.query(
          `INSERT INTO bookings (
            tracking_code, customer_name, customer_email, customer_phone,
            street_address, city, postal_code, service_tier,
            pickup_date, pickup_window, garment_notes, estimated_total_cents, status
          ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
          RETURNING *`,
          [
            trackingCode,
            data.customerName,
            data.customerEmail,
            data.customerPhone,
            data.streetAddress,
            data.city,
            data.postalCode,
            data.serviceTier,
            data.pickupDate,
            data.pickupWindow,
            data.garmentNotes,
            estimatedTotal,
            'Scheduled for Collection',
          ]
        );

        const booking = inserted[0];
        for (const item of resolvedItems) {
          await client.query(
            `INSERT INTO booking_items (booking_id, service_slug, service_title, quantity, unit_price_cents)
             VALUES ($1, $2, $3, $4, $5)`,
            [booking.id, item.service_slug, item.service_title, item.quantity, item.unit_price_cents]
          );
        }

        await client.query('COMMIT');
        return res.status(201).json({ booking: { ...booking, items: resolvedItems }, source: 'postgresql' });
      } catch (err) {
        await client.query('ROLLBACK');
        throw err;
      } finally {
        client.release();
      }
    }

    const catalogMap = new Map(db.fallback.services.map((s) => [s.slug, s]));
    let subtotal = 0;
    const resolvedItems = [];
    for (const item of data.items) {
      const svc = catalogMap.get(item.serviceSlug);
      if (!svc) {
        return res.status(400).json({ error: `Unknown service: ${item.serviceSlug}` });
      }
      subtotal += svc.price_cents * item.quantity;
      resolvedItems.push({
        service_slug: svc.slug,
        service_title: svc.title,
        quantity: item.quantity,
        unit_price_cents: svc.price_cents,
      });
    }

    const estimatedTotal = Math.max(0, subtotal + (TIER_SURCHARGE[data.serviceTier] || 0));
    const booking = {
      id: db.fallback.bookings.size + 1,
      tracking_code: trackingCode,
      customer_name: data.customerName,
      customer_email: data.customerEmail,
      customer_phone: data.customerPhone,
      street_address: data.streetAddress,
      city: data.city,
      postal_code: data.postalCode,
      service_tier: data.serviceTier,
      pickup_date: data.pickupDate,
      pickup_window: data.pickupWindow,
      garment_notes: data.garmentNotes,
      estimated_total_cents: estimatedTotal,
      status: 'Scheduled for Collection',
      created_at: new Date().toISOString(),
      items: resolvedItems,
    };
    db.fallback.bookings.set(trackingCode, booking);
    return res.status(201).json({ booking, source: 'memory' });
  } catch (err) {
    return next(err);
  }
});

router.get('/:trackingCode', async (req, res, next) => {
  try {
    const code = String(req.params.trackingCode || '').trim().toUpperCase();
    if (!code) {
      return res.status(400).json({ error: 'Tracking code is required.' });
    }

    if (db.isPgAvailable()) {
      const pool = db.getPool();
      const { rows } = await pool.query('SELECT * FROM bookings WHERE tracking_code = $1', [code]);
      if (!rows.length) {
        return res.status(404).json({ error: `No order found for ${code}` });
      }
      const booking = rows[0];
      const { rows: items } = await pool.query(
        'SELECT service_slug, service_title, quantity, unit_price_cents FROM booking_items WHERE booking_id = $1',
        [booking.id]
      );
      return res.json({ booking: { ...booking, items }, source: 'postgresql' });
    }

    const booking = db.fallback.bookings.get(code);
    if (!booking) {
      return res.status(404).json({ error: `No order found for ${code}` });
    }
    return res.json({ booking, source: 'memory' });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
