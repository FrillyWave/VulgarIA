import pool from '../db.js';

export const getChatbot = async (req, res) => {
  try {
    const { message } = req.body;

    const response = "Je suis Vulgo, je peux répondre à toutes vos questions !";

    await pool.query(
        'INSERT INTO chatbot (user_id, message, response) VALUES ($1, $2, $3)',
        [1, message, response]
    );

    res.json({response});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};