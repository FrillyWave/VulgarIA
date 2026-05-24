import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ARTICLES_DIR = path.resolve(__dirname, '../data/articles');
const SIMPLIFIED_DIR = path.resolve(__dirname, '../data/simplified');

// Retourne la liste complète des articles (bruts) pour la page liste
export const getArticles = async (req, res) => {
  try {
    // uniquement les articles vulgarisés
    const files = await fs.readdir(SIMPLIFIED_DIR);

    const jsonFiles = files
      .filter(f => f.endsWith('.json'))
      .slice(0, 40);

    const articles = await Promise.all(
      jsonFiles.map(async (file) => {

        const simplifiedContent = await fs.readFile(
          path.join(SIMPLIFIED_DIR, file),
          'utf-8'
        );

        const simplified = JSON.parse(simplifiedContent);

        const articlePath = path.join(
          ARTICLES_DIR,
          `${simplified.id}.json`
        );

        let original = {};

        try {
          const originalContent = await fs.readFile(articlePath, 'utf-8');
          original = JSON.parse(originalContent);
        } catch (e) {}

        return {
          id: simplified.id,
          title: simplified.title || 'Sans titre',
          abstract: simplified.summary || '',
          domain:
            (original.categories && original.categories[0]) ||
            'Général'
        };
      })
    );

    res.json(articles);

  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: 'Erreur chargement articles'
    });
  }
};

// Retourne la version simplifiée pour la page détail
export const getArticleById = async (req, res) => {
  try {
    const { id } = req.params;
    const simplifiedPath = path.join(SIMPLIFIED_DIR, `${id}.json`);
    const articlePath = path.join(ARTICLES_DIR, `${id}.json`);

    let finalData = {};
    try {
      const content = await fs.readFile(simplifiedPath, 'utf-8');
      finalData = JSON.parse(content);
    } catch (e) {
      // Fallback si non vulgarisé
      const content = await fs.readFile(articlePath, 'utf-8');
      const original = JSON.parse(content);
      finalData = {
        id: original.id,
        title: original.title,
        summary: original.abstract,
        simplified: "Cet article n'a pas encore été vulgarisé par l'IA.",
        why_it_matters: "L'IA est en cours de traitement."
      };
    }

    // Complément avec les infos d'origine
    try {
      const originalContent = await fs.readFile(articlePath, 'utf-8');
      const original = JSON.parse(originalContent);
      finalData.domain = (original.categories && original.categories[0]) || 'Général';
      finalData.authors = original.authors || [];
      finalData.published = original.published;
      finalData.pdf_url = original.pdf_url;
    } catch (e) {}

    res.json(finalData);
  } catch (err) {
    res.status(404).json({ error: 'Article introuvable.' });
  }
};
