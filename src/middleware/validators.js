const { ValidationError } = require('../utils/errors');

const validateUser = (req, res, next) => {
    const { name, email } = req.body;

    if (!name || typeof name !== 'string' || name.trim().length === 0) {
        throw new ValidationError('Name is required and must be a non-empty string');
    }

    if (!email || typeof email !== 'string') {
        throw new ValidationError('Email is required and must be a string');
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        throw new ValidationError('Invalid email format');
    }

    next();
};

const validateUserId = (req, res, next) => {
    const { id } = req.params;

    if (!id || isNaN(parseInt(id))) {
        throw new ValidationError('Invalid user ID');
    }

    next();
};

module.exports = {
    validateUser,
    validateUserId
};
