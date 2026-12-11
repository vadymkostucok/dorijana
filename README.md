# dorijana

## Google Analytics

Set the variable `PUBLIC_GA_ID` to the Google Analytics measurement ID (for example `G-XXXXXXXXXX`) in `.env` and in the build environment of the host to turn on the Google Analytics scripts. If the variable has no value, the site does not render the scripts.

## Cloudflare

The site runs as a Cloudflare Worker. `wrangler.jsonc` holds the name of the Worker.

- Local run of the build: `yarn build`, then `yarn preview`. The preview uses `workerd`, the runtime of Cloudflare.
- Deploy: `yarn build`, then `yarn wrangler deploy`.
- `PUBLIC_GA_ID` is a build variable. The build puts the value into the pages.
- The Worker changes the size of images with the Images binding. The Free plan permits 5,000 unique transformations each month.
