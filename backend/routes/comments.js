import express from 'express';
import { getComments, createComment } from '../controllers/commentsController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.get('/:articleId', getCommentsByArticle);
router.post('/', authMiddleware, createComment);

export default router;