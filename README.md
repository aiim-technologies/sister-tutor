# Sister Tutor

Know it before Sister asks. The installable revision app for Zimbabwean
student nurses on the RGN curriculum.

## What is here

    public/              index.html, app.js, styles.css, sw.js, manifest,
                         brand/, content/, admin/
    functions/api/       activate.js, checkin.js, health.js, admin/licences.js
    schema.sql           licence tables

## Deploying

Cloudflare Pages watches this repo. Push to `main` and it rebuilds.
Framework preset **None**, build command **empty**, output directory **public**.

## Secrets to set in Pages

| Name | What it is |
|---|---|
| `TOKEN_KEY` | random string, `openssl rand -base64 48` |
| `ADMIN_KEY` | the key the admin screen asks for once |

The admin API is protected by `ADMIN_KEY`, not by Cloudflare Access, so an
Access login redirect cannot break it. Access can still guard `/admin` itself;
if it does, remove any Access application covering `/api/admin`.

## First run

1. Create the D1 database `sister-tutor-db`, run `schema.sql`.
2. Bind it as `DB` for Production and Preview.
3. Set `TOKEN_KEY` and `ADMIN_KEY`, redeploy.
4. Open `/api/health`, expect `"db": "connected"`.
5. Open `/admin`, enter the admin key once, issue the first licence.

## Themes

Two themes, Night shift (default) and Clinic light, switched from the header
or the Me tab. The choice is stored per device. `?theme=light` forces one.

## Content

`public/content/year1-block1.json` holds courses, topics, notes and questions.
Every question carries a `source` and a `reviewed` flag; unreviewed items show
a visible flag and must stay out of paid papers until signed off.
