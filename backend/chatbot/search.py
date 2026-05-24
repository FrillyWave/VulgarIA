import os
import json
import numpy as np
from pathlib import Path
from ..workers.embedWorker import get_embedding

EMBED_DIR = "backend/data/embeddings"

EMBED_CACHE = []

def cosine_similarity(a, b):
    a = np.array(a)
    b = np.array(b)
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))


def load_embeddings():
    """Charge tout en RAM une seule fois"""
    global EMBED_CACHE

    if EMBED_CACHE:
        return

    for file in os.listdir(EMBED_DIR):
        path = os.path.join(EMBED_DIR, file)

        with open(path, "r", encoding="utf-8") as f:
            chunks = json.load(f)

        EMBED_CACHE.extend(chunks)

    print(f"Loaded {len(EMBED_CACHE)} chunks into memory")


def search(query, top_k=5, min_score=0.30):
    load_embeddings()

    query_embedding = get_embedding(query)

    results = []

    for chunk in EMBED_CACHE:
        score = cosine_similarity(query_embedding, chunk["embedding"])

        results.append({
            "score": score,
            "text": chunk["text"],
            "article_id": chunk["article_id"]
        })

    results.sort(key=lambda x: x["score"], reverse=True)

    if not results or results[0]["score"] < min_score:
        return []

    return results[:top_k]