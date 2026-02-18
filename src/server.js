const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const config = require('./config/app.config');
const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');
const requestLogger = require('./middleware/requestLogger');
const Logger = require('./utils/logger');

const app = express();

// Security middleware
app.use(helmet());

// CORS middleware
app.use(cors(config.corsOptions));

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// HTTP request logger (morgan)
if (config.env === 'development') {
    app.use(morgan('dev'));
}

// Custom request logger
app.use(requestLogger);

// API routes
app.use('/api', routes);

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Express Worker Threads API',
        version: '1.0.0',
        endpoints: {
            health: '/api/health',
            users: '/api/users',
            files: '/api/files'
        }
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found',
        path: req.originalUrl
    });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// Start server
const PORT = config.port;
app.listen(PORT, () => {
    Logger.info(`Server is running on port ${PORT}`, {
        environment: config.env,
        port: PORT
    });
    console.log(`
╔═══════════════════════════════════════════════════╗
║   Express Worker Threads API Server              ║
║                                                   ║
║   Status: Running ✓                               ║
║   Port: ${PORT}                                      ║
║   Environment: ${config.env.padEnd(31)}║
║   URL: http://localhost:${PORT}                      ║
║                                                   ║
║   API Endpoints:                                  ║
║   - GET  /api/health                              ║
║   - GET  /api/users                               ║
║   - POST /api/users                               ║
║   - POST /api/files/upload                        ║
║   - GET  /api/files/jobs/:jobId                   ║
╚═══════════════════════════════════════════════════╝
  `);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    Logger.info('SIGTERM signal received: closing HTTP server');
    process.exit(0);
});

process.on('SIGINT', () => {
    Logger.info('SIGINT signal received: closing HTTP server');
    process.exit(0);
});

module.exports = app;
