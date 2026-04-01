import express from 'express';
import { getModels, getModelById, seedModels } from '../controllers/models.controller.js';

const router = express.Router();

router.get('/', getModels);
router.get('/:id', getModelById);
router.post('/seed', seedModels);

export default router;
