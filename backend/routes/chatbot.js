import express from 'express';
import { getChatbot } from '../controllers/chatbotController.js';
import { optionalAuth } from '../middleware/auth.js';

const router = express.Router();

router.post('/', optionalAuth, getChatbot);

export default router;
