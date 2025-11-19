Scraper scripts

- `scrape_24s.js` - Playwright-based scraper (legacy). Requires Playwright.
- `scrape_24s_html.js` - Lightweight HTML scraper using `axios` + `cheerio`.

Usage (PowerShell):

Install dependencies:

```powershell
npm install axios cheerio mkdirp
```

Run scraper for categories (example):

```powershell
node .\scripts\scrape_24s_html.js --categories="women-knitwear,women-coats,men-knitwear,men-coats" --limit=50
```

Options:
- `--categories` (comma-separated): either keywords (e.g. `women-knitwear`) or full category URLs.
- `--limit` : number of products to fetch per category (default 50).
- `--downloadImages` : if provided, the script will download product images into `public/images/24s/<category>` and update JSON to local paths.

Output:
- JSON files are written to `scripts/scrape-output/` (one file per product + combined files).

Notes:
- Use responsibly and check the target site's Terms of Use. This script is for demonstration and best-effort — selectors may need tuning.
