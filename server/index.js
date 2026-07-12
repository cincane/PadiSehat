const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const diseaseRoutes = require('./routes/diseases');
const symptomRoutes = require('./routes/symptoms');
const ruleRoutes = require('./routes/rules');
const diagnoseRoutes = require('./routes/diagnose');
const regionsRouter = require('./routes/regions');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/diseases', diseaseRoutes);
app.use('/api/symptoms', symptomRoutes);
app.use('/api/rules', ruleRoutes);
app.use('/api/diagnose', diagnoseRoutes);
app.use('/api/regions', regionsRouter);

console.log("Routes loaded successfully");

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'PadiSehat backend is running.' });
});

// Serve frontend assets in production (optional fallback)
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../dist/index.html'));
  });
}

const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

server.on("error", (err) => {
  console.error("Server error:", err);
});
