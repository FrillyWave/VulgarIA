import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import pool from '../db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SIMPLIFIED_DIR = path.resolve(__dirname, '../data/simplified');
const ARTICLES_DIR = path.resolve(__dirname, '../data/articles');

// -------------------------------------------------------------
// Cache d'index inversé chargé une seule fois au premier appel.
// On utilise un score TF-IDF léger pour trouver l'article qui
// répond le mieux à la question de l'utilisateur.
// -------------------------------------------------------------

let CORPUS = null; // [{ id, title, text, tokens, tf, domain }]
let IDF = null;

// Mots vides français + anglais courants
const STOPWORDS = new Set([
  // français
  'le','la','les','un','une','des','de','du','d','l','et','ou','mais','donc','or','ni','car',
  'que','qui','quoi','dont','où','est','sont','être','avoir','a','ont','en','y','à','au','aux',
  'ce','cet','cette','ces','ses','son','sa','leur','leurs','mon','ma','mes','ton','ta','tes',
  'je','tu','il','elle','on','nous','vous','ils','elles','se','me','te','lui','leur','par','pour',
  'avec','sans','sous','sur','dans','vers','chez','entre','depuis','pendant','quel','quelle','quels','quelles',
  'plus','moins','très','trop','peu','aussi','encore','déjà','tout','tous','toute','toutes','aucun','aucune',
  'comme','si','quand','comment','pourquoi','parce','alors','ainsi','c','n','s','t','j','m',
  'cela','ça','ceci','celui','celle','ceux','celles','même','autre','autres','quelque','quelques',
  // anglais
  'the','a','an','and','or','but','of','to','in','on','at','for','with','by','from','as','is','are',
  'was','were','be','been','being','has','have','had','do','does','did','this','that','these','those',
  'it','its','they','them','their','there','here','what','which','who','whom','whose','where','when',
  'why','how','can','could','should','would','will','shall','may','might','must','about','than','then',
  'so','if','not','no','yes'
]);

function tokenize(s) {
  if (!s) return [];
  return s
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // enlève accents
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length >= 3 && !STOPWORDS.has(t));
}

async function buildCorpus() {
  if (CORPUS) return;
  console.log('[chatbot] Indexation du corpus…');
  const files = await fs.readdir(SIMPLIFIED_DIR);
  const docs = [];
  for (const f of files.filter(x => x.endsWith('.json'))) {
    try {
      const raw = await fs.readFile(path.join(SIMPLIFIED_DIR, f), 'utf-8');
      const j = JSON.parse(raw);
      const text = [j.title, j.simplified, j.summary, j.why_it_matters]
        .filter(Boolean).join(' ');
      const toks = tokenize(text);
      const tf = {};
      for (const t of toks) tf[t] = (tf[t] || 0) + 1;
      docs.push({
        id: j.id,
        title: j.title || 'Sans titre',
        simplified: j.simplified || '',
        why_it_matters: j.why_it_matters || '',
        summary: j.summary || '',
        domain: j.domain_key || 'gen',
        tokens: toks,
        tf,
      });
    } catch (e) {
      // skip malformed
    }
  }

  // IDF
  const df = {};
  for (const d of docs) {
    const seen = new Set(Object.keys(d.tf));
    for (const t of seen) df[t] = (df[t] || 0) + 1;
  }
  const N = docs.length;
  IDF = {};
  for (const t in df) IDF[t] = Math.log((N + 1) / (df[t] + 1)) + 1;

  CORPUS = docs;
  console.log(`[chatbot] ${docs.length} articles indexés.`);
}

function scoreDoc(queryTokens, doc) {
  let score = 0;
  for (const qt of queryTokens) {
    if (doc.tf[qt]) {
      const tf = 1 + Math.log(doc.tf[qt]);
      const idf = IDF[qt] || 1;
      score += tf * idf;
    }
  }
  // Bonus si le mot apparait dans le titre
  const titleToks = new Set(tokenize(doc.title));
  for (const qt of queryTokens) if (titleToks.has(qt)) score += 2.0;
  return score;
}

function topMatches(query, k = 3) {
  const qToks = tokenize(query);
  if (qToks.length === 0) return [];
  const scored = CORPUS
    .map(d => ({ doc: d, score: scoreDoc(qToks, d) }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
  return scored;
}

// Détecte les intentions courantes pour des réponses spéciales
function detectIntent(msg) {
  const m = msg.toLowerCase().trim();
  if (/^(bonjour|salut|coucou|hey|hello|hi|bonsoir)[\s!?.]*$/.test(m)) return 'greeting';
  if (/^(merci|thanks|thank you|cool|super|génial)[\s!?.]*$/.test(m)) return 'thanks';
  if (/(qui es[ -]?tu|t['e]s qui|c['e]st quoi vulgaria|what are you|who are you)/.test(m)) return 'identity';
  if (/^(aide|help|aidez|comment ça marche)[\s!?.]*$/.test(m)) return 'help';
  if (/au revoir|bye|à bientôt/.test(m)) return 'bye';
  return null;
}

function buildAnswer(message) {
  const intent = detectIntent(message);
  if (intent === 'greeting') {
    return "Bonjour 👋 ! Je suis VulgarIA, votre assistant en vulgarisation scientifique. Posez-moi une question sur un sujet scientifique (biologie, physique, IA, climat, médecine…) et je trouverai un article qui y répond.";
  }
  if (intent === 'thanks') {
    return "Avec plaisir ! N'hésitez pas si vous voulez creuser un autre sujet.";
  }
  if (intent === 'identity') {
    return "Je suis VulgarIA, un assistant qui puise dans une base de plus de 400 articles scientifiques vulgarisés pour répondre à vos questions. Demandez-moi ce que vous voulez sur la science actuelle !";
  }
  if (intent === 'help') {
    return "C'est simple : posez votre question en français (par exemple « Qu'est-ce que CRISPR ? » ou « Comment fonctionnent les ondes gravitationnelles ? ») et je chercherai l'article le plus pertinent de la base pour vous expliquer.";
  }
  if (intent === 'bye') {
    return "À bientôt sur VulgarIA ! 🔬";
  }

  const matches = topMatches(message, 3);
  if (matches.length === 0 || matches[0].score < 1.0) {
    // Suggestion par défaut
    const samples = [];
    if (CORPUS) {
      for (let i = 0; i < 3 && samples.length < 3; i++) {
        const d = CORPUS[Math.floor(Math.random() * CORPUS.length)];
        if (!samples.includes(d.title)) samples.push(d.title);
      }
    }
    return "Je n'ai pas trouvé d'article correspondant précisément à votre question. Essayez de reformuler avec des mots-clés plus spécifiques (par exemple un nom de technologie, un domaine scientifique, ou une question concrète).\n\nVoici quelques sujets que vous pouvez explorer :\n• " + samples.join("\n• ");
  }

  const best = matches[0].doc;
  let answer = `📖 **${best.title}**\n\n${best.simplified}`;
  if (best.why_it_matters) {
    answer += `\n\n💡 *Pourquoi c'est important :* ${best.why_it_matters}`;
  }
  if (matches.length > 1) {
    answer += "\n\n🔎 Sujets liés :";
    for (let i = 1; i < matches.length; i++) {
      answer += `\n• ${matches[i].doc.title}`;
    }
  }
  return answer;
}

export const getChatbot = async (req, res) => {
  try {
    const { message } = req.body || {};
    if (!message || !message.trim()) {
      return res.status(400).json({ error: 'Message requis' });
    }

    await buildCorpus();
    const response = buildAnswer(message);

    const userId = req.user?.userId || null;
    if (userId) {
      try {
        await pool.query(
          'INSERT INTO chatbot (user_id, message, response) VALUES ($1, $2, $3)',
          [userId, message, response]
        );
      } catch (e) {
        // DB indisponible -> on continue silencieusement
      }
    }

    res.json({ response });
  } catch (err) {
    console.error('[chatbot error]', err);
    res.status(500).json({
      error: 'Chatbot error',
      details: err.message,
      response: "Désolé, je rencontre un problème technique. Réessayez dans un instant."
    });
  }
};
