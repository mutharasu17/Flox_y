import { Request, Response, NextFunction } from 'express';

export const validateFirebaseUID = (req: Request, res: Response, next: NextFunction) => {
    const { firebaseUID } = req.body;

    if (!firebaseUID) {
        return res.status(400).json({
            success: false,
            message: 'firebaseUID is required for this operation'
        });
    }

    // In a real app, you might verify this against Firebase Admin SDK
    // For now, we ensure it exists and matches our Core Rule.
    next();
};
