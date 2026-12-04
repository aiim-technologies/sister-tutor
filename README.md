# Sister Tutor

The installable web app for Zimbabwean student nurses on the RGN curriculum.

## What is here

    public/              the app: index.html, app.js, styles.css, sw.js,
                         manifest.webmanifest, content/, admin/
    functions/api/       activate.js, checkin.js, health.js, admin/licences.js
    schema.sql           the licence tables

## Deploying

Cloudflare Pages watches this repository. Push to `main` and the site rebuilds.

Build settings: framework preset **None**, build command **empty**, output
directory **public**.

## First run

1. Create the D1 database `sister-tutor-db` and run `schema.sql` in its console.
2. Bind it to the Pages project as `DB` for Production and Preview.
3. Add secrets `TOKEN_KEY` and `ADMIN_EMAIL`.
4. Redeploy. Open `/api/health`; it should report `"db": "connected"`.
5. Put `/admin` and `/api/admin` behind Cloudflare Access.
6. Issue the first licence from `/admin`.

## Content

`public/content/year1-block1.json` holds courses, topics, revision notes and
questions. Six topics across three courses are live; the rest of Year I Block I
is listed under `planned` and is being written.

Every question carries a `source` and a `reviewed` flag. Items with
`"reviewed": false` show a visible flag in the app and must not appear in paid
mock papers until a nurse educator signs them off.
