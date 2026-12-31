# Coastal AI Museum

A responsive, illustrated portfolio for Krisha Shah. The résumé is included unchanged.

## Preview

Open index.html directly for the static site. The Hall of Fame, knowledge graph, timed project bugs and Whisker's guided tour work offline. Portfolio Q&A uses curated local answers.

When the Project Gallery is visible, one bug appears after five seconds at a random visible position. It disappears after five seconds or when clicked. The score resets on page refresh.

For the optional AI chat backend, install Node.js 18 or newer and run

    node server.js

Open http://localhost:3000. No npm install is needed.

## Enable live AI chat

Set OPENAI_API_KEY privately in the server environment before starting the server. Optionally set OPENAI_MODEL to a model available to your account. In PowerShell

    $env:OPENAI_API_KEY = "your-key"
    $env:OPENAI_MODEL = "gpt-4o-mini"
    node server.js

Never put the key in client files or commit it. Live chat sends the visitor's question and recent chat history to the OpenAI API. API usage may incur charges. Without a key, the site continues with local portfolio Q&A.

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

The patent exhibit uses the supplied journal cover. The résumé describes a published patent application. The photo gallery includes the supplied award images. The dashboard screenshot is omitted from public assets because it contains account-like details.

## Deployment

For a static host, upload index.html, styles.css, shore.css, gallery.css, scene.js, gallery-art.js, app.js, data.js and assets/. For live AI chat, deploy server.js on a Node-compatible host and configure the key as an environment secret. Static-only hosts use local Q&A.

