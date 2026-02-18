const User = require('../models/User');
const { NotFoundError, ConflictError } = require('../utils/errors');

// In-memory database simulation
let users = [
    new User(1, 'John Doe', 'john@example.com'),
    new User(2, 'Jane Smith', 'jane@example.com')
];

let nextId = 3;

class UserRepository {
    async findAll() {
        return users;
    }

    async findById(id) {
        const user = users.find(u => u.id === parseInt(id));
        if (!user) {
            throw new NotFoundError(`User with ID ${id} not found`);
        }
        return user;
    }

    async findByEmail(email) {
        return users.find(u => u.email === email);
    }

    async create(userData) {
        // Check if email already exists
        const existingUser = await this.findByEmail(userData.email);
        if (existingUser) {
            throw new ConflictError('User with this email already exists');
        }

        const user = new User(nextId++, userData.name, userData.email);
        users.push(user);
        return user;
    }

    async update(id, userData) {
        const index = users.findIndex(u => u.id === parseInt(id));
        if (index === -1) {
            throw new NotFoundError(`User with ID ${id} not found`);
        }

        // Check if email is being changed to an existing email
        if (userData.email && userData.email !== users[index].email) {
            const existingUser = await this.findByEmail(userData.email);
            if (existingUser) {
                throw new ConflictError('User with this email already exists');
            }
        }

        users[index] = {
            ...users[index],
            name: userData.name || users[index].name,
            email: userData.email || users[index].email
        };

        return users[index];
    }

    async delete(id) {
        const index = users.findIndex(u => u.id === parseInt(id));
        if (index === -1) {
            throw new NotFoundError(`User with ID ${id} not found`);
        }

        const deletedUser = users[index];
        users = users.filter(u => u.id !== parseInt(id));
        return deletedUser;
    }
}

module.exports = new UserRepository();
