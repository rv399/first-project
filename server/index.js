const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Routes
app.use('/api/auth', require('./auth'));
app.use('/api/ai', require('./ai-service'));
app.use('/api', require('./routes'));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'AI Dating Coach API is running' });
});

app.listen(PORT, () => {
  console.log(`🚀 AI Dating Coach server running on port ${PORT}`);
  console.log(`📱 Features: Mock Dates, Cultural Guidance, Mental Health Support`);
});
