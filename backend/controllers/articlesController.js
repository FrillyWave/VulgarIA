import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ARTICLES_DIR = path.resolve(__dirname, '../data/articles');
const SIMPLIFIED_DIR = path.resolve(__dirname, '../data/simplified');

// ── Cache mémoire de la liste publique des articles ────────────────
// Évite de relire ~500 fichiers à chaque requête.
let LIST_CACHE = null;
let LIST_CACHE_AT = 0;
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 min

async function buildList() {
  const files = await fs.readdir(SIMPLIFIED_DIR);
  const jsonFiles = files.filter(f => f.endsWith('.json'));

  const articles = [];
  for (const file of jsonFiles) {
    try {
      const raw = await fs.readFile(path.join(SIMPLIFIED_DIR, file), 'utf-8');
      const simplified = JSON.parse(raw);
      // Les catégories sont incluses directement dans le fichier "simplified"
      // donc plus besoin d'aller lire le fichier "original".
      const cats = simplified.categories || [];
      articles.push({
        id: simplified.id,
        title: simplified.title || 'Sans titre',
        abstract: simplified.summary || '',
        simplified: simplified.simplified || '',
        domain: cats[0] || 'Général',
      });
    } catch (e) {
      // Skip malformed file
    }
  }
  return articles;
}

// Retourne la liste complète des articles pour la page liste
export const getArticles = async (req, res) => {
  try {
    const now = Date.now();
    if (!LIST_CACHE || (now - LIST_CACHE_AT) > CACHE_TTL_MS) {
      LIST_CACHE = await buildList();
      LIST_CACHE_AT = now;
    }
    res.json(LIST_CACHE);
  } catch (err) {
    console.error('[articles] getArticles error:', err);
    res.status(500).json({ error: 'Erreur chargement articles' });
  }
};

// Retourne un article détaillé (vulgarisé + méta) pour la page explain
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
      // Fallback si pas de version vulgarisée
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

    // Complète avec les infos d'origine (autoritatives) si présentes
    try {
      const originalContent = await fs.readFile(articlePath, 'utf-8');
      const original = JSON.parse(originalContent);
      finalData.domain = (original.categories && original.categories[0]) || finalData.domain || 'Général';
      finalData.authors = original.authors || finalData.authors || [];
      finalData.published = original.published || finalData.published;
      finalData.pdf_url = original.pdf_url || finalData.pdf_url;
      finalData.abstract = original.abstract || finalData.abstract;
    } catch (e) {
      // Pas grave si le fichier d'origine est absent
      if (!finalData.domain && finalData.categories) {
        finalData.domain = finalData.categories[0] || 'Général';
      }
    }

    res.json(finalData);
  } catch (err) {
    console.error('[articles] getArticleById error:', err);
    res.status(404).json({ error: 'Article introuvable.' });
  }
};
