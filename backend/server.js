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

// CORS - autorise le frontend à appeler l'API depuis le navigateur
app.use(cors({
  origin: true,
  credentials: true,
}));
app.use(express.json({ limit: '2mb' }));

// Healthcheck
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', db: 'connected' });
  } catch (err) {
    res.status(500).json({ status: 'degraded', db: 'down', error: err.message });
  }
});

// Routes API (préfixées /api pour clarté)
app.use('/api/articles', articlesRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/comments', commentsRoutes);
app.use('/api/chatbot', chatbotRoutes);

// Compatibilité avec l'ancien préfixe (sans /api)
app.use('/articles', articlesRoutes);
app.use('/users', usersRoutes);
app.use('/comments', commentsRoutes);
app.use('/chatbot', chatbotRoutes);
app.use('/articles/compare', compareRoutes);

<<<<<<< HEAD
// ----- Serveur statique pour le frontend -----
// Le frontend et la landing sont servis depuis la racine du repo
app.use('/frontend', express.static(path.join(ROOT, 'frontend')));
app.use('/assets', express.static(path.join(ROOT, 'frontend', 'assets')));

// Landing page
app.get('/', (req, res) => {
  res.sendFile(path.join(ROOT, 'index.html'));
});

// Fallback 404 JSON pour les routes /api inconnues
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Endpoint introuvable' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🧪 Vulgaria API running on http://localhost:${PORT}`);
});

export default app;
=======
app.listen(3000, () => {
  console.log('Server running on port 3000');
});
>>>>>>> 6ddde32 ([MODIF] changes to server settings)
