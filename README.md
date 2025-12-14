# LiteSearch Widget — Installation Guide

This document provides a concise, customer‑friendly guide to install and use LiteSearch Widget.

## System Requirements
- Browser: Chrome, Edge, Firefox, Safari (latest two versions)
- Build (optional): Node.js 18+ and npm 9+
- Hosting: Any static hosting (e.g., GitHub Pages)

Terminology:
- "Widget": A reusable UI component you embed in a page.
- "CDN": Content Delivery Network, a service that hosts files globally.
- "Index": A searchable collection of documents.

## Installation Steps
You can use LiteSearch in two ways:

1) CDN (no build tools)
```html
<!-- Include the widget script and CSS from a CDN -->
<script src="https://cdn.jsdelivr.net/npm/litesearch-widget@1.0.0/dist/widget.min.js"></script>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/litesearch-widget@1.0.0/dist/widget.css">
```

2) Local files (self‑hosted)
- Copy files from `dist/` into your site:
  - `dist/widget.min.js` (minified JavaScript)
  - `dist/widget.css` or `dist/meili-search-widget.min.css` (minified CSS)
- Reference them in your HTML.

## Configuration
LiteSearch can be configured with HTML data attributes or via code.

HTML (data attributes):
```html
<div data-meili-search
     data-meili-host="https://your-meilisearch-instance.com"
     data-index-name="posts"
     data-placeholder="Search...">
</div>
```

Programmatic (Vanilla JS):
```html
<script>
  // Exposes a global constructor when using the UMD build
  new MeiliSearchWidget('#search-container', {
    host: 'https://your-meilisearch-instance.com',
    apiKey: 'YOUR_API_KEY',
    indexName: 'posts',
    placeholder: 'Search...'
  });
</script>
```

Key options (plain terms):
- `host`: Meilisearch server URL
- `apiKey`: Access token for search (optional if your server allows anonymous search)
- `indexName`: Name of the index (collection) to search
- `placeholder`: Input hint text
- `perPage`: Results per page (default 10)
- `fuzzy`: Enables fuzzy matching (typo tolerance)

## Basic Usage Example
```html
<link rel="stylesheet" href="/dist/widget.css">
<script src="/dist/widget.min.js"></script>

<div id="search-container"></div>
<script>
  new MeiliSearchWidget('#search-container', {
    host: 'https://your-meilisearch-instance.com',
    indexName: 'posts',
    placeholder: 'Search articles...'
  });
</script>
```

## FAQ
**Q: What is Meilisearch?**
- A fast, open‑source search engine used by the widget to fetch results.

**Q: Do I need a backend?**
- Not for the demo UI. For real search, you need a running Meilisearch server or an API proxy.

**Q: Where are production files?**
- `meili-search-widget/dist/` contains minified JS (`widget.min.js`) and CSS (`meili-search-widget.min.css`).

**Q: How do I deploy?**
- Upload your HTML and the files from `dist/` to any static host (GitHub Pages, Netlify, Vercel).

**Q: How do I change language?**
- Use your site’s i18n system to change labels/placeholder; the widget accepts `placeholder` and other text options.

---
For advanced usage (React component, analytics, accessibility), see the module‑level README in `meili-search-widget/README.md`.

