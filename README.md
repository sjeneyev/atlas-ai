# Atlas — AI Itinerary Studio

A warm, editorial **AI trip planner** implemented from the Claude Design handoff
(`Atlas Trip Planner.html`). Tell Atlas where and when you're going, answer two
follow-up questions, and it composes a day-by-day itinerary — where to stay,
where to eat, and what's worth the walk.

- **Frontend** — Angular 21 (standalone components, signals, new control flow)
- **Backend** — NestJS 11, generating itineraries with the **Claude API**
  (`@anthropic-ai/sdk`, model `claude-opus-4-8`, adaptive thinking + structured
  outputs), with a curated Lisbon/Kraków fallback when no API key is present.

```
design-test/
├── atlas-api/    # NestJS backend  (REST API + Claude generation)
└── atlas-web/    # Angular 21 frontend (the four-screen flow)
```

## The flow

1. **Home** — masthead, editorial headline, a destination field, two date
   fields, an optional "dream" note, and suggestion chips.
2. **Follow-up** — two questions (who's coming + interests) in one of three
   layouts (`cards`, `conversation`, `spread`), switchable live in the Tweaks panel.
3. **Generating** — the "composing" moment: a drawing compass, stepped progress,
   and a percentage bar. The real Claude call runs here in the background.
4. **Itinerary** — cover, stay card, sticky day-nav, a day-by-day timeline of
   expandable stop cards, and a "tables to book" strip. Printable.

A floating **Tweaks panel** (bottom-right) controls the follow-up layout, the
accent swatch (Clay / Pine / Rust / Slate / Ink), and the paper-grain overlay —
just like the design prototype.

## Design system

Warm monochrome paper palette (`#F2EDE3` paper / `#1B1813` ink), a tweakable
clay accent, **Newsreader** serif headlines + **Hanken Grotesk** UI, a paper-grain
overlay, a hairline page frame, and staggered entrance animations. Ported from
the prototype's `styles.css` + `layout.css` into `atlas-web/src/styles.css`.

## Running it

You need two terminals. **Start the backend first.**

### 1. Backend (`atlas-api`)

```bash
cd atlas-api
npm install
cp .env.example .env        # optional — add your ANTHROPIC_API_KEY for real generation
npm run start:dev           # http://localhost:3000
```

- With `ANTHROPIC_API_KEY` set, `POST /api/itinerary/generate` composes a fresh
  itinerary with Claude (`claude-opus-4-8`).
- Without it (or on any API error), it gracefully serves the curated Lisbon /
  Kraków plan, so the end-to-end flow always works.

Endpoints:

| Method | Path                        | Purpose                                        |
| ------ | --------------------------- | ---------------------------------------------- |
| `GET`  | `/api/meta`                 | Interests, travellers, accent swatches         |
| `GET`  | `/api/destinations`         | Home-screen suggestion chips                   |
| `POST` | `/api/itinerary/generate`   | Compose an itinerary from prompt + preferences |

### 2. Frontend (`atlas-web`)

```bash
cd atlas-web
npm install
npm start                   # http://localhost:4200
```

The dev server proxies `/api/*` to the backend on `:3000` (see
`proxy.conf.json`). If `:4200` is taken, run `npm start -- --port 4300`.

## Deploying

Backend → **Render**, client → **Firebase Hosting**. The repo files are ready
(`render.yaml`, `atlas-web/firebase.json`, `.firebaserc`, prod API wiring); the
authenticated steps below run under your own accounts.

### A. Backend → Render

Render builds from a Git repository you control (GitHub/GitLab/Bitbucket) — put
this project there when you're ready, then:

1. Render → **New → Blueprint** and select the repo. It reads `render.yaml`
   (service `atlas-api`, root dir `atlas-api`, build `npm install && npm run build`,
   start `npm run start:prod`, health check `/api/meta`).
2. Set env vars on the service:
   - `ANTHROPIC_API_KEY` — your key (omit to serve the curated fallback).
   - `CORS_ORIGINS` — your Firebase origins once known, comma-separated:
     `https://<project>.web.app,https://<project>.firebaseapp.com`
3. Deploy. Note the URL: `https://<service-name>.onrender.com`.

`PORT` is provided by Render automatically; the app already binds to it.

### B. Point the client at the backend

Edit `atlas-web/src/environments/environment.prod.ts` and set `apiBase` to your
Render URL (default placeholder is `https://atlas-api.onrender.com`).

### C. Client → Firebase Hosting

```bash
cd atlas-web
npm install -g firebase-tools     # if not installed
firebase login
# set your project id in .firebaserc (replace YOUR_FIREBASE_PROJECT_ID), or:
firebase use --add
npm run build                     # prod build → dist/atlas-web/browser
firebase deploy --only hosting
```

`firebase.json` serves `dist/atlas-web/browser` with an SPA rewrite to
`index.html`. After it's live, set `CORS_ORIGINS` on Render to the Firebase
origin (step A2) and redeploy the backend.

> Order: deploy Render → copy its URL into `environment.prod.ts` → build & deploy
> Firebase → set `CORS_ORIGINS` on Render. Re-run `npm run build` +
> `firebase deploy` whenever the client or the backend URL changes.

## Notes

- The prototype's `<image-slot>` (a drop-an-image placeholder used inside the
  design tool) is recreated as a styled editorial photo well (`atl-image-slot`).
- Curated content for Lisbon and Kraków matches the original prototype data and
  also grounds the live model's house style.
