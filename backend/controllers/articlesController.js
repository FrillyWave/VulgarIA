import pool from '../db.js';
import { buildConsensus, articleIdToDbId } from '../utils/articleConsensus.js';

export const getArticles = async (req, res) => {
  try {
    // Pour l'instant on retourne tous les articles
    // Si un user_id est fourni, on peut chercher son niveau
    const result = await pool.query(`
      SELECT id, title, original_content, simplified_content, source_url, created_at
      FROM articles
      ORDER BY created_at DESC
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Obtenir un article spécifique avec le contenu adapté au niveau de l'utilisateur
export const getArticleByLevel = async (req, res) => {
  try {
    const { articleId } = req.params;
    const { userId } = req.query;

    const article = await pool.query(
      'SELECT * FROM articles WHERE id = $1',
      [articleId]
    );

    if (article.rows.length === 0) {
      return res.status(404).json({ error: 'Article not found' });
    }

    let content = article.rows[0].original_content;

    // Si un userId est fourni, récupérer son niveau
    if (userId) {
      const user = await pool.query(
        'SELECT reading_level FROM users WHERE id = $1',
        [userId]
      );

      if (user.rows.length > 0) {
        const level = user.rows[0].reading_level;
        
        if (level === 'beginner' && article.rows[0].simplified_content) {
          content = article.rows[0].simplified_content;
        } else if (level === 'intermediate' && article.rows[0].simplified_content) {
          // Version intermédiaire (on pourrait la créer)
          content = article.rows[0].simplified_content;
        }
        // advanced utilise le contenu original
      }
    }

    res.json({
      ...article.rows[0],
      content
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Mettre à jour le niveau de l'utilisateur
export const updateUserReadingLevel = async (req, res) => {
  try {
    const { userId } = req.params;
    const { readingLevel } = req.body;

    if (!['beginner', 'intermediate', 'advanced'].includes(readingLevel)) {
      return res.status(400).json({ error: 'Invalid reading level' });
    }

    const result = await pool.query(
      'UPDATE users SET reading_level = $1 WHERE id = $2 RETURNING *',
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

// Obtenir le consensus scientifique d'un article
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