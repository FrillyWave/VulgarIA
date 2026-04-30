import express from 'express';
import pool from './db.js';
import articlesRoutes from './routes/articles.js';

const app = express();
app.use(express.json());

// test route
app.get('/', async (req, res) => {
  const result = await pool.query('SELECT 1');
  res.json(result.rows);
});

// récupérer users
app.get('/users', async (req, res) => {
  const result = await pool.query('SELECT id, email, role, created_at FROM users');
  res.json(result.rows);
});

// créer user
app.post('/users', async (req, res) => {
  const { email, password } = req.body;

  const result = await pool.query(
    'INSERT INTO users (email, password) VALUES ($1, $2) RETURNING *',
    [email, password]
  );

  res.json(result.rows[0]);
});

app.use('/articles', articlesRoutes);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});