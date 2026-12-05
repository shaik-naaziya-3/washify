const { z } = require('zod');

const bookingSchema = z.object({
  customerName: z.string().trim().min(2, 'Please provide your full name.').max(120),
  customerEmail: z.string().trim().email('Please provide a valid email address.'),
  customerPhone: z.string().trim().min(7, 'Please provide a contact phone number.').max(30),
  streetAddress: z.string().trim().min(4, 'Please enter your street address.').max(200),
  city: z.string().trim().min(2, 'Please enter your city.').max(80),
  postalCode: z.string().trim().min(3, 'Please enter your postal code.').max(20),
  serviceTier: z.enum(['Signature Atelier', 'Express 12h Concierge', 'Weekly Residence']),
  pickupDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD pickup date format.'),
  pickupWindow: z.enum(['08:00 - 10:00', '11:00 - 13:00', '15:00 - 17:00', '19:00 - 21:00']),
  garmentNotes: z.string().max(600).optional().default(''),
  items: z
    .array(
      z.object({
        serviceSlug: z.string().min(1),
        quantity: z.number().int().min(1).max(50),
      })
    )
    .min(1, 'Select at least one garment care service.'),
});

function validateBody(schema) {
  return (req, res, next) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: parsed.error.issues.map((i) => ({
          field: i.path.join('.'),
          message: i.message,
        })),
      });
    }
    req.validated = parsed.data;
    return next();
  };
}

module.exports = { bookingSchema, validateBody };
