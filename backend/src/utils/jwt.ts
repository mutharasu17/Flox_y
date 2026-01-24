import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'faith-connect-super-secret';
const REFRESH_SECRET = process.env.REFRESH_SECRET || 'faith-connect-refresh-secret';

export const generateTokens = (payload: { userId: string, firebaseUID: string, email: string }) => {
    const accessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });
    const refreshToken = jwt.sign(payload, REFRESH_SECRET, { expiresIn: '7d' });
    return { accessToken, refreshToken };
};

export const verifyAccessToken = (token: string) => {
    return jwt.verify(token, JWT_SECRET) as any;
};

export const verifyRefreshToken = (token: string) => {
    return jwt.verify(token, REFRESH_SECRET) as any;
};
