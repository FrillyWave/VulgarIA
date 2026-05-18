import pool from '../db.js';

export const getAllCommentsFromDB = async (articleId) => {
  const result = await pool.query('SELECT * FROM comments WHERE article_id = $1', [articleId]);
  return result.rows;
};