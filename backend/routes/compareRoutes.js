import express from 'express';
import { compareArticles } from '../controllers/compareController.js';

const router = express.Router();

router.get('/', compareArticles);

export default router;