// src/routes/admin.routes.js
const router = require('express').Router();
const { authenticate, authorize } = require('../middleware/auth.middleware');
const admin = require('../controllers/admin.controller');

router.use(authenticate, authorize('ADMIN'));
router.get('/users', admin.getAllUsers);
router.patch('/users/:id/role', admin.updateUserRole);
router.delete('/users/:id', admin.deleteUser);
router.get('/stats', admin.getStats);

module.exports = router;
