# Words For You

A gift website where a photo is recreated from one repeated sentence.
The whole gift travels inside the share link (`#g=...`), so there is no
backend and no database. Any static host works.

## Deploy (GitHub -> Cloudflare Workers)

1. Create a GitHub repository named `words-for-you` and upload the files
   in this folder to the repository root (`index.html` must be at root).
2. In Cloudflare: Workers & Pages -> Create -> Import a repository ->
   select the `words-for-you` GitHub repo.
3. Build command: leave blank. Deploy command: `npx wrangler deploy`.
4. Save and Deploy. The site goes live on a `*.workers.dev` link.

No code change is needed after deploy: the page detects its own address
and builds share links from it automatically. Optionally, later, replace
the `HOME_PAGE` fallback link inside `index.html` with the workers.dev link.
