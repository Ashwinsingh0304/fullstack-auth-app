// src/routes/auth.routes.js
const router = require('express').Router();
const { body } = require('express-validator');
const { validate } = require('../middleware/validate.middleware');
const { authenticate } = require('../middleware/auth.middleware');
const auth = require('../controllers/auth.controller');

const passwordRules = [
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
];

router.post('/register', [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  ...passwordRules,
  validate,
], auth.register);

router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty(),
  validate,
], auth.login);

router.post('/refresh', auth.refreshToken);
router.post('/logout', auth.logout);
router.post('/logout-all', authenticate, auth.logoutAll);
router.get('/verify-email', auth.verifyEmail);

router.post('/forgot-password', [
  body('email').isEmail().normalizeEmail(),
  validate,
], auth.forgotPassword);

router.post('/reset-password', [
  ...passwordRules,
  validate,
], auth.resetPassword);

router.get('/me', authenticate, auth.getMe);

module.exports = router;
