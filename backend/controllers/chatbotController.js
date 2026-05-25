import pool from '../db.js';
import axios from 'axios';

const PYTHON_URL = process.env.CHATBOT_URL || 'http://localhost:5001/chat';

export const getChatbot = async (req, res) => {
  try {
    const { message, history = [] } = req.body || {};

    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'Message requis' });
    }

    const userId = req.user?.userId || null;

    let dbHistory = [];

    if (userId) {
      const result = await pool.query(
        `
        SELECT message, response
        FROM chatbot
        WHERE user_id = $1
        ORDER BY created_at DESC
        LIMIT 5
        `,
        [userId]
      );

      dbHistory = result.rows
        .reverse()
        .flatMap(row => ([
          { role: 'user', content: row.message },
          { role: 'assistant', content: row.response }
        ]));
    }


    const finalHistory = [
      ...dbHistory,
      ...(Array.isArray(history) ? history : [])
    ];

    const { data } = await axios.post(
      PYTHON_URL,
      {
        message,
        history: finalHistory
      },
      { timeout: 120000 }
    );

    const response = data.response;

    if (userId) {
      await pool.query(
        `
        INSERT INTO chatbot (user_id, message, response)
        VALUES ($1, $2, $3)
        `,
        [userId, message, response]
      ).catch(e => console.warn('[chatbot db]', e.message));
    }

    return res.json({ response });

  } catch (err) {
    console.error('[chatbot error]', err.message);
    return res.status(500).json({
      error: 'Chatbot error',
      details: err.message
    });
  }
};