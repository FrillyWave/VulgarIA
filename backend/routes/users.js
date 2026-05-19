import express from 'express';
import { getUsers, createUser, loginUser, updateReadingLevel, getUserProfile } from '../controllers/usersController.js';

const router = express.Router();

router.get('/', getUsers);
router.get('/:userId', getUserProfile);
router.post('/register', createUser);
router.post('/login', loginUser);
router.put('/:userId/reading-level', updateReadingLevel);

export default router;