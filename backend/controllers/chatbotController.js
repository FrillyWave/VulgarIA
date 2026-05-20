import pool from '../db.js';

const ANSWERS = {
  crispr: "CRISPR-Cas9 est un outil d'édition génétique. Imaginez un correcteur orthographique pour l'ADN : un ARN guide localise une séquence précise du génome et la protéine Cas9 agit comme des ciseaux moléculaires. Cela permet de corriger des mutations responsables de maladies génétiques.",
  qubit: "Un qubit est l'unité de base d'un ordinateur quantique. Contrairement à un bit classique (0 ou 1), un qubit peut être 0, 1 ou les deux à la fois grâce à la superposition quantique. Cette propriété permet de traiter beaucoup plus de possibilités simultanément.",
  ocean: "Les océans absorbent environ 30% du CO₂ que nous émettons. Mais cette absorption a des limites : quand l'eau de mer devient saturée, elle ne peut plus en absorber autant. Pire, elle s'acidifie, ce qui menace les écosystèmes marins.",
  adn: "L'ADN et l'ARN sont deux molécules cousines mais différentes. L'ADN est une double hélice qui stocke l'information génétique dans le noyau. L'ARN est simple-brin et sert de « messager » : il copie une partie de l'ADN pour transmettre les instructions de fabrication des protéines.",
  trou_noir: "Un trou noir est une région de l'espace où la gravité est si intense que même la lumière ne peut s'en échapper. Il se forme quand une étoile massive s'effondre sur elle-même. Sa frontière s'appelle l'horizon des événements.",
  default: "Excellente question ! Je suis Vulgo, votre assistant scientifique. Je peux reformuler des concepts complexes, comparer des théories, vous orienter vers des articles et vous aider à comprendre. Pouvez-vous préciser votre question ?",
};

function getAnswer(message = '') {
  const m = String(message).toLowerCase();
  if (m.includes('crispr') || m.includes('génom')) return ANSWERS.crispr;
  if (m.includes('qubit') || m.includes('quantique')) return ANSWERS.qubit;
  if (m.includes('océan') || m.includes('ocean') || m.includes('co2') || m.includes('co₂')) return ANSWERS.ocean;
  if (m.includes('adn') || m.includes('arn') || m.includes('dna') || m.includes('rna')) return ANSWERS.adn;
  if (m.includes('trou noir') || m.includes('black hole') || m.includes('relativité')) return ANSWERS.trou_noir;
  return ANSWERS.default;
}

export const getChatbot = async (req, res) => {
  try {
    const { message } = req.body || {};
    if (!message || !String(message).trim()) {
      return res.status(400).json({ error: 'Message requis' });
    }

    const response = getAnswer(message);

    // L'utilisateur est optionnel - on enregistre la conversation si possible
    const userId = req.user?.userId || null;
    if (userId) {
      try {
        await pool.query(
          'INSERT INTO chatbot (user_id, message, response) VALUES ($1, $2, $3)',
          [userId, message, response]
        );
      } catch (dbErr) {
        // On loggue mais on n'échoue pas la réponse pour autant
        console.warn('[chatbot] DB insert failed:', dbErr.message);
      }
    }

    res.json({ response });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
