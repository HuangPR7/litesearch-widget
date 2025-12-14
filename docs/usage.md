# Usage

## Embed

```html
<link rel="stylesheet" href="./dist/meili-search-widget.css">
<script src="./dist/litesearch-widget.min.js"></script>
<div id="search" data-meili-search data-meili-host="/api/search" data-placeholder="Search posts..."></div>
```

## Events

```js
window.addEventListener('meili-search-result', e => {
  const { hits, meta } = e.detail;
  console.log(hits, meta);
});
```

## Proxy server

```bash
MEILI_HOST=http://localhost:7700 MEILI_API_KEY=xxx npm run start
```

## Data indexing

```bash
node scripts/index-sample-data.js
```
