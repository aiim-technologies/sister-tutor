# Sister Tutor

The installable web app for Zimbabwean student nurses.

This repository is the whole product: the app in `public`, the licence API in
`functions`, and the database tables in `schema.sql`.

## Deploying

Cloudflare Pages watches this repository. Push to `main` and the site rebuilds.

    git init
    git add .
    git commit -m "Sister Tutor starter"
    git branch -M main
    git remote add origin https://github.com/YOUR-ACCOUNT/sister-tutor.git
    git push -u origin main

If you prefer, GitHub's web interface can upload these files directly; the
result is the same.

## Build settings in Cloudflare Pages

| Field | Value |
|---|---|
| Framework preset | None |
| Build command | leave empty |
| Build output directory | `public` |

## After the first deploy

1. Create the D1 database and run `schema.sql` in its console.
2. Bind it to the Pages project as `DB`, for both Production and Preview.
3. Redeploy, then open `/api/health`. It should say `"db": "connected"`.
4. Add the custom domain `sistertutor.aiimtechnologies.com`.

## Notes

- `functions/` must stay at the repository root. Cloudflare looks for it by name.
- Never commit the signing secret. It belongs in Pages, under Variables and Secrets.
- `sw.js` caches the shell but never the API, so licence checks always hit the network.
