const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const mongoose = require('mongoose');
const rateLimit = require('express-rate-limit');

require('dotenv').config();

const app = express();

// Middleware
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000', credentials: true }));
app.use(helmet());
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

// Rate limiting
const apiLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use('/api/', apiLimiter);

// Health and metrics (placeholder)
app.get('/healthz', (_req, res) => res.json({ ok: true }));
app.get('/metrics', (_req, res) => res.type('text/plain').send('# metrics placeholder'));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/modules', require('./routes/modules'));
app.use('/api/assessments', require('./routes/assessments'));
app.use('/api/compile', require('./routes/compile'));
app.use('/api/gamify', require('./routes/gamify'));
app.use('/api/analytics', require('./routes/analytics'));
app.use('/api/ai', require('./routes/ai'));
app.use('/api/videos', require('./routes/videos'));
app.use('/api/games', require('./routes/games'));

// Mongo connect
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/skillsurge';
mongoose
  .connect(mongoUri, { dbName: 'skillsurge' })
  .then(() => console.log('MongoDB connected'))
  .catch((err) => {
    console.error('MongoDB connection error', err);
    process.exit(1);
  });

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Backend listening on :${port}`));

module.exports = app;



