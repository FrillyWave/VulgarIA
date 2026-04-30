import express from 'express';
import { getComments } from '../controllers/commentsController.js';

const router = express.Router();

router.get('/:articleId', getCommentsByArticle);
router.post('/', createComment);

export default router;