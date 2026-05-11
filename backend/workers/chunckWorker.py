import os
import json

TEXT_DIR = "data/texts"
CHUNK_DIR = "data/chunks"

os.makedirs(CHUNK_DIR, exist_ok=True)

CHUNK_SIZE = 500
OVERLAP = 100

def split_into_chunks(text):
    words = text.split()
    chunks = []

    start = 0

    while start < len(words):
        end = start + CHUNK_SIZE

        chunk = " ".join(words[start:end])

        chunks.append(chunk)

        start += CHUNK_SIZE - OVERLAP

    return chunks


def process_file(filename):
    article_id = filename.replace(".txt", "")

    text_path = f"{TEXT_DIR}/{filename}"
    chunk_path = f"{CHUNK_DIR}/{article_id}.json"

    if os.path.exists(chunk_path):
        return

    with open(text_path, "r", encoding="utf-8") as f:
        text = f.read()

    chunks = split_into_chunks(text)

    output = []

    for i, chunk in enumerate(chunks):
        output.append({
            "chunk_id": i,
            "article_id": article_id,
            "text": chunk
        })

    with open(chunk_path, "w", encoding="utf-8") as f:
        json.dump(output, f, indent=2)

    print(f"✅ {article_id} → {len(chunks)} chunks")


def run():
    files = os.listdir(TEXT_DIR)

    for file in files:
        if file.endswith(".txt"):
            process_file(file)

    print("\n🎯 Chunking terminé")


if __name__ == "__main__":
    run()