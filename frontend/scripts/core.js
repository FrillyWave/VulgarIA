/**
 * VULGARIA - CORE.JS v2
 * Architecture centralisée : Auth, Settings, i18n, Toast, Saved
 * - Système i18n : 4 langues, ~120+ clés, fr par défaut
 * - Text scaling via --scale CSS var
 * - Persistence localStorage
 */

'use strict';

const SafeStorage = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  },
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch {}
  }
};

/* I18N - Comprehensive translations */
const TRANSLATIONS = {
  fr: {
    // Navigation
    'nav.section.navigation': 'Navigation',
    'nav.section.personal': 'Personnel',
    'nav.dashboard': 'Tableau de bord',
    'nav.articles': 'Articles',
    'nav.explain': 'Expliquer',
    'nav.compare': 'Comparer',
    'nav.community': 'Communauté',
    'nav.chatbot': 'Chatbot',
    'nav.profile': 'Mon profil',
    'nav.saved': 'Favoris',
    'nav.settings': 'Paramètres',
    'nav.logout': 'Déconnexion',

    // Dashboard
    'dash.greeting.morning': 'Bonjour',
    'dash.greeting.afternoon': 'Bon après-midi',
    'dash.greeting.evening': 'Bonsoir',
    'dash.greeting.subtitle': 'Votre fil de science vous attend',
    'dash.streak': 'jours de suite',
    'dash.streak.label': 'Série active',
    'dash.kpi.read': 'Articles lus',
    'dash.kpi.read.sub': 'cette semaine',
    'dash.kpi.saved': 'Favoris',
    'dash.kpi.saved.sub': 'sauvegardés',
    'dash.kpi.compared': 'Comparaisons',
    'dash.kpi.compared.sub': 'analyses',
    'dash.kpi.streak': 'Série',
    'dash.kpi.streak.sub': 'meilleure série',
    'dash.weekly.title': 'Activité de la semaine',
    'dash.weekly.subtitle': 'Articles lus chaque jour',
    'dash.recommended.title': 'Recommandés pour vous',
    'dash.recommended.subtitle': 'Sélection personnalisée selon vos intérêts',
    'dash.trending.title': 'Tendances',
    'dash.trending.subtitle': 'Les plus lus en ce moment',
    'dash.domains.title': 'Explorer par domaine',
    'dash.domains.subtitle': 'Découvrez la science par catégorie',
    'dash.progress.title': 'Votre progression',
    'dash.progress.subtitle': 'Avancement par discipline',
    'dash.actions.ask': 'Poser une question',
    'dash.actions.discover': 'Découvrir des articles',
    'dash.actions.compare': 'Comparer',
    'dash.viewall': 'Tout voir',
    'dash.cta.guest.title': 'Vous explorez en mode invité',
    'dash.cta.guest.desc': 'Créez un compte pour sauvegarder vos articles, commenter et personnaliser votre expérience.',
    'dash.cta.guest.btn': 'Créer un compte',
    'dash.day.mon': 'Lun', 'dash.day.tue': 'Mar', 'dash.day.wed': 'Mer',
    'dash.day.thu': 'Jeu', 'dash.day.fri': 'Ven', 'dash.day.sat': 'Sam', 'dash.day.sun': 'Dim',

    // Editorial dashboard
    'dash.featured.eyebrow': 'Histoire du jour',
    'dash.featured.read': 'Lire l\'article',
    'dash.featured.bookmark': 'Sauvegarder',
    'dash.stats.thisweek': 'lus cette semaine',
    'dash.stats.inprogress': 'en cours',
    'dash.stats.bookmarks': 'favoris',
    'dash.stats.streak': 'jours de série',
    'dash.continue.title': 'Reprendre la lecture',
    'dash.continue.subtitle': 'Vous étiez en plein milieu de ces articles',
    'dash.continue.empty': 'Aucune lecture en cours pour le moment',
    'dash.heatmap.title': 'Votre rythme de lecture',
    'dash.heatmap.subtitle': 'Activité des 12 dernières semaines',
    'dash.heatmap.less': 'Moins',
    'dash.heatmap.more': 'Plus',
    'dash.heatmap.total': 'lectures totales',
    'dash.topics.title': 'Centres d\'intérêt',
    'dash.topics.subtitle': 'Vos sujets de prédilection',
    'dash.recent.title': 'Activité récente',
    'dash.recent.subtitle': 'Ce que vous avez fait dernièrement',
    'dash.recent.read': 'a lu',
    'dash.recent.saved': 'a sauvegardé',
    'dash.recent.compared': 'a comparé',
    'dash.recent.ago.now': 'à l\'instant',
    'dash.recent.ago.minutes': 'il y a {n} min',
    'dash.recent.ago.hours': 'il y a {n} h',
    'dash.recent.ago.days': 'il y a {n} j',
    'dash.recent.ago.yesterday': 'hier',
    'dash.discover.title': 'À découvrir',
    'dash.discover.subtitle': 'Sélection éditoriale du jour',

    // Domains
    'domain.bio': 'Biologie',
    'domain.phy': 'Physique',
    'domain.cli': 'Climat',
    'domain.neu': 'Neurosciences',
    'domain.ia':  'IA & Tech',
    'domain.all': 'Tous',

    // Topbar
    'topbar.search.placeholder': 'Rechercher…',
    'topbar.notifications': 'Notifications',
    'topbar.settings': 'Paramètres',

    // Auth
    'auth.login.title': 'Bon retour !',
    'auth.login.subtitle': 'Connectez-vous pour accéder à votre espace.',
    'auth.login.tab': 'Se connecter',
    'auth.register.tab': 'Créer un compte',
    'auth.register.title': 'Rejoignez-nous',
    'auth.register.subtitle': 'Créez votre compte et explorez la science.',
    'auth.email': 'E-mail',
    'auth.password': 'Mot de passe',
    'auth.confirm': 'Confirmer le mot de passe',
    'auth.firstname': 'Prénom',
    'auth.lastname': 'Nom',
    'auth.phone': 'Téléphone',
    'auth.login.btn': 'Se connecter',
    'auth.register.btn': 'Créer mon compte',
    'auth.guest.btn': 'Continuer en tant qu\'invité',
    'auth.or': 'ou',
    'auth.no.account': 'Pas encore de compte ?',
    'auth.has.account': 'Déjà un compte ?',
    'auth.create': 'Créez-en un gratuitement',
    'auth.login.link': 'Connectez-vous',
    'auth.loginSuccess': 'Connexion réussie - bienvenue !',
    'auth.registerSuccess': 'Compte créé - bienvenue !',
    'auth.wrongPassword': 'Mot de passe incorrect.',
    'auth.userNotFound': 'Aucun compte trouvé avec cet e-mail.',
    'auth.emailExists': 'Un compte existe déjà avec cet e-mail.',
    'auth.fillAll': 'Veuillez remplir tous les champs.',
    'auth.invalidEmail': 'Adresse e-mail invalide.',
    'auth.weakPassword': 'Le mot de passe doit contenir au moins 8 caractères et un chiffre.',
    'auth.passwordMatch': 'Les mots de passe ne correspondent pas.',
    'auth.logoutSuccess': 'Vous avez été déconnecté.',
    'auth.terms': 'En créant un compte, vous acceptez nos conditions d\'utilisation.',

    // Guest
    'guest.badge': 'Invité',
    'guest.loginRequired': 'Connexion requise',
    'guest.loginDesc': 'Cette fonctionnalité nécessite un compte. Créez-en un gratuitement !',
    'guest.loginBtn': 'Se connecter',

    // Settings
    'settings.title': 'Paramètres',
    'settings.subtitle': 'Personnalisez Vulgaria pour qu\'il s\'adapte à vos préférences.',
    'settings.customized': 'options personnalisées',
    'settings.tab.appearance': 'Apparence',
    'settings.tab.language': 'Langue',
    'settings.tab.accessibility': 'Accessibilité',
    'settings.tab.reading': 'Lecture',
    'settings.tab.notifications': 'Notifications',
    'settings.tab.data': 'Données',
    'settings.theme.title': 'Thème',
    'settings.theme.desc': 'Choisissez l\'ambiance qui vous convient.',
    'settings.theme.light': 'Clair',
    'settings.theme.light.desc': 'Idéal en pleine journée.',
    'settings.theme.dark': 'Sombre',
    'settings.theme.dark.desc': 'Confortable la nuit, économe en énergie.',
    'settings.fontsize.title': 'Taille du texte',
    'settings.fontsize.desc': 'Ajustez la taille de la police.',
    'settings.fontsize.sm': 'Petite',
    'settings.fontsize.md': 'Normale',
    'settings.fontsize.lg': 'Grande',
    'settings.fontsize.xl': 'Très grande',
    'settings.fontsize.preview.title': 'Aperçu en direct',
    'settings.fontsize.preview.text': 'Voici comment le texte apparaîtra dans Vulgaria.',
    'settings.lang.title': 'Langue de l\'interface',
    'settings.lang.desc': 'L\'interface complète sera traduite. Le changement est immédiat.',
    'settings.access.visual': 'Confort visuel',
    'settings.access.visual.desc': 'Adaptez l\'affichage à vos besoins.',
    'settings.access.contrast': 'Contraste élevé',
    'settings.access.contrast.desc': 'Renforce le contraste pour faciliter la lecture.',
    'settings.access.dyslexia': 'Police adaptée à la dyslexie',
    'settings.access.dyslexia.desc': 'Typographie plus lisible avec espacement renforcé.',
    'settings.access.motion': 'Réduire les animations',
    'settings.access.motion.desc': 'Désactive les transitions visuelles.',
    'settings.access.nav': 'Navigation',
    'settings.access.nav.desc': 'Améliorez votre navigation au clavier.',
    'settings.access.keyboard': 'Indicateur de focus clavier',
    'settings.access.keyboard.desc': 'Affiche un contour visible lors de la navigation au clavier.',
    'settings.access.anims': 'Animations de l\'interface',
    'settings.access.anims.desc': 'Active les transitions et micro-interactions.',
    'settings.reading.title': 'Expérience de lecture',
    'settings.reading.desc': 'Personnalisez l\'affichage des articles.',
    'settings.reading.immersive': 'Mode lecture immersif',
    'settings.reading.immersive.desc': 'Réduit les distractions pour une lecture concentrée.',
    'settings.reading.scores': 'Afficher les scores de complexité',
    'settings.reading.scores.desc': 'Indique la difficulté estimée de chaque article.',
    'settings.notif.title': 'Notifications',
    'settings.notif.desc': 'Choisissez comment être notifié.',
    'settings.notif.app': 'Notifications dans l\'app',
    'settings.notif.app.desc': 'Affiche les nouvelles activités dans l\'interface.',
    'settings.notif.newsletter': 'Newsletter scientifique',
    'settings.notif.newsletter.desc': 'Recevez chaque semaine une sélection d\'articles.',
    'settings.data.storage': 'Stockage local',
    'settings.data.storage.desc': 'Voici ce qui est stocké dans votre navigateur.',
    'settings.data.storage.used': 'Espace utilisé',
    'settings.data.storage.empty': 'Aucune donnée stockée',
    'settings.data.reset.title': 'Réinitialiser',
    'settings.data.reset.desc': 'Restaurez les paramètres par défaut.',
    'settings.data.reset.btn': 'Réinitialiser les paramètres',
    'settings.data.danger': 'Zone de danger',
    'settings.data.danger.desc': 'Ces actions sont irréversibles.',
    'settings.data.clearSaved.title': 'Vider les favoris',
    'settings.data.clearSaved.desc': 'Supprime tous les articles sauvegardés.',
    'settings.data.clearSaved.btn': 'Vider les favoris',
    'settings.data.clearAll.title': 'Tout effacer',
    'settings.data.clearAll.desc': 'Supprime toutes vos données. Vous serez déconnecté.',
    'settings.data.clearAll.btn': 'Effacer toutes les données',
    'settings.saved': 'Paramètres sauvegardés',
    'settings.reset': 'Paramètres réinitialisés',

    // Storage labels
    'storage.users': 'Comptes',
    'storage.saved': 'Sauvegardes',
    'storage.posts': 'Publications',
    'storage.comments': 'Commentaires',
    'storage.settings': 'Paramètres',

    // Common
    'common.save': 'Sauvegarder',
    'common.cancel': 'Annuler',
    'common.delete': 'Supprimer',
    'common.edit': 'Modifier',
    'common.close': 'Fermer',
    'common.loading': 'Chargement…',
    'common.error': 'Une erreur est survenue.',
    'common.success': 'Succès !',
    'common.search': 'Rechercher',
    'common.viewAll': 'Tout voir',
    'common.back': 'Retour',
    'common.next': 'Suivant',
    'common.minutes': 'min',
    'common.readings': 'lectures',
  },

  en: {
    'nav.section.navigation': 'Navigation',
    'nav.section.personal': 'Personal',
    'nav.dashboard': 'Dashboard',
    'nav.articles': 'Articles',
    'nav.explain': 'Explain',
    'nav.compare': 'Compare',
    'nav.community': 'Community',
    'nav.chatbot': 'Chatbot',
    'nav.profile': 'My Profile',
    'nav.saved': 'Saved',
    'nav.settings': 'Settings',
    'nav.logout': 'Log out',

    'dash.greeting.morning': 'Good morning',
    'dash.greeting.afternoon': 'Good afternoon',
    'dash.greeting.evening': 'Good evening',
    'dash.greeting.subtitle': 'Your science feed awaits',
    'dash.streak': 'day streak',
    'dash.streak.label': 'Active streak',
    'dash.kpi.read': 'Articles read',
    'dash.kpi.read.sub': 'this week',
    'dash.kpi.saved': 'Saved',
    'dash.kpi.saved.sub': 'in favorites',
    'dash.kpi.compared': 'Comparisons',
    'dash.kpi.compared.sub': 'analyses',
    'dash.kpi.streak': 'Streak',
    'dash.kpi.streak.sub': 'best streak',
    'dash.weekly.title': 'This week\'s activity',
    'dash.weekly.subtitle': 'Articles read each day',
    'dash.recommended.title': 'Recommended for you',
    'dash.recommended.subtitle': 'Personalized selection based on your interests',
    'dash.trending.title': 'Trending',
    'dash.trending.subtitle': 'Most read right now',
    'dash.domains.title': 'Explore by topic',
    'dash.domains.subtitle': 'Discover science by category',
    'dash.progress.title': 'Your progress',
    'dash.progress.subtitle': 'Progress by discipline',
    'dash.actions.ask': 'Ask a question',
    'dash.actions.discover': 'Discover articles',
    'dash.actions.compare': 'Compare',
    'dash.viewall': 'View all',
    'dash.cta.guest.title': 'You\'re browsing as guest',
    'dash.cta.guest.desc': 'Create an account to save articles, comment and personalize your experience.',
    'dash.cta.guest.btn': 'Create account',
    'dash.day.mon': 'Mon', 'dash.day.tue': 'Tue', 'dash.day.wed': 'Wed',
    'dash.day.thu': 'Thu', 'dash.day.fri': 'Fri', 'dash.day.sat': 'Sat', 'dash.day.sun': 'Sun',

    'dash.featured.eyebrow': 'Story of the day',
    'dash.featured.read': 'Read article',
    'dash.featured.bookmark': 'Bookmark',
    'dash.stats.thisweek': 'read this week',
    'dash.stats.inprogress': 'in progress',
    'dash.stats.bookmarks': 'bookmarks',
    'dash.stats.streak': 'day streak',
    'dash.continue.title': 'Continue reading',
    'dash.continue.subtitle': 'You were in the middle of these',
    'dash.continue.empty': 'No reading in progress',
    'dash.heatmap.title': 'Your reading rhythm',
    'dash.heatmap.subtitle': 'Activity over the last 12 weeks',
    'dash.heatmap.less': 'Less',
    'dash.heatmap.more': 'More',
    'dash.heatmap.total': 'total reads',
    'dash.topics.title': 'Interests',
    'dash.topics.subtitle': 'Your favorite topics',
    'dash.recent.title': 'Recent activity',
    'dash.recent.subtitle': 'What you\'ve been up to lately',
    'dash.recent.read': 'read',
    'dash.recent.saved': 'saved',
    'dash.recent.compared': 'compared',
    'dash.recent.ago.now': 'just now',
    'dash.recent.ago.minutes': '{n} min ago',
    'dash.recent.ago.hours': '{n}h ago',
    'dash.recent.ago.days': '{n}d ago',
    'dash.recent.ago.yesterday': 'yesterday',
    'dash.discover.title': 'Discover',
    'dash.discover.subtitle': 'Today\'s editorial picks',

    'domain.bio': 'Biology',
    'domain.phy': 'Physics',
    'domain.cli': 'Climate',
    'domain.neu': 'Neuroscience',
    'domain.ia':  'AI & Tech',
    'domain.all': 'All',

    'topbar.search.placeholder': 'Search…',
    'topbar.notifications': 'Notifications',
    'topbar.settings': 'Settings',

    'auth.login.title': 'Welcome back!',
    'auth.login.subtitle': 'Sign in to access your space.',
    'auth.login.tab': 'Sign in',
    'auth.register.tab': 'Sign up',
    'auth.register.title': 'Join us',
    'auth.register.subtitle': 'Create an account and explore science.',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.confirm': 'Confirm password',
    'auth.firstname': 'First name',
    'auth.lastname': 'Last name',
    'auth.phone': 'Phone',
    'auth.login.btn': 'Sign in',
    'auth.register.btn': 'Create my account',
    'auth.guest.btn': 'Continue as guest',
    'auth.or': 'or',
    'auth.no.account': 'No account yet?',
    'auth.has.account': 'Already have an account?',
    'auth.create': 'Create one for free',
    'auth.login.link': 'Sign in',
    'auth.loginSuccess': 'Login successful - welcome!',
    'auth.registerSuccess': 'Account created - welcome!',
    'auth.wrongPassword': 'Wrong password.',
    'auth.userNotFound': 'No account found with this email.',
    'auth.emailExists': 'An account already exists with this email.',
    'auth.fillAll': 'Please fill in all fields.',
    'auth.invalidEmail': 'Invalid email address.',
    'auth.weakPassword': 'Password must be at least 8 characters with a number.',
    'auth.passwordMatch': 'Passwords do not match.',
    'auth.logoutSuccess': 'You have been logged out.',
    'auth.terms': 'By creating an account, you agree to our terms of service.',

    'guest.badge': 'Guest',
    'guest.loginRequired': 'Login required',
    'guest.loginDesc': 'This feature requires an account. Create one for free!',
    'guest.loginBtn': 'Sign in',

    'settings.title': 'Settings',
    'settings.subtitle': 'Personalize Vulgaria to match your preferences.',
    'settings.customized': 'customized options',
    'settings.tab.appearance': 'Appearance',
    'settings.tab.language': 'Language',
    'settings.tab.accessibility': 'Accessibility',
    'settings.tab.reading': 'Reading',
    'settings.tab.notifications': 'Notifications',
    'settings.tab.data': 'Data',
    'settings.theme.title': 'Theme',
    'settings.theme.desc': 'Pick the ambiance that suits you.',
    'settings.theme.light': 'Light',
    'settings.theme.light.desc': 'Ideal during the day.',
    'settings.theme.dark': 'Dark',
    'settings.theme.dark.desc': 'Comfortable at night, energy efficient.',
    'settings.fontsize.title': 'Text size',
    'settings.fontsize.desc': 'Adjust the font size.',
    'settings.fontsize.sm': 'Small',
    'settings.fontsize.md': 'Normal',
    'settings.fontsize.lg': 'Large',
    'settings.fontsize.xl': 'Extra large',
    'settings.fontsize.preview.title': 'Live preview',
    'settings.fontsize.preview.text': 'Here\'s how the text will appear in Vulgaria.',
    'settings.lang.title': 'Interface language',
    'settings.lang.desc': 'The entire interface will be translated. Change is immediate.',
    'settings.access.visual': 'Visual comfort',
    'settings.access.visual.desc': 'Adapt the display to your needs.',
    'settings.access.contrast': 'High contrast',
    'settings.access.contrast.desc': 'Strengthens contrast for easier reading.',
    'settings.access.dyslexia': 'Dyslexia-friendly font',
    'settings.access.dyslexia.desc': 'More readable typography with enhanced spacing.',
    'settings.access.motion': 'Reduce animations',
    'settings.access.motion.desc': 'Disables visual transitions.',
    'settings.access.nav': 'Navigation',
    'settings.access.nav.desc': 'Improve your keyboard navigation.',
    'settings.access.keyboard': 'Keyboard focus indicator',
    'settings.access.keyboard.desc': 'Shows visible outline when navigating with keyboard.',
    'settings.access.anims': 'Interface animations',
    'settings.access.anims.desc': 'Enables transitions and micro-interactions.',
    'settings.reading.title': 'Reading experience',
    'settings.reading.desc': 'Personalize how articles are displayed.',
    'settings.reading.immersive': 'Immersive reading mode',
    'settings.reading.immersive.desc': 'Reduces distractions for focused reading.',
    'settings.reading.scores': 'Show complexity scores',
    'settings.reading.scores.desc': 'Indicates the estimated difficulty of each article.',
    'settings.notif.title': 'Notifications',
    'settings.notif.desc': 'Choose how to be notified.',
    'settings.notif.app': 'In-app notifications',
    'settings.notif.app.desc': 'Shows new activities in the interface.',
    'settings.notif.newsletter': 'Science newsletter',
    'settings.notif.newsletter.desc': 'Receive a weekly selection of articles.',
    'settings.data.storage': 'Local storage',
    'settings.data.storage.desc': 'Here\'s what\'s stored in your browser.',
    'settings.data.storage.used': 'Storage used',
    'settings.data.storage.empty': 'No data stored',
    'settings.data.reset.title': 'Reset',
    'settings.data.reset.desc': 'Restore default settings.',
    'settings.data.reset.btn': 'Reset settings',
    'settings.data.danger': 'Danger zone',
    'settings.data.danger.desc': 'These actions are irreversible.',
    'settings.data.clearSaved.title': 'Clear favorites',
    'settings.data.clearSaved.desc': 'Removes all saved articles.',
    'settings.data.clearSaved.btn': 'Clear favorites',
    'settings.data.clearAll.title': 'Erase everything',
    'settings.data.clearAll.desc': 'Removes all your data. You will be logged out.',
    'settings.data.clearAll.btn': 'Erase all data',
    'settings.saved': 'Settings saved',
    'settings.reset': 'Settings reset',

    'storage.users': 'Accounts',
    'storage.saved': 'Saves',
    'storage.posts': 'Posts',
    'storage.comments': 'Comments',
    'storage.settings': 'Settings',

    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.close': 'Close',
    'common.loading': 'Loading…',
    'common.error': 'An error occurred.',
    'common.success': 'Success!',
    'common.search': 'Search',
    'common.viewAll': 'View all',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.minutes': 'min',
    'common.readings': 'reads',
  },

  es: {
    'nav.section.navigation': 'Navegación',
    'nav.section.personal': 'Personal',
    'nav.dashboard': 'Panel',
    'nav.articles': 'Artículos',
    'nav.explain': 'Explicar',
    'nav.compare': 'Comparar',
    'nav.community': 'Comunidad',
    'nav.chatbot': 'Chatbot',
    'nav.profile': 'Mi perfil',
    'nav.saved': 'Guardados',
    'nav.settings': 'Ajustes',
    'nav.logout': 'Cerrar sesión',

    'dash.greeting.morning': 'Buenos días',
    'dash.greeting.afternoon': 'Buenas tardes',
    'dash.greeting.evening': 'Buenas noches',
    'dash.greeting.subtitle': 'Tu hilo de ciencia te espera',
    'dash.streak': 'días seguidos',
    'dash.streak.label': 'Racha activa',
    'dash.kpi.read': 'Artículos leídos',
    'dash.kpi.read.sub': 'esta semana',
    'dash.kpi.saved': 'Guardados',
    'dash.kpi.saved.sub': 'en favoritos',
    'dash.kpi.compared': 'Comparaciones',
    'dash.kpi.compared.sub': 'análisis',
    'dash.kpi.streak': 'Racha',
    'dash.kpi.streak.sub': 'mejor racha',
    'dash.weekly.title': 'Actividad semanal',
    'dash.weekly.subtitle': 'Artículos leídos cada día',
    'dash.recommended.title': 'Recomendados para ti',
    'dash.recommended.subtitle': 'Selección personalizada según tus intereses',
    'dash.trending.title': 'Tendencias',
    'dash.trending.subtitle': 'Los más leídos ahora',
    'dash.domains.title': 'Explorar por tema',
    'dash.domains.subtitle': 'Descubre la ciencia por categoría',
    'dash.progress.title': 'Tu progreso',
    'dash.progress.subtitle': 'Avance por disciplina',
    'dash.actions.ask': 'Hacer una pregunta',
    'dash.actions.discover': 'Descubrir artículos',
    'dash.actions.compare': 'Comparar',
    'dash.viewall': 'Ver todo',
    'dash.cta.guest.title': 'Estás explorando como invitado',
    'dash.cta.guest.desc': 'Crea una cuenta para guardar artículos, comentar y personalizar tu experiencia.',
    'dash.cta.guest.btn': 'Crear cuenta',
    'dash.day.mon': 'Lun', 'dash.day.tue': 'Mar', 'dash.day.wed': 'Mié',
    'dash.day.thu': 'Jue', 'dash.day.fri': 'Vie', 'dash.day.sat': 'Sáb', 'dash.day.sun': 'Dom',

    'dash.featured.eyebrow': 'Historia del día',
    'dash.featured.read': 'Leer artículo',
    'dash.featured.bookmark': 'Guardar',
    'dash.stats.thisweek': 'leídos esta semana',
    'dash.stats.inprogress': 'en curso',
    'dash.stats.bookmarks': 'favoritos',
    'dash.stats.streak': 'días de racha',
    'dash.continue.title': 'Continuar leyendo',
    'dash.continue.subtitle': 'Estabas a mitad de estos artículos',
    'dash.continue.empty': 'Nada en curso ahora',
    'dash.heatmap.title': 'Tu ritmo de lectura',
    'dash.heatmap.subtitle': 'Actividad en las últimas 12 semanas',
    'dash.heatmap.less': 'Menos',
    'dash.heatmap.more': 'Más',
    'dash.heatmap.total': 'lecturas totales',
    'dash.topics.title': 'Intereses',
    'dash.topics.subtitle': 'Tus temas favoritos',
    'dash.recent.title': 'Actividad reciente',
    'dash.recent.subtitle': 'Lo que has hecho últimamente',
    'dash.recent.read': 'leyó',
    'dash.recent.saved': 'guardó',
    'dash.recent.compared': 'comparó',
    'dash.recent.ago.now': 'ahora mismo',
    'dash.recent.ago.minutes': 'hace {n} min',
    'dash.recent.ago.hours': 'hace {n} h',
    'dash.recent.ago.days': 'hace {n} d',
    'dash.recent.ago.yesterday': 'ayer',
    'dash.discover.title': 'Descubrir',
    'dash.discover.subtitle': 'Selección editorial de hoy',

    'domain.bio': 'Biología',
    'domain.phy': 'Física',
    'domain.cli': 'Clima',
    'domain.neu': 'Neurociencia',
    'domain.ia':  'IA y Tech',
    'domain.all': 'Todos',

    'topbar.search.placeholder': 'Buscar…',
    'topbar.notifications': 'Notificaciones',
    'topbar.settings': 'Ajustes',

    'auth.login.title': '¡Bienvenido de vuelta!',
    'auth.login.subtitle': 'Inicia sesión para acceder a tu espacio.',
    'auth.login.tab': 'Iniciar sesión',
    'auth.register.tab': 'Crear cuenta',
    'auth.register.title': 'Únete a nosotros',
    'auth.register.subtitle': 'Crea tu cuenta y explora la ciencia.',
    'auth.email': 'Correo',
    'auth.password': 'Contraseña',
    'auth.confirm': 'Confirmar contraseña',
    'auth.firstname': 'Nombre',
    'auth.lastname': 'Apellido',
    'auth.phone': 'Teléfono',
    'auth.login.btn': 'Iniciar sesión',
    'auth.register.btn': 'Crear mi cuenta',
    'auth.guest.btn': 'Continuar como invitado',
    'auth.or': 'o',
    'auth.no.account': '¿Sin cuenta todavía?',
    'auth.has.account': '¿Ya tienes cuenta?',
    'auth.create': 'Crea una gratis',
    'auth.login.link': 'Inicia sesión',
    'auth.loginSuccess': '¡Inicio de sesión exitoso - bienvenido!',
    'auth.registerSuccess': '¡Cuenta creada - bienvenido!',
    'auth.wrongPassword': 'Contraseña incorrecta.',
    'auth.userNotFound': 'No se encontró ninguna cuenta con este correo.',
    'auth.emailExists': 'Ya existe una cuenta con este correo.',
    'auth.fillAll': 'Por favor completa todos los campos.',
    'auth.invalidEmail': 'Dirección de correo inválida.',
    'auth.weakPassword': 'La contraseña debe tener al menos 8 caracteres y un número.',
    'auth.passwordMatch': 'Las contraseñas no coinciden.',
    'auth.logoutSuccess': 'Has cerrado sesión.',
    'auth.terms': 'Al crear una cuenta, aceptas nuestros términos de servicio.',

    'guest.badge': 'Invitado',
    'guest.loginRequired': 'Inicio de sesión requerido',
    'guest.loginDesc': '¡Esta función requiere una cuenta. Crea una gratis!',
    'guest.loginBtn': 'Iniciar sesión',

    'settings.title': 'Ajustes',
    'settings.subtitle': 'Personaliza Vulgaria a tus preferencias.',
    'settings.customized': 'opciones personalizadas',
    'settings.tab.appearance': 'Apariencia',
    'settings.tab.language': 'Idioma',
    'settings.tab.accessibility': 'Accesibilidad',
    'settings.tab.reading': 'Lectura',
    'settings.tab.notifications': 'Notificaciones',
    'settings.tab.data': 'Datos',
    'settings.theme.title': 'Tema',
    'settings.theme.desc': 'Elige el ambiente que más te convenga.',
    'settings.theme.light': 'Claro',
    'settings.theme.light.desc': 'Ideal durante el día.',
    'settings.theme.dark': 'Oscuro',
    'settings.theme.dark.desc': 'Cómodo de noche, ahorra energía.',
    'settings.fontsize.title': 'Tamaño del texto',
    'settings.fontsize.desc': 'Ajusta el tamaño de la fuente.',
    'settings.fontsize.sm': 'Pequeño',
    'settings.fontsize.md': 'Normal',
    'settings.fontsize.lg': 'Grande',
    'settings.fontsize.xl': 'Muy grande',
    'settings.fontsize.preview.title': 'Vista previa en vivo',
    'settings.fontsize.preview.text': 'Así aparecerá el texto en Vulgaria.',
    'settings.lang.title': 'Idioma de la interfaz',
    'settings.lang.desc': 'Toda la interfaz será traducida. Cambio inmediato.',
    'settings.access.visual': 'Comodidad visual',
    'settings.access.visual.desc': 'Adapta la pantalla a tus necesidades.',
    'settings.access.contrast': 'Alto contraste',
    'settings.access.contrast.desc': 'Refuerza el contraste para facilitar la lectura.',
    'settings.access.dyslexia': 'Fuente para dislexia',
    'settings.access.dyslexia.desc': 'Tipografía más legible con espaciado reforzado.',
    'settings.access.motion': 'Reducir animaciones',
    'settings.access.motion.desc': 'Desactiva las transiciones visuales.',
    'settings.access.nav': 'Navegación',
    'settings.access.nav.desc': 'Mejora tu navegación con teclado.',
    'settings.access.keyboard': 'Indicador de foco del teclado',
    'settings.access.keyboard.desc': 'Muestra un contorno visible al navegar con teclado.',
    'settings.access.anims': 'Animaciones de interfaz',
    'settings.access.anims.desc': 'Activa transiciones y micro-interacciones.',
    'settings.reading.title': 'Experiencia de lectura',
    'settings.reading.desc': 'Personaliza cómo se muestran los artículos.',
    'settings.reading.immersive': 'Modo lectura inmersivo',
    'settings.reading.immersive.desc': 'Reduce distracciones para una lectura concentrada.',
    'settings.reading.scores': 'Mostrar puntuación de complejidad',
    'settings.reading.scores.desc': 'Indica la dificultad estimada de cada artículo.',
    'settings.notif.title': 'Notificaciones',
    'settings.notif.desc': 'Elige cómo ser notificado.',
    'settings.notif.app': 'Notificaciones en la app',
    'settings.notif.app.desc': 'Muestra nuevas actividades en la interfaz.',
    'settings.notif.newsletter': 'Boletín científico',
    'settings.notif.newsletter.desc': 'Recibe una selección semanal de artículos.',
    'settings.data.storage': 'Almacenamiento local',
    'settings.data.storage.desc': 'Esto es lo que se guarda en tu navegador.',
    'settings.data.storage.used': 'Espacio usado',
    'settings.data.storage.empty': 'Sin datos guardados',
    'settings.data.reset.title': 'Restablecer',
    'settings.data.reset.desc': 'Restaura los ajustes predeterminados.',
    'settings.data.reset.btn': 'Restablecer ajustes',
    'settings.data.danger': 'Zona de peligro',
    'settings.data.danger.desc': 'Estas acciones son irreversibles.',
    'settings.data.clearSaved.title': 'Vaciar favoritos',
    'settings.data.clearSaved.desc': 'Elimina todos los artículos guardados.',
    'settings.data.clearSaved.btn': 'Vaciar favoritos',
    'settings.data.clearAll.title': 'Borrar todo',
    'settings.data.clearAll.desc': 'Elimina todos tus datos. Cerrarás sesión.',
    'settings.data.clearAll.btn': 'Borrar todos los datos',
    'settings.saved': 'Ajustes guardados',
    'settings.reset': 'Ajustes restablecidos',

    'storage.users': 'Cuentas',
    'storage.saved': 'Guardados',
    'storage.posts': 'Publicaciones',
    'storage.comments': 'Comentarios',
    'storage.settings': 'Ajustes',

    'common.save': 'Guardar',
    'common.cancel': 'Cancelar',
    'common.delete': 'Eliminar',
    'common.edit': 'Editar',
    'common.close': 'Cerrar',
    'common.loading': 'Cargando…',
    'common.error': 'Ocurrió un error.',
    'common.success': '¡Éxito!',
    'common.search': 'Buscar',
    'common.viewAll': 'Ver todo',
    'common.back': 'Volver',
    'common.next': 'Siguiente',
    'common.minutes': 'min',
    'common.readings': 'lecturas',
  },

  de: {
    'nav.section.navigation': 'Navigation',
    'nav.section.personal': 'Persönlich',
    'nav.dashboard': 'Dashboard',
    'nav.articles': 'Artikel',
    'nav.explain': 'Erklären',
    'nav.compare': 'Vergleichen',
    'nav.community': 'Community',
    'nav.chatbot': 'Chatbot',
    'nav.profile': 'Mein Profil',
    'nav.saved': 'Gespeichert',
    'nav.settings': 'Einstellungen',
    'nav.logout': 'Abmelden',

    'dash.greeting.morning': 'Guten Morgen',
    'dash.greeting.afternoon': 'Guten Tag',
    'dash.greeting.evening': 'Guten Abend',
    'dash.greeting.subtitle': 'Dein Wissenschafts-Feed wartet',
    'dash.streak': 'Tage in Folge',
    'dash.streak.label': 'Aktive Serie',
    'dash.kpi.read': 'Gelesene Artikel',
    'dash.kpi.read.sub': 'diese Woche',
    'dash.kpi.saved': 'Gespeichert',
    'dash.kpi.saved.sub': 'in Favoriten',
    'dash.kpi.compared': 'Vergleiche',
    'dash.kpi.compared.sub': 'Analysen',
    'dash.kpi.streak': 'Serie',
    'dash.kpi.streak.sub': 'Beste Serie',
    'dash.weekly.title': 'Aktivität dieser Woche',
    'dash.weekly.subtitle': 'Tägliche gelesene Artikel',
    'dash.recommended.title': 'Empfohlen für dich',
    'dash.recommended.subtitle': 'Personalisierte Auswahl nach deinen Interessen',
    'dash.trending.title': 'Im Trend',
    'dash.trending.subtitle': 'Aktuell am meisten gelesen',
    'dash.domains.title': 'Nach Themen erkunden',
    'dash.domains.subtitle': 'Entdecke Wissenschaft nach Kategorien',
    'dash.progress.title': 'Dein Fortschritt',
    'dash.progress.subtitle': 'Fortschritt nach Disziplin',
    'dash.actions.ask': 'Frage stellen',
    'dash.actions.discover': 'Artikel entdecken',
    'dash.actions.compare': 'Vergleichen',
    'dash.viewall': 'Alle anzeigen',
    'dash.cta.guest.title': 'Du surfst als Gast',
    'dash.cta.guest.desc': 'Erstelle ein Konto, um Artikel zu speichern, zu kommentieren und dein Erlebnis anzupassen.',
    'dash.cta.guest.btn': 'Konto erstellen',
    'dash.day.mon': 'Mo', 'dash.day.tue': 'Di', 'dash.day.wed': 'Mi',
    'dash.day.thu': 'Do', 'dash.day.fri': 'Fr', 'dash.day.sat': 'Sa', 'dash.day.sun': 'So',

    'dash.featured.eyebrow': 'Geschichte des Tages',
    'dash.featured.read': 'Artikel lesen',
    'dash.featured.bookmark': 'Merken',
    'dash.stats.thisweek': 'diese Woche gelesen',
    'dash.stats.inprogress': 'in Bearbeitung',
    'dash.stats.bookmarks': 'Lesezeichen',
    'dash.stats.streak': 'Tage Serie',
    'dash.continue.title': 'Weiterlesen',
    'dash.continue.subtitle': 'Du warst mittendrin',
    'dash.continue.empty': 'Nichts im Lesen',
    'dash.heatmap.title': 'Dein Leserhythmus',
    'dash.heatmap.subtitle': 'Aktivität der letzten 12 Wochen',
    'dash.heatmap.less': 'Weniger',
    'dash.heatmap.more': 'Mehr',
    'dash.heatmap.total': 'gesamte Lektüre',
    'dash.topics.title': 'Interessen',
    'dash.topics.subtitle': 'Deine Lieblingsthemen',
    'dash.recent.title': 'Letzte Aktivität',
    'dash.recent.subtitle': 'Was du zuletzt gemacht hast',
    'dash.recent.read': 'gelesen',
    'dash.recent.saved': 'gespeichert',
    'dash.recent.compared': 'verglichen',
    'dash.recent.ago.now': 'gerade eben',
    'dash.recent.ago.minutes': 'vor {n} Min',
    'dash.recent.ago.hours': 'vor {n} Std',
    'dash.recent.ago.days': 'vor {n} T',
    'dash.recent.ago.yesterday': 'gestern',
    'dash.discover.title': 'Entdecken',
    'dash.discover.subtitle': 'Heutige redaktionelle Auswahl',

    'domain.bio': 'Biologie',
    'domain.phy': 'Physik',
    'domain.cli': 'Klima',
    'domain.neu': 'Neurowissenschaft',
    'domain.ia':  'KI & Tech',
    'domain.all': 'Alle',

    'topbar.search.placeholder': 'Suchen…',
    'topbar.notifications': 'Benachrichtigungen',
    'topbar.settings': 'Einstellungen',

    'auth.login.title': 'Willkommen zurück!',
    'auth.login.subtitle': 'Melde dich an, um auf deinen Bereich zuzugreifen.',
    'auth.login.tab': 'Anmelden',
    'auth.register.tab': 'Registrieren',
    'auth.register.title': 'Werde Mitglied',
    'auth.register.subtitle': 'Erstelle dein Konto und erkunde die Wissenschaft.',
    'auth.email': 'E-Mail',
    'auth.password': 'Passwort',
    'auth.confirm': 'Passwort bestätigen',
    'auth.firstname': 'Vorname',
    'auth.lastname': 'Nachname',
    'auth.phone': 'Telefon',
    'auth.login.btn': 'Anmelden',
    'auth.register.btn': 'Konto erstellen',
    'auth.guest.btn': 'Als Gast fortfahren',
    'auth.or': 'oder',
    'auth.no.account': 'Noch kein Konto?',
    'auth.has.account': 'Schon ein Konto?',
    'auth.create': 'Erstelle eins kostenlos',
    'auth.login.link': 'Anmelden',
    'auth.loginSuccess': 'Anmeldung erfolgreich - willkommen!',
    'auth.registerSuccess': 'Konto erstellt - willkommen!',
    'auth.wrongPassword': 'Falsches Passwort.',
    'auth.userNotFound': 'Kein Konto mit dieser E-Mail gefunden.',
    'auth.emailExists': 'Ein Konto mit dieser E-Mail existiert bereits.',
    'auth.fillAll': 'Bitte alle Felder ausfüllen.',
    'auth.invalidEmail': 'Ungültige E-Mail-Adresse.',
    'auth.weakPassword': 'Passwort muss mindestens 8 Zeichen und eine Zahl enthalten.',
    'auth.passwordMatch': 'Passwörter stimmen nicht überein.',
    'auth.logoutSuccess': 'Du wurdest abgemeldet.',
    'auth.terms': 'Mit der Erstellung eines Kontos akzeptierst du unsere Nutzungsbedingungen.',

    'guest.badge': 'Gast',
    'guest.loginRequired': 'Anmeldung erforderlich',
    'guest.loginDesc': 'Diese Funktion erfordert ein Konto. Erstelle eins kostenlos!',
    'guest.loginBtn': 'Anmelden',

    'settings.title': 'Einstellungen',
    'settings.subtitle': 'Passe Vulgaria deinen Vorlieben an.',
    'settings.customized': 'angepasste Optionen',
    'settings.tab.appearance': 'Aussehen',
    'settings.tab.language': 'Sprache',
    'settings.tab.accessibility': 'Barrierefreiheit',
    'settings.tab.reading': 'Lesen',
    'settings.tab.notifications': 'Benachrichtigungen',
    'settings.tab.data': 'Daten',
    'settings.theme.title': 'Thema',
    'settings.theme.desc': 'Wähle die Stimmung, die dir am besten passt.',
    'settings.theme.light': 'Hell',
    'settings.theme.light.desc': 'Ideal tagsüber.',
    'settings.theme.dark': 'Dunkel',
    'settings.theme.dark.desc': 'Angenehm nachts, energiesparend.',
    'settings.fontsize.title': 'Textgröße',
    'settings.fontsize.desc': 'Passe die Schriftgröße an.',
    'settings.fontsize.sm': 'Klein',
    'settings.fontsize.md': 'Normal',
    'settings.fontsize.lg': 'Groß',
    'settings.fontsize.xl': 'Sehr groß',
    'settings.fontsize.preview.title': 'Live-Vorschau',
    'settings.fontsize.preview.text': 'So wird der Text in Vulgaria erscheinen.',
    'settings.lang.title': 'Sprache der Oberfläche',
    'settings.lang.desc': 'Die gesamte Oberfläche wird übersetzt. Sofortige Änderung.',
    'settings.access.visual': 'Visueller Komfort',
    'settings.access.visual.desc': 'Passe die Anzeige deinen Bedürfnissen an.',
    'settings.access.contrast': 'Hoher Kontrast',
    'settings.access.contrast.desc': 'Verstärkt den Kontrast für leichteres Lesen.',
    'settings.access.dyslexia': 'Legasthenie-freundliche Schrift',
    'settings.access.dyslexia.desc': 'Lesbarere Typografie mit verstärktem Abstand.',
    'settings.access.motion': 'Animationen reduzieren',
    'settings.access.motion.desc': 'Deaktiviert visuelle Übergänge.',
    'settings.access.nav': 'Navigation',
    'settings.access.nav.desc': 'Verbessere deine Tastatur-Navigation.',
    'settings.access.keyboard': 'Tastatur-Fokus-Indikator',
    'settings.access.keyboard.desc': 'Zeigt einen sichtbaren Rahmen bei Tastaturnavigation.',
    'settings.access.anims': 'Oberflächen-Animationen',
    'settings.access.anims.desc': 'Aktiviert Übergänge und Mikro-Interaktionen.',
    'settings.reading.title': 'Leseerlebnis',
    'settings.reading.desc': 'Personalisiere die Anzeige der Artikel.',
    'settings.reading.immersive': 'Immersiver Lesemodus',
    'settings.reading.immersive.desc': 'Reduziert Ablenkungen für konzentriertes Lesen.',
    'settings.reading.scores': 'Komplexitätsbewertung anzeigen',
    'settings.reading.scores.desc': 'Zeigt die geschätzte Schwierigkeit jedes Artikels.',
    'settings.notif.title': 'Benachrichtigungen',
    'settings.notif.desc': 'Wähle, wie du benachrichtigt werden möchtest.',
    'settings.notif.app': 'In-App-Benachrichtigungen',
    'settings.notif.app.desc': 'Zeigt neue Aktivitäten in der Oberfläche.',
    'settings.notif.newsletter': 'Wissenschafts-Newsletter',
    'settings.notif.newsletter.desc': 'Erhalte wöchentlich eine Auswahl an Artikeln.',
    'settings.data.storage': 'Lokaler Speicher',
    'settings.data.storage.desc': 'Hier ist, was in deinem Browser gespeichert wird.',
    'settings.data.storage.used': 'Verwendeter Speicher',
    'settings.data.storage.empty': 'Keine Daten gespeichert',
    'settings.data.reset.title': 'Zurücksetzen',
    'settings.data.reset.desc': 'Standardeinstellungen wiederherstellen.',
    'settings.data.reset.btn': 'Einstellungen zurücksetzen',
    'settings.data.danger': 'Gefahrenzone',
    'settings.data.danger.desc': 'Diese Aktionen sind unwiderruflich.',
    'settings.data.clearSaved.title': 'Favoriten leeren',
    'settings.data.clearSaved.desc': 'Entfernt alle gespeicherten Artikel.',
    'settings.data.clearSaved.btn': 'Favoriten leeren',
    'settings.data.clearAll.title': 'Alles löschen',
    'settings.data.clearAll.desc': 'Entfernt alle deine Daten. Du wirst abgemeldet.',
    'settings.data.clearAll.btn': 'Alle Daten löschen',
    'settings.saved': 'Einstellungen gespeichert',
    'settings.reset': 'Einstellungen zurückgesetzt',

    'storage.users': 'Konten',
    'storage.saved': 'Gespeichert',
    'storage.posts': 'Beiträge',
    'storage.comments': 'Kommentare',
    'storage.settings': 'Einstellungen',

    'common.save': 'Speichern',
    'common.cancel': 'Abbrechen',
    'common.delete': 'Löschen',
    'common.edit': 'Bearbeiten',
    'common.close': 'Schließen',
    'common.loading': 'Laden…',
    'common.error': 'Ein Fehler ist aufgetreten.',
    'common.success': 'Erfolg!',
    'common.search': 'Suchen',
    'common.viewAll': 'Alle anzeigen',
    'common.back': 'Zurück',
    'common.next': 'Weiter',
    'common.minutes': 'Min',
    'common.readings': 'Aufrufe',
  },
};

/* I18N HELPER */
function t(key, fallback) {
  const lang = (Settings.load().lang || 'fr');
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.fr;
  return dict[key] !== undefined ? dict[key] : (TRANSLATIONS.fr[key] !== undefined ? TRANSLATIONS.fr[key] : (fallback || key));
}

/**
 * Apply i18n to all [data-i18n] elements in the DOM
 * Uses textContent for safety
 */
function applyTranslations(root) {
  const scope = root || document;
  scope.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  scope.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = t(key);
  });
  scope.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    el.title = t(key);
    el.setAttribute('aria-label', t(key));
  });
  scope.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    el.innerHTML = t(key);
  });
}

/* SETTINGS - Centralized preferences */
const Settings = (() => {
  const KEY = 'vulgariaSettings';
  const DEFAULTS = {
    theme: 'light',       // 'light' | 'dark'
    lang: 'fr',           // 'fr' | 'en' | 'es' | 'de'
    fontSize: 'md',       // 'sm' | 'md' | 'lg' | 'xl'
    contrast: false,
    dyslexia: false,
    reduceMotion: false,
    animations: true,
    keyboard: false,
    scores: true,
    notifications: true,
    newsletter: false,
    readingMode: false,
  };

  // Scale multipliers - drives --scale CSS var
  const SCALES = { sm: 0.92, md: 1.0, lg: 1.14, xl: 1.28 };

  function load() {
    return { ...DEFAULTS, ...(SafeStorage.get(KEY, {}) || {}) };
  }

  function save(settings) {
    SafeStorage.set(KEY, settings);
  }

  function apply(settings) {
    const html = document.documentElement;
    html.setAttribute('data-theme', settings.theme);
    html.setAttribute('lang', settings.lang);
    html.setAttribute('data-contrast', settings.contrast);
    html.setAttribute('data-dyslexia', settings.dyslexia);
    html.setAttribute('data-reduce-motion', settings.reduceMotion);
    html.setAttribute('data-animations', settings.animations);
    html.setAttribute('data-keyboard', settings.keyboard);
    // The crucial scaling variable
    html.style.setProperty('--scale', SCALES[settings.fontSize] || 1.0);
  }

  function init() {
    const s = load();
    apply(s);
    return s;
  }

  function update(patch) {
    const s = { ...load(), ...patch };
    save(s);
    apply(s);
    // Re-apply translations if lang changed
    if (patch.lang) applyTranslations();
    // Notify listeners
    document.dispatchEvent(new CustomEvent('vulgaria:settings-changed', { detail: { settings: s, patch } }));
    return s;
  }

  function reset() {
    SafeStorage.remove(KEY);
    apply(DEFAULTS);
    applyTranslations();
    return { ...DEFAULTS };
  }

  return { load, save, apply, init, update, reset, DEFAULTS, SCALES };
})();

/* AUTH MANAGER */
const Auth = (() => {
  const SESSION_KEY = 'vulgariaUser';
  const USERS_KEY   = 'vulgariaUsers';

  function getUsers() {
    return SafeStorage.get(USERS_KEY, {}) || {};
  }

  function saveUsers(users) {
    SafeStorage.set(USERS_KEY, users);
  }

  function getSession() {
    return SafeStorage.get(SESSION_KEY, null);
  }

  function isGuest() {
    const s = getSession();
    return !s || s.mode === 'guest';
  }

  function isLoggedIn() {
    const s = getSession();
    return s && s.mode === 'member';
  }

  function getInitials(firstName = '', lastName = '') {
    const f = firstName.trim().charAt(0).toUpperCase();
    const l = lastName.trim().charAt(0).toUpperCase();
    return `${f}${l}`.trim() || 'IN';
  }

  function login(emailOrName, password) {
    const users = getUsers();
    const user = Object.values(users).find(u => u.email === emailOrName || u.username === emailOrName);
    if (!user) return { ok: false, errorKey: 'userNotFound' };
    if (user.password !== password) return { ok: false, errorKey: 'wrongPassword' };
    const session = {
      fullName: user.fullName,
      initials: getInitials(user.firstName, user.lastName),
      status: 'Membre actif',
      mode: 'member',
      email: user.email,
      avatar: user.avatar || null,
      userId: user.email,
    };
    SafeStorage.set(SESSION_KEY, session);
    return { ok: true, session };
  }

  function register(fields) {
    const users = getUsers();
    if (Object.values(users).find(u => u.email === fields.email)) {
      return { ok: false, errorKey: 'emailExists' };
    }
    const newUser = {
      email: fields.email,
      username: fields.email,
      password: fields.password,
      firstName: fields.firstName,
      lastName: fields.lastName,
      phone: fields.phone || '',
      fullName: `${fields.firstName} ${fields.lastName}`.trim(),
      avatar: null,
      joinedAt: new Date().toISOString(),
    };
    users[fields.email] = newUser;
    saveUsers(users);
    const session = {
      fullName: newUser.fullName,
      initials: getInitials(fields.firstName, fields.lastName),
      status: 'Membre actif',
      mode: 'member',
      email: fields.email,
      avatar: null,
      userId: fields.email,
    };
    SafeStorage.set(SESSION_KEY, session);
    return { ok: true, session };
  }

  function loginAsGuest() {
    const session = { fullName: 'Invité', initials: 'IN', status: 'Accès invité', mode: 'guest' };
    SafeStorage.set(SESSION_KEY, session);
    return session;
  }

  function logout() {
    SafeStorage.remove(SESSION_KEY);
  }

  function updateSession(patch) {
    const s = getSession();
    if (!s) return;
    const updated = { ...s, ...patch };
    SafeStorage.set(SESSION_KEY, updated);
    return updated;
  }

  function updateUserData(patch) {
    const s = getSession();
    if (!s || !s.email) return;
    const users = getUsers();
    if (users[s.email]) {
      users[s.email] = { ...users[s.email], ...patch };
      saveUsers(users);
    }
    if (patch.avatar !== undefined) updateSession({ avatar: patch.avatar });
    if (patch.firstName || patch.lastName) {
      const fn = patch.firstName || users[s.email]?.firstName || '';
      const ln = patch.lastName  || users[s.email]?.lastName  || '';
      updateSession({
        fullName: `${fn} ${ln}`.trim(),
        initials: getInitials(fn, ln),
      });
    }
  }

  return { getSession, isGuest, isLoggedIn, login, register, loginAsGuest, logout, updateSession, updateUserData, getInitials };
})();

/* TOAST */
const Toast = (() => {
  let container = null;

  function getContainer() {
    if (!container || !document.body.contains(container)) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    return container;
  }

  function show(message, type = 'info', duration = 3500) {
    const icons = { success: 'ti-circle-check', error: 'ti-alert-circle', warning: 'ti-alert-triangle', info: 'ti-info-circle' };
    const c = getContainer();
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="ti ${icons[type] || icons.info}"></i><span>${message}</span>`;
    c.appendChild(toast);
    setTimeout(() => {
      toast.style.animation = 'toastOut 0.3s ease forwards';
      setTimeout(() => toast.remove(), 300);
    }, duration);
    return toast;
  }

  return { show, success: (m, d) => show(m, 'success', d), error: (m, d) => show(m, 'error', d), warning: (m, d) => show(m, 'warning', d), info: (m, d) => show(m, 'info', d) };
})();

/* SAVED / FAVORITES  */
const Saved = (() => {
  const KEY = 'vulgariaSaved';

  function getAll() {
    return SafeStorage.get(KEY, []) || [];
  }

  function toggle(article) {
    if (Auth.isGuest()) { showGuestModal(); return false; }
    const all = getAll();
    const idx = all.findIndex(a => a.id === article.id);
    if (idx >= 0) { all.splice(idx, 1); }
    else { all.unshift({ ...article, savedAt: new Date().toISOString() }); }
    SafeStorage.set(KEY, all);
    return idx < 0;
  }

  function isSaved(id) { return getAll().some(a => a.id === id); }
  function remove(id) {
    const all = getAll().filter(a => a.id !== id);
    SafeStorage.set(KEY, all);
  }

  // Persist a comparison into the favorites store (so it appears alongside articles in "Mes sauvegardes")
  function saveComparison(comp) {
    if (Auth.isGuest()) { showGuestModal(); return false; }
    const all = getAll();
    const id = 'cmp_' + comp.a + '_' + comp.b;
    // De-dupe by pair: replace any existing same-pair save
    const filtered = all.filter(x => x.id !== id);
    filtered.unshift({
      id,
      type: 'comparison',
      a: comp.a, b: comp.b,
      titleA: comp.titleA || '', titleB: comp.titleB || '',
      domainA: comp.domainA || null, domainB: comp.domainB || null,
      iconA: comp.iconA || null, iconB: comp.iconB || null,
      score: typeof comp.score === 'number' ? comp.score : null,
      savedAt: new Date().toISOString(),
    });
    SafeStorage.set(KEY, filtered);
    return true;
  }

  return { getAll, toggle, isSaved, remove, saveComparison };
})();

/* ──────────────────────────────────────────────────────────────────────────
   ACTIVITY  —  user-level reading & comparison tracking
   Stores events in localStorage so dashboard / profile stats reflect REAL
   user activity instead of placeholders.

   Schema
   ──────
   vulgariaReads        : Array<{ id, title?, domain?, ts, lastOpened,
                                  progress, completed, completedAt? }>
   vulgariaComparisons  : Array<{ a, b, titleA?, titleB?, ts }>
   ────────────────────────────────────────────────────────────────────────── */
const Activity = (() => {
  const READS_KEY = 'vulgariaReads';
  const CMPS_KEY  = 'vulgariaCompareHistory'; // history of comparisons MADE (distinct from saved/favorited comparisons in vulgariaSaved)

  function _reads() { return SafeStorage.get(READS_KEY, []) || []; }
  function _comps() { return SafeStorage.get(CMPS_KEY,  []) || []; }
  function _saveReads(a) { SafeStorage.set(READS_KEY, a); }
  function _saveComps(a) { SafeStorage.set(CMPS_KEY,  a); }

  function _dayKey(t) {
    const d = new Date(t);
    // Local-time day key (YYYY-MM-DD), so streak/heatmap match the user's calendar
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  // ── Recording ──
  function startRead(articleId, meta = {}) {
    if (!articleId) return;
    const all = _reads();
    const now = Date.now();
    const idx = all.findIndex(r => r.id === articleId);
    if (idx >= 0) {
      all[idx].lastOpened = now;
      // Refresh meta in case title/domain changed
      if (meta.title) all[idx].title = meta.title;
      if (meta.domain) all[idx].domain = meta.domain;
    } else {
      all.unshift({
        id: articleId,
        title: meta.title || null,
        domain: meta.domain || null,
        ts: now,
        lastOpened: now,
        progress: 0,
        completed: false,
      });
    }
    _saveReads(all);
  }

  function updateProgress(articleId, progress) {
    if (!articleId) return;
    const all = _reads();
    const r = all.find(r => r.id === articleId);
    const p = Math.max(0, Math.min(100, Math.round(progress)));
    if (r) {
      if (p > (r.progress || 0)) r.progress = p;
      r.lastOpened = Date.now();
      if (r.progress >= 85 && !r.completed) {
        r.completed = true;
        r.completedAt = Date.now();
      }
    } else {
      all.unshift({
        id: articleId, ts: Date.now(), lastOpened: Date.now(),
        progress: p, completed: p >= 85,
        completedAt: p >= 85 ? Date.now() : undefined,
      });
    }
    _saveReads(all);
  }

  function markCompleted(articleId, meta = {}) {
    if (!articleId) return;
    const all = _reads();
    const r = all.find(r => r.id === articleId);
    if (r) {
      r.progress = 100;
      r.completed = true;
      r.completedAt = r.completedAt || Date.now();
      if (meta.title) r.title = meta.title;
      if (meta.domain) r.domain = meta.domain;
    } else {
      all.unshift({
        id: articleId,
        title: meta.title || null,
        domain: meta.domain || null,
        ts: Date.now(),
        lastOpened: Date.now(),
        progress: 100,
        completed: true,
        completedAt: Date.now(),
      });
    }
    _saveReads(all);
  }

  function recordComparison(aId, bId, meta = {}) {
    if (!aId || !bId) return;
    const all = _comps();
    all.unshift({
      a: aId, b: bId,
      titleA: meta.titleA || null,
      titleB: meta.titleB || null,
      ts: Date.now()
    });
    _saveComps(all);
  }

  // ── Derived stats ──
  function getTotalReads()       { return _reads().filter(r => r.completed).length; }
  function getInProgressCount()  { return _reads().filter(r => !r.completed && (r.progress || 0) > 0).length; }
  // Full records of articles started but not yet completed, sorted by most-recently-opened
  function getInProgressItems(limit = 8) {
    return _reads()
      .filter(r => !r.completed && (r.progress || 0) > 0)
      .sort((a, b) => (b.lastOpened || b.ts) - (a.lastOpened || a.ts))
      .slice(0, limit);
  }
  // All recent reads (completed + in-progress) for the "Reprendre la lecture" carousel.
  // Completed reads surface at 100 %, in-progress reads show their real scroll %.
  function getRecentReads(limit = 8) {
    return _reads()
      .filter(r => r.completed || (r.progress || 0) > 0 || r.lastOpened)
      .sort((a, b) => (b.lastOpened || b.ts) - (a.lastOpened || a.ts))
      .slice(0, limit);
  }
  function getReadsThisWeek() {
    const cutoff = Date.now() - 7 * 86400 * 1000;
    return _reads().filter(r => r.completed && (r.completedAt || r.ts) >= cutoff).length;
  }
  function getComparisonsCount() { return _comps().length; }

  // Streak: consecutive days (ending today or yesterday) with ≥1 activity
  function getStreak() {
    const events = [
      ..._reads().map(r => r.completedAt || r.ts),
      ..._comps().map(c => c.ts),
    ];
    if (!events.length) return 0;
    const days = new Set(events.map(_dayKey));
    let cursor = new Date();
    cursor.setHours(0,0,0,0);
    // Allow yesterday-anchored streaks (user hasn't read yet today)
    if (!days.has(_dayKey(cursor))) {
      cursor.setDate(cursor.getDate() - 1);
      if (!days.has(_dayKey(cursor))) return 0;
    }
    let streak = 0;
    while (days.has(_dayKey(cursor))) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
  }

  // Activity counts for the last `days` days (oldest → newest)
  function getActivityByDay(days = 84) {
    const events = [
      ..._reads().map(r => r.completedAt || r.ts),
      ..._comps().map(c => c.ts),
    ];
    const byDay = {};
    for (const t of events) {
      const k = _dayKey(t);
      byDay[k] = (byDay[k] || 0) + 1;
    }
    const today = new Date();
    today.setHours(0,0,0,0);
    const out = [];
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const k = _dayKey(d);
      out.push({ date: k, count: byDay[k] || 0 });
    }
    return out;
  }

  // Average daily reads over the last N days (only days with activity? no — average over the window)
  function getDailyAverage(days = 30) {
    const window = getActivityByDay(days);
    const total = window.reduce((s, d) => s + d.count, 0);
    return total / days;
  }

  // Recent timeline events, mixing reads / saves / comparisons
  function getRecentEvents(limit = 5) {
    const reads = _reads().map(r => ({
      type: 'read',
      icon: 'ti-book-2',
      target: r.title || ('Article ' + r.id),
      when: r.completedAt || r.lastOpened || r.ts,
    }));
    const saves = (Saved.getAll() || []).map(s => ({
      type: 'saved',
      icon: 'ti-bookmark',
      target: s.title || ('Article ' + s.id),
      when: s.savedAt ? new Date(s.savedAt).getTime() : Date.now(),
    }));
    const cmps = _comps().map(c => ({
      type: 'compared',
      icon: 'ti-arrows-diff',
      target: (c.titleA || c.a) + ' vs ' + (c.titleB || c.b),
      when: c.ts,
    }));
    return [...reads, ...saves, ...cmps]
      .filter(e => e.when)
      .sort((a, b) => b.when - a.when)
      .slice(0, limit);
  }

  function reset() { _saveReads([]); _saveComps([]); }

  return {
    startRead, updateProgress, markCompleted, recordComparison,
    getTotalReads, getInProgressCount, getInProgressItems, getRecentReads,
    getReadsThisWeek, getComparisonsCount,
    getStreak, getActivityByDay, getDailyAverage, getRecentEvents,
    reset,
  };
})();

/* MOBILE NAV */
const MobileNav = (() => {
  function init() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    const menuBtn = document.querySelector('.mobile-menu-btn');
    if (!sidebar) return;

    function open() {
      sidebar.classList.add('open');
      if (overlay) { overlay.classList.add('active'); document.body.style.overflow = 'hidden'; }
    }
    function close() {
      sidebar.classList.remove('open');
      if (overlay) { overlay.classList.remove('active'); document.body.style.overflow = ''; }
    }

    if (menuBtn) menuBtn.addEventListener('click', open);
    if (overlay) overlay.addEventListener('click', close);
    sidebar.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => {
        if (window.innerWidth <= 860) close();
      });
    });

    let startX = 0;
    sidebar.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    sidebar.addEventListener('touchend', e => {
      if (e.changedTouches[0].clientX - startX < -60) close();
    }, { passive: true });

    return { open, close };
  }

  return { init };
})();

/* USER HYDRATION (DOM injection) */
function hydrateUserUI(session) {
  if (!session) return;
  const isGuest = session.mode === 'guest';

  document.querySelectorAll('[data-user-name]').forEach(el => { el.textContent = session.fullName || 'Invité'; });
  document.querySelectorAll('[data-user-status]').forEach(el => { el.textContent = session.status || ''; });
  document.querySelectorAll('[data-user-initials]').forEach(el => {
    if (session.avatar) {
      el.innerHTML = `<img src="${session.avatar}" alt="Avatar" />`;
    } else {
      el.textContent = session.initials || 'IN';
    }
  });
  document.querySelectorAll('[data-user-greeting]').forEach(el => {
    el.textContent = (session.fullName || 'Explorer').split(' ')[0];
  });

  if (isGuest) {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
      const existing = sidebar.querySelector('.guest-badge');
      if (!existing) {
        const badge = document.createElement('div');
        badge.className = 'guest-badge';
        badge.innerHTML = `<i class="ti ti-user-off"></i>${t('guest.badge')}`;
        const foot = sidebar.querySelector('.sidebar-foot');
        if (foot) sidebar.insertBefore(badge, foot);
      }
    }
  }
}

/* GUEST PROTECTION */
function requireAuth(callback) {
  if (!Auth.isGuest()) { callback(); return; }
  showGuestModal();
}

function showGuestModal() {
  const url = getAuthPath();
  const existing = document.getElementById('guestModal');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.id = 'guestModal';
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal animate-scale-in">
      <div style="text-align:center;margin-bottom:20px">
        <div style="width:60px;height:60px;border-radius:50%;background:var(--amber-50);display:flex;align-items:center;justify-content:center;margin:0 auto 14px">
          <i class="ti ti-lock" style="font-size:28px;color:var(--amber-700)"></i>
        </div>
        <h2 class="modal-title">${t('guest.loginRequired')}</h2>
        <p class="modal-desc">${t('guest.loginDesc')}</p>
      </div>
      <div class="modal-actions">
        <button class="btn-ghost" id="guestModalClose">${t('common.cancel')}</button>
        <a href="${url}" class="btn-primary"><i class="ti ti-login"></i>${t('guest.loginBtn')}</a>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  document.getElementById('guestModalClose').addEventListener('click', () => overlay.remove());
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
}

function getAuthPath() {
  const depth = window.location.pathname.split('/').filter(Boolean).length;
  if (depth <= 1) return 'frontend/pages/auth/auth.html';
  return '../'.repeat(depth - 1) + 'pages/auth/auth.html';
}

function getHomePath() {
  const depth = window.location.pathname.split('/').filter(Boolean).length;
  if (depth <= 1) return 'index.html';
  return '../'.repeat(depth - 1) + 'index.html';
}

/* SCROLL REVEAL */
function initScrollReveal() {
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ACTIVE NAV HIGHLIGHTING */
function highlightActiveNav() {
  const path = window.location.pathname;
  document.querySelectorAll('.nav-item, .bottom-nav-item').forEach(item => {
    const href = item.getAttribute('href') || '';
    if (!href || href === '#') return;
    const segment = href.replace('../', '').replace('.html', '');
    if (segment && path.includes(segment)) {
      item.classList.add('active');
      item.setAttribute('aria-current', 'page');
    }
  });
}

/* BOOT */
document.addEventListener('DOMContentLoaded', () => {
  Settings.init();
  applyTranslations();
  const session = Auth.getSession();
  hydrateUserUI(session);
  MobileNav.init();
  highlightActiveNav();
  initScrollReveal();

  document.querySelectorAll('[data-action="logout"]').forEach(btn => {
    btn.addEventListener('click', () => {
      Auth.logout();
      Toast.success(t('auth.logoutSuccess'));
      setTimeout(() => { window.location.href = getHomePath(); }, 800);
    });
  });

  document.querySelectorAll('[data-guest-lock]').forEach(el => {
    el.addEventListener('click', e => {
      if (Auth.isGuest()) { e.preventDefault(); e.stopPropagation(); showGuestModal(); }
    });
  });
});

/* EXPORTS */
window.Vulgaria = { Auth, Settings, Toast, Saved, Activity, MobileNav, t, applyTranslations, requireAuth, showGuestModal, hydrateUserUI };
