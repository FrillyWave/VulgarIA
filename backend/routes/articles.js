import express from 'express';
import { getArticles, getArticleConsensus } from '../controllers/articlesController.js';

const router = express.Router();

router.get('/', getArticles);
router.get('/:articleId/consensus', getArticleConsensus);

export default router;