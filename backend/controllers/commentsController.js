import pool from '../db.js';

export const getComments = async (req, res) => {
  try {
    const { articleId } = req.params;
    const result = await pool.query(
      `
      SELECT comments.*, users.username
      FROM comments
      JOIN users ON comments.user_id = users.id
      WHERE article_id = $1
      ORDER BY created_at DESC
      `,
      [articleId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};

export const createComment = async (req, res) => {
  const { content, article_id } = req.body;
  if (!content || !article_id) {
    return res.status(400).json({
      error: 'Champs requis'
    });
  }

  try {
    const result = await pool.query(
      `
      INSERT INTO comments (user_id, article_id, content)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      [req.user.userId, article_id, content]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};