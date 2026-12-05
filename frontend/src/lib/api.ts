import {
  BookingCreatePayload,
  DEFAULT_SERVICES,
  DEFAULT_TESTIMONIALS,
  WashifyBooking,
  WashifyService,
  WashifyTestimonial,
} from './data';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export async function fetchServices(category?: string): Promise<WashifyService[]> {
  try {
    const query = category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : '';
    const res = await fetch(`${API_BASE}/services${query}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to load services');
    const data = await res.json();
    return data.services as WashifyService[];
  } catch {
    if (category && category !== 'All') {
      return DEFAULT_SERVICES.filter((s) => s.category === category);
    }
    return DEFAULT_SERVICES;
  }
}

export async function fetchTestimonials(): Promise<WashifyTestimonial[]> {
  try {
    const res = await fetch(`${API_BASE}/testimonials`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to load testimonials');
    const data = await res.json();
    return data.testimonials as WashifyTestimonial[];
  } catch {
    return DEFAULT_TESTIMONIALS;
  }
}

export async function createBooking(
  payload: BookingCreatePayload
): Promise<{ booking: WashifyBooking; source: string }> {
  const res = await fetch(`${API_BASE}/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) {
    const firstDetail = data?.details?.[0]?.message;
    throw new Error(firstDetail || data?.error || 'Could not confirm booking.');
  }
  return data;
}

export async function fetchBookingByCode(
  trackingCode: string
): Promise<{ booking: WashifyBooking; source: string }> {
  const res = await fetch(`${API_BASE}/bookings/${encodeURIComponent(trackingCode.trim().toUpperCase())}`, {
    cache: 'no-store',
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error || 'Order not found.');
  }
  return data;
}
