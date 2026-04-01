import { Request, Response } from 'express';
import Agent from '../models/Agent.js';

/**
 * @swagger
 * /api/agents:
 *   get:
 *     tags: [Agents]
 *     summary: Get all agent templates
 */
export const getAgents = async (_req: Request, res: Response) => {
  try {
    const agents = await Agent.find().sort({ createdAt: -1 });
    res.json(agents);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * @swagger
 * /api/agents:
 *   post:
 *     tags: [Agents]
 *     summary: Create a custom agent
 *     security: [{ bearerAuth: [] }]
 */
export const createAgent = async (req: Request, res: Response) => {
  try {
    const { title, description, icon, tags, model } = req.body;
    const newAgent = new Agent({
      id: `custom-${Date.now()}`,
      title,
      description,
      icon,
      tags,
      model
    });
    await newAgent.save();
    res.status(201).json(newAgent);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};
