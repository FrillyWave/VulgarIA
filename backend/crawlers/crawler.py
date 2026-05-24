import requests
import xml.etree.ElementTree as ET
import os
import json
import time

DATA_DIR = "data/articles"

# Grandes catégories ArXiv
CATEGORIES = [
    # Computer Science
    "cs.AI",
    "cs.CL",
    "cs.CV",
    "cs.LG",
    "cs.NE",
    "cs.RO",
    "cs.SE",

    # Mathematics
    "math.AP",
    "math.PR",
    "math.ST",
    "math.OC",

    # Physics
    "physics.atom-ph",
    "physics.optics",
    "physics.data-an",
    "quant-ph",

    # Statistics
    "stat.ML",
    "stat.TH",

    # Quantitative Biology
    "q-bio.BM",
    "q-bio.NC",

    # Economics
    "econ.EM",

    # Electrical Engineering
    "eess.AS",
    "eess.IV",
    "eess.SP"
]


def fetch_arxiv(category, start=0, max_results=100):
    url = (
        "http://export.arxiv.org/api/query?"
        f"search_query=cat:{category}"
        f"&start={start}"
        f"&max_results={max_results}"
    )

    print(f"Fetching: {url}")

    response = requests.get(url)

    if response.status_code != 200:
        print("API ERROR:", response.status_code)
        return []

    root = ET.fromstring(response.content)

    articles = []

    for entry in root.findall("{http://www.w3.org/2005/Atom}entry"):

        arxiv_id = entry.find(
            "{http://www.w3.org/2005/Atom}id"
        ).text.split("/")[-1]

        title = entry.find(
            "{http://www.w3.org/2005/Atom}title"
        ).text.strip()

        abstract = entry.find(
            "{http://www.w3.org/2005/Atom}summary"
        ).text.strip()

        published = entry.find(
            "{http://www.w3.org/2005/Atom}published"
        ).text

        updated = entry.find(
            "{http://www.w3.org/2005/Atom}updated"
        ).text

        # auteurs
        authors = []

        for author in entry.findall("{http://www.w3.org/2005/Atom}author"):
            name = author.find("{http://www.w3.org/2005/Atom}name")

            if name is not None:
                authors.append(name.text)

        # catégories
        categories = []

        for cat in entry.findall("{http://www.w3.org/2005/Atom}category"):
            term = cat.attrib.get("term")

            if term:
                categories.append(term)

        # lien PDF
        pdf_url = ""

        for link in entry.findall("{http://www.w3.org/2005/Atom}link"):
            if link.attrib.get("title") == "pdf":
                pdf_url = link.attrib["href"]

        articles.append({
            "id": arxiv_id,
            "title": title,
            "abstract": abstract,
            "authors": authors,
            "categories": categories,
            "published": published,
            "updated": updated,
            "pdf_url": pdf_url
        })

    return articles


def save_article(article):
    os.makedirs(DATA_DIR, exist_ok=True)

    filename = f"{DATA_DIR}/{article['id']}.json"

    # éviter doublons
    if os.path.exists(filename):
        return

    article_data = {
        "id": article["id"],
        "title": article["title"],
        "abstract": article["abstract"],
        "authors": article["authors"],
        "categories": article["categories"],
        "published": article["published"],
        "updated": article["updated"],
        "pdf_url": article["pdf_url"],

        # pipeline status
        "pdf_downloaded": False,
        "text_extracted": False,
        "embedded": False,

        # chemins futurs
        "pdf_path": None,
        "text_path": None,
        "embedding_path": None
    }

    with open(filename, "w", encoding="utf-8") as f:
        json.dump(article_data, f, indent=2, ensure_ascii=False)

    print("Saved:", article["title"][:80])


def run():
    while True:

        for category in CATEGORIES:

            print("\n" + "=" * 60)
            print(f"CATEGORY: {category}")
            print("=" * 60)

            # pagination
            for start in range(0, 1000, 100):

                print(f"\nPage start: {start}")

                articles = fetch_arxiv(
                    category=category,
                    start=start,
                    max_results=100
                )

                # plus aucun résultat
                if not articles:
                    print("No more articles.")
                    break

                for article in articles:
                    save_article(article)

                # éviter spam API
                time.sleep(3)

        print("\nFinished one full crawl cycle.")
        print("Sleeping 60 seconds...\n")

        time.sleep(60)


if __name__ == "__main__":
    run()