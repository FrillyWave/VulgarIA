import requests
from backend.chatbot.search import search
import time

OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL = "llama3.2:3b"

CACHE = {}
CACHE_TIME = {}
def build_prompt(question, contexts, history):
    history_text = ""

    for msg in history[-6:]:
        role = msg.get("role", "user")
        content = msg.get("content", "")
        history_text += f"{role}: {content}\n"

    context_text = ""

    for i, ctx in enumerate(contexts, start=1):
        context_text += f"""
Context {i} (score: {ctx["score"]:.3f}):

{ctx["text"]}
"""

    return f"""
You are a scientific assistant.

Conversation history:
{history_text}

Scientific context:
{context_text}

User question:
{question}

Answer clearly and simply:
"""


def ask_llm(prompt):
    try:
        r = requests.post(
            OLLAMA_URL,
            json={
                "model": MODEL,
                "prompt": prompt,
                "stream": False,
                "options": {"temperature": 0.2}
            },
            timeout=60
        )
        return r.json()["response"]

    except Exception as e:
        print("[OLLAMA ERROR]", e)
        return "LLM error"


def chatbot(question, history=None):
    history = history or []

    contexts = search(question, top_k=3)

    prompt = build_prompt(question, contexts, history)

    return ask_llm(prompt)