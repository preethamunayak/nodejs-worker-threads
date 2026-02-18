const Logger = require('../utils/logger');
const { ApiError } = require('../utils/errors');

const errorHandler = (err, req, res, next) => {
    let { statusCode, message } = err;

    // Set default values if not an ApiError
    if (!(err instanceof ApiError)) {
        statusCode = 500;
        message = err.message || 'Internal Server Error';
    }

    // Log error
    Logger.error(message, {
        statusCode,
        stack: err.stack,
        path: req.path,
        method: req.method
    });

    // Send error response
    res.status(statusCode).json({
        success: false,
        statusCode,
        message,
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
};

module.exports = errorHandler;
