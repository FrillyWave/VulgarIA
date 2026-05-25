from flask import Flask, request, jsonify
from backend.chatbot.generate import chatbot

app = Flask(__name__)

@app.post("/chat")
def chat():
    try:
        data = request.json or {}

        message = data.get("message", "").strip()
        history = data.get("history", [])

        print("[DEBUG] message:", message)
        print("[DEBUG] history:", history)

        response = chatbot(message, history)

        print("[DEBUG] response OK")

        return jsonify({"response": response})

    except Exception as e:
        print("[PYTHON ERROR]", str(e))
        return jsonify({
            "error": "Chatbot failed",
            "details": str(e)
        }), 500

@app.get("/health")
def health():
    return "ok", 200


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5001,
        debug=False,
        threaded=True
    )