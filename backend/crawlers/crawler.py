import requests
import xml.etree.ElementTree as ET
import json
import time
import os

FILE = "dataset.json"


def load_data():
    if not os.path.exists(FILE):
        return []
    with open(FILE, "r") as f:
        return json.load(f)
    

def save_data(data):
    with open(FILE, "w") as f:
        json.dump(data, f, indent=2)


def fetch_arxiv(query, start=0, max_results=20):
    url = f"http://export.arxiv.org/api/query?search_query=all:{query}&start={start}&max_results={max_results}"
    r = requests.get(url)

    root = ET.fromstring(r.content)

    articles = []

    for entry in root.findall("{http://www.w3.org/2005/Atom}entry"):
        arxiv_id = entry.find("{http://www.w3.org/2005/Atom}id").text

        title = entry.find("{http://www.w3.org/2005/Atom}title").text.strip()
        summary = entry.find("{http://www.w3.org/2005/Atom}summary").text.strip()

        pdf = ""
        for link in entry.findall("{http://www.w3.org/2005/Atom}link"):
            if link.attrib.get("title") == "pdf":
                pdf = link.attrib["href"]

        articles.append({
            "id": arxiv_id,
            "title": title,
            "abstract": summary,
            "pdf": pdf,
            "query": query
        })

    return articles



def run():
    queries = ["machine learning", "transformer", "AI", "neural network"]

    data = load_data()
    existing_ids = set(a["id"] for a in data)

    while True:
        for q in queries:
            print(f"Fetching: {q}")

            for start in range(0, 50, 10):
                new_articles = fetch_arxiv(q, start=start, max_results=10)

                for article in new_articles:
                    if article["id"] not in existing_ids:
                        data.append(article)
                        existing_ids.add(article["id"])
                        print("Added:", article["title"][:60])

            save_data(data)

            time.sleep(3)  # respect API

        print("Cycle complete. Sleeping...\n")
        time.sleep(30)


run()