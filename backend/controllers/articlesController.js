import pool from '../db.js';
import { buildConsensus, articleIdToDbId } from '../utils/articleConsensus.js';

export const getArticles = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM articles');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getArticleConsensus = async (req, res) => {
  try {
    const { articleId } = req.params;
    const dbArticleId = articleIdToDbId(articleId);

    if (!dbArticleId) {
      return res.status(400).json({ error: 'Identifiant d’article invalide' });
    }

    const result = await pool.query(
      'SELECT * FROM comments WHERE article_id = $1',
      [dbArticleId]
    );

    const consensus = buildConsensus(articleId, result.rows);
    res.json(consensus);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};