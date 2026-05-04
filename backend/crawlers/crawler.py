import requests
import xml.etree.ElementTree as ET
import os
import json
import time

DATA_DIR = "data/articles"


def fetch_arxiv(query, start=0, max_results=10):
    url = f"http://export.arxiv.org/api/query?search_query=all:{query}&start={start}&max_results={max_results}"
    r = requests.get(url)

    root = ET.fromstring(r.content)
    articles = []

    for entry in root.findall("{http://www.w3.org/2005/Atom}entry"):
        arxiv_id = entry.find("{http://www.w3.org/2005/Atom}id").text.split("/")[-1]

        title = entry.find("{http://www.w3.org/2005/Atom}title").text.strip()
        summary = entry.find("{http://www.w3.org/2005/Atom}summary").text.strip()

        pdf_url = ""
        for link in entry.findall("{http://www.w3.org/2005/Atom}link"):
            if link.attrib.get("title") == "pdf":
                pdf_url = link.attrib["href"]

        articles.append({
            "id": arxiv_id,
            "title": title,
            "abstract": summary,
            "pdf_url": pdf_url
        })

    return articles


def save_article(article):
    filename = f"{DATA_DIR}/{article['id']}.json"

    # éviter doublon
    if os.path.exists(filename):
        return

    article_data = {
        "id": article["id"],
        "title": article["title"],
        "abstract": article["abstract"],
        "pdf_url": article["pdf_url"],
        "status": "pending",
        "pdf_downloaded": False,
        "text_extracted": False
    }

    with open(filename, "w") as f:
        json.dump(article_data, f, indent=2)

    print("Saved:", article["title"][:60])


def run():
    os.makedirs(DATA_DIR, exist_ok=True)

    queries = ["machine learning", "transformer", "neural network"]

    while True:
        for q in queries:
            print(f"\n🔎 Searching: {q}")

            for start in range(0, 30, 10):
                articles = fetch_arxiv(q, start=start, max_results=10)

                for article in articles:
                    save_article(article)

                time.sleep(2)  # éviter spam API

        print("\n⏸ Pause...\n")
        time.sleep(20)


if __name__ == "__main__":
    run()