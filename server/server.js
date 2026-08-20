import express from 'express';
import dotenv from 'dotenv';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import compression from 'compression';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import errorHandler from './middlewares/errorHandler.js';

// Load environment variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: resolve(__dirname, '.env') });

// Initialize Express
const app = express();
const PORT = process.env.PORT || 3200;

// ============================================================================
// MIDDLEWARE SETUP
// ============================================================================

// Security middleware
app.use(helmet());

// CORS middleware
app.use(cors({ origin: "*" }));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Compression middleware
app.use(compression());

// Logging middleware
app.use(morgan(process.env.NODE_ENV === 'development' ? 'dev' : 'combined'));

// ============================================================================
// DATABASE CONNECTION
// ============================================================================

import { connectDatabase } from './config/database.js';

// Initialize database
connectDatabase().catch((error) => {
  console.error('Database initialization failed:', error.message);
  process.exit(1);
});

// ============================================================================
// ROUTES
// ============================================================================

// Import route handlers
import authRoutes from './routes/auth.js';
import weatherRoutes from './routes/weather.js';
import favoriteRoutes from './routes/favorites.js';
import historyRoutes from './routes/history.js';

// Health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Weather API Server is running',
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/weather', weatherRoutes);
app.use('/api/favorites', favoriteRoutes);
app.use('/api/history', historyRoutes);

// ============================================================================
// ERROR HANDLING
// ============================================================================

// 404 handler (must be before error handler)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.originalUrl,
  });
});

// Global error handler (must be last)
app.use(errorHandler);

// ============================================================================
// SERVER STARTUP
// ============================================================================

const startServer = () => {
  app.listen(PORT, () => {
    console.log(`
    ╔════════════════════════════════════════╗
    ║   🌤️  Weather API Server Running       ║
    ║                                        ║
    ║   Port: ${PORT}                           ║
    ║   Environment: ${process.env.NODE_ENV || 'development'}       ║
    ║   URL: http://localhost:${PORT}       ║
    ║                                        ║
    ║   Health Check: /api/health            ║
    ╚════════════════════════════════════════╝
    `);
  });
};

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err);
  process.exit(1);
});

// Start server
startServer();

export default app;
