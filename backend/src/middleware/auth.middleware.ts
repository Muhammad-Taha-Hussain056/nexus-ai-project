import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';

const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) return res.status(401).json({ message: 'No token, authorization denied' });

    const decoded: any = jwt.verify(token, process.env.JWT_SECRET as string);
    req.userId = decoded.id;
    next();
  } catch (err: any) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

export default authMiddleware;
