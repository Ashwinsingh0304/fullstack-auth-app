// src/controllers/user.controller.js
const bcrypt = require('bcryptjs');
const prisma = require('../prisma/client');

// GET /api/users/profile
const getProfile = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { id: true, name: true, email: true, role: true, isEmailVerified: true, createdAt: true, updatedAt: true },
    });
    res.json({ user });
  } catch (err) { next(err); }
};

// PUT /api/users/profile
const updateProfile = async (req, res, next) => {
  try {
    const { name } = req.body;
    const user = await prisma.user.update({
      where: { id: req.user.id },
      data: { name },
      select: { id: true, name: true, email: true, role: true, isEmailVerified: true },
    });
    res.json({ message: 'Profile updated', user });
  } catch (err) { next(err); }
};

// PUT /api/users/change-password
const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });

    const isValid = await bcrypt.compare(currentPassword, user.password);
    if (!isValid) return res.status(400).json({ error: 'Current password is incorrect' });

    const hashed = await bcrypt.hash(newPassword, 12);
    await prisma.user.update({ where: { id: req.user.id }, data: { password: hashed } });

    res.json({ message: 'Password changed successfully' });
  } catch (err) { next(err); }
};

// DELETE /api/users/account
const deleteAccount = async (req, res, next) => {
  try {
    await prisma.user.delete({ where: { id: req.user.id } });
    res.clearCookie('refreshToken');
    res.json({ message: 'Account deleted successfully' });
  } catch (err) { next(err); }
};

module.exports = { getProfile, updateProfile, changePassword, deleteAccount };
