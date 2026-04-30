import pool from '../db.js';

export const getComments = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM comments WHERE article_id = $1',
      [articleId]);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};