const userRepository = require('../repositories/userRepository');
const Logger = require('../utils/logger');

class UserService {
    async getAllUsers() {
        Logger.info('Fetching all users');
        return await userRepository.findAll();
    }

    async getUserById(id) {
        Logger.info(`Fetching user with ID: ${id}`);
        return await userRepository.findById(id);
    }

    async createUser(userData) {
        Logger.info('Creating new user', { email: userData.email });
        return await userRepository.create(userData);
    }

    async updateUser(id, userData) {
        Logger.info(`Updating user with ID: ${id}`);
        return await userRepository.update(id, userData);
    }

    async deleteUser(id) {
        Logger.info(`Deleting user with ID: ${id}`);
        return await userRepository.delete(id);
    }

    async getUserStats() {
        const users = await userRepository.findAll();
        return {
            totalUsers: users.length,
            users: users.map(u => ({
                id: u.id,
                name: u.name,
                email: u.email
            }))
        };
    }
}

module.exports = new UserService();
