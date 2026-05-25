import os
import json
import numpy as np
from backend.workers.embedWorker import get_embedding

EMBED_DIR = "backend/data/embeddings"

# ─────────────────────────────
# CACHE GLOBAL (IMPORTANT)
# ─────────────────────────────
EMBED_QUERY_CACHE = {}

# ─────────────────────────────
# LOAD DATA UNE SEULE FOIS
# ─────────────────────────────
def load_embeddings():
    cache = []

    for file in os.listdir(EMBED_DIR):
        path = os.path.join(EMBED_DIR, file)

        with open(path, "r", encoding="utf-8") as f:
            chunks = json.load(f)

        cache.extend(chunks)

    return cache


EMBED_CACHE = load_embeddings()[:5000]

# ─────────────────────────────
# MATRICE VECTORS (OPTIMISÉE)
# ─────────────────────────────
VECTORS = np.array([c["embedding"] for c in EMBED_CACHE], dtype=np.float32)

# safe normalize
norms = np.linalg.norm(VECTORS, axis=1, keepdims=True)
norms[norms == 0] = 1
VECTORS = VECTORS / norms


# ─────────────────────────────
# CACHE EMBEDDINGS QUERY
# ─────────────────────────────
def get_cached_embedding(query):
    if query in EMBED_QUERY_CACHE:
        return EMBED_QUERY_CACHE[query]

    emb = np.array(get_embedding(query), dtype=np.float32)
    EMBED_QUERY_CACHE[query] = emb
    return emb


# ─────────────────────────────
# SEARCH CORE
# ─────────────────────────────
def search(query, top_k=5, min_score=0.20):

    query_embedding = get_cached_embedding(query)
    query_embedding = query_embedding / np.linalg.norm(query_embedding)

    # cosine similarity rapide
    scores = np.dot(VECTORS, query_embedding)

    # récup top candidates (large pour éviter perte info)
    top_idx = np.argpartition(scores, -top_k * 2)[-top_k * 2:]
    top_idx = top_idx[np.argsort(scores[top_idx])[::-1][:top_k]]

    results = []

    for i in top_idx:
        score = float(scores[i])

        results.append({
            "score": score,
            "text": EMBED_CACHE[i]["text"][:800],  # limite tokens
            "article_id": EMBED_CACHE[i]["article_id"]
        })

    # ─────────────────────────────
    # FALLBACK INTELLIGENT
    # ─────────────────────────────

    if not results:
        return []

    # si tout est faible → on garde juste le meilleur
    if results[0]["score"] < min_score:
        return [results[0]]

    # sinon filtre normal
    return [r for r in results if r["score"] >= min_score] or [results[0]]