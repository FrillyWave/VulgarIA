import pool from '../db.js';
import { spawn } from 'child_process';

function callPythonChatbot(message) {
  return new Promise((resolve, reject) => {
    const py = spawn('python', ['backend/chatbot/runner.py', message]);

    let output = '';
    let error = '';

    py.stdout.on('data', (data) => {
      output += data.toString();
    });

    py.stderr.on('data', (data) => {
      error += data.toString();
    });

    py.on('close', (code) => {
      if (code !== 0) {
        return reject(error || 'Python error');
      }
      resolve(output.trim());
    });
  });
}

export const getChatbot = async (req, res) => {
  try {
    const { message } = req.body || {};

    if (!message || !message.trim()) {
      return res.status(400).json({ error: 'Message requis' });
    }

    // 🔥 VRAI IA ICI
    const response = await callPythonChatbot(message);

    const userId = req.user?.userId || null;

    if (userId) {
      try {
        await pool.query(
          'INSERT INTO chatbot (user_id, message, response) VALUES ($1, $2, $3)',
          [userId, message, response]
        );
      } catch (e) {
        console.warn('[chatbot] DB error:', e.message);
      }
    }

    res.json({ response });

  } catch (err) {
    console.error('[chatbot error]', err);
    res.status(500).json({ error: 'Chatbot error', details: err.message });
  }
};