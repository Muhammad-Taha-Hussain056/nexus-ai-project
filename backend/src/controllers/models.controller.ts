import { Request, Response } from 'express';
import AiModel from '../models/AiModel.js';
import redisClient from '../config/redis.js';

/**
 * @swagger
 * /api/models:
 *   get:
 *     tags: [Models]
 *     summary: Get all available AI models
 *     responses:
 *       200: { description: List of models }
 */
export const getModels = async (_req: Request, res: Response) => {
  try {
    const cacheKey = 'nexus_all_models';
    const cachedData = await redisClient.get(cacheKey);

    if (cachedData) {
      return res.json(JSON.parse(cachedData));
    }

    const models = await AiModel.find();
    await redisClient.set(cacheKey, JSON.stringify(models), { EX: 3600 }); // Cache for 1 hour

    res.json(models);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * @swagger
 * /api/models/{id}:
 *   get:
 *     tags: [Models]
 *     summary: Get model by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Model details }
 *       404: { description: Model not found }
 */
export const getModelById = async (req: Request, res: Response) => {
  try {
    const model = await AiModel.findOne({ id: req.params.id });
    if (!model) return res.status(404).json({ message: 'Model not found' });
    res.json(model);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * @swagger
 * /api/models/seed:
 *   post:
 *     tags: [Models]
 *     summary: Seed models (Internal use)
 */
export const seedModels = async (req: Request, res: Response) => {
  try {
    const { models } = req.body;
    await AiModel.deleteMany({});
    const created = await AiModel.insertMany(models);
    await redisClient.del('nexus_all_models');
    res.status(201).json({ message: 'Models seeded successfully', count: created.length });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
