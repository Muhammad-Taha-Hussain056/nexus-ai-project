import express from 'express';
import { getResearchFeed } from '../controllers/research.controller.js';

const router = express.Router();

router.get('/', getResearchFeed);

export default router;
