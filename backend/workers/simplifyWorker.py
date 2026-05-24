import os
import json
import requests
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor, as_completed
from tqdm import tqdm

# Config
ARTICLES_DIR = Path("backend/data/articles")
SIMPLIFIED_DIR = Path("backend/data/simplified")

OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL = "llama3.2:3b"

MAX_WORKERS = 3
SIMPLIFIED_DIR.mkdir(parents=True, exist_ok=True)


def simplify_article_task(file_path):
    article_id = file_path.stem
    output_path = SIMPLIFIED_DIR / f"{article_id}.json"

    # Skip si déjà traité
    if output_path.exists():
        return f"⏭️ Skipped {article_id}"

    try:
        with open(file_path, "r", encoding="utf-8") as f:
            data = json.load(f)

        title = data.get("title", "")
        abstract = data.get("abstract", "")

        prompt = f"""
Tu es un vulgarisateur scientifique expert.

Réponds UNIQUEMENT en JSON valide avec :

{{
  "summary": "...",
  "simplified": "...",
  "why_it_matters": "..."
}}

Règles :
- summary = résumé simple en 3 à 5 phrases
- simplified = explication détaillée et pédagogique
- explique les concepts simplement
- utilise des analogies
- minimum 4 paragraphes
- vulgarisation accessible à un étudiant
- ne sois PAS trop court
- écris en français
- why_it_matters = expliquer l'impact concret

Titre:
{title}

Abstract:
{abstract}
"""

        response = requests.post(
            OLLAMA_URL,
            json={
                "model": MODEL,
                "prompt": prompt,
                "stream": False,
                "format": "json"
            },
            timeout=300
        )

        response.raise_for_status()

        raw_response = response.json()["response"]

        result = json.loads(raw_response)

        final_data = {
            "id": data.get("id"),
            "title": data.get("title"),
            "summary": result.get("summary", ""),
            "simplified": result.get("simplified", ""),
            "why_it_matters": result.get("why_it_matters", "")
        }

        with open(output_path, "w", encoding="utf-8") as f:
            json.dump(final_data, f, indent=2, ensure_ascii=False)

        return f"✅ Done: {article_id}"

    except Exception as e:
        return f"❌ Failed: {article_id} - {str(e)}"


def run():
    files = list(ARTICLES_DIR.glob("*.json"))[:50]

    print(f"\n🚀 Starting simplification of {len(files)} articles")
    print(f"🧠 Workers: {MAX_WORKERS}\n")

    with ThreadPoolExecutor(max_workers=MAX_WORKERS) as executor:
        futures = {
            executor.submit(simplify_article_task, f): f
            for f in files
        }

        with tqdm(
            total=len(files),
            desc="🧠 Simplifying",
            unit="article",
            colour="green"
        ) as pbar:

            for future in as_completed(futures):
                result = future.result()

                tqdm.write(result)

                pbar.update(1)

    print("\n🎯 Simplification finished")


if __name__ == "__main__":
    run()