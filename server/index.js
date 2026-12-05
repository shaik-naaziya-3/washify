const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const db = require('./db/pool');
const servicesRouter = require('./routes/services');
const bookingsRouter = require('./routes/bookings');
const testimonialsRouter = require('./routes/testimonials');

const app = express();
const PORT = Number(process.env.PORT || 4000);
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:3000';

app.use(helmet());
app.use(
  cors({
    origin: CORS_ORIGIN.split(',').map((s) => s.trim()),
    methods: ['GET', 'POST'],
  })
);
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    service: 'washify-api',
    status: 'ok',
    database: db.isPgAvailable() ? 'postgresql' : 'in-memory-fallback',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/services', servicesRouter);
app.use('/api/bookings', bookingsRouter);
app.use('/api/testimonials', testimonialsRouter);

app.use((err, _req, res, _next) => {
  const status = err.status || 500;
  res.status(status).json({
    error: err.message || 'Internal server error',
  });
});

db.initPool().then(() => {
  app.listen(PORT, () => {
    console.log(`[washify-api] Listening on http://localhost:${PORT}`);
  });
});
