// src/utils/jwt.utils.js
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const prisma = require('../prisma/client');

const generateAccessToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '15m',
  });
};

const generateRefreshToken = () => {
  return uuidv4(); // opaque token stored in DB
};

const verifyAccessToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};

const saveRefreshToken = async (userId, token) => {
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7); // 7 days

  await prisma.refreshToken.create({
    data: { token, userId, expiresAt },
  });
};

const rotateRefreshToken = async (oldToken, userId) => {
  // Delete old token
  await prisma.refreshToken.deleteMany({ where: { token: oldToken } });

  // Issue new refresh token
  const newRefreshToken = generateRefreshToken();
  await saveRefreshToken(userId, newRefreshToken);

  return newRefreshToken;
};

const revokeAllRefreshTokens = async (userId) => {
  await prisma.refreshToken.deleteMany({ where: { userId } });
};

const validateRefreshToken = async (token) => {
  const storedToken = await prisma.refreshToken.findUnique({
    where: { token },
    include: { user: true },
  });

  if (!storedToken) return null;
  if (storedToken.expiresAt < new Date()) {
    await prisma.refreshToken.delete({ where: { token } });
    return null;
  }

  return storedToken.user;
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  saveRefreshToken,
  rotateRefreshToken,
  revokeAllRefreshTokens,
  validateRefreshToken,
};
