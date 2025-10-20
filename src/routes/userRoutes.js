import express from 'express';
import { getUsers, uploadAvatar, updateProfile } from '../controllers/userController.js';
import { verifyToken } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// hanya bisa diakses user yang punya token
router.get('/', verifyToken, getUsers);
router.post('/avatar', verifyToken, upload.single('file'), uploadAvatar);
router.put('/update', verifyToken, updateProfile); // fitur baru

export default router;
