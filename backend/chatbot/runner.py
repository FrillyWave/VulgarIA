import sys
from backend.chatbot.generate import chatbot

if __name__ == "__main__":
    message = sys.argv[1]
    response = chatbot(message)
    print(response)