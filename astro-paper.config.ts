import { defineAstroPaperConfig } from "./src/types/config";
import siteData from "./src/data/site.json";

export default defineAstroPaperConfig({
  site: {
    // Set automatically in GitHub Actions. Used as the local fallback.
    url: process.env.SITE_URL ?? "https://username.github.io",
    title: siteData.title,
    description: siteData.description,
    author: siteData.author,
    profile: siteData.profile,
    ogImage: "default-og.jpg",
    lang: siteData.lang,
    timezone: siteData.timezone,
    dir: "ltr",
  },
  posts: {
    perPage: 6,
    perIndex: 6,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    // Set enabled: true and add your repository's edit URL to show an edit link.
    editPost: { enabled: false },
    search: "pagefind",
    toc: true,
  },
  socials: siteData.socials,
  shareLinks: [
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
