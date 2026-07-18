const aiRoutes = require("./routes/ai.routes");
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');

const authRoutes = require('./routes/auth.routes');
const errorHandler = require('./middleware.js/errorHandler');


const app = express();

// Security middlewares
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true, // cookies allow karne ke liye zaroori
}));
app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/api/auth', authRoutes);

// Health check
app.get('/api/health', (req, res) => res.status(200).json({ status: 'OK' }));

// Error handler (hamesha sabse last me)
app.use(errorHandler);
app.use("/api/ai", aiRoutes);

module.exports = app;