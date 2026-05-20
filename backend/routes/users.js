import express from 'express';
import { getUsers, createUser, loginUser } from '../controllers/usersController.js';
import { validateRegister, validateLogin } from '../middleware/validate.js';

const router = express.Router();

router.get('/', getUsers);
router.post('/register', validateRegister, createUser);
router.post('/login', validateLogin, loginUser);

export default router;
