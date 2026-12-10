# Comment Exporter for YouTube – website

Next.js static site: homepage and privacy policy in 10 languages (same set as the extension).

## Commands
    yarn install
    yarn dev        # http://localhost:3000
    yarn build      # static site in out/

## Settings (environment variables, see .env.example)
| Variable | Purpose |
|---|---|
| NEXT_PUBLIC_CONTACT_EMAIL | Public support email on the footer and privacy policy |
| NEXT_PUBLIC_STORE_URL | Optional override of the Web Store link (default is set in `site.config.js`) |
| NEXT_PUBLIC_SITE_URL | Canonical address. Optional on Vercel, required elsewhere |

Values are baked in at build time, so redeploy after changing them.

## Deploy to Vercel
    npx vercel login
    npx vercel                # first run creates the project
    npx vercel env add NEXT_PUBLIC_CONTACT_EMAIL production
    npx vercel --prod

## Move to Cloudflare later
    # put the variables in .env.local, including NEXT_PUBLIC_SITE_URL
    yarn build
    npx wrangler deploy       # uses wrangler.jsonc

## URLs for the Chrome Web Store
- Homepage: https://<domain>/
- Privacy policy: https://<domain>/privacy/

## Editing content
The extension's Web Store listing is linked from `site.config.js` (`storeUrl`); bump `version` there on each release.
Text lives in `i18n/<language>.js`. If the privacy policy changes, update every language
and `privacyUpdated` in `site.config.js`.
