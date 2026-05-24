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

    prompt = f"""
You are a scientific assistant. 

Answer ONLY using the provided context.

Rules:
- Do not invent information.
- Do not guess.
- If the answer is not clearly present in the context, say:
"I don't know based on the available documents."
- Keep answers clear and factual.

{context_text}

Question:
{question}

Answer:
"""

    return prompt


def ask_llm(prompt):
    response = requests.post(
        OLLAMA_URL,
        json={
            "model": MODEL,
            "prompt": prompt,
            "stream": False,
            "options": {
                "temperature": 0.1,
                "top_p": 0.9
            }
        }
    )

    data = response.json()

    return data["response"]


def chatbot(question):
    contexts = search(question, top_k=5)

    if len(contexts) == 0:
        return "I don't know based on the available documents."

    prompt = build_prompt(question, contexts)

    answer = ask_llm(prompt)

    return answer


if __name__ == "__main__":
    while True:
        question = input("\nQuestion: ")

        if question.lower() in ["exit", "quit"]:
            break

        answer = chatbot(question)

        print("\nANSWER:\n")
        print(answer)