
# VulgarIA - Job Aggregator (B-YEP-200)

> Plateforme de **vulgarisation scientifique** : agréger des articles, les expliquer à différents niveaux de lecture, comparer plusieurs sources entre elles et suivre sa propre activité de lecture.

Projet réalisé dans le cadre du module **B-YEP-200** - Epitech Bachelor, promo 2028 (Bordeaux).

---

## Table des matières

1. [Aperçu](#aperçu)
2. [Architecture](#architecture)
3. [Stack technique](#stack-technique)
4. [Installation rapide](#installation-rapide)
5. [Configuration (variables d'environnement)](#configuration-variables-denvironnement)
6. [Lancer le projet](#lancer-le-projet)
7. [Structure des dossiers](#structure-des-dossiers)
8. [Pages frontend](#pages-frontend)
9. [Système d'activité utilisateur](#système-dactivité-utilisateur)
10. [Auto-save du profil](#auto-save-du-profil)
11. [Favoris (articles + comparaisons)](#favoris-articles--comparaisons)
12. [Histoire du jour](#histoire-du-jour)
13. [API REST](#api-rest)
14. [Stockage local (localStorage)](#stockage-local-localstorage)
15. [Internationalisation](#internationalisation)
16. [Tests](#tests)
17. [Dépannage](#dépannage)
18. [Auteurs](#auteurs)

---

## Aperçu

VulgarIA propose à l'utilisateur :

- un **agrégateur** d'articles scientifiques classés par domaine (Biologie, Physique, Climat, Neurosciences, IA & Tech) ;
- une page **« Expliquer »** qui présente chaque article à plusieurs niveaux de difficulté (vulgarisé / intermédiaire / expert) ;
- un **comparateur** permettant de mettre deux articles côte à côte avec un score de similarité ;
- un **chatbot** scientifique pour poser des questions en langage naturel ;
- un **tableau de bord** personnel avec progression de lecture, série de jours actifs, heatmap d'activité et historique récent ;
- une **gestion de compte** complète (inscription, connexion, profil auto-sauvegardé, favoris).

Tout est multilingue (FR / EN / ES / DE) et passe sans rupture du desktop au mobile.

---

## Architecture

```
┌──────────────────────┐        HTTP / JSON        ┌──────────────────────┐
│   Frontend (static)  │ ────────────────────────▶ │   API Express        │
│   HTML + CSS + JS    │ ◀──────────────────────── │   /api/*             │
│   localStorage       │                           └──────────┬───────────┘
└──────────────────────┘                                      │ pg
                                                              ▼
                                                   ┌──────────────────────┐
                                                   │   PostgreSQL 16      │
                                                   │   articles, users,   │
                                                   │   comments, …        │
                                                   └──────────────────────┘
```

- **Frontend** : pages HTML statiques + scripts vanilla JS (pas de framework). Servies par Express ou n'importe quel serveur statique. État utilisateur (sessions, favoris, progression de lecture) persisté en `localStorage`.
- **Backend** : API Node.js / Express en ES modules. Auth JWT (bcrypt + jsonwebtoken).
- **Base** : PostgreSQL, schéma initialisé automatiquement via `backend/db/init.sql`.

---

## Stack technique

**Backend**
- Node.js 20+ (ES modules, `"type": "module"`)
- Express 5
- PostgreSQL 16
- `bcrypt`, `jsonwebtoken`, `cors`, `dotenv`, `validator`, `pg`

**Frontend**
- HTML5 / CSS3 vanilla
- JavaScript vanilla (modules globaux exposés sur `window.Vulgaria`)
- Tabler Icons, DM Serif Display + Inter (Google Fonts)

**Dev / CI**
- Jest 30 (`--experimental-vm-modules`)
- ESLint 10
- Docker + docker-compose
- Script `ci.sh`

---

## Installation rapide

### Pré-requis

- **Docker** + **Docker Compose** (méthode recommandée) **OU**
- **Node.js 20+** et **PostgreSQL 16** installés localement

### Cloner

```sh
git clone https://github.com/EpitechBachelorPromo2028/B-YEP-200-BDX-2-1-jobaggregator-6.git
cd B-YEP-200-BDX-2-1-jobaggregator-6
```

---

## Configuration (variables d'environnement)

Copier le fichier d'exemple :

```sh
cp .env.example .env
```

Variables importantes :

| Variable | Description | Défaut |
|----------|-------------|--------|
| `PORT` | Port d'écoute de l'API | `3000` |
| `JWT_SECRET` | **À changer en prod**. Clé de signature des tokens | `vulgaria-dev-secret-change-me` |
| `DB_HOST` | Hôte PostgreSQL | `db` (Docker) / `localhost` (local) |
| `DB_PORT` | Port PostgreSQL | `5432` |
| `DB_USER` | Utilisateur PostgreSQL | `vulgaria_user` |
| `DB_PASSWORD` | Mot de passe PostgreSQL | `password` |
| `DB_NAME` | Nom de la base | `vulgaria` |
| `NODE_ENV` | Environnement | `development` |

---

## Lancer le projet

### Méthode A — Docker (recommandée)

```sh
docker compose up -d --build
```

L'app est servie sur **http://localhost:3000**.

Commandes utiles :

```sh
docker compose logs -f api    # logs API
docker compose logs -f db     # logs DB
docker compose down           # arrêt
docker compose down -v        # arrêt + suppression des données DB
```

Voir aussi [`DOCKER_DEPLOYMENT.md`](./DOCKER_DEPLOYMENT.md).

### Méthode B — Local

1. **Démarrer PostgreSQL** et créer la base :

```sh
   createdb vulgaria
   psql vulgaria < backend/db/init.sql
```

2. **Installer les dépendances** :

```sh
   npm install
```

3. **Configurer `.env`** (`DB_HOST=localhost`).

4. **Lancer l'API** :

```sh
   npm start
```

5. Ouvrir **http://localhost:3000**.

---

## Structure des dossiers

```
.
├── backend/
│   ├── controllers/         # logique métier (articles, users, comments, …)
│   ├── routes/              # routes Express
│   ├── middleware/          # auth, validation
│   ├── models/              # accès DB
│   ├── crawlers/            # scrapers de sources scientifiques
│   ├── workers/             # tâches de fond
│   ├── utils/               # helpers (JWT, hashing, …)
│   ├── tests/               # tests Jest
│   ├── db/
│   │   └── init.sql         # schéma PostgreSQL
│   ├── db.js                # pool pg
│   ├── server.js            # entrypoint Express
│   └── index.js
│
├── frontend/
│   ├── assets/              # images, illustrations
│   ├── pages/
│   │   ├── articles/        # liste des articles
│   │   ├── auth/            # connexion / inscription
│   │   ├── chatbot/         # chatbot scientifique
│   │   ├── community/       # forum / posts utilisateurs
│   │   ├── compare/         # comparateur d'articles
│   │   ├── dashboard/       # tableau de bord personnel
│   │   ├── explain/         # lecture d'un article par niveau
│   │   ├── profile/         # informations personnelles
│   │   ├── saved/           # articles + comparaisons sauvegardés
│   │   └── settings/        # préférences / suppression de données
│   ├── scripts/
│   │   ├── core.js          # Auth, Settings, Saved, Activity, Toast, i18n
│   │   ├── layout.js        # sidebar + topbar + bottom-nav injectables
│   │   ├── api.js           # wrapper fetch vers /api/*
│   │   ├── apiClient.js
│   │   ├── auth.js          # logique de la page d'authentification
│   │   ├── background.js    # décor animé
│   │   └── readingLevel.js  # gestion des niveaux de lecture
│   └── styles/              # CSS partagés
│
├── docker-compose.yml
├── Dockerfile
├── ci.sh
├── dataset.json             # corpus d'articles de seed
├── package.json
└── index.html               # redirection vers /frontend/pages/dashboard/
```

---

## Pages frontend

| Page | URL | Description |
|------|-----|-------------|
| Dashboard | `/frontend/pages/dashboard/dashboard.html` | Vue d'ensemble : histoire du jour, stats personnelles, reprendre la lecture, heatmap, timeline |
| Articles | `/frontend/pages/articles/articles.html` | Liste filtrable par domaine |
| Explain | `/frontend/pages/explain/explain.html?id=a1` | Article à différents niveaux + commentaires |
| Compare | `/frontend/pages/compare/compare.html` | Comparateur 2 articles + score de similarité |
| Saved | `/frontend/pages/saved/saved.html` | Favoris (articles **et** comparaisons sauvegardées) |
| Profile | `/frontend/pages/profile/profile.html` | Infos personnelles (auto-save) + stats |
| Settings | `/frontend/pages/settings/settings.html` | Langue, thème, effacement des données |
| Auth | `/frontend/pages/auth/auth.html` | Connexion / inscription (responsive avec hero mobile) |
| Chatbot | `/frontend/pages/chatbot/chatbot.html` | Assistant scientifique |
| Community | `/frontend/pages/community/community.html` | Forum / discussions |

---

## Système d'activité utilisateur

Le module **`Vulgaria.Activity`** (dans `frontend/scripts/core.js`) suit en local toute l'activité de lecture et de comparaison pour alimenter le dashboard et le profil avec des **chiffres réels**.

### Ce qui est suivi

- **Lectures** : chaque ouverture d'un article via `explain.html` enregistre l'article (id, titre, domaine, timestamp). Pendant la lecture, le scroll est mesuré et la progression sauvegardée (10 %, 25 %, 60 %, …). Un article est marqué **terminé** uniquement si le scroll dépasse ~85 % ou si l'utilisateur a interagi pendant ≥ 90 s.
- **Comparaisons** : chaque clic sur « Lancer l'analyse » dans `compare.html` enregistre la paire d'articles comparée.

### Stats calculées

| Méthode | Ce qu'elle renvoie |
|---------|-------------------|
| `getTotalReads()` | Nombre total d'articles terminés |
| `getReadsThisWeek()` | Articles terminés sur les 7 derniers jours |
| `getInProgressCount()` | Articles ouverts mais pas finis |
| `getInProgressItems(n)` | Liste détaillée des lectures en cours |
| `getRecentReads(n)` | Lectures récentes (en cours **+** terminées), triées par date |
| `getStreak()` | Jours consécutifs d'activité (réinitialisé à 0 après un jour sans activité) |
| `getActivityByDay(days)` | Tableau jour-par-jour pour la heatmap |
| `getDailyAverage(days)` | Moyenne quotidienne de lectures |
| `getComparisonsCount()` | Nombre total de comparaisons réalisées |
| `getRecentEvents(n)` | Timeline mixte (lectures, sauvegardes, comparaisons) |

### Où c'est affiché

- **Dashboard** : compteurs (lus cette semaine, en cours, favoris, série), section « Reprendre la lecture » (avec vrai pourcentage de progression et badge ✓ pour les articles terminés), heatmap 12×7, timeline des événements récents.
- **Profil** : Articles lus, Sauvegardés, Jours de suite, Comparaisons.

Le dashboard se rafraîchit automatiquement à chaque retour sur l'onglet (`visibilitychange`), donc juste après avoir lu un article on voit la progression mise à jour.

---

## Auto-save du profil

Les **informations personnelles** (prénom, nom, téléphone, bio) sont sauvegardées automatiquement :

- **À la sortie de chaque champ** (`blur`)
- **À l'appui sur Entrée** (sauf pour la bio)
- **Avant un rafraîchissement / fermeture de page** (`beforeunload`)

Un petit indicateur « ✓ Modifications enregistrées » s'affiche brièvement sous le formulaire. Le bouton « Enregistrer » reste utilisable pour un feedback toast plus visible.

Les données sont stockées dans `vulgariaUsers[email]` et rechargées automatiquement à la reconnexion ou au changement de page.

---

## Favoris (articles + comparaisons)

Le module **`Vulgaria.Saved`** gère un stockage unique pour deux types d'éléments :

```js
// Sauvegarder un article
Vulgaria.Saved.toggle({ id, domain, icon, title, source, year, time });

// Sauvegarder une comparaison
Vulgaria.Saved.saveComparison({
  a, b, titleA, titleB, domainA, domainB, iconA, iconB, score
});
```

La page **« Mes sauvegardes »** affiche deux types de cartes :

- **Article** : couverture + domaine + temps de lecture + date de sauvegarde
- **Comparaison** : icônes des deux articles, score de similarité, lien direct vers le comparateur avec les bons IDs

Les deux types sont triés ensemble par date de sauvegarde (plus récent en haut).

---

## Histoire du jour

Sur le dashboard, la section « Histoire du jour » tourne automatiquement chaque jour.

- Pool de **5 articles** prédéfinis (a1 → a5)
- Sélection déterministe : `Math.floor(jour_unix) % 5`
- **Même article pour tous les utilisateurs le même jour calendaire**
- Palette de couleurs et illustration SVG adaptées au domaine (bio → teal, phy → violet, cli → ambre, neu → bordeaux, ia → teal + violet)
- Bascule automatique à minuit

---

## API REST

Toutes les routes sont préfixées par `/api`.

### Santé

```
GET  /api/health         → { status: "ok", db: "connected" }
```

### Articles

```
GET  /api/articles                  → liste paginée
GET  /api/articles/:articleId       → article (avec niveau si ?level=…)
                                      + consensus scientifique
```

### Utilisateurs

```
POST /api/users/register            → inscription
POST /api/users/login               → login → { token, user }
GET  /api/users/me                  → profil (auth requise)
PUT  /api/users/me                  → maj profil
POST /api/users/reading-level       → maj niveau de lecture
```

### Commentaires

```
GET    /api/comments/:articleId     → commentaires d'un article
POST   /api/comments                → nouveau commentaire (auth)
DELETE /api/comments/:id            → supprimer (auth + propriétaire)
```

### Comparateur

```
POST /api/compare                   → analyse comparative de 2 articles
```

### Chatbot

```
POST /api/chatbot                   → message → réponse
```

L'auth utilise un **JWT** dans le header `Authorization: Bearer <token>`.

---

## Stockage local (localStorage)

Toutes les clés utilisées côté frontend :

| Clé | Contenu |
|-----|---------|
| `vulgariaUser` | Session courante (`{ email, fullName, … }`) |
| `vulgariaUsers` | Map `{ email: userData }` pour la persistance des profils |
| `vulgariaSettings` | Langue, thème, taille de police, etc. |
| `vulgariaSaved` | Favoris (articles + comparaisons) |
| `vulgariaReads` | Historique de lecture avec progression |
| `vulgariaCompareHistory` | Historique des comparaisons réalisées |
| `vulgariaInterests` | Centres d'intérêt choisis |
| `vulgariaPosts` | Posts de la communauté |
| `vulgariaComments_<articleId>` | Commentaires locaux par article |

Le bouton **« Effacer toutes les données »** dans Paramètres vide toutes ces clés.

---

## Internationalisation

Quatre langues supportées : **FR** (défaut), **EN**, **ES**, **DE**.

- Chaque chaîne traduisible porte un attribut `data-i18n="<key>"`
- Les traductions sont définies dans `core.js` (fonction `t()` + dictionnaire `I18N`)
- `Vulgaria.applyTranslations(root?)` rafraîchit le DOM après changement de langue
- L'événement `vulgaria:settings-changed` est émis pour permettre aux pages de re-render

---

## Tests

```sh
npm test
```

Jest est configuré en mode ES modules expérimental (`--experimental-vm-modules`). Les tests se trouvent dans `backend/tests/`.

---

## Dépannage

**L'API renvoie `500` avec `db: down`**
→ PostgreSQL n'est pas joignable. Vérifier `docker compose ps` ou que le service local est démarré et que `DB_HOST` pointe bien dessus.

**Les stats du dashboard restent à 0 alors que j'ai lu des articles**
→ Ouvrir une page article via `/frontend/pages/explain/explain.html?id=a1` au moins une fois. La progression est suivie via le scroll, donc une page jamais ouverte ne déclenche rien.

**« Reprendre la lecture » affiche tout à 100 % avec un badge ✓**
→ Comportement attendu : tes lectures précédentes ont été marquées comme terminées. Pour repartir de zéro : Paramètres → Effacer toutes les données, ou en console :
```js
localStorage.removeItem('vulgariaReads');
location.reload();
```

**Erreur CORS en local**
→ S'assurer que le frontend est servi depuis le **même host** que l'API (Express sert les fichiers statiques). Pas besoin de second serveur.

**Page de connexion mobile sans image en haut**
→ Si tu vois un grand vide blanc, vérifier que `frontend/assets/Authentification.png` est bien présent. Le hero mobile s'affiche en dessous de 860 px de large.

---

## Auteurs

Projet réalisé par l'équipe **B-YEP-200-BDX-2-1-jobaggregator-6** — Epitech Bachelor 2028 (Bordeaux).

Dépôt : <https://github.com/EpitechBachelorPromo2028/B-YEP-200-BDX-2-1-jobaggregator-6>

---


