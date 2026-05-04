import os
import json
import time
import fitz  # PyMuPDF

ARTICLES_DIR = "data/articles"
PDF_DIR = "data/pdfs"
TEXT_DIR = "data/texts"

os.makedirs(TEXT_DIR, exist_ok=True)


def extract_text(pdf_path):
    doc = fitz.open(pdf_path)
    text = ""

    for page in doc:
        text += page.get_text()

    return text


def clean_text(text):
    text = text.replace("\n", "\n") 
    text = text.replace("\r", "\n")

    text = " ".join(text.split())

    text = text.replace(". ", ".\n")

    return text


def update_article(path, article):
    with open(path, "w") as f:
        json.dump(article, f, indent=2)


def run():
    while True:
        files = os.listdir(ARTICLES_DIR)

        for file in files:
            path = f"{ARTICLES_DIR}/{file}"

            with open(path, "r") as f:
                article = json.load(f)

            if article["pdf_downloaded"] and not article["text_extracted"]:
                pdf_path = f"{PDF_DIR}/{article['id']}.pdf"
                text_path = f"{TEXT_DIR}/{article['id']}.txt"

                if not os.path.exists(pdf_path):
                    continue

                print("Extracting:", article["title"][:60])

                try:
                    raw_text = extract_text(pdf_path)
                    cleaned = clean_text(raw_text)

                    with open(text_path, "w", encoding="utf-8") as f:
                        f.write(cleaned)

                    article["text_extracted"] = True
                    update_article(path, article)

                except Exception as e:
                    print("Error:", e)

        time.sleep(5)


if __name__ == "__main__":
    run()