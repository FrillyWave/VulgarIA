import express from 'express';
import pool from './db.js'; //
import articlesRoutes from './routes/articles.js'; //
import usersRoutes from './routes/users.js'; //
import commentsRoutes from './routes/comments.js'; //
import chatbotRoutes from './routes/chatbot.js'; //

const app = express();
app.use(express.json()); //

// log si la route est correct
app.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT 1');
    res.json({ status: 'OK', connection: result.rows });
  } catch (err) {
    res.status(500).json({ error: 'Database connection failed' });
  }
});

app.use('/articles', articlesRoutes);
app.use('/users', usersRoutes); // hashing
app.use('/comments', commentsRoutes);
app.use('/chatbot', chatbotRoutes);

app.listen(3000, () => {
  console.log('Server running on port 3000'); //
});