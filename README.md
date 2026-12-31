# Coastal AI Museum

A responsive, illustrated portfolio for Krisha Shah. The résumé is included unchanged.

## Preview

Open index.html directly for the static site. The Hall of Fame, knowledge graph, timed project bugs and Whisker's guided tour work offline. Portfolio Q&A uses curated local answers.

When the Project Gallery is visible, two bugs appear at random visible positions. Each disappears after five seconds or when clicked, then returns. The score resets on page refresh.

For the optional AI chat backend, install Node.js 18 or newer and run

    node server.js

Open http://localhost:3000. No npm install is needed.

## Enable live AI chat

Set GEMINI_API_KEY privately in the server environment before starting the server. The default model is gemini-3.6-flash. Set GEMINI_MODEL to change it. In PowerShell

    $env:GEMINI_API_KEY = "your-key"
    node server.js

For Vercel, add GEMINI_API_KEY in Project Settings → Environment Variables for Production, then redeploy. An existing OPENAI_API_KEY also works as a fallback when no Gemini key is configured.

Never put a key in client files or commit it. Live chat sends the visitor's question, recent chat history and portfolio notes to the configured provider. API usage may incur charges. Without a key, the site continues with local portfolio Q&A.

Before public deployment, use HTTPS, a managed server environment, appropriate rate limiting and spending limits. The included in-memory limiter is intended for a single server. Configure a trusted reverse proxy and shared rate limiting for multiple instances. The browser never receives the API key.

## Editing

- data.js contains project descriptions, skill connections and public facts.
- app.js contains the exhibit controls, timed bugs, interactive graph, certificate folders, tour and chat.
- gallery-art.js draws the original exhibit objects and engraved project plates.
- scene.js draws the animated beach.
- avatar-3d.js builds and lights the shore character in WebGL. It renders locally, with a static SVG fallback when WebGL is unavailable. No API key is needed for the character.
- whisker-3d.js renders the same 3D cat beside Krisha and in the chat button. It uses an SVG fallback when WebGL is unavailable.
- styles.css, shore.css and gallery.css control the responsive design.
- assets/krisha-standing.svg and assets/whisker-illustration.svg contain the shore illustrations.
- assets/ holds the résumé and supplied exhibit images.

The patent exhibit includes the supplied journal cover and application publication page in a two-page PDF. The photo gallery includes the supplied award images. The dashboard screenshot is omitted from public assets because it contains account-like details.

## Deployment

For a static host, upload the site files and assets/. For live AI chat, deploy the api/ functions on Vercel or run server.js on a Node-compatible host. Keep chat-service.js and data.js alongside the server code. The small portfolio's notes are included in each request, so no separate vector database is needed. Static-only hosts use local Q&A.

