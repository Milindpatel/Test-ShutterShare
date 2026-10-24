// Fails if any page links to a local file that doesn't exist.
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const pages = readdirSync('.').filter((f) => f.endsWith('.html'));
let missing = 0;
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  for (const [, url] of html.matchAll(/(?:href|src)="([^"#]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(url)) continue;
    if (!existsSync(url)) {
      console.error(`${page}: missing ${url}`);
      missing++;
    }
  }
}
console.log(`Checked ${pages.length} pages, ${missing} missing file(s).`);
process.exit(missing ? 1 : 0);
