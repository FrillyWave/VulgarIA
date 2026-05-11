import pool from '../db.js';
import { extractKeywords } from '../utils/keywords.js';

export const compareArticles = async (req, res) => {
  try {
    const { articleIds } = req.body;

    // avoir 2 articles pour comparer = sécurité
    if (!articleIds || articleIds.length < 2) {
        return res.status(400).json({
            error: 'Il faut au moins 2 articles'
        });
    }

    // récupérer articles
    const result = await pool.query(
        'SELECT * FROM articles WHERE id = ANY($1)',
        [articleIds]
    );

    const articles = result.rows;

    // tags des deux premiers articles
    const tags1 = articles[0].tags || [];
    const tags2 = articles[1].tags || [];

    const similarities = tags1.filter(
        tag => tags2.includes(tag)
    );

    // voir similarités
    const uniqueToArticle1 = tags1.filter(
        tag => !tags2.includes(tag)
    );

    const uniqueToArticle2 = tags2.filter(
        tag => !tags1.includes(tag)
    );

    // voir différences
    const differences = {
        article1: uniqueToArticle1,
        article2: uniqueToArticle2
    };

    // extraction des keywords
    const keywords1 = extractKeywords(
    articles[0].simplified_content
    );

    const keywords2 = extractKeywords(
    articles[1].simplified_content
    );

    // Similaritös des keywords
    const commonKeywords = keywords1.filter(
        word => keywords2.includes(word)
    );

    // score de similaritös
    const totalTags = new Set([...tags1, ...tags2]).size;

  const similarityScore = totalTags === 0
    ? 0
    : Math.round((similarities.length / totalTags) * 100);

    // résumé simple
    const summary = `
    Les deux articles abordent principalement ${similarities.join(', ')}.

    Le premier article insiste davantage sur ${uniqueToArticle1.join(', ')},
    tandis que le second traite plutôt de ${uniqueToArticle2.join(', ')}.

    Le score global de similarité est de ${similarityScore}%.
    `;

    const sources = [
        {
            title: articles[0].title,
            source: articles[0].source_name,
            url: articles[0].source_url
        },
        {
            title: articles[1].title,
            source: articles[1].source_name,
            url: articles[1].source_url
        }
    ]

    res.json({
      similarities,
      commonKeywords,
      differences,
      similarityScore,
      summary,
      sources
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};