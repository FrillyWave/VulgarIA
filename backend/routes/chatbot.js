import express from 'express';
import { getChatbot } from '../controllers/chatbotController.js';

const router = express.Router();

router.post('/', getChatbot);

export default router;