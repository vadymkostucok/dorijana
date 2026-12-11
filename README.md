# dorijana

## Deploy

The site runs on Vercel. Vercel builds each push with `yarn build`.

## Cloudflare (prepared, not in use)

The repo can also build the site as a Cloudflare Worker with the adapter `@opennextjs/cloudflare`. `wrangler.jsonc` holds the name of the Worker and the bindings.

- Local run in `workerd`, the runtime of Cloudflare: `yarn cf:preview`.
- Deploy: `yarn cf:deploy`. The first deploy needs `yarn wrangler login`.
- Set `NEXT_PUBLIC_GA_ID` in the build environment. The build puts the value into the pages.
- The Workers Free plan permits a Worker of 3 MiB (gzip) at most.
- `next/image` uses the Images binding. The Free plan permits 5,000 unique transformations each month.
- The adapter supports only the latest minor version of Next.js 15, and Next.js 16.
