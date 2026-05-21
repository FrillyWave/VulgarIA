import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

import pool from './db.js';
import articlesRoutes from './routes/articles.js';
import usersRoutes from './routes/users.js';
import commentsRoutes from './routes/comments.js';
import chatbotRoutes from './routes/chatbot.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const app = express();

/* Autorise le frontend à appeler l'API */
app.use(cors({
  origin: true,
  credentials: true,
}));
app.use(express.json({ limit: '2mb' }));

/* Vérifie que l'API et la DB répondent */
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', db: 'connected' });
  } catch (err) {
    res.status(500).json({ status: 'degraded', db: 'down', error: err.message });
  }
});

/* Routes API principales */
app.use('/api/articles', articlesRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/comments', commentsRoutes);
app.use('/api/chatbot', chatbotRoutes);

/* Anciennes routes gardées pour compatibilité */
app.use('/articles', articlesRoutes);
app.use('/users', usersRoutes);
app.use('/comments', commentsRoutes);
app.use('/chatbot', chatbotRoutes);

/* Fichiers statiques frontend */
app.use('/frontend', express.static(path.join(ROOT, 'frontend')));
app.use('/assets', express.static(path.join(ROOT, 'frontend', 'assets')));

/* Page d'accueil */
app.get('/', (req, res) => {
  res.sendFile(path.join(ROOT, 'index.html'));
});

/* Réponse 404 pour API inconnue */
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Endpoint introuvable' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Vulgaria API running on http://localhost:${PORT}`);
});

export default app;