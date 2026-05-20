/**
 * VULGARIA — BACKGROUND.JS
 * Arrière-plan animé : molécules, bulles et particules sur thème laboratoire.
 * Léger, basé sur SVG/CSS. Respecte data-reduce-motion.
 *
 * Usage :
 *   <script src="path/to/background.js"></script>
 *   <script>VulgariaBackground.mount({ target: document.body, variant: 'light' });</script>
 *
 * Variants : 'light' (sable clair), 'dark' (vert profond)
 */

'use strict';

(function() {
  const PARTICLE_COUNT = 18;   // grosses bulles / molécules
  const SPARKLE_COUNT  = 22;   // petits points scintillants
  const MOLECULE_COUNT = 5;    // structures moléculaires

  // ── Helpers ──
  const rand = (min, max) => min + Math.random() * (max - min);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  function injectStyles() {
    if (document.getElementById('vulgaria-bg-styles')) return;
    const style = document.createElement('style');
    style.id = 'vulgaria-bg-styles';
    style.textContent = `
      .vulgaria-bg {
        position: fixed;
        inset: 0;
        z-index: 0;
        pointer-events: none;
        overflow: hidden;
        opacity: 1;
      }
      .vulgaria-bg-layer {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      .vulgaria-bg .blob {
        position: absolute;
        border-radius: 50%;
        filter: blur(40px);
        opacity: 0.5;
        will-change: transform;
      }
      .vulgaria-bg .blob.b1 { background: radial-gradient(circle, rgba(29,158,117,0.45), transparent 70%); animation: vbgFloat1 22s ease-in-out infinite; }
      .vulgaria-bg .blob.b2 { background: radial-gradient(circle, rgba(83,74,183,0.30), transparent 70%); animation: vbgFloat2 28s ease-in-out infinite; }
      .vulgaria-bg .blob.b3 { background: radial-gradient(circle, rgba(239,159,39,0.28), transparent 70%); animation: vbgFloat3 26s ease-in-out infinite; }

      .vulgaria-bg .bubble {
        position: absolute;
        border-radius: 50%;
        border: 1.5px solid rgba(29,158,117,0.18);
        background: radial-gradient(circle at 30% 30%, rgba(29,158,117,0.10), rgba(29,158,117,0.03));
        will-change: transform, opacity;
        animation-name: vbgRise;
        animation-timing-function: linear;
        animation-iteration-count: infinite;
      }

      .vulgaria-bg .sparkle {
        position: absolute;
        width: 4px; height: 4px;
        border-radius: 50%;
        background: rgba(29,158,117,0.55);
        box-shadow: 0 0 8px rgba(29,158,117,0.5);
        animation: vbgTwinkle linear infinite;
      }

      .vulgaria-bg .molecule {
        position: absolute;
        opacity: 0.22;
        animation: vbgDrift linear infinite;
      }
      .vulgaria-bg .molecule svg { display: block; }

      /* Variante dark : fond vert profond */
      .vulgaria-bg[data-variant="dark"] .blob.b1 { background: radial-gradient(circle, rgba(93,202,165,0.35), transparent 70%); }
      .vulgaria-bg[data-variant="dark"] .blob.b2 { background: radial-gradient(circle, rgba(159,225,203,0.20), transparent 70%); }
      .vulgaria-bg[data-variant="dark"] .blob.b3 { background: radial-gradient(circle, rgba(239,159,39,0.18), transparent 70%); }
      .vulgaria-bg[data-variant="dark"] .bubble { border-color: rgba(159,225,203,0.30); background: radial-gradient(circle at 30% 30%, rgba(159,225,203,0.12), rgba(159,225,203,0.04)); }
      .vulgaria-bg[data-variant="dark"] .sparkle { background: rgba(159,225,203,0.7); box-shadow: 0 0 8px rgba(159,225,203,0.55); }
      .vulgaria-bg[data-variant="dark"] .molecule { opacity: 0.32; }

      @keyframes vbgFloat1 {
        0%, 100% { transform: translate(0, 0) scale(1); }
        50%      { transform: translate(8vw, 6vh) scale(1.15); }
      }
      @keyframes vbgFloat2 {
        0%, 100% { transform: translate(0, 0) scale(1); }
        50%      { transform: translate(-7vw, -5vh) scale(1.1); }
      }
      @keyframes vbgFloat3 {
        0%, 100% { transform: translate(0, 0) scale(1); }
        50%      { transform: translate(5vw, -8vh) scale(1.2); }
      }
      @keyframes vbgRise {
        0%   { transform: translateY(0)         translateX(0)    scale(1);    opacity: 0; }
        10%  { opacity: 0.7; }
        50%  { transform: translateY(-50vh)     translateX(20px) scale(1.05); }
        90%  { opacity: 0.55; }
        100% { transform: translateY(-110vh)    translateX(-15px) scale(0.95); opacity: 0; }
      }
      @keyframes vbgTwinkle {
        0%, 100% { opacity: 0.15; transform: scale(0.6); }
        50%      { opacity: 1;    transform: scale(1.4); }
      }
      @keyframes vbgDrift {
        0%   { transform: translate(0, 0) rotate(0deg);   }
        100% { transform: translate(40px, -120vh) rotate(360deg); }
      }

      /* Respect des préférences utilisateur */
      [data-reduce-motion="true"] .vulgaria-bg .blob,
      [data-reduce-motion="true"] .vulgaria-bg .bubble,
      [data-reduce-motion="true"] .vulgaria-bg .sparkle,
      [data-reduce-motion="true"] .vulgaria-bg .molecule {
        animation: none !important;
      }
      [data-animations="false"] .vulgaria-bg { display: none; }
      @media (prefers-reduced-motion: reduce) {
        .vulgaria-bg .blob, .vulgaria-bg .bubble, .vulgaria-bg .sparkle, .vulgaria-bg .molecule {
          animation: none !important;
        }
      }

      /* Quand l'arrière-plan est monté sur <body>, on rend transparents
         les conteneurs d'app pour que les molécules soient visibles entre les cartes. */
      body[data-vulgaria-bg="active"] .app,
      body[data-vulgaria-bg="active"] .main {
        background: transparent !important;
      }
      body[data-vulgaria-bg="active"] .app > *:not(.vulgaria-bg),
      body[data-vulgaria-bg="active"] .sidebar,
      body[data-vulgaria-bg="active"] .topbar,
      body[data-vulgaria-bg="active"] .main,
      body[data-vulgaria-bg="active"] .bottom-nav,
      body[data-vulgaria-bg="active"] .community-layout,
      body[data-vulgaria-bg="active"] .chat-container {
        position: relative;
        z-index: 1;
      }
    `;
    document.head.appendChild(style);
  }

  function moleculeSVG() {
    // Petite structure : 3 atomes reliés
    const variants = [
      `<svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="15" y1="40" x2="45" y2="40" stroke="#1D9E75" stroke-width="2"/>
        <line x1="30" y1="40" x2="30" y2="15" stroke="#1D9E75" stroke-width="2"/>
        <circle cx="15" cy="40" r="6" fill="#1D9E75"/>
        <circle cx="45" cy="40" r="6" fill="#1D9E75"/>
        <circle cx="30" cy="15" r="6" fill="#1D9E75"/>
      </svg>`,
      `<svg width="70" height="60" viewBox="0 0 70 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="10" y1="30" x2="35" y2="15" stroke="#1D9E75" stroke-width="2"/>
        <line x1="35" y1="15" x2="60" y2="30" stroke="#1D9E75" stroke-width="2"/>
        <line x1="35" y1="15" x2="35" y2="45" stroke="#1D9E75" stroke-width="2"/>
        <circle cx="10" cy="30" r="5" fill="#1D9E75"/>
        <circle cx="60" cy="30" r="5" fill="#1D9E75"/>
        <circle cx="35" cy="15" r="6" fill="#5DCAA5"/>
        <circle cx="35" cy="45" r="5" fill="#1D9E75"/>
      </svg>`,
      // Petit ADN stylisé
      `<svg width="40" height="80" viewBox="0 0 40 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 5 Q20 20 35 5 Q20 35 5 20 Q20 50 35 35 Q20 65 5 50 Q20 80 35 65" stroke="#1D9E75" stroke-width="2" fill="none"/>
        <circle cx="5" cy="5" r="3" fill="#1D9E75"/>
        <circle cx="35" cy="20" r="3" fill="#1D9E75"/>
        <circle cx="5" cy="35" r="3" fill="#1D9E75"/>
        <circle cx="35" cy="50" r="3" fill="#1D9E75"/>
        <circle cx="5" cy="65" r="3" fill="#1D9E75"/>
      </svg>`,
    ];
    return pick(variants);
  }

  function mount() {
    // Désactivé : suppression de l'animation d'arrière-plan globale.
    return null;
  }

  window.VulgariaBackground = { mount };
})();
