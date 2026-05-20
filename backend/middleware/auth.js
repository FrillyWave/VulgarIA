import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'vulgaria-dev-secret-change-me';

export const authMiddleware = (req, res, next) => {
  const header = req.headers.authorization || '';
  // Accepte "Bearer <token>" ou juste "<token>"
  const token = header.startsWith('Bearer ') ? header.slice(7) : header;

  if (!token) {
    return res.status(401).json({ error: 'Non autorisé' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ error: 'Token invalide' });
  }
};

/**
 * Auth optionnelle : si un token est fourni et valide, on remplit req.user.
 * Sinon, on continue sans erreur (utile pour /chatbot par ex.).
 */
export const optionalAuth = (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : header;
  if (!token) return next();
  try {
    req.user = jwt.verify(token, JWT_SECRET);
  } catch {
    // ignore
  }
  next();
};
