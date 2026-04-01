import { Request, Response } from 'express';
import Conversation from '../models/Conversation.js';
import redisClient from '../config/redis.js';
import mongoose from 'mongoose';

/**
 * @swagger
 * /api/chat/conversations:
 *   get:
 *     tags: [Chat]
 *     summary: Get all conversations for current user
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: List of conversations
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Conversation'
 */
export const getConversations = async (req: Request, res: Response) => {
  try {
    const conversations = await Conversation.find({ userId: req.userId }).sort({ updatedAt: -1 });
    res.json(conversations);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * @swagger
 * /api/chat/history/{id}:
 *   get:
 *     tags: [Chat]
 *     summary: Get message history for a specific conversation
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *         description: The conversation ID
 *     responses:
 *       200: { description: Full conversation history }
 *       404: { description: Conversation not found }
 */
export const getChatHistory = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid conversation ID format' });
    }

    const cacheKey = `chat_history_${id}`;
    const cachedData = await redisClient.get(cacheKey);

    if (cachedData) {
      return res.json(JSON.parse(cachedData));
    }

    const conversation = await Conversation.findOne({ _id: id, userId: req.userId });
    if (!conversation) return res.status(404).json({ message: 'Conversation not found' });
    
    await redisClient.set(cacheKey, JSON.stringify(conversation), { EX: 600 }); // Cache for 10 mins

    res.json(conversation);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * @swagger
 * /api/chat/message:
 *   post:
 *     tags: [Chat]
 *     summary: Send a message and get an AI response
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [content]
 *             properties:
 *               id: { type: string, description: "Existing conversation ID (optional)" }
 *               content: { type: string, description: "User message text" }
 *               modelId: { type: string, description: "Selected model ID" }
 *               modelName: { type: string, description: "Selected model name" }
 *     responses:
 *       201: { description: Message sent and AI responded }
 *       400: { description: Invalid input }
 */
export const sendMessage = async (req: Request, res: Response) => {
  try {
    const { id, content, modelId, modelName } = req.body;
    
    if (!content || !content.trim()) {
      return res.status(400).json({ message: 'Content is required' });
    }

    let conversation: any;

    if (id && mongoose.isValidObjectId(id)) {
       conversation = await Conversation.findOne({ _id: id, userId: req.userId });
       if (!conversation) return res.status(404).json({ message: 'Conversation not found' });
    } else {
       conversation = new Conversation({
         userId: req.userId,
         modelId: modelId || 'gpt5',
         modelName: modelName || 'GPT-5 Ultra',
         title: content.substring(0, 30) + '...',
         messages: []
       });
    }

    const userMessage = { 
      role: 'user', 
      content, 
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    };
    conversation.messages.push(userMessage);

    // Mock AI Response Logic
    const aiMessage = { 
      role: 'ai', 
      content: `I've received your query: "${content}". As ${conversation.modelName}, I am ready to assist.`, 
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    };
    conversation.messages.push(aiMessage);
    conversation.updatedAt = new Date() as any;

    await conversation.save();
    
    // Invalidate Cache if we have an ID
    if (conversation._id) await redisClient.del(`chat_history_${conversation._id}`);

    res.status(201).json(conversation);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
