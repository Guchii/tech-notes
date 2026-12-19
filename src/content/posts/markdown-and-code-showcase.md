---
title: Markdown and code showcase
description: A quick tour of the formatting this blog supports, from headings and tables to syntax-highlighted code blocks.
pubDatetime: 2026-12-15T10:30:00+00:00
draft: false
tags:
  - markdown
  - workflow
  - github-pages
---

This sample post demonstrates the writing features that work out of the box: headings build the table of contents, code blocks are syntax highlighted, and tables and callouts render cleanly in light and dark mode.

## Formatting basics

Text can be **bold**, *italic*, or `inline code`, and links look like [Astro documentation](https://docs.astro.build/).

### Lists and tables

| Feature | Provided by |
| ------- | ----------- |
| Static search | Pagefind |
| RSS and sitemap | Astro integrations |
| Code highlighting | Shiki |

1. Write a Markdown file in `src/content/posts/`.
2. Commit it to `main`.
3. Let GitHub Actions deploy the new build.

## Code blocks

```ts
type Post = {
  title: string;
  tags: string[];
};

function describe(post: Post): string {
  return `${post.title} [${post.tags.join(", ")}]`;
}
```

A shell snippet works the same way:

```bash
pnpm install
pnpm dev
pnpm build
```

## Publishing checklist

- [x] Add a clear title and description
- [x] Pick a publication date in UTC
- [x] Add relevant tags
- [ ] Flip `draft` to `false` when ready to publish

> [!NOTE]
> Draft posts stay visible in Pages CMS but are left out of the built site, RSS feed, sitemap and search index.
