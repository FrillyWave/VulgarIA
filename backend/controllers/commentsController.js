import pool from '../db.js';

export const getComments = async (req, res) => {
  try {
    const { articleId } = req.params;

    const result = await pool.query(
      'SELECT * FROM comments WHERE article_id = $1',
      [articleId]
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//créer un commentaire
export const createComment = async (req, res) => {
  const { content, article_id } = req.body;
  if (!content || !article_id) {
  return res.status(400).json({ error: 'Champs requis' });
  }

  try {
    //const { content, article_id } = req.body;

    const result = await pool.query(
      'INSERT INTO comments (user_id, article_id, content) VALUES ($1, $2, $3) RETURNING *',
      [req.user.userId, article_id, content] // req.user vient du middleware auth
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};