import os
import json
import requests

CHUNK_DIR = "data/chunks"
EMBED_DIR = "data/embeddings"

os.makedirs(EMBED_DIR, exist_ok=True)

def get_embedding(text):
    try:
        response = requests.post(
            "http://localhost:11434/api/embeddings",
            json={
                "model": "nomic-embed-text",
                "prompt": text
            },
            timeout=30
        )

        data = response.json()

        # debug utile
        if "embedding" not in data:
            print("⚠️ Ollama response error:", data)
            return None

        return data["embedding"]

    except Exception as e:
        print("⚠️ Request failed:", e)
        return None


def process_file(filename):
    input_path = f"{CHUNK_DIR}/{filename}"
    output_path = f"{EMBED_DIR}/{filename}"

    # éviter retraitement
    if os.path.exists(output_path):
        return

    with open(input_path, "r", encoding="utf-8") as f:
        chunks = json.load(f)

    embedded_chunks = []

    for chunk in chunks:
        print(f"Embedding chunk {chunk['chunk_id']}")

        embedding = get_embedding(chunk["text"])

        if embedding is None:
            print(f"❌ Skipping chunk {chunk['chunk_id']}")
            continue

        embedded_chunks.append({
            "chunk_id": chunk["chunk_id"],
            "article_id": chunk["article_id"],
            "text": chunk["text"],
            "embedding": embedding
        })

    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(embedded_chunks, f)

    print(f"✅ Saved embeddings for {filename}")


def run():
    files = os.listdir(CHUNK_DIR)

    for file in files:
        if file.endswith(".json"):
            process_file(file)

    print("\n🎯 Embedding terminé")


if __name__ == "__main__":
    run()