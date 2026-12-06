import base64
import json
import requests

URL = "http://localhost:8080/Translation_war_exploded/api/Translator/translate"

text = "hi haw are you , where are you from ?"

# Basic auth header
credentials = base64.b64encode(b"test:test").decode("utf-8")

response = requests.post(
    URL,
    headers={
        "Content-Type": "application/json",
        "Authorization": f"Basic {credentials}"
    },
    data=json.dumps({"text": text})
)

if response.status_code != 200:
    print(f"Error: HTTP {response.status_code}")
    print(response.text)
    exit(1)

data = response.json()
print("Translation:", data.get("translation") or data.get("result") or data)