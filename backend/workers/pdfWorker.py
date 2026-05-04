import os
import json
import time
import requests

ARTICLES_DIR = "data/articles"
PDF_DIR = "data/pdfs"

os.makedirs(PDF_DIR, exist_ok=True)


def download_pdf(article):
    pdf_url = article["pdf_url"]
    pdf_path = f"{PDF_DIR}/{article['id']}.pdf"

    try:
        r = requests.get(pdf_url)
        with open(pdf_path, "wb") as f:
            f.write(r.content)

        return True
    except:
        return False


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

            if not article["pdf_downloaded"]:
                print("Downloading:", article["title"][:60])

                success = download_pdf(article)

                if success:
                    article["pdf_downloaded"] = True
                    update_article(path, article)

        time.sleep(5)


if __name__ == "__main__":
    run()