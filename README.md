# Probable Cities website

The site and downloads for Probable Cities, built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build), hosted on GitHub Pages. The app's source is in a separate, private repository. Nothing private belongs here.

## Set up, once

1. In **Settings → Pages**, set **Source** to **GitHub Actions**. Then open **Actions → Publish the site → Run workflow**. Standard runners are free for public repositories, so leave Actions on.
2. Publish the first downloads, or the download buttons lead nowhere. This needs Node.js and the [GitHub command line](https://cli.github.com), signed in with `gh auth login`:

   ```sh
   npm install
   npm run release -- 0.4.0             # shows what it would do
   npm run release -- 0.4.0 --publish   # copies the packages from the private repository
   ```

The site is at [probablecities.com](https://probablecities.com). If you rename the repository, change `siteRepo` in `site.config.mjs`.

## Work on it

Needs Node.js 22.23.4 or newer.

```sh
npm install
npm run dev           # http://localhost:4321/, updating as you edit
npm run build         # the finished site, in dist/ (search only works here, with npm run preview)
npm run check:links   # after a build
```

Pushing to `main` publishes the site.

| To change | Edit |
|---|---|
| Source, Instagram and email links | `site.config.mjs`. Links left as `null` don't appear. |
| Landing page, overview, downloads, FAQ | `src/pages/` |
| Install guide, first run, tutorials, uncertainty, region presets | `src/content/docs/docs/` |
| Terms of use | `TERMS.txt` (attached to each release) and `src/pages/terms.astro`, with the same wording |
| Colours and type | `src/styles/site.css` |

## Generated docs

These are rebuilt from the private repository, so change them there: most of `docs/guide/`, all of `docs/nodes/`, `docs/tutorials/samples.md` and `docs/release-notes.md`.

```sh
npm run import -- C:\Users\you\ProbableCities\ProbableCities
```

It asks the installed `pc` for its node types (`--pc <path>` to use another), and reads `docs/desktop-app.md`, `docs/automation.md`, `docs/models.md`, `examples/README.md` and `CHANGELOG.md`. It leaves out decision numbers, phases, test notes and sentences that point into the private repository. `--dropped` lists the sentences left out. **Read the diff before you push**, because it becomes public.

Passages that need rewording for the public are in `scripts/edits.mjs`. How pages are grouped is in `scripts/structure.mjs`.

## A new release

1. Release from the private repository as usual, and install the new version.
2. `npm run release -- 0.5.0 "What it brings, in one sentence." --publish`
3. `npm run import -- <private repository>`
4. Check the version numbers in `docs/start/install.md`, then commit and push.

## The domain

`probablecities.com` is registered with Cloudflare, which also holds its DNS records. They point at GitHub Pages: four `A` and four `AAAA` records for the domain itself, and a `CNAME` from `www` to `alexandermoorrees.github.io`. Keep them all on **DNS only** (grey cloud), or GitHub can't renew the HTTPS certificate.

The domain is set in two places: **Settings → Pages** here, and `site` and `base` in `site.config.mjs`.
