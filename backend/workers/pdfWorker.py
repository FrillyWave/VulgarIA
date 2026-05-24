import json
import os
import requests
from concurrent.futures import ThreadPoolExecutor

DATA_DIR = "data/articles"
PDF_DIR = "data/pdfs"


def claim_job(article_path):
    with open(article_path, "r", encoding="utf-8") as f:
        data = json.load(f)

    if data["pdf_downloaded"] != False:
        return None

    print(f"🔒 Claim: {data['id']}")

    data["pdf_downloaded"] = "in_progress"

    with open(article_path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)

    return data


def download_pdf(article_path, article):
    url = article["pdf_url"]
    pdf_path = f"{PDF_DIR}/{article['id']}.pdf"

    print(f"⬇️ Start download: {article['id']}")

    try:
        r = requests.get(url, timeout=20)

        if r.status_code != 200:
            print(f"❌ Failed HTTP {r.status_code} -> {article['id']}")
            article["pdf_downloaded"] = False
        else:
            with open(pdf_path, "wb") as f:
                f.write(r.content)

            article["pdf_downloaded"] = True
            article["pdf_path"] = pdf_path

            print(f"✅ Done: {article['id']}")

    except Exception as e:
        print(f"❌ Error {article['id']}: {e}")
        article["pdf_downloaded"] = False

    with open(article_path, "w", encoding="utf-8") as f:
        json.dump(article, f, indent=2)


def worker(article_file):
    path = os.path.join(DATA_DIR, article_file)

    article = claim_job(path)

    if not article:
        return

    download_pdf(path, article)


def run():
    os.makedirs(PDF_DIR, exist_ok=True)

    files = os.listdir(DATA_DIR)

    print(f"🚀 Starting PDF workers on {len(files)} articles")

    with ThreadPoolExecutor(max_workers=8) as executor:
        executor.map(worker, files)

    print("🏁 All workers finished")


if __name__ == "__main__":
    run()