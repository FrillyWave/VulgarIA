import express from 'express';
import { getUsers, registerUser, loginUser } from '../controllers/usersController.js';
import { validateRegister } from '../middleware/validate.js';

const router = express.Router();

router.get('/', getUsers);
router.post('/register', validateRegister, registerUser);
router.post('/login', loginUser);

export default router;