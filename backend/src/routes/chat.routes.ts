import express from 'express';
import { getConversations, getChatHistory, sendMessage } from '../controllers/chat.controller.js';
import authMiddleware from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/conversations', authMiddleware, getConversations);
router.get('/history/:id', authMiddleware, getChatHistory);
router.post('/message', authMiddleware, sendMessage);

export default router;
