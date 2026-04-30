import pool from '../db.js';

export const getAllUsersFromDB = async () => {
  const result = await pool.query('SELECT id, email, role, created_at FROM users');
  return result.rows;
};