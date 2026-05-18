# Déploiement Docker - Job Aggregator

## 1) Pré-requis
- Docker
- Docker Compose (plugin `docker compose`)

## 2) Configuration
Copier le fichier d’exemple et adapter si besoin :

```bash
cp .env.example .env
```

## 3) Build et lancement
```bash
docker compose up -d --build
```

## 4) Vérification
- API: `http://localhost:3000/`
- Logs API:
```bash
docker compose logs -f api
```
- Logs DB:
```bash
docker compose logs -f db
```

## 5) Arrêt
```bash
docker compose down
```

## 6) Redémarrage propre (supprime aussi les données DB)
```bash
docker compose down -v
docker compose up -d --build
```

## 7) Notes importantes
- L’API attend PostgreSQL via les variables `DB_*`.
- La base est initialisée automatiquement au premier démarrage via:
  - `backend/db/init.sql`
- Le volume `postgres_data` conserve les données entre redémarrages.
