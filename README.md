# Xavier Zhang

Personal site for research, publications, selected projects, awards, and a CV. English pages use the root routes and Chinese pages use the corresponding routes under `/zh/`.

[Website](https://zzxavier.github.io)

## Local development

Use Node.js 22.23.4 or newer and npm.

```sh
npm ci
npm run dev
```

Run `npm test` to build the site and verify its localized pages, project selection, and legacy links. Run `npm run preview` to open the built site locally.

## Update content

- Edit the profile, publication, awards, and dated updates in `src/data/site.ts`. The bilingual homepage introduction is in `src/components/navfolio/IntroCard.astro`.
- Edit the English and Chinese project entries under `src/content/projects/`. Give both versions the same filename and place that slug in `src/data/projects.ts` to publish a project. Set the optional `repository` field to a public repository URL.
- Edit the CV headings, skills, and education in `src/pages/[...locale]/cv.astro`. It uses the shared publication, project, and awards data.

## GitHub Pages

Set **Settings → Pages → Source** to **GitHub Actions**. The Pages workflow runs on pushes to `master` and daily at 11:17 UTC. It reads the public GitHub contribution calendar before building. If GitHub is unavailable, the site keeps the most recent published snapshot and its original sync date. Local builds use the saved snapshot. To refresh it locally, run `python scripts/sync_github_contributions.py`. [Astro deployment guide](https://docs.astro.build/en/guides/deploy/github/)

## Navfolio theme

The homepage uses the upstream dashboard, intro, profile, navigation, and recent updates components. The site uses the starter's top navigation and project shelf styles with the portfolio's bilingual routes and contents. [Astro Navfolio source](https://github.com/dodolalorc/astro-navfolio/tree/f7599fac0971737a03e0b600ce2e47983f7978fe) · [Theme frame and palette](https://github.com/navfolio/theme-default/tree/0be2d98a2550afab644cdca2b129245027615638)

The local Chinese UI font is a renamed subset of ChillRoundM from the starter. [Font license](public/fonts/OFL-ChillRound.txt)
