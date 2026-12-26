const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();

// Render forwards client IPs through one trusted reverse-proxy hop. Trust only
// that hop so express-rate-limit can key requests by client IP safely.
app.set('trust proxy', 1);

const allowedOrigins = new Set([
  'https://darshan13302.github.io',
  'https://ai-gate-coach.onrender.com',
  'https://gate-coach-2027-frontend-r1mm.onrender.com',
]);

app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    if (!origin || process.env.NODE_ENV !== 'production' || allowedOrigins.has(origin)) {
      return callback(null, true);
    }
    return callback(null, false);
  },
  credentials: false,
}));

// A general API budget protects the service, with a tighter cap for paid AI calls.
app.use('/api/', rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many API requests. Please try again later.' },
}));

app.use('/api/ai', rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'AI request limit reached. Please try again in 15 minutes.' },
}));

app.use(express.json({ limit: '2mb' }));

app.use('/api/ai', require('./routes/ai'));

// Progress was previously stored in one process-wide "guest" object. That allowed
// unrelated visitors to read and overwrite each other's study data. Progress is
// now kept in browser-local storage; fail closed for old clients and direct calls.
app.use('/api/progress', (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.status(410).json({
    code: 'PROGRESS_STORED_LOCALLY',
    message: 'Study progress is stored in the updated app in this browser only.',
  });
});

app.use('/api/questions', require('./routes/questions'));

app.get('/api/health', (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
  });
});

app.get('/', (req, res) => {
  res.json({
    message: 'AI GATE Coach API is running.',
    status: 'OK',
    endpoints: {
      health: '/api/health',
      tutor: '/api/ai/tutor',
      questions: '/api/questions',
    },
    progressStorage: 'browser-local',
    timestamp: new Date().toISOString(),
  });
});

app.use((err, req, res, next) => {
  console.error('Unhandled API error:', err.message);
  res.status(err.status || 500).json({
    message: err.message || 'Internal error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

const PORT = process.env.PORT || 5000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`GATE Coach API listening on port ${PORT}`);
  });
}

module.exports = app;
