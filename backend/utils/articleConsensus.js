const ARTICLE_ID_MAP = {
  a1: 1,
  a2: 2,
  a3: 3,
  a4: 4,
  a5: 5,
  a6: 6,
  a7: 7,
  a8: 8,
  a9: 9,
  a10: 10,
  a11: 11,
  a12: 12,
};

const ARTICLE_INSIGHTS = {
  a1: {
    title: "Comment CRISPR-Cas9 permet d'éditer le génome humain avec précision",
    field: 'génétique',
    summary: "Le consensus scientifique actuel considère CRISPR-Cas9 comme une méthode puissante pour des modifications ciblées du génome, à condition d'une validation rigoureuse et d'un cadre éthique strict.",
    sources: [
      'Études publiées dans Nature et Science',
      'Avis d’experts en génétique moléculaire',
      'Rapports d’organisations de bioéthique',
    ],
    highlights: [
      'Consensus large sur l’efficacité ciblée.',
      'Attention aux effets hors cible et à la gouvernance.',
      'Utilisation clinique encore limitée à des essais contrôlés.',
    ],
  },
  a2: {
    title: "L'ordinateur quantique de Google dépasse le million de qubits logiques",
    field: 'informatique quantique',
    summary: "La communauté scientifique reste prudente : l’atteinte d’un million de qubits logiques est un jalon probant, mais la démonstration d’avantages pratiques reste encore à confirmer.",
    sources: [
      'Articles de Science et Physical Review',
      'Revue de la fiabilité des qubits logiques',
      'Communiqués de l’industrie quantique',
    ],
    highlights: [
      'Progrès significatif sur la tolérance aux erreurs.',
      'Des gains pratiques restent à démontrer.',
      'Consensus prudent, pas d’enthousiasme sans preuves supplémentaires.',
    ],
  },
  a3: {
    title: 'Les océans atteignent un seuil de saturation en carbone',
    field: 'climat',
    summary: "Le consensus scientifique indique que les océans absorbent moins de CO₂ qu’auparavant, ce qui accroît les risques de réchauffement climatique accéléré.",
    sources: [
      'Articles de Cell et Nature Climate Change',
      'Données satellitaires et océanographiques',
      'Rapports du GIEC',
    ],
    highlights: [
      'Les océans restent un puits de carbone majeur.',
      'Le taux d’absorption diminue avec le réchauffement.',
      'Une action climatique urgente est encore recommandée.',
    ],
  },
  a4: {
    title: 'Plasticité synaptique reproduite avec des neurones artificiels en silicium',
    field: 'neurosciences',
    summary: "Les résultats sont perçus comme une avancée prometteuse pour les interfaces cerveau-machine, mais le consensus reste sur la nécessité de validations biologiques plus larges.",
    sources: [
      'Publications PNAS',
      'Avis de neuroscientifiques computationnels',
      'Analyses des applications IA et brain-computer interface',
    ],
    highlights: [
      'Validation importante pour la plasticité artificielle.',
      'Transfert au vivant encore incertain.',
      'Potentiel élevé pour la recherche mais usages encore expérimentaux.',
    ],
  },
  a5: {
    title: 'Les LLM multimodaux repoussent les limites de la compréhension contextuelle',
    field: 'IA',
    summary: "Le consensus scientifique est favorable à l’usage multimodal pour enrichir la compréhension contextuelle, tout en soulignant les limites éthiques et les risques de biais.",
    sources: [
      'ArXiv et publications IA',
      'Rapports industriels sur les LLM multimodaux',
      'Recherches en éthique de l’IA',
    ],
    highlights: [
      'Meilleure compréhension du contexte multimodal.',
      'Les biais et la robustesse restent des enjeux.',
      'Usage prometteur mais surveillance nécessaire.',
    ],
  },
  a6: {
    title: 'Découverte d’une bactérie produisant de l’électricité dans les sédiments marins',
    field: 'biologie',
    summary: "La découverte est bien accueillie comme une preuve de la diversité métabolique microbienne, avec un consensus favorable sur ses applications potentielles en bioénergie.",
    sources: [
      'Nature Microbiology',
      'Articles sur les bactéries électrogènes',
      'Recherches en bioénergie marine',
    ],
    highlights: [
      'Compatibilité avec les modèles de transfert d’électrons microbiens.',
      'Applications de bioénergie encore à tester.',
      'Découverte solide, mais nécessite davantage d’essais in situ.',
    ],
  },
  a7: {
    title: 'Fusion nucléaire : record mondial d’énergie produite à nouveau battu',
    field: 'physique',
    summary: "Le consensus reconnaît ce record comme un jalon technique, mais souligne que la viabilité économique et l’exploitation continue restent à confirmer.",
    sources: [
      'Physical Review Letters',
      'Communiqués ITER',
      'Analyses en énergie de fusion',
    ],
    highlights: [
      'Avancée majeure en production d’énergie.',
      'La marche vers le net energy gain reste longue.',
      'Les enjeux d’échelle et de coût persistent.',
    ],
  },
  a8: {
    title: 'Microplastiques retrouvés dans le tissu cérébral pour la première fois',
    field: 'neurosciences',
    summary: "Le consensus scientifique considère la présence de microplastiques dans le cerveau comme préoccupante, mais des recherches supplémentaires sont nécessaires pour mesurer les effets réels.",
    sources: [
      'Nature Neuroscience',
      'Études toxicologiques des microplastiques',
      'Rapports environnementaux',
    ],
    highlights: [
      'Preuves de contamination établies.',
      'Incidence sur la santé cérébrale encore incertaine.',
      'Le consensus appelle à de nouveaux travaux ciblés.',
    ],
  },
  a9: {
    title: 'L’Antarctique perd des glaces à un rythme record en 2025',
    field: 'climat',
    summary: "Il existe un consensus très fort sur la fonte accélérée des glaces antarctiques et ses impacts géophysiques mondiaux.",
    sources: [
      'Science Advances',
      'Données satellitaires internationales',
      'Rapports du GIEC',
    ],
    highlights: [
      'Science unanime sur la tendance de fonte.',
      'Effets sur les courants océaniques et le niveau de la mer.',
      'Appel à des actions climatiques urgentes.',
    ],
  },
  a10: {
    title: 'L’IA diagnostique le cancer du sein avec 99% de précision',
    field: 'médical',
    summary: "La majorité des experts estime que les IA de diagnostic sont prometteuses, mais que les validations cliniques et la supervision humaine restent indispensables.",
    sources: [
      'The Lancet',
      'Études de validation en radiologie',
      'Recommandations de comités médicaux',
    ],
    highlights: [
      'Précision diagnostique très élevée.',
      'La généralisation nécessite des essais cliniques plus larges.',
      'Le rôle du médecin reste central dans l’interprétation.',
    ],
  },
  a11: {
    title: 'Vaccin ARNm universel contre la grippe en essai clinique de phase III',
    field: 'vaccination',
    summary: "Le consensus scientifique considère le vaccin ARNm universel comme une avancée majeure, mais reste prudent sur les délais et la protection contre toutes les souches.",
    sources: [
      'NEJM',
      'Publications sur les vaccins ARNm',
      'Avis des immunologistes',
    ],
    highlights: [
      'Perspectives fortes sur la couverture de multiples souches.',
      'Protection et durée immunitaire restent à confirmer.',
      'Potentiel élevé, mais développement encore en phase avancée.',
    ],
  },
  a12: {
    title: 'Le James Webb détecte de l’eau liquide sur une exoplanète dans la zone habitable',
    field: 'astronomie',
    summary: "Le consensus scientifique est intrigué et optimiste : les signatures suggèrent de l’eau liquide, mais des données complémentaires sont nécessaires pour confirmer la planète habitable.",
    sources: [
      'Astronomy & Astrophysics',
      'Données JWST',
      'Analyses planétologiques',
    ],
    highlights: [
      'Preuves spectrales cohérentes.',
      'Confirmation finale dépend de mesures futures.',
      'Fort potentiel pour la recherche d’habitabilité.',
    ],
  },
};

const POSITIVE_KEYWORDS = [
  'd accord', 'daccord', 'juste', 'vrai', 'scientifique', 'confirmé', 'preuve', 'soutient', 'solide', 'fiable', 'soutien', 'rassurant', 'consensus', 'probant', 'valide', 'étude', 'bien accueilli', 'favorable', 'encourageant', 'crédible', 'claire', 'pertinent', 'solide', 'exact', 'accepté', 'accepte', 'preuve', 'probable', 'objectif', 'validé', 'validée'
];

const NEGATIVE_KEYWORDS = [
  'doute', 'pas sûr', 'pas sur', 'difficile', 'incertain', 'controverse', 'contesté', 'risqué', 'risques', 'faux', 'impossible', 'problème', 'problématique', 'trop tôt', 'exagéré', 'sans preuve', 'dangereux', 'néanmoins', 'mais', 'critique', 'préoccupant', 'inquiétant', 'sceptique', 'espèce', 'méfiance'
];

function normalizeText(text) {
  return String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '');
}

export function articleIdToDbId(articleId) {
  if (!articleId) return null;
  if (typeof articleId === 'string' && ARTICLE_ID_MAP[articleId]) {
    return ARTICLE_ID_MAP[articleId];
  }
  const candidate = Number(articleId);
  return Number.isInteger(candidate) ? candidate : null;
}

function analyzeCommentSentiment(content) {
  const text = normalizeText(content || '');
  let score = 0;

  for (const keyword of POSITIVE_KEYWORDS) {
    if (text.includes(keyword)) score += 1;
  }
  for (const keyword of NEGATIVE_KEYWORDS) {
    if (text.includes(keyword)) score -= 1;
  }

  if (score > 2) return 1;
  if (score < -2) return -1;
  return 0;
}

export function buildConsensus(articleId, comments = []) {
  const insight = ARTICLE_INSIGHTS[articleId] || {
    title: `Article ${articleId}`,
    field: 'science',
    summary: 'Le consensus scientifique n’est pas encore disponible pour cet article.',
    sources: ['Sources scientifiques ouvertes'],
    highlights: [],
  };

  const commentScores = comments.map((comment) => analyzeCommentSentiment(comment.content));
  const positiveCount = commentScores.filter((value) => value === 1).length;
  const negativeCount = commentScores.filter((value) => value === -1).length;
  const neutralCount = commentScores.filter((value) => value === 0).length;
  const total = comments.length;
  const averageScore = total ? commentScores.reduce((sum, value) => sum + value, 0) / total : 0;

  let consensusLabel = 'Consensus scientifique à compléter';
  let consensusTone = 'neutre';
  let detailText;

  if (total === 0) {
    consensusLabel = 'Consensus scientifique absent';
    detailText = `Aucun commentaire n’est encore disponible pour cet article. À partir des sources scientifiques, on constate que ${insight.summary}`;
  } else if (averageScore >= 0.4) {
    consensusLabel = 'Consensus scientifique majoritaire';
    consensusTone = 'positif';
    detailText = `Les retours de la communauté montrent une majorité d’opinions alignées avec la recherche scientifique. ${insight.summary}`;
  } else if (averageScore <= -0.4) {
    consensusLabel = 'Consensus scientifique contesté';
    consensusTone = 'négatif';
    detailText = `Les opinions sont plutôt critiques ou sceptiques, ce qui reflète une controverse scientifique sur ce sujet. ${insight.summary}`;
  } else {
    consensusLabel = 'Consensus scientifique partagé';
    consensusTone = 'mixte';
    detailText = `Les avis sont partagés : la recherche est solide sur certains points, mais des questions demeurent. ${insight.summary}`;
  }

  const sourceSummary = insight.sources.map((source) => `• ${source}`).join('\n');

  return {
    articleId,
    title: insight.title,
    field: insight.field,
    score: Number(averageScore.toFixed(2)),
    label: consensusLabel,
    tone: consensusTone,
    detailText,
    sources: insight.sources,
    highlights: insight.highlights,
    commentSummary: {
      total,
      positiveCount,
      negativeCount,
      neutralCount,
    },
    generatedAt: new Date().toISOString(),
  };
}
