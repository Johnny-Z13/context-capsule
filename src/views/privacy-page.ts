import { FONT_FACE_CSS } from './font.js'

export function renderPrivacyPage(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Privacy Policy — Context Capsule</title>
  <meta name="description" content="How Context Capsule handles local handoffs, hosted capsules, account data, and operational logs.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://www.contextcapsule.ai/privacy">
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='12' fill='%230a0a0a'/><text x='50' y='68' text-anchor='middle' font-size='52' font-family='monospace' fill='%23e0e0e0'>P</text></svg>">
  <style>
    ${FONT_FACE_CSS}
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Departure Mono', monospace; font-size: 15px; background: #0a0a0a; color: #e0e0e0; min-height: 100vh; padding: 4rem 1.5rem; line-height: 1.7; }
    .container { max-width: 760px; margin: 0 auto; }
    h1 { color: #4ade80; font-size: 1.6rem; margin-bottom: 0.5rem; }
    h2 { color: #4ade80; font-size: 1.1rem; margin-top: 2rem; margin-bottom: 0.5rem; }
    p { margin-bottom: 1rem; color: #b0b0b0; }
    .updated, .note { color: #aaa; font-size: 0.85rem; }
    .updated { margin-bottom: 2rem; }
    .warning { border: 1px solid #5d4712; background: #151208; padding: 1rem; color: #d2b45f; }
    a { color: #4ade80; text-decoration: none; }
    a:hover { text-decoration: underline; }
    ul { margin-bottom: 1rem; padding-left: 1.5rem; color: #b0b0b0; }
    li { margin-bottom: 0.55rem; }
    strong { color: #ddd; }
  </style>
</head>
<body>
  <main class="container">
    <a href="/">Context Capsule</a> · <a href="/docs">Hosted API</a>
    <h1>Privacy and sharing</h1>
    <p class="updated">6 December 2026</p>
    <p>Context Capsule is a Z13 Labs tool for handing a coding task to another agent. You can use the local handoff without an account or an upload.</p>
    <h2>Local handoffs</h2>
    <p>The local helper records Git metadata and filenames alongside the notes you supply. It writes the handoff on your machine. Check what your coding agent, backups and repository sharing settings may copy elsewhere. Expiry marks a local handoff as stale. The files stay on disk until you remove them.</p>
    <h2>Optional hosted sharing</h2>
    <p class="warning">Anyone with a capsule URL can read it without signing in. Review the contents before sharing. Leave out credentials, private code, personal details and customer data.</p>
    <p>When you create a hosted capsule, the service stores its summary, decisions, next steps, optional payload and references, creation and expiry times, and the associated API key identifier. A reference can give readers access to a linked receipt. Only share material you have permission to disclose.</p>
    <p>Hosted links expire after 24 hours by default. You can choose between one minute and seven days. The service stops serving expired capsules and scheduled cleanup removes them from the active database. Backups, logs, previews and copies saved by recipients may last longer. Sharing a link with another service gives that service access too.</p>
    <h2>Accounts and operations</h2>
    <p>For API access we store your email, a key prefix and hash, and usage information to manage your account and limits. Email delivery, when requested, uses Resend. Keep your API key private.</p>
    <p>Vercel hosts the service and Neon provides the database. Operational logs help us investigate errors and misuse. They can include timestamps, IP addresses, request and key identifiers, response status and timing. Hosting logs may include full URLs. Treat links as sensitive even after expiry.</p>
    <h2>Questions or removal requests</h2>
    <p>Contact Z13 Labs at <a href="mailto:hello@z13labs.com">hello@z13labs.com</a> about access, correction, deletion or an accidentally shared capsule. Include the relevant account email or capsule ID. Never send your API key. If a credential was exposed, revoke or rotate it immediately.</p>
  </main>
</body>
</html>`
}
