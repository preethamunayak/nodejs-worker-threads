require('dotenv').config();

module.exports = {
    port: process.env.PORT || 3000,
    env: process.env.NODE_ENV || 'development',
    corsOptions: {
        origin: '*',
        credentials: true,
        optionsSuccessStatus: 200
    },
    upload: {
        maxFileSize: 10 * 1024 * 1024, // 10MB
        allowedFileTypes: ['text/csv', 'application/json', 'text/plain']
    }
};
