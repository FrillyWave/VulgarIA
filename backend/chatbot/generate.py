import requests
from backend.chatbot.search import search

OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL = "llama3.2:3b"


def build_prompt(question, contexts):
    context_text = ""

    for i, ctx in enumerate(contexts, start=1):
        context_text += f"""
Context {i} (score: {ctx["score"]:.3f}):

{ctx["text"]}

"""

    return f"""
You are a scientific assistant.

Use ONLY the context below.

If information is missing, say: "I don't know based on the available documents."

{context_text}

Question:
{question}

Answer clearly and simply:
"""


def ask_llm(prompt):
    r = requests.post(
        OLLAMA_URL,
        json={
            "model": MODEL,
            "prompt": prompt,
            "stream": False,
            "options": {
                "temperature": 0.2
            }
        }
    )
    return r.json()["response"]


def chatbot(question):
    contexts = search(question, top_k=5)

    if not contexts:
        return "I don't know based on the available documents."

    prompt = build_prompt(question, contexts)
    return ask_llm(prompt)