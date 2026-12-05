# SupportPilot AI

Open index.html in a modern browser for offline practice. No installation required.

For AI replies, open PowerShell in this folder with Python 3 installed.

```powershell
$env:GROQ_API_KEY = Read-Host "Groq API key"
python app.py
```

Visit http://127.0.0.1:8765 and check for Groq enabled. Stop with Ctrl+C. Override GROQ_MODEL if needed. Never commit credentials. Live mode sends the selected sample order, policy context and recent messages to Groq. Use fictional data only.

## Interview demo

1. Ask whether order 1042 qualifies for a refund. Inspect the linked policy.
2. Request review, enter a reason and confirm. Resolve the ticket and inspect Dashboard.
3. Switch to 1038 to demonstrate an expired return window.
4. Track 1043 and compare its separate chat history.

## Architecture and limits

Vanilla HTML, CSS and JavaScript handle the responsive UI, lexical policy retrieval, fixed eligibility rules and browser-local storage. Python proxies optional Groq generation. Offline answers use predefined text. Policy links indicate keyword matches. Dashboard counts reflect current local records. Opening the file directly and using localhost have separate storage.

This single-user prototype has no authentication, shared database, real payments, autonomous tools or vector search. Keep it local. For production move authorization and order checks to the server, add persistence and evaluate retrieval on labeled questions.

Run node test.cjs for logic smoke tests.
