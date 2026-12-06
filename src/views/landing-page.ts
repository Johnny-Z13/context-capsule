import { FONT_FACE_CSS } from './font.js'

export function renderLandingPage(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Context Capsule — Handoffs between coding agents</title>
  <meta name="description" content="Use Context Capsule with your favourite coding agent to hand off a live coding task without starting over. Local-first, freshness-checked, and open source.">
  <meta name="keywords" content="coding agent handoff, Codex handoff, Claude Code handoff, Cursor handoff, Agent Skill, AI coding workflow, structured handoff">
  <meta name="robots" content="index, follow">
  <meta name="author" content="Z13 Labs">
  <link rel="canonical" href="https://www.contextcapsule.ai">
  <meta property="og:title" content="Context Capsule — Switch coding agents without losing the thread">
  <meta property="og:description" content="A local-first Agent Skill for structured, freshness-checked coding handoffs.">
  <meta property="og:image" content="https://www.contextcapsule.ai/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:url" content="https://www.contextcapsule.ai">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Context Capsule">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Context Capsule — Switch coding agents without losing the thread">
  <meta name="twitter:description" content="Local-first coding handoffs for Codex, Claude Code, Cursor, and other skills-compatible agents.">
  <meta name="twitter:image" content="https://www.contextcapsule.ai/og-image.png">
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='12' fill='%230a0a0a'/><text x='50' y='68' text-anchor='middle' font-size='52' font-family='monospace' fill='%23e0e0e0'>C</text></svg>">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Context Capsule",
    "description": "An open-source, local-first Agent Skill for structured coding handoffs between AI coding agents.",
    "url": "https://www.contextcapsule.ai",
    "applicationCategory": "DeveloperApplication",
    "operatingSystem": "Any",
    "isAccessibleForFree": true,
    "codeRepository": "https://github.com/Johnny-Z13/context-capsule",
    "creator": {
      "@type": "Organization",
      "name": "Z13 Labs",
      "url": "https://www.z13labs.com/"
    }
  }
  </script>
  <style>
    ${FONT_FACE_CSS}
    :root {
      color-scheme: dark;
      --background: #0a0a0a;
      --panel: #101010;
      --line: #202020;
      --muted: #777;
      --quiet: #484848;
      --text: #e0e0e0;
      --green: #16a34a;
      --paper: #e8f5e8;
      --ink: #162016;
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      background: var(--background);
      color: var(--text);
      font-family: 'Departure Mono', monospace;
      font-size: 16px;
      line-height: 1.6;
    }
    a { color: inherit; }
    button, code, pre { font: inherit; }
    .container {
      width: min(1120px, calc(100% - 2rem));
      margin: 0 auto;
      padding: 2rem 0 4rem;
    }
    .topbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      padding-bottom: 1.25rem;
      border-bottom: 1px solid #151515;
    }
    .wordmark {
      font-size: .76rem;
      letter-spacing: .16em;
      text-transform: uppercase;
      text-decoration: none;
    }
    .topnav { display: flex; align-items: center; gap: 1.25rem; }
    .topnav a, .footer-nav a {
      color: var(--muted);
      font-size: .72rem;
      text-decoration: none;
    }
    .topnav a:hover, .footer-nav a:hover { color: var(--text); }
    .topnav .top-cta {
      padding: .45rem .65rem;
      border: 1px solid #333;
      color: var(--text);
    }
    .hero {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(410px, 1fr);
      gap: clamp(2.5rem, 5vw, 4.5rem);
      align-items: center;
      min-height: 610px;
      margin-bottom: 0;
      padding: 3.5rem 0 4rem;
    }
    .eyebrow, .section-label {
      color: var(--green);
      font-size: .67rem;
      letter-spacing: .18em;
      text-transform: uppercase;
    }
    .hero h1 {
      max-width: 620px;
      margin: 1.2rem 0 1.4rem;
      font-size: clamp(2.2rem, 4.4vw, 3.8rem);
      font-weight: normal;
      letter-spacing: -.055em;
      line-height: 1.06;
    }
    .hero-copy {
      max-width: 590px;
      margin: 0;
      color: #9a9a9a;
      font-size: clamp(.9rem, 2vw, 1.02rem);
    }
    .hero-copy strong { color: var(--text); font-weight: normal; }
    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: .7rem;
      margin-top: 1.8rem;
    }
    .hero-note { margin-top: .85rem; color: var(--quiet); font-size: .67rem; }
    .agent-line {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: .5rem;
      margin-top: 1.2rem;
    }
    .agent-line > span:first-child {
      margin-right: .15rem;
      color: var(--quiet);
      font-size: .62rem;
      letter-spacing: .08em;
      text-transform: uppercase;
    }
    .agent-pill {
      padding: .3rem .48rem;
      border: 1px solid var(--line);
      color: var(--muted);
      font-size: .61rem;
    }
    .hero-result .section-label { margin-bottom: 1rem; text-align: left; }
    .install-card {
      max-width: 670px;
      margin: 0 auto 5rem;
      padding: 1.2rem;
      background: var(--panel);
      border: 1px solid var(--line);
    }
    .primary-link, .secondary-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 1px solid var(--green);
      padding: .8rem 1rem;
      background: var(--green);
      color: white;
      cursor: pointer;
      font-size: .72rem;
      text-decoration: none;
    }
    .primary-link:hover { background: #15803d; }
    .secondary-link {
      background: transparent;
      border-color: #333;
      color: #aaa;
    }
    .secondary-link:hover { border-color: #666; color: white; }
    section { margin-bottom: 5.5rem; }
    .section-label { margin-bottom: 1.5rem; text-align: center; }
    .section-heading {
      max-width: 780px;
      margin: 0 auto 1rem;
      font-size: clamp(1.75rem, 4vw, 3.2rem);
      font-weight: normal;
      letter-spacing: -.04em;
      line-height: 1.15;
      text-align: center;
    }
    .section-intro {
      max-width: 620px;
      margin: -0.5rem auto 1.8rem;
      color: var(--muted);
      font-size: .83rem;
      text-align: center;
    }
    .printout-shell {
      width: min(550px, 100%);
      margin: 0 auto;
      padding: .8rem 1rem;
      background: var(--paper);
      box-shadow: 0 24px 80px rgba(0, 0, 0, .35);
      color: var(--ink);
    }
    .printout-header, .printout-meta {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
      align-items: center;
    }
    .printout-header {
      padding-bottom: .75rem;
      border-bottom: 1px dashed #91a591;
      font-size: .78rem;
      text-transform: uppercase;
      letter-spacing: .1em;
    }
    .status { color: #16723b; }
    .printout-row { padding: .75rem 0; border-bottom: 1px dashed #b8c9b8; }
    .printout-key {
      margin-bottom: .2rem;
      color: #557055;
      font-size: .61rem;
      text-transform: uppercase;
      letter-spacing: .1em;
    }
    .printout-value { font-size: .72rem; }
    .printout-value ul { margin: .25rem 0 0; padding-left: 1.2rem; }
    .printout-meta { padding-top: .7rem; color: #668066; font-size: .58rem; }
    .steps, .card-grid, .pair-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1px;
      background: var(--line);
      border: 1px solid var(--line);
    }
    .step, .card, .pair {
      min-width: 0;
      padding: 1.25rem;
      background: var(--background);
    }
    .step-number { color: var(--green); font-size: .65rem; }
    .step h2, .card h2, .pair h2 {
      margin: .45rem 0 .55rem;
      font-size: .9rem;
      font-weight: normal;
    }
    .step p, .card p, .pair p {
      margin: 0;
      color: var(--muted);
      font-size: .72rem;
    }
    .card-grid { grid-template-columns: 1fr 1fr; }
    .card code { color: #96c68a; font-size: .68rem; }
    .trust-box {
      padding: 1.4rem;
      border-left: 2px solid var(--green);
      background: var(--panel);
      color: #a0a0a0;
      font-size: .79rem;
    }
    .trust-box strong { color: var(--text); font-weight: normal; }
    .pair-grid { grid-template-columns: 1fr 1fr; }
    .pair-role {
      color: var(--green);
      font-size: .62rem;
      letter-spacing: .11em;
      text-transform: uppercase;
    }
    .pair-link {
      display: inline-block;
      margin-top: .85rem;
      color: #999;
      font-size: .68rem;
      text-decoration: none;
    }
    .pair-link:hover { color: white; }
    .hosted {
      display: grid;
      grid-template-columns: 1.2fr .8fr;
      gap: 1.5rem;
      align-items: start;
      padding: 1.4rem;
      border: 1px solid var(--line);
      background: var(--panel);
    }
    .hosted h2 { margin: 0 0 .6rem; font-size: .92rem; font-weight: normal; }
    .hosted p { margin: 0; color: var(--muted); font-size: .75rem; }
    .hosted-links { display: flex; flex-direction: column; gap: .55rem; }
    .hosted-links a { color: #aaa; font-size: .7rem; text-decoration: none; }
    .hosted-links a:hover { color: white; }
    footer {
      padding-top: 2rem;
      border-top: 1px solid #151515;
      text-align: center;
    }
    .footer-nav { display: flex; justify-content: center; flex-wrap: wrap; gap: 1.2rem; }
    .footer-note { margin-top: 1.25rem; color: #393939; font-size: .66rem; }
    @media (max-width: 700px) {
      .container { width: min(100% - 1.25rem, 1120px); }
      .topnav a:not(:last-child) { display: none; }
      .hero { grid-template-columns: 1fr; min-height: auto; padding: 4rem 0; }
      .hero h1 { font-size: clamp(2.45rem, 12vw, 4rem); }
      .hero-actions { align-items: stretch; flex-direction: column; }
      .hero-actions a { width: 100%; }
      .steps, .card-grid, .pair-grid, .hosted { grid-template-columns: 1fr; }
    }
    .agent-pill:hover, .agent-pill:focus-visible {
      border-color: #8befa5;
      color: #eaf7ec;
      text-decoration: underline;
      text-underline-offset: 0.2em;
    }
    .agent-setup, .first-tasks {
      display: grid;
      gap: 0.85rem;
      margin: 1.25rem 0;
    }
    .agent-setup { max-width: 760px; }
    .agent-setup details, .first-task {
      min-width: 0;
      border: 1px solid #424242;
      border-radius: 0.5rem;
      background: var(--panel);
    }
    .agent-setup details[open] { border-color: #6e977e; }
    .agent-setup summary {
      cursor: pointer;
      padding: 1rem;
      color: #f0f0e9;
      font-size: 0.9rem;
      scroll-margin-top: 1rem;
    }
    .agent-setup summary::marker { color: #8befa5; }
    .agent-setup summary:focus-visible, .task-action:focus-visible {
      outline: 2px solid #8befa5;
      outline-offset: 3px;
    }
    .agent-setup-body, .first-task { padding: 1rem; }
    .agent-setup-body { border-top: 1px solid #353535; }
    .agent-setup-body p, .first-task p, .agent-note {
      color: #b5b5ad;
      font: 0.92rem/1.55 system-ui, sans-serif;
      margin: 0.65rem 0;
    }
    .agent-note a, .first-task a, .agent-setup-body a {
      color: #8befa5;
      text-decoration: underline;
      text-underline-offset: 0.22em;
    }
    .agent-snippet {
      display: block;
      padding: 0.85rem;
      border: 1px solid #393939;
      border-radius: 0.25rem;
      background: #080808;
      color: #e3efdf;
      font-size: 0.78rem;
      line-height: 1.55;
      overflow-wrap: anywhere;
      white-space: pre-wrap;
    }
    .task-action {
      min-height: 44px;
      margin-top: 0.7rem;
      padding: 0.6rem 0.9rem;
      border: 1px solid #699579;
      border-radius: 0.25rem;
      background: #163322;
      color: #eff9ed;
      cursor: pointer;
      font: inherit;
      font-size: 0.72rem;
    }
    .task-action:hover { background: #254c34; }
    .first-tasks { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .first-task h3 { margin: 0; color: #f0f0e9; font-size: 1rem; font-weight: normal; }
    @media (max-width: 680px) {
      .first-tasks { grid-template-columns: minmax(0, 1fr); }
    }
  </style>
</head>
<body>
  <main class="container">
    <header class="topbar">
      <a class="wordmark" href="/">Context Capsule</a>
      <nav class="topnav" aria-label="Primary">
        <a href="#how-it-works">How it works</a>
        <a href="#developer-integrations">Developer integrations</a>
        <a href="https://github.com/Johnny-Z13/context-capsule">GitHub</a>
        <a class="top-cta" href="#get-started">Get started</a>
      </nav>
    </header>

    <section class="hero">
      <div>
        <div class="eyebrow">Open-source Agent Skill</div>
        <h1>Switch coding agents without losing the thread.</h1>
        <p class="hero-copy">Context Capsule gives the next coding agent a <strong>small, checkable handoff</strong>—what changed, what matters, what was verified, and exactly what to do next.</p>
        <div class="hero-actions">
          <a class="primary-link" href="#get-started">Install the agent skill</a>
          <a class="secondary-link" href="#create-handoff">Create or resume a handoff</a>
        </div>
        <p class="hero-note">Local handoffs need no account, API key or upload</p>
        <div class="agent-line" aria-label="Compatible coding agents">
          <span>Choose an agent</span>
          <a class="agent-pill" href="#setup-codex">Codex</a>
          <a class="agent-pill" href="#setup-claude-code">Claude Code</a>
          <a class="agent-pill" href="#setup-gemini-cli">Gemini CLI</a>
          <a class="agent-pill" href="#setup-antigravity">Google Antigravity</a>
          <a class="agent-pill" href="#setup-cursor">Cursor</a>
        </div>
      </div>

      <div class="hero-result" aria-labelledby="example-label">
        <div class="section-label" id="example-label">Sample handoff</div>
        <div class="printout-shell">
          <div class="printout-header"><span>Context Capsule / coding-handoff/v1</span><span class="status">Compatible</span></div>
          <div class="printout-row">
            <div class="printout-key">Objective</div>
            <div class="printout-value">Finish the refresh-token migration without breaking legacy consumers.</div>
          </div>
          <div class="printout-row">
            <div class="printout-key">Current status</div>
            <div class="printout-value">Implementation is complete. Production has not been checked.</div>
          </div>
          <div class="printout-row">
            <div class="printout-key">Decision</div>
            <div class="printout-value">Keep the legacy endpoint; three consumers still use it.</div>
          </div>
          <div class="printout-row">
            <div class="printout-key">Verification</div>
            <div class="printout-value"><code>npm test -- --run</code> — 71 passed — observed locally.</div>
          </div>
          <div class="printout-row">
            <div class="printout-key">Next action</div>
            <div class="printout-value">Run the staging smoke test, then ask before release.</div>
          </div>
          <div class="printout-meta"><span>HEAD 81d9c1a · dirty</span><span>expires in 24 hours</span></div>
        </div>
      </div>
    </section>

    <section id="get-started">
      <h2 class="section-heading">Choose your coding agent</h2>
      <p class="section-intro">Install the open-source Context Capsule skill in your project. The installer needs Node.js, npm and Git. Install in each agent that will use the workflow.</p>
      <div class="agent-setup">
        <details name="agent-setup" id="setup-codex" data-agent-setup open>
          <summary>Codex</summary>
          <div class="agent-setup-body">
            <p>Run this in your repository. The skill is installed under <code>.agents/skills/</code>.</p>
            <code class="agent-snippet" id="install-codex">npx skills@1.10.1 add Johnny-Z13/context-capsule --skill contextcapsule-handoff --agent codex --copy</code>
            <button class="task-action" type="button" hidden data-copy-target="install-codex" aria-live="polite">Copy Codex install command</button>
            <p>Reopen Codex in this repository if the skill does not appear.</p>
          </div>
        </details>
        <details name="agent-setup" id="setup-claude-code" data-agent-setup>
          <summary>Claude Code</summary>
          <div class="agent-setup-body">
            <p>Run this in your repository. The skill is installed under <code>.claude/skills/</code>.</p>
            <code class="agent-snippet" id="install-claude-code">npx skills@1.10.1 add Johnny-Z13/context-capsule --skill contextcapsule-handoff --agent claude-code --copy</code>
            <button class="task-action" type="button" hidden data-copy-target="install-claude-code" aria-live="polite">Copy Claude Code install command</button>
            <p>Reopen Claude Code in this repository if the skill does not appear.</p>
          </div>
        </details>
        <details name="agent-setup" id="setup-gemini-cli" data-agent-setup>
          <summary>Gemini CLI</summary>
          <div class="agent-setup-body">
            <p>Run this in your repository. The skill is installed under <code>.agents/skills/</code>.</p>
            <code class="agent-snippet" id="install-gemini-cli">npx skills@1.10.1 add Johnny-Z13/context-capsule --skill contextcapsule-handoff --agent gemini-cli --copy</code>
            <button class="task-action" type="button" hidden data-copy-target="install-gemini-cli" aria-live="polite">Copy Gemini CLI install command</button>
            <p>Reopen Gemini CLI in this repository if the skill does not appear.</p>
          </div>
        </details>
        <details name="agent-setup" id="setup-antigravity" data-agent-setup>
          <summary>Google Antigravity</summary>
          <div class="agent-setup-body">
            <p>Run this in your repository. The skill is installed under <code>.agents/skills/</code>.</p>
            <code class="agent-snippet" id="install-antigravity">npx skills@1.10.1 add Johnny-Z13/context-capsule --skill contextcapsule-handoff --agent antigravity --copy</code>
            <button class="task-action" type="button" hidden data-copy-target="install-antigravity" aria-live="polite">Copy Google Antigravity install command</button>
            <p>Reopen Google Antigravity in this repository if the skill does not appear.</p>
          </div>
        </details>
        <details name="agent-setup" id="setup-cursor" data-agent-setup>
          <summary>Cursor</summary>
          <div class="agent-setup-body">
            <p>Run this in your repository. The skill is installed under <code>.agents/skills/</code>.</p>
            <code class="agent-snippet" id="install-cursor">npx skills@1.10.1 add Johnny-Z13/context-capsule --skill contextcapsule-handoff --agent cursor --copy</code>
            <button class="task-action" type="button" hidden data-copy-target="install-cursor" aria-live="polite">Copy Cursor install command</button>
            <p>Reopen Cursor in this repository if the skill does not appear.</p>
          </div>
        </details>
      </div>
      <p class="agent-note"><a href="https://github.com/Johnny-Z13/context-capsule/tree/main/.agents/skills/contextcapsule-handoff">Read the skill source</a> for the instructions, Node helper and manual installation files.</p>
      <h2 class="section-heading" id="create-handoff">Pass a task between agents</h2>
      <div class="first-tasks">
        <article class="first-task">
          <h3>Create a handoff</h3>
          <p>Ask the agent working on the task to draft a short handoff with the decisions, checks and next action. After you approve it, the agent writes <code>.contextcapsule/latest.json</code> and a readable Markdown copy.</p>
          <code class="agent-snippet" id="create-handoff-prompt">Use the Context Capsule handoff skill. Capture this task's current state and one next action. Show me what you plan to write and keep the handoff local.</code>
          <button class="task-action" type="button" hidden data-copy-target="create-handoff-prompt" aria-live="polite">Copy create handoff prompt</button>
        </article>
        <article class="first-task" id="resume-handoff">
          <h3>Resume a handoff</h3>
          <p>For example, open the same checkout in Codex after working in Claude Code. The receiving agent checks whether the repository still matches before taking the next step.</p>
          <code class="agent-snippet" id="resume-handoff-prompt">Use the Context Capsule handoff skill to resume from .contextcapsule/latest.json. Check whether the repository still matches and tell me what needs rechecking before you continue.</code>
          <button class="task-action" type="button" hidden data-copy-target="resume-handoff-prompt" aria-live="polite">Copy resume handoff prompt</button>
          <p><a href="/example">Explore a sample handoff</a></p>
        </article>
      </div>
      <p class="agent-note">No account, API key, or upload is required for a local handoff. <a href="/privacy">Read the privacy and sharing guide</a>.</p>
    </section>

    <section id="how-it-works">
      <div class="section-label">Capture, hand off, resume</div>
      <p class="section-intro">It carries the minimum useful state across tools without pretending that old context is current.</p>
      <div class="steps">
        <article class="step">
          <div class="step-number">01 / Capture</div>
          <h2>Inspect the repository</h2>
          <p>Record the remote, branch, HEAD, working-tree fingerprint, and changed filenames. Never copy source files into the capsule.</p>
        </article>
        <article class="step">
          <div class="step-number">02 / Author</div>
          <h2>Write the handoff</h2>
          <p>Separate observed verification from reported claims. Name decisions, blockers, and one concrete next action.</p>
        </article>
        <article class="step">
          <div class="step-number">03 / Resume</div>
          <h2>Check freshness first</h2>
          <p>Classify the capsule as compatible, stale, mismatched, or unverifiable before trusting repo-specific details.</p>
        </article>
      </div>
    </section>

    <section>
      <div class="section-label">What the author must make clear</div>
      <div class="card-grid">
        <article class="card"><h2>Objective</h2><p>The outcome, not a transcript of the session.</p></article>
        <article class="card"><h2>Status</h2><p>What is complete, partial, unverified, or explicitly out of scope.</p></article>
        <article class="card"><h2>Decisions</h2><p>Choices the next agent must preserve, with enough reason to avoid accidental reversal.</p></article>
        <article class="card"><h2>Verification</h2><p>The command, result, timestamp, and whether it was <code>observed</code> or merely <code>reported</code>.</p></article>
        <article class="card"><h2>Blockers</h2><p>Anything that needs authority, credentials, another person, or external state.</p></article>
        <article class="card"><h2>Next action</h2><p>One bounded step the receiving agent can actually take.</p></article>
      </div>
    </section>

    <section>
      <div class="section-label">Local first, trust bounded</div>
      <div class="trust-box"><strong>The default handoff stays in your repository.</strong> The helper excludes its own <code>.contextcapsule/</code> artifacts from freshness checks, records filenames rather than file contents, and rejects common credential patterns. The agent must ask before writing files, changing ignore rules, or uploading a capsule. A hosted capsule is public to anyone with its URL, so sharing is always an explicit choice.</div>
    </section>

    <section>
      <div class="section-label">How it works with ProofSlip</div>
      <p class="section-intro">They remain separate products with one clean connection: a capsule can point to proof when a handoff claim needs independent checking.</p>
      <div class="pair-grid">
        <article class="pair">
          <div class="pair-role">Navigation</div>
          <h2>Context Capsule</h2>
          <p>What is the situation, what matters, and what should the next coding agent do?</p>
        </article>
        <article class="pair">
          <div class="pair-role">Evidence</div>
          <h2>ProofSlip</h2>
          <p>What did the release environment actually attest, and can the next agent verify it?</p>
          <a class="pair-link" href="https://proofslip.ai">Check the release-proof product →</a>
        </article>
      </div>
    </section>

    <section id="developer-integrations">
      <div class="section-label">Developer integrations</div>
      <div class="hosted">
        <div>
          <h2>The skill and local format are the product.</h2>
          <p>Read every instruction, run the bundled Node helper, adapt the format, or self-host the Hono/Postgres service. Use the hosted API or MCP server only when you want a short-lived share URL. Anyone with that URL can read the hosted capsule.</p>
        </div>
        <div class="hosted-links">
          <a href="https://github.com/Johnny-Z13/context-capsule">Source and self-hosting →</a>
          <a href="/docs">Hosted API documentation →</a>
          <a href="https://www.npmjs.com/package/@contextcapsule/mcp-server">Optional MCP server →</a>
        </div>
      </div>
    </section>

    <footer>
      <nav class="footer-nav" aria-label="Footer">
        <a href="/docs">Hosted API</a>
        <a href="/privacy">Privacy</a>
        <a href="/llms.txt">llms.txt</a>
        <a href="https://proofslip.ai">ProofSlip</a>
        <a href="https://github.com/Johnny-Z13/context-capsule">GitHub</a>
        <a href="https://www.z13labs.com/">Z13 Labs</a>
        <a href="mailto:hello@z13labs.com">hello@z13labs.com</a>
      </nav>
      <div class="footer-note">Context expires. Decisions transfer.</div>
    </footer>
  </main>
  <script>
    for (const button of document.querySelectorAll('[data-copy-target]')) {
      button.hidden = false;
      const source = document.getElementById(button.dataset.copyTarget);
      const originalLabel = button.textContent;
      let reset;
      button.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(source.textContent.trim());
          button.textContent = 'Copied';
        } catch {
          const range = document.createRange();
          range.selectNodeContents(source);
          const selection = window.getSelection();
          selection.removeAllRanges();
          selection.addRange(range);
          button.textContent = 'Selected. Copy it now.';
        }
        clearTimeout(reset);
        reset = setTimeout(() => { button.textContent = originalLabel; }, 2500);
      });
    }

    function openLinkedAgent() {
      const target = document.getElementById(location.hash.slice(1));
      if (target?.matches('details[data-agent-setup]')) target.open = true;
    }

    window.addEventListener('hashchange', openLinkedAgent);
    openLinkedAgent();
  </script>
</body>
</html>`
}
