# anon & mato

A hex-grid game where energy is time. You wake with a budget of minutes and
have to get home before it runs out. No win, no lose.

A nostr game — your key derives the world, and a save is a replayable log —
though most of the nostr primitives aren't wired up yet. soon™

Vanilla ES modules, Canvas2D, no build step. Pre-alpha.

## Run

```bash
bun run dev
```

http://127.0.0.1:4321

## Deploy

`bun run build` packages the game and linked workshop pages into `dist/`.
Vercel uses `vercel.json` to run this build without installing dependencies.
Deploy production with `npx vercel@latest --prod` (project: `anon-mato`, scope: `dergigis-projects`).
Custom domain: https://anon.dergigi.com.

This deployment fork lives at https://github.com/dergigi/anon_mato and follows
https://github.com/eskema/anon_mato. The `Sync upstream daily` GitHub Actions
workflow checks upstream `main` daily at 06:17 UTC (GitHub may delay scheduled runs).
It merges changes, builds and tests them, then pushes to this fork's `main`,
which is connected to the Vercel production project. A deploy hook then requests
a production build each day, including days without upstream changes so a missed
deployment is retried. Its URL is stored in the `VERCEL_DEPLOY_HOOK` Actions secret.
Merge conflicts or failed checks stop the sync without changing production.
The workflow also supports manual runs from the Actions tab.

GitHub can disable scheduled workflows in public repositories after 60 days
without repository activity; re-enable the workflow in Actions if that happens.

## Package

```bash
bun run napp
```

Builds `napp/` — the game and the playground's pages, nothing else — ready
for the nostrapps launcher's folder picker.

## Docs

[DESIGN.md](DESIGN.md) — what runs, and why.
[VISION.md](VISION.md) — where it's going. Mostly unbuilt.
