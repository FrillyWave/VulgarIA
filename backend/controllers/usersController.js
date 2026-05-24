import pool from '../db.js';
import { hashPassword, comparePassword } from '../utils/hash.js';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'vulgaria-dev-secret-change-me';

export const getUsers = async (req, res) => {
  try {
    const result = await pool.query('SELECT id, email, role, created_at FROM users');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Inscription : crée un utilisateur, retourne un JWT et l'utilisateur (sans mdp).
 * Champs acceptés en plus : firstName, lastName, phone (stockés dans le futur si schéma étendu).
 */
export const createUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Vérifie unicité de l'email avant insert
    const existing = await pool.query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    );
    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'Email déjà utilisé', errorKey: 'emailExists' });
    }

    const hashed = await hashPassword(password);

    const result = await pool.query(
      'INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email, role, created_at',
      [email, hashed]
    );

    const user = result.rows[0];
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({ token, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );

    const user = result.rows[0];
    if (!user) {
      return res.status(400).json({ error: 'Utilisateur introuvable', errorKey: 'userNotFound' });
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Mot de passe incorrect', errorKey: 'wrongPassword' });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // On ne renvoie pas le hash
    const { password: _, ...safeUser } = user;
    res.json({ token, user: safeUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Mettre à jour le niveau de lecture
export const updateReadingLevel = async (req, res) => {
  try {
    const { userId } = req.params;
    const { readingLevel } = req.body;

    if (!['beginner', 'intermediate', 'advanced'].includes(readingLevel)) {
      return res.status(400).json({ error: 'Invalid reading level' });
    }

    const result = await pool.query(
      'UPDATE users SET reading_level = $1 WHERE id = $2 RETURNING id, email, reading_level',
      [readingLevel, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Obtenir le profil utilisateur avec niveau
export const getUserProfile = async (req, res) => {
  try {
    const { userId } = req.params;

    const result = await pool.query(
      'SELECT id, email, reading_level, role, created_at FROM users WHERE id = $1',
      [userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};