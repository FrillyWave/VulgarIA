import express from 'express';
import { getUsers, createUser, loginUser, updateReadingLevel, getUserProfile } from '../controllers/usersController.js';
import { validateRegister, validateLogin } from '../middleware/validate.js';

const router = express.Router();

router.get('/', getUsers);
router.post('/register', validateRegister, createUser);
router.post('/login', validateLogin, loginUser);
router.get('/:userId', getUserProfile) ;
router.put('/:userId/reading-level', updateReadingLevel);

export default router;
