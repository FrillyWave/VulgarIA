import express from 'express';
import { getArticles, getArticleByLevel, updateUserReadingLevel } from '../controllers/articlesController.js';

const router = express.Router();

router.get('/', getArticles);
router.get('/:articleId', getArticleByLevel);

export default router;