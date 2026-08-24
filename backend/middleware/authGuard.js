import jwt from 'jsonwebtoken';

export function authGuard(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) return res.status(401).json({ success: false, message: 'Bearer token is required' });
  try {
    req.user = jwt.verify(header.slice(7), process.env.JWT_SECRET || 'quickbite-development-secret');
    next();
  } catch {
    res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
}
