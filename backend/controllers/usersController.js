import pool from '../db.js';

export const getUsers = async (req, res) => {
  try {
    const result = await pool.query('SELECT id, email, role, created_at FROM users');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};