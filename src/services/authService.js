const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { User, RefreshToken } = require('../models');
const emailService = require('./emailService');

class AuthService {
  async register(userData) {
    try {
      // Check if user already exists
      const existingUser = await User.findOne({ 
        where: { email: userData.email } 
      });
      
      if (existingUser) {
        throw new Error('User with this email already exists');
      }

      // Generate email verification token
      const verificationToken = emailService.generateToken();
      
      // Create user
      const user = await User.create({
        ...userData,
        emailVerificationToken: verificationToken
      });

      // Send verification email
      await emailService.sendVerificationEmail(user, verificationToken);

      return {
        user: user.toJSON(),
        message: 'Registration successful. Please check your email to verify your account.'
      };
    } catch (error) {
      throw error;
    }
  }

  async login(email, password) {
    try {
      const user = await User.findOne({ 
        where: { email } 
      });

      if (!user || !await user.validatePassword(password)) {
        throw new Error('Invalid email or password');
      }

      if (!user.emailVerified) {
        throw new Error('Please verify your email address before logging in');
      }

      if (user.status !== 'active') {
        throw new Error('Account is not active');
      }

      // Update last login
      await user.update({ lastLogin: new Date() });

      // Generate tokens
      const accessToken = this.generateAccessToken(user);
      const refreshToken = await this.generateRefreshToken(user);

      return {
        user: user.toJSON(),
        accessToken,
        refreshToken,
        expiresIn: process.env.JWT_EXPIRES_IN
      };
    } catch (error) {
      throw error;
    }
  }

  async verifyEmail(token) {
    try {
      const user = await User.findOne({ 
        where: { emailVerificationToken: token } 
      });

      if (!user) {
        throw new Error('Invalid or expired verification token');
      }

      await user.update({
        emailVerified: true,
        emailVerificationToken: null,
        status: 'active'
      });

      return { message: 'Email verified successfully' };
    } catch (error) {
      throw error;
    }
  }

  async requestPasswordReset(email) {
    try {
      const user = await User.findOne({ where: { email } });

      if (!user) {
        // Don't reveal if email exists for security
        return { message: 'If an account with this email exists, a password reset link has been sent.' };
      }

      const resetToken = emailService.generateToken();
      const resetExpires = new Date(Date.now() + 3600000); // 1 hour

      await user.update({
        passwordResetToken: resetToken,
        passwordResetExpires: resetExpires
      });

      await emailService.sendPasswordResetEmail(user, resetToken);

      return { message: 'If an account with this email exists, a password reset link has been sent.' };
    } catch (error) {
      throw error;
    }
  }

  async resetPassword(token, newPassword) {
    try {
      const user = await User.findOne({
        where: {
          passwordResetToken: token,
          passwordResetExpires: {
            [require('sequelize').Op.gt]: new Date()
          }
        }
      });

      if (!user) {
        throw new Error('Invalid or expired password reset token');
      }

      await user.update({
        password: newPassword,
        passwordResetToken: null,
        passwordResetExpires: null
      });

      // Revoke all refresh tokens for security
      await RefreshToken.update(
        { isRevoked: true },
        { where: { userId: user.id } }
      );

      return { message: 'Password reset successfully' };
    } catch (error) {
      throw error;
    }
  }

  async refreshAccessToken(refreshToken) {
    try {
      const storedToken = await RefreshToken.findOne({
        where: { 
          token: refreshToken, 
          isRevoked: false,
          expiresAt: {
            [require('sequelize').Op.gt]: new Date()
          }
        },
        include: [{ model: User, as: 'user' }]
      });

      if (!storedToken) {
        throw new Error('Invalid or expired refresh token');
      }

      // Generate new tokens
      const accessToken = this.generateAccessToken(storedToken.user);
      const newRefreshToken = await this.generateRefreshToken(storedToken.user);

      // Revoke old refresh token
      await storedToken.update({ isRevoked: true });

      return {
        accessToken,
        refreshToken: newRefreshToken,
        expiresIn: process.env.JWT_EXPIRES_IN
      };
    } catch (error) {
      throw error;
    }
  }

  async logout(refreshToken) {
    try {
      await RefreshToken.update(
        { isRevoked: true },
        { where: { token: refreshToken } }
      );
      return { message: 'Logged out successfully' };
    } catch (error) {
      throw error;
    }
  }

  generateAccessToken(user) {
    return jwt.sign(
      { 
        userId: user.id, 
        email: user.email, 
        role: user.role 
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );
  }

  async generateRefreshToken(user) {
    const token = crypto.randomBytes(40).toString('hex');
    const expiresAt = new Date(Date.now() + (7 * 24 * 60 * 60 * 1000)); // 7 days

    await RefreshToken.create({
      userId: user.id,
      token,
      expiresAt
    });

    return token;
  }
}

module.exports = new AuthService();