# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary audience: developers at large (confirmed). Readers come to the blog for Shivom's writing on software engineering, developer tools and side projects.

## Product Purpose

A personal tech blog where Shivom publishes mixed essays and project write-ups for a broad developer audience. Topics reflect the current site description: software engineering, developer tools and side projects.

## Positioning

Undecided: no specific niche or positioning beyond personal essays and project write-ups has been confirmed.

## Operating Context

- Public GitHub repository: `Guchii/tech-notes`
- Live site: `https://guchii.github.io/tech-notes/`
- Content is written in Markdown and edited in the browser with Pages CMS, which commits changes to `main`
- Astro builds the static site and Pagefind generates the search index
- GitHub Actions deploys `dist/` to GitHub Pages on pushes to `main`

## Capabilities and Constraints

- Static blog with posts, tags, archives, about page, RSS, sitemap, Pagefind search, table of contents and cover images
- Per-post reading time, featured posts on the home page, and a `/` or Cmd/Ctrl+K keyboard shortcut to open search
- Markdown and MDX content with draft support
- Must stay free to operate: static hosting on GitHub Pages, content in GitHub, editing through hosted Pages CMS, no paid services or external backends
- Repository name stays `tech-notes` (confirmed)
- Name, palette and fonts are open to change (confirmed)

## Brand Commitments

Current name is "Shivom's Technical Notes". The owner is open to changes to name, visual identity and fonts.

## Evidence on Hand

- `src/data/site.json`: site title, description, author and social links
- `src/content/posts/`: two published sample posts and one draft post
- `src/content/pages/about.md`: about page copy
- `src/assets/uploads/welcome-cover.png`: sample cover image
- No testimonials, case studies or press assets exist yet.

## Product Principles

1. Write for a broad developer audience, not a private notebook.
2. Support both essays and project write-ups.
3. Keep the site static, free to host and simple to maintain through Git and Pages CMS.
