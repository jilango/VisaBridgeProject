require('dotenv').config();
const express = require('express');
const cors = require('cors');
const visaRoutes = require('./routes/visa-routes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API routes
app.use('/api', visaRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 3000;

if (!process.env.OPENAI_API_KEY) {
  console.warn('WARNING: OPENAI_API_KEY not set. AI features will not work.');
}

app.listen(PORT, () => {
  console.log(`VisaBridge API server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});

