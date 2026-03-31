require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

// CORS — allow your Render frontend URL (and localhost for dev)
const allowedOrigins = [
  'http://localhost:5173',
  process.env.FRONTEND_URL,  // Set this in Render dashboard to your frontend URL
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (Postman, curl, mobile apps)
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
}));

app.use(express.json());

// Routes
app.use('/api/auth',       require('./routes/auth'));
app.use('/api/classes',    require('./routes/classes'));
app.use('/api/students',   require('./routes/students'));
app.use('/api/attendance', require('./routes/attendance'));
app.use('/api/tests',      require('./routes/tests'));
app.use('/api/notify',     require('./routes/notify'));
app.use('/api/reports',    require('./routes/reports'));

// Health check — Render pings this to keep service warm (optional)
app.get('/api/health', (req, res) => res.json({ status: 'ok', time: new Date() }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
