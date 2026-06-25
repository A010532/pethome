import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'pethome-secret-key-change-in-production';

export const generateToken = (userId: string, email: string, role: string) => {
  return jwt.sign({ id: userId, email, role }, JWT_SECRET, { expiresIn: '7d' });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, JWT_SECRET) as { id: string; email: string; role: string };
};
