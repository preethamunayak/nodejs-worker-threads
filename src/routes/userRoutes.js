const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { validateUser, validateUserId } = require('../middleware/validators');

// User routes
router.get('/', userController.getAllUsers.bind(userController));
router.get('/stats', userController.getUserStats.bind(userController));
router.get('/:id', validateUserId, userController.getUserById.bind(userController));
router.post('/', validateUser, userController.createUser.bind(userController));
router.put('/:id', validateUserId, validateUser, userController.updateUser.bind(userController));
router.delete('/:id', validateUserId, userController.deleteUser.bind(userController));

module.exports = router;
