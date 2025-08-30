import express from 'express';
import { register, login } from '../controllers/authController.js';

const router = express.Router();

// POST: Register a new user
router.post('/register', register);

// POST: Login an existing user
router.post('/login', login);

export default router;