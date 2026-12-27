# EPFL Exam Prep Hub

A gamified exam-preparation checklist for EPFL courses. The frontend runs as a static GitHub Pages site and progress can optionally sync through a Cloudflare Worker backed by KV.

## Project structure

```text
docs/
  index.html
  data.json
worker/
  wrangler.jsonc
  src/
    index.js
```

## Local preview

```bash
python3 -m http.server --directory docs 8000
```

Open `http://localhost:8000`.

## Cloudflare setup

```bash
npx wrangler login
npx wrangler kv namespace create PROGRESS_KV
npx wrangler deploy --config worker/wrangler.jsonc
```

Paste the returned KV namespace ID into `worker/wrangler.jsonc`, update `SITE_ORIGIN`, and set `progress_url` in `docs/data.json` to the deployed Worker URL followed by `/progress`.

## GitHub Pages

Commit and push this repository, then enable Pages with **Deploy from a branch**, select the `main` branch, and choose the `/docs` folder.
