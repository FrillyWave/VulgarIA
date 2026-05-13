import os
import json
import requests
import numpy as np
from ..workers.embedWorker import get_embedding
from pathlib import Path

EMBED_DIR = "backend/data/embeddings"


def cosine_similarity(a, b):
    a = np.array(a)
    b = np.array(b)

    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))


def search(query, top_k=3):
    query_embedding = get_embedding(query)

    MIN_SCORE = 0.65

    results = []

    print("Files:", os.listdir(EMBED_DIR))

    for file in os.listdir(EMBED_DIR):
        path = f"{EMBED_DIR}/{file}"

        with open(path, "r", encoding="utf-8") as f:
            chunks = json.load(f)

        for chunk in chunks:
            score = cosine_similarity(
                query_embedding,
                chunk["embedding"]
            )

            results.append({
                "score": score,
                "text": chunk["text"],
                "article_id": chunk["article_id"]
            })

    results.sort(key=lambda x: x["score"], reverse=True)

    filtered = [r for r in results if r["score"] >= MIN_SCORE]


    return filtered[:top_k]


if __name__ == "__main__":
    query = input("Question: ")

    results = search(query)

    if not results:
        print("\nNo relevant results found.")
    else:
        print("\nTop résultats:\n")

        for r in results:
            print("=" * 50)
            print("Score:", r["score"])
            print("Article:", r["article_id"])
            print(r["text"][:500])
            print()