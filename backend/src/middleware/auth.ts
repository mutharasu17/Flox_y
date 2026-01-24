import type { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../utils/jwt.js';

export interface AuthRequest extends Request {
    user?: {
        userId: string;
        firebaseUID: string;
        email: string;
    };
}

export const authenticateJWT = (req: AuthRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (authHeader) {
        const token = authHeader.split(' ')[1];

        try {
            const decoded = verifyAccessToken(token);
            req.user = decoded;
            next();
        } catch (err) {
            return res.status(403).json({ success: false, message: 'Invalid or expired token' });
        }
    } else {
        res.status(401).json({ success: false, message: 'Authorization header missing' });
    }
};
