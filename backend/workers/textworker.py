import os
import json
import time
import fitz  # PyMuPDF

ARTICLES_DIR = "data/articles"
PDF_DIR = "data/pdfs"
TEXT_DIR = "data/texts"

os.makedirs(TEXT_DIR, exist_ok=True)


# -----------------------
# PDF → TEXT
# -----------------------
def extract_text(pdf_path):
    doc = fitz.open(pdf_path)
    text = ""

    for page in doc:
        text += page.get_text()

    return text


def clean_text(text):
    text = text.replace("\r", "\n")
    text = " ".join(text.split())
    text = text.replace(". ", ".\n")
    return text


# -----------------------
# SAFE CLAIM SYSTEM
# -----------------------
def claim_job(path):
    try:
        if os.path.getsize(path) == 0:
            return None

        with open(path, "r", encoding="utf-8") as f:
            article = json.load(f)

    except Exception as e:
        print(f"⚠️ Corrupt JSON skipped: {path} ({e})")
        return None

    if article.get("text_extracted") != False:
        return None

    article["text_extracted"] = "in_progress"

    with open(path, "w", encoding="utf-8") as f:
        json.dump(article, f, indent=2)

    return article


# -----------------------
# PROCESS
# -----------------------
def process(article, path):
    pdf_path = f"{PDF_DIR}/{article['id']}.pdf"
    text_path = f"{TEXT_DIR}/{article['id']}.txt"

    # PDF pas prêt → on ignore silencieusement
    if not os.path.exists(pdf_path):
        return False

    try:
        print(f"🧠 Extracting {article['id']}")

        raw = extract_text(pdf_path)
        cleaned = clean_text(raw)

        with open(text_path, "w", encoding="utf-8") as f:
            f.write(cleaned)

        article["text_extracted"] = True

        print(f"✅ Done {article['id']}")

    except Exception as e:
        print(f"❌ Error {article['id']}: {e}")
        article["text_extracted"] = False

    with open(path, "w", encoding="utf-8") as f:
        json.dump(article, f, indent=2)

    return True


# -----------------------
# WORKER LOOP
# -----------------------
def run_worker():
    print("🚀 Text worker started")

    while True:
        files = os.listdir(ARTICLES_DIR)
        found = False

        for file in files:
            path = os.path.join(ARTICLES_DIR, file)

            article = claim_job(path)

            if not article:
                continue

            found = True

            process(article, path)

            # IMPORTANT : un job par boucle
            break

        if not found:
            print("😴 No jobs available, sleeping...")
            time.sleep(5)


if __name__ == "__main__":
    run_worker()