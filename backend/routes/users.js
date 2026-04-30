import express from 'express';
import { getUsers } from '../controllers/usersController.js';

const router = express.Router();

router.get('/', getUsers);
router.post('/register', createUser);
router.post('/login', loginUser);

export default router;