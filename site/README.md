# lucifer-ui documentation site (Jekyll)

## Local

```bash
cd site
bundle install
bundle exec jekyll serve
# http://127.0.0.1:4000/lucifer-ui/
```

From repo root: `npm run docs:serve` / `npm run docs:build`.

## GitHub Pages

Workflow: `.github/workflows/docs.yml` builds `site/` and deploys with Actions.

1. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**
2. Push to `main` (paths under `site/`) or run the workflow manually
3. Site URL: `https://<user>.github.io/lucifer-ui/` (`baseurl: /lucifer-ui` in `_config.yml`)

For a custom domain, set `url` / `baseurl` in `_config.yml` and add a CNAME as needed.
