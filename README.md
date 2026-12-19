# Tech Notes — AstroPaper + Pages CMS + GitHub Pages

**Live site:** <https://guchii.github.io/tech-notes/> · **Repository:** <https://github.com/Guchii/tech-notes> · **Pages CMS:** <https://app.pagescms.org/github/Guchii/tech-notes>

A complete, **$0 to operate** personal tech blog:

- **Static site:** [Astro](https://astro.build/) using the open-source **AstroPaper** theme
- **Content editing:** [Pages CMS](https://pagescms.org/) in the browser (no local tooling needed)
- **Content & media storage:** Markdown and images committed to a public GitHub repository
- **Hosting:** GitHub Pages
- **Deployment:** GitHub Actions on every push to `main`

No database, server, paid plugin, subscription or external backend is required.

---

## 1. Template choice and license

### Selected template: AstroPaper

- **Repository:** <https://github.com/satnaing/astro-paper>
- **Version used:** `7.2.1` (Astro `7.4.12`)
- **Author:** Sat Naing
- **License:** MIT (see [`LICENSE`](./LICENSE))
- **Why chosen:**
  - Actively maintained (last upstream commit at setup time: November 2026) and widely used (~5.2k GitHub stars).
  - Most complete feature set out of the box: dark/light mode, Pagefind search, tags, archives, pagination, table of contents, MDX, Shiki syntax highlighting, RSS, sitemap, canonical URLs, Open Graph/Twitter metadata, JSON-LD article metadata, dynamic OG images, and draft handling.
  - Has first-class support for Astro's `base` path, so it works on project sites (`username.github.io/repo/`) with minimal changes.
  - Minimal editorial design with good typography and accessibility.

### Alternatives compared

| Candidate                                                 | License | Notes                                                                                                                                                                                                                                                   |
| --------------------------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **AstroPaper** (`satnaing/astro-paper`)                   | MIT     | Selected: most complete features, actively maintained, native `base` path support.                                                                                                                                                                      |
| Astro Cactus (`chrismwilliams/astro-theme-cactus`)        | MIT     | Attractive editorial design and native cover images with alt text, but several root-absolute asset/link paths need patching for project-site base paths, and it ships extra surface area (webmentions, webmanifest, expressive-code, notes collection). |
| Astro Sphere (`markhorn-dev/astro-sphere`)                | MIT     | Minimal and clean, but less recently maintained and requires more adaptation for base paths and CMS mapping.                                                                                                                                            |
| Pages CMS Astro template (`pagescms/astro-blog-template`) | MIT     | Official Pages CMS starter, but only a barebones Astro blog (no dark mode, search, tags, RSS, sitemap, pagination or TOC). Used as a reference for Pages CMS conventions, not as the theme.                                                             |

### Changes made to the template

Only integration, configuration, branding and deployment changes were made:

- Branding/sample content in `src/data/site.json`, `src/content/pages/about.md`, `src/content/posts/` and the home-page intro text.
- `.pages.yml` for Pages CMS.
- `SITE_URL` / `BASE_PATH` environment support in `astro-paper.config.ts` and `astro.config.ts`.
- Optional `ogImageAlt` post field, emitted as `og:image:alt` / `twitter:image:alt`.
- Base-path-aware social image URLs, `robots.txt` sitemap URL and RSS channel link.
- GitHub Pages deployment workflow in `.github/workflows/deploy.yml`.
- Generated `public/favicon.ico` from the existing `public/favicon.svg` (the template referenced a missing file).
- Rewritten README; removed theme demo posts, Docker files and template-repo meta files.

### Included template features

- Responsive layout, light/dark mode
- Static full-text search with [Pagefind](https://pagefind.app/)
- Tags, archives, pagination
- Table of contents on posts
- Markdown + MDX support
- Syntax highlighting (Shiki) with copy buttons and filename labels
- RSS feed (`/rss.xml`)
- Sitemap (`/sitemap-index.xml`, `/sitemap-0.xml`)
- Canonical URLs, Open Graph, Twitter cards, JSON-LD `BlogPosting`, article timestamps
- Automatic dynamic OG image generation when a post has no cover image
- Draft posts and future-dated post exclusion

---

## 2. Project structure

```text
.
├── .github/workflows/deploy.yml   # Build + deploy to GitHub Pages
├── .pages.yml                     # Pages CMS configuration
├── astro.config.ts                # Astro config (site, base, integrations, fonts)
├── astro-paper.config.ts          # Theme config (reads src/data/site.json + env)
├── public/
│   ├── default-og.jpg             # Fallback social image
│   ├── favicon.svg / favicon.ico
├── src/
│   ├── assets/uploads/            # Images uploaded through Pages CMS
│   ├── content/posts/             # Blog posts (Markdown; flat folder)
│   ├── content/pages/about.md     # About page
│   ├── data/site.json             # Editable site metadata (Pages CMS)
│   └── ...
└── package.json
```

---

## 3. Local development

Requirements: **Node.js >= 22.23.4** (GitHub Actions uses Node 24) and **pnpm 11.3.0** (can be run with `npx`).

```bash
# Install dependencies
npx pnpm@11.3.0 install

# Start the dev server at http://localhost:4321
npx pnpm@11.3.0 dev

# Production build (astro check + astro build + Pagefind index)
npx pnpm@11.3.0 build

# Preview the production build
npx pnpm@11.3.0 preview
```

Notes:

- Search only shows results after a production build has generated the Pagefind index (`pnpm build`).
- `pnpm build` copies the generated Pagefind files into `public/pagefind` for local dev; that folder is gitignored.
- To test project-page URL handling locally:

```bash
SITE_URL=https://username.github.io BASE_PATH=/blog npx pnpm@11.3.0 build
```

- Without environment variables, the local fallback site URL is in `astro-paper.config.ts` and the base path defaults to `/`.

---

## 4. GitHub repository and Pages setup

This repository is already published and deployed:

- **Repository:** <https://github.com/Guchii/tech-notes> (public)
- **Pages source:** **Settings → Pages → Build and deployment → Source: GitHub Actions**
- **Live site:** <https://guchii.github.io/tech-notes/>
- The initial push to `main` triggered the **Deploy to GitHub Pages** workflow and deployed successfully. Future pushes to `main` (including Pages CMS saves) redeploy automatically.

To recreate the same setup from scratch on another account:

1. **Create a public GitHub repository** (for example `blog`, or `USERNAME.github.io` for a root user site). GitHub Pages on the free plan requires a public repository.
2. **Push this repository** to GitHub:

   ```bash
   git remote add origin https://github.com/OWNER/REPO.git
   git push -u origin main
   ```

3. **Enable GitHub Pages with GitHub Actions:**
   - Repository → **Settings** → **Pages**
   - Under **Build and deployment** → **Source**, choose **GitHub Actions**.
   - Or with the GitHub CLI: `gh api -X POST repos/OWNER/REPO/pages -f build_type=workflow`
4. **Check the deployment:** open the **Actions** tab and wait for the **Deploy to GitHub Pages** workflow (triggered by the push to `main`) to finish.
5. Your site will be available at:
   - `https://OWNER.github.io/` if the repository is named `OWNER.github.io`
   - `https://OWNER.github.io/REPO/` for any other repository name (here: `https://guchii.github.io/tech-notes/`)

No repository secrets are required. The workflow derives `SITE_URL` and `BASE_PATH` automatically from the repository name:

- `SITE_URL`: `https://<owner>.github.io`
- `BASE_PATH`: `/` for `<owner>.github.io`, otherwise `/<repository-name>`

The workflow uses only GitHub's built-in `GITHUB_TOKEN`/Pages OIDC permissions declared in `.github/workflows/deploy.yml` (`contents: read`, `pages: write`, `id-token: write`).

---

## 5. Pages CMS setup

Pages CMS is configured by the committed [`.pages.yml`](./.pages.yml) file. It uses the hosted free app at <https://app.pagescms.org> and edits the repository directly through the GitHub API; there is no database or token to store.

### Authentication and first connection

> **Remaining manual step:** the GitHub repository and Pages deployment are already set up. You only need to connect Pages CMS in your browser (the GitHub App installation requires your GitHub login).

1. Go to <https://app.pagescms.org> and **sign in with GitHub**.
2. When prompted, **install the Pages CMS GitHub App** on your GitHub account (or organization) and grant it access to the `Guchii/tech-notes` repository.
3. Select the `Guchii/tech-notes` repository from the project list (shortcut: <https://app.pagescms.org/github/Guchii/tech-notes>).
4. Pages CMS reads `.pages.yml` from the default branch and shows the **Blog posts**, **About page**, **Site settings** and **Media** sections.

Managers sign in with GitHub and need write access to the repository. Pages CMS also supports inviting collaborators by email from the project settings (features depend on the Pages CMS plan; the free hosted tier is sufficient for a single owner/manager).

Optional repository badge for your README:

```markdown
[![Edit with Pages CMS](https://pagescms.org/assets/edit-with-pages-cms.svg)](https://app.pagescms.org/github/OWNER/REPO)
```

### What is editable

| Pages CMS section | File(s)                      | Purpose                                                                                                                                                       |
| ----------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Blog posts        | `src/content/posts/*.md`     | Create, edit, rename and delete posts                                                                                                                         |
| About page        | `src/content/pages/about.md` | About page title, description and body                                                                                                                        |
| Site settings     | `src/data/site.json`         | Site title, description, author, profile URL, language, timezone and social links (icons: GitHub, X, LinkedIn, Mail, Facebook, Telegram, WhatsApp, Pinterest) |
| Media             | `src/assets/uploads/`        | Image uploads used by posts                                                                                                                                   |

### Creating and editing posts

1. Open the repository in Pages CMS and choose **Blog posts**.
2. Click **New entry** (or open an existing post).
3. Fill in the fields:

   | Field                | Required | Notes                                                                                                          |
   | -------------------- | -------- | -------------------------------------------------------------------------------------------------------------- |
   | Title                | Yes      | Displayed as the post heading and used for the default slug                                                    |
   | Description          | Yes      | Used in listings, RSS, search and meta description                                                             |
   | Published at         | Yes      | Date and time in **UTC**                                                                                       |
   | Last modified at     | No       | Optional; shown in the post byline and `article:modified_time`                                                 |
   | Draft                | No       | When on, the post is excluded from the built site, listings, tags, archives, RSS, sitemap, search and OG route |
   | Featured             | No       | Pins the post to the home page's Featured section                                                              |
   | Tags                 | No       | Repeatable list of strings                                                                                     |
   | Cover image          | No       | Upload/pick from the media library; used as the social share image                                             |
   | Cover image alt text | No       | Emitted as `og:image:alt` and `twitter:image:alt`                                                              |
   | Body                 | No       | Rich-text Markdown editor with a Source mode                                                                   |

4. **Slug / URL:** the post URL comes from the filename: `src/content/posts/my-post.md` → `/posts/my-post/`. The filename field is editable when creating and editing; change it to rename the file and therefore the URL (lowercase words separated by hyphens recommended). New posts default to `{title-slug}.md`.
5. Click **Save**. Pages CMS commits the change to the current branch.

Notes:

- Posts live directly in `src/content/posts/` (`subfolders: false`) so relative image paths stay valid.
- Keep posts dated in the past (UTC). AstroPaper hides posts whose publication day is after the build day in production.
- YAML front matter is written by Pages CMS; Keys not exposed in the form (for example `author`, `canonicalURL`, `hideToc`) are preserved thanks to `settings.content.merge: true`.

### Uploading images

- The **Media** library maps the repository folder `src/assets/uploads/` to the value written into content: `../../assets/uploads/`.
- Upload images from the **Media** section or directly from the **Cover image** field / inside the **Body** editor. They are stored in `src/assets/uploads/` and committed to Git.
- Astro resolves and optimizes these relative image paths at build time (resizing and converting to WebP/AVIF) and prefixes them with the correct base path for GitHub Pages project sites.
- Allowed cover image extensions: `jpg`, `jpeg`, `png`, `webp`, `gif`, `avif`.
- If you upload an image in the body, Pages CMS inserts a relative Markdown path like `../../assets/uploads/photo.png`; keep the file in `src/assets/uploads/` and do not change the mapping in `.pages.yml`.
- If a post has no cover image, AstroPaper generates a social card automatically with Satori at build time.

### How publishing works

- Pages CMS edits files directly on a branch. Each **Save** creates one Git commit (for example `Update src/content/posts/hello-world.md (via Pages CMS)`).
- Saving on `main` triggers the **Deploy to GitHub Pages** workflow, which installs dependencies, builds the site with Astro + Pagefind and deploys `dist/` to GitHub Pages. Changes go live when the workflow finishes (usually a minute or two).
- If you work on another branch in Pages CMS, edits do not deploy until that branch is merged into `main`.
- There is no separate "publish" step or database: Git is the source of truth.

---

## 6. SEO and publishing verification

The following were verified locally against production builds for both `BASE_PATH=/` and a project path `BASE_PATH=/blog`:

| Requirement                   | Status | Where / how                                                                                                                                                             |
| ----------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sitemap                       | Yes    | `/sitemap-index.xml` → `/sitemap-0.xml` via `@astrojs/sitemap`; URLs include the base path; draft posts absent                                                          |
| RSS feed                      | Yes    | `/rss.xml` via `@astrojs/rss`; item links, channel link and autodiscovery include the base path; draft posts absent                                                     |
| Canonical URLs                | Yes    | `<link rel="canonical">` on every page, including base path                                                                                                             |
| Open Graph / Twitter metadata | Yes    | Title, description, URL, image, `og:image:alt` / `twitter:image:alt`, site name, locale                                                                                 |
| Article metadata              | Yes    | `og:type=article`, `article:published_time`, `article:modified_time`, JSON-LD `BlogPosting`                                                                             |
| Meta descriptions             | Yes    | Site description on non-post pages; required per-post description on posts                                                                                              |
| Search-engine-friendly URLs   | Yes    | `/posts/<slug>/`, `/tags/<tag>/`, `/archives/`, paginated `/posts/2/`; clean filenames                                                                                  |
| Draft exclusion               | Yes    | `postFilter` excludes drafts from home, posts, tags, archives, RSS, sitemap, Pagefind search and dynamic OG images (verified: sample draft post produces no built page) |
| Search                        | Yes    | Pagefind static index; search results return base-prefixed URLs under `/blog/` (verified in headless Chromium)                                                          |
| `robots.txt`                  | Yes    | Generated at `/robots.txt` with the sitemap URL including the base path                                                                                                 |
| Images under base path        | Yes    | Uploaded relative images are optimized and emitted with the base prefix in `src` and `og:image`                                                                         |

### Verification performed

- `pnpm build` (`astro check && astro build && pagefind --site dist && node copy-pagefind.mjs`) passes with 0 errors/warnings.
- Project-site build with `SITE_URL=https://example.github.io BASE_PATH=/blog` inspected: HTML links/assets, canonical, OG/Twitter tags, RSS, sitemap, robots.txt and Pagefind results all use `/blog/...`.
- Draft sample post (`draft: true`) is absent from `dist/`, listings, tags, archives, RSS, sitemap and search index.
- `.pages.yml` validated against Pages CMS's own configuration schema (no errors).
- Headless Chromium test: home page, post page, optimized body image, TOC and Pagefind search all work under `/blog/`.

---

## 7. Optional: adding a custom domain later

1. In the repository, go to **Settings → Pages → Custom domain**, enter your domain and click **Save**. (With GitHub Actions deployments, GitHub does not create or require a `CNAME` file; the Pages setting is enough.)
2. Configure DNS at your registrar:
   - **Apex domain** (`example.com`): `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (optionally `AAAA` to `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`), or an `ALIAS`/`ANAME` record to `OWNER.github.io`.
   - **Subdomain** (`blog.example.com`): `CNAME` record to `OWNER.github.io` (not to the repository path).
   - Recommended: configure both `example.com` and `www.example.com` as described in GitHub's docs.
3. Tell the build to use the custom domain: go to **Settings → Secrets and variables → Actions → Variables** and add:
   - `SITE_URL` = `https://blog.example.com` (no trailing slash)
   - `BASE_PATH` = `/`

   These repository variables override the automatic `github.io/REPO` values in `.github/workflows/deploy.yml`. Without them, canonical URLs, sitemap, RSS, OG images and search links would still point to the GitHub Pages URL.

4. Re-run the workflow (push a commit or **Actions → Deploy to GitHub Pages → Run workflow**) and wait for deployment.
5. Once DNS has propagated, enable **Enforce HTTPS** in **Settings → Pages** (may take up to 24 hours to become available).

---

## 8. Optional customization

- **Edit-post link:** in `astro-paper.config.ts`, set `editPost: { enabled: true, url: "https://github.com/OWNER/REPO/edit/main/" }` to show an edit link on posts.
- **Site URL fallback for local builds:** change the `SITE_URL` fallback in `astro-paper.config.ts`.
- **Site metadata:** edit **Site settings** in Pages CMS (`src/data/site.json`); no code change needed.
- **Posts per page / share links / theme features:** `astro-paper.config.ts` (`posts.perPage`, `posts.perIndex`, `shareLinks`, `features`).
- **Theme colors and typography:** see AstroPaper's repository/docs and `src/styles/`.

---

## 9. Credits and license

- Theme: [AstroPaper](https://github.com/satnaing/astro-paper) by [Sat Naing](https://satnaing.dev), licensed under the **MIT License** — original license text is retained in [`LICENSE`](./LICENSE).
- [Astro](https://astro.build/) (MIT), [Pagefind](https://pagefind.app/) (MIT), [Pages CMS](https://pagescms.org/) (MIT, hosted app free tier), GitHub Pages and GitHub Actions (free for public repositories).
