import { Request, Response } from 'express';
import mongoose from 'mongoose';
import User from '../models/User';
import generateToken from '../utils/generateToken';

// Fallback in-memory users cache if MongoDB is offline during development
const mockUsers: any[] = [];

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const registerUser = async (req: Request, res: Response) => {
  try {
    const { fullName, username, email, password, preferredLanguage } = req.body;

    if (!fullName || !username || !email || !password) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    try {
      if (mongoose.connection.readyState !== 1) {
        throw new Error('MongoDB not connected');
      }

      const userExists = await User.findOne({ $or: [{ email }, { username }] });

      if (userExists) {
        return res.status(400).json({ message: 'User already exists with this email or username' });
      }

      const user = await User.create({
        fullName,
        username,
        email,
        password,
        preferredLanguage: preferredLanguage || 'en',
      });

      return res.status(201).json({
        _id: user._id,
        fullName: user.fullName,
        username: user.username,
        email: user.email,
        role: user.role,
        preferredLanguage: user.preferredLanguage,
        token: generateToken(String(user._id)),
      });
    } catch (dbError) {
      // In-memory fallback if MongoDB is not connected
      console.warn('Database operation failed, using development auth fallback');
      const existing = mockUsers.find(u => u.email === email || u.username === username);
      if (existing) {
        return res.status(400).json({ message: 'User already exists' });
      }

      // Hash password for mock storage just like DB
      const bcrypt = require('bcrypt');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const mockId = `mock_usr_${Date.now()}`;
      const newUser = {
        _id: mockId,
        fullName,
        username,
        email,
        password: hashedPassword,
        role: 'USER',
        preferredLanguage: preferredLanguage || 'en',
      };
      mockUsers.push(newUser);

      return res.status(201).json({
        _id: newUser._id,
        fullName: newUser.fullName,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
        preferredLanguage: newUser.preferredLanguage,
        token: generateToken(mockId),
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error during registration' });
  }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
export const loginUser = async (req: Request, res: Response) => {
  try {
    const { usernameOrEmail, password } = req.body;

    if (!usernameOrEmail || !password) {
      return res.status(400).json({ message: 'Please provide username/email and password' });
    }

    try {
      if (mongoose.connection.readyState !== 1) {
        throw new Error('MongoDB not connected');
      }

      const user = await User.findOne({
        $or: [{ email: usernameOrEmail }, { username: usernameOrEmail }],
      }).select('+password');

      if (user && (await user.comparePassword(password))) {
        return res.json({
          _id: user._id,
          fullName: user.fullName,
          username: user.username,
          email: user.email,
          role: user.role,
          preferredLanguage: user.preferredLanguage,
          token: generateToken(String(user._id)),
        });
      }
      
      const bcrypt = require('bcrypt');
      const mock = mockUsers.find(
        u => u.email === usernameOrEmail || u.username === usernameOrEmail
      );
      if (mock && await bcrypt.compare(password, mock.password)) {
        return res.json({
          _id: mock._id,
          fullName: mock.fullName,
          username: mock.username,
          email: mock.email,
          role: mock.role,
          preferredLanguage: mock.preferredLanguage,
          token: generateToken(mock._id),
        });
      }

      return res.status(401).json({ message: 'Invalid credentials' });
    } catch (dbError) {
      const bcrypt = require('bcrypt');
      const mock = mockUsers.find(
        u => u.email === usernameOrEmail || u.username === usernameOrEmail
      );
      if (mock && await bcrypt.compare(password, mock.password)) {
        return res.json({
          _id: mock._id,
          fullName: mock.fullName,
          username: mock.username,
          email: mock.email,
          role: mock.role,
          preferredLanguage: mock.preferredLanguage,
          token: generateToken(mock._id),
        });
      }
      return res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error during login' });
  }
};

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
export const getUserProfile = async (req: any, res: Response) => {
  if (req.user) {
    let user = req.user;
    if (mongoose.connection.readyState === 1 && req.user._id) {
      try {
        const dbUser = await User.findById(req.user._id);
        if (dbUser) user = dbUser;
      } catch {
        // fallback to memory
      }
    }
    const mock = mockUsers.find(u => u._id === req.user._id);
    if (mock) user = mock;

    res.json({
      _id: user._id,
      fullName: user.fullName || 'Rakshak User',
      username: user.username || 'user',
      email: user.email || 'user@cyberrakshak.in',
      role: user.role || 'USER',
      preferredLanguage: user.preferredLanguage || 'en',
      createdAt: user.createdAt || new Date().toISOString(),
    });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
export const updateUserProfile = async (req: any, res: Response) => {
  try {
    const { fullName, preferredLanguage } = req.body;
    const userId = req.user._id;

    if (mongoose.connection.readyState === 1) {
      const user = await User.findById(userId);
      if (user) {
        if (fullName) user.fullName = fullName;
        if (preferredLanguage) user.preferredLanguage = preferredLanguage;
        const updated = await user.save();
        return res.json({
          _id: updated._id,
          fullName: updated.fullName,
          username: updated.username,
          email: updated.email,
          role: updated.role,
          preferredLanguage: updated.preferredLanguage,
          createdAt: updated.createdAt,
        });
      }
    }

    const mock = mockUsers.find(u => u._id === userId);
    if (mock) {
      if (fullName) mock.fullName = fullName;
      if (preferredLanguage) mock.preferredLanguage = preferredLanguage;
      return res.json({
        _id: mock._id,
        fullName: mock.fullName,
        username: mock.username,
        email: mock.email,
        role: mock.role,
        preferredLanguage: mock.preferredLanguage,
        createdAt: mock.createdAt || new Date().toISOString(),
      });
    }

    return res.status(404).json({ message: 'User not found' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error updating profile' });
  }
};

// @desc    Change user password
// @route   PUT /api/auth/password
// @access  Private
export const changePassword = async (req: any, res: Response) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.user._id;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Please provide current and new passwords' });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    const bcrypt = require('bcrypt');

    if (mongoose.connection.readyState === 1) {
      const user = await User.findById(userId).select('+password');
      if (user) {
        const isMatch = await user.comparePassword(currentPassword);
        if (!isMatch) {
          return res.status(400).json({ message: 'Current password is incorrect' });
        }
        user.password = newPassword;
        await user.save();
        return res.json({ message: 'Password changed successfully' });
      }
    }

    const mock = mockUsers.find(u => u._id === userId);
    if (mock) {
      const isMatch = await bcrypt.compare(currentPassword, mock.password);
      if (!isMatch) {
        return res.status(400).json({ message: 'Current password is incorrect' });
      }
      const salt = await bcrypt.genSalt(10);
      mock.password = await bcrypt.hash(newPassword, salt);
      return res.json({ message: 'Password changed successfully' });
    }

    return res.status(404).json({ message: 'User not found' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error changing password' });
  }
};
