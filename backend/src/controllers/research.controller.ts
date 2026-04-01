import { Request, Response } from 'express';
import Research from '../models/Research.js';

/**
 * @swagger
 * /api/research:
 *   get:
 *     tags: [Research]
 *     summary: Get AI research breakthroughs feed
 */
export const getResearchFeed = async (_req: Request, res: Response) => {
  try {
    const feed = await Research.find().sort({ createdAt: -1 });
    res.json(feed);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
