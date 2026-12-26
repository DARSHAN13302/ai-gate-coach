const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();

// Render forwards client IPs through one trusted reverse-proxy hop. Trust only
// that hop so express-rate-limit can key requests by client IP safely.
// Do not trust every forwarded header from arbitrary clients.
app.set('trust proxy', 1);

// Security
app.use(helmet());
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://darshan13302.github.io', 'https://ai-gate-coach.onrender.com']
    : 'http://localhost:3000',
  credentials: true
}));

// Rate limiting
app.use('/api/', rateLimit({ 
  windowMs: 15 * 60 * 1000, 
  max: 100 
}));

// Body parser
app.use(express.json({ limit: '10mb' }));

// Routes
app.use('/api/ai', require('./routes/ai'));
app.use('/api/progress', require('./routes/progress'));
app.use('/api/questions', require('./routes/questions'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV
  });
});

// Root route
app.get('/', (req, res) => {
  res.json({
    message: '🚀 AI GATE Coach API is running!',
    status: 'OK',
    endpoints: {
      health: '/api/health',
      tutor: '/api/ai/tutor',
      syllabus: '/api/progress',
      questions: '/api/questions'
    },
    timestamp: new Date().toISOString()
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ 
    message: err.message || 'Internal error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

const PORT = process.env.PORT || 5000;

// Start the listener only when this file is executed directly. Tests can import
// the Express app without binding a fixed port or leaving a listener running.
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📝 Using in-memory storage`);
  });
}

module.exports = app;