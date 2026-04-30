import pool from '../db.js';

export const getAllArticlesFromDB = async () => {
  const result = await pool.query('SELECT * FROM articles WHERE id = $1', [id]);
  return result.rows;
};