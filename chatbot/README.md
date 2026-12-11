# Saurabh Eduverse AI Tutor (chatbot)

Live at `/chatbot/` once deployed. Front end: `index.html`, `app.js`, `styles.css`. Server: `api/chatbot.php`.

## Set up the keys (required, never in this repository)

The API keys are read on the server and are never sent to the browser. Put them in a `private` folder **beside `public_html`**, so the web cannot reach it:

```
domains/saurbheduverse.in/
├── public_html/      ← the website (this repository is deployed here)
└── private/          ← create this folder; keep it out of the web
    ├── gemini.key       (required; Gemini chat and images)
    ├── anthropic.key    (optional; Claude, compare mode)
    └── openai.key       (optional; OpenAI, compare mode and image fallback)
```

Each file holds only the key, on one line. Alternatively, set environment variables `GEMINI_API_KEY`, `ANTHROPIC_API_KEY` and `OPENAI_API_KEY` in hPanel. To use another folder, set `CHATBOT_PRIVATE_DIR`.

Optional settings (environment variables): `CHAT_PROVIDER` (`gemini`, `claude` or `openai`), `IMAGE_PROVIDER` (`gemini` or `openai`), `GEMINI_CHAT_MODEL`, `GEMINI_IMAGE_MODEL`, `GEMINI_FALLBACK_MODELS`, `CLAUDE_MODEL`, `OPENAI_CHAT_MODEL`, `IMAGE_MODEL`.

## Requirements
- PHP 8.0 or newer with the `curl` extension (Hostinger's PHP plans include both).

## Check it works
- `/api/chatbot.php?op=health` should return `"chat": true`.
- Open `/chatbot/` and ask a question.

## Notes
- Answers to identical first questions are cached on the server for one hour in the system temp folder.
- The site's service worker never caches `/api/` or `.php` responses, so the chatbot always gets fresh answers.
- Compare mode asks the providers one after another, so it is slower than single-model chat.
- Changing `chatbot/app.js` or `styles.css` may take a visit or two to show, because the service worker keeps static files. Bump the cache version `V` in `sw.js` to force an update.
