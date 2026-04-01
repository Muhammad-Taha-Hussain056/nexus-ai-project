import express from 'express';
import { getAgents, createAgent } from '../controllers/agent.controller.js';
import authMiddleware from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/', getAgents);
router.post('/', authMiddleware, createAgent);

export default router;
