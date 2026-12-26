# Flavor Catalyst Blogs — Next.js

Complete Next.js App Router project connected to the existing Flavor Catalyst WordPress REST API.

## Included
- Homepage with latest three articles
- `/blogs` listing page, 12 posts per page
- `/blogs/[slug]` individual article pages
- WordPress featured images, categories, dates, excerpts and full article HTML
- Responsive desktop, tablet and mobile layout
- SEO metadata and Open Graph article metadata
- Server-side revalidation every five minutes

## Run locally
Requires Node.js 20.9+.

1. Extract the ZIP and open the folder in VS Code.
2. Copy `.env.example` to `.env.local`.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open http://localhost:3000.

## API
Default endpoint: `https://flavorcatalyst.com/wp/wp-json/wp/v2`

Change in `.env.local` if required:
```
WORDPRESS_API_URL=https://flavorcatalyst.com/wp/wp-json/wp/v2
SITE_URL=https://flavorcatalyst.com
```

## Production
Run `npm run build`, then `npm run start`. This is a Next.js/Node.js application and needs a Node.js-compatible hosting environment; it cannot run as a PHP-only static upload without a build/deployment setup.
