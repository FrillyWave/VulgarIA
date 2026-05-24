import express from 'express';

import { getArticles, getArticleConsensus, getArticleByLevel, updateUserReadingLevel } from '../controllers/articlesController.js';

const router = express.Router();

router.get('/', getArticles);

router.get('/:articleId', getArticleByLevel, getArticleConsensus);

export default router;