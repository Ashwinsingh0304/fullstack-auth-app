// src/routes/user.routes.js
const router = require('express').Router();
const { authenticate } = require('../middleware/auth.middleware');
const user = require('../controllers/user.controller');

router.use(authenticate);
router.get('/profile', user.getProfile);
router.put('/profile', user.updateProfile);
router.put('/change-password', user.changePassword);
router.delete('/account', user.deleteAccount);

module.exports = router;
