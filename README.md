# Shivom's Technical Notes

Personal tech blog built with [AstroPaper](https://github.com/satnaing/astro-paper), [Pages CMS](https://pagescms.org/) and GitHub Pages.

- Live: https://guchii.github.io/tech-notes/
- Repo: https://github.com/Guchii/tech-notes
- CMS: https://app.pagescms.org/github/Guchii/tech-notes

## Stack

- Astro with AstroPaper v7.2.1 (MIT)
- Pages CMS for browser editing
- GitHub Pages and GitHub Actions for hosting and deploys
- Pagefind search, RSS, sitemap, tags, archives and dark mode

## Local development

Requires Node.js 22.23.4 or newer and pnpm 11.3.0.

```bash
npx pnpm@11.3.0 install
npx pnpm@11.3.0 dev
npx pnpm@11.3.0 build
npx pnpm@11.3.0 preview
```

Search works after a production build. Test a project base path with:

```bash
SITE_URL=https://guchii.github.io BASE_PATH=/tech-notes npx pnpm@11.3.0 build
```

## Pages CMS

The repo is public and GitHub Pages is already enabled. To connect the CMS:

1. Go to https://app.pagescms.org and sign in with GitHub.
2. Install the Pages CMS GitHub App for `Guchii/tech-notes`.
3. Open the repository. Content is configured in `.pages.yml`.

### Posts

Open **Blog posts** to create or edit posts. Fields: title, description, published at (UTC), last modified (optional), draft, featured, tags, cover image, cover image alt text and body.

The URL slug is the filename. Edit the filename field to rename a post, for example `my-post.md` becomes `/posts/my-post/`. New posts default to `{title-slug}.md`.

Draft posts are excluded from the build, listings, tags, archives, RSS, sitemap and search.

### Images

Upload images from **Media**, the cover image field or inside the body editor. Files are stored in `src/assets/uploads/`, and Pages CMS writes relative paths like `../../assets/uploads/photo.png`. Astro optimizes images at build time.

### Site settings

**Site settings** edits `src/data/site.json`: title, description, author, profile URL, language, timezone and social links. **About page** edits `src/content/pages/about.md`.

## Publishing

Every save in Pages CMS creates a commit on the current branch. Pushes to `main` trigger `.github/workflows/deploy.yml`, which builds the site and deploys `dist/` to GitHub Pages. No secrets are needed.

The workflow sets `SITE_URL` and `BASE_PATH` from the repository name. This repo deploys to `https://guchii.github.io/tech-notes/`.

## Custom domain

1. In GitHub, open **Settings > Pages > Custom domain**, enter your domain and save.
2. Add DNS records: `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` for an apex domain, or a `CNAME` record to `guchii.github.io` for a subdomain.
3. Add repository variables under **Settings > Secrets and variables > Actions > Variables**: `SITE_URL=https://your.domain` and `BASE_PATH=/`.
4. Re-run the **Deploy to GitHub Pages** workflow. Enable **Enforce HTTPS** once DNS is verified.

## Verification

- `pnpm build` passes with 0 errors and 0 warnings.
- Tested with both root and project base paths.
- Drafts are excluded from the built site, RSS, sitemap and search.
- Pagefind search works under `/tech-notes/`.
- `.pages.yml` validates against the Pages CMS configuration schema.

## License

MIT. See [LICENSE](./LICENSE). Theme by [Sat Naing](https://github.com/satnaing/astro-paper).
