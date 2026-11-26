# NusaStat — Indonesia in numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![make.fun · rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Vins1206/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![make.fun · reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Vins1206/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A national statistics site for Indonesia: population, economy, work and
wellbeing, with every figure labelled with its source and year. It is a set
of static files under `app/` — no build step, no network request — that opens
in a desktop browser and on a phone.

## What it shows

- **Overview** — eight headline indicators (population, GDP, growth,
  inflation, unemployment, poverty, HDI, life expectancy), a GDP-growth
  chart, the most populous provinces, and the latest releases.
- **Population** — age structure and a top-10 province table.
- **Economy** — switchable Growth / Inflation / Sectors charts, plus 2024
  trade figures and plain-language definitions.
- **People** — poverty and unemployment trends, health and education, work.
- **Regions** — all 38 provinces, searchable by province or capital and
  sortable by population, density, area or name.
- **About** — sources, how to use the site, and definitions.

All figures are published figures from BPS — Statistics Indonesia, rounded
for display, each with its reference year. NusaStat is independent and is not
affiliated with BPS or any government body.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a browser. Every page is a hash route
(`#/economy`, `#/regions`, …), so each section is reached by a link.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` with the vendored
`vendor/makefun-frontend.ts` library, which must stay unchanged.

## Layout

- `main.ts` — entrypoint: copies the site and writes the dossier.
- `serve.ts` — tiny static server for local testing.
- `app/index.html` — the single page shell.
- `app/main.js` — hash router.
- `app/views.js` — one view per section.
- `app/data.js` — every figure, with source and year.
- `app/charts.js` — SVG bar and line charts, drawn from the data.
- `app/format.js` — number formatting helpers.
- `app/style.css` — the site's own design.
- `screenshots/` — four renders of the site running, the first the cover.

## License

MIT — see `LICENSE`.
