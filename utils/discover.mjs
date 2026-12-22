// Records what EcoRoute really renders, so test-data/app-map.ts can be corrected.
import { chromium } from '@playwright/test';
import { config } from 'dotenv';
import { mkdir, writeFile } from 'node:fs/promises';

config({ path: '.env.test', quiet: true });
const base = process.env.BASE_URL || 'https://ecorouteai.com';
const { TEST_USER_EMAIL: email, TEST_USER_PASSWORD: password } = process.env;

await mkdir('discovery', { recursive: true });
const browser = await chromium.launch({ headless: false });
const page = await browser.newPage();
const calls = new Set();
page.on('request', (r) => {
  if (['fetch', 'xhr'].includes(r.resourceType())) calls.add(`${r.method()} ${r.url().split('?')[0]}`);
});

async function snapshot(name) {
  await page.waitForLoadState('networkidle').catch(() => {});
  const tree = await page.locator('body').ariaSnapshot();
  await writeFile(`discovery/${name}.txt`, `URL: ${page.url()}\n\n${tree}\n`);
  await page.screenshot({ path: `discovery/${name}.png`, fullPage: true });
  console.log(`saved discovery/${name}`);
}

await page.goto(base);
await snapshot('01-home');
await page.goto(new URL('/login', base).href);
await snapshot('02-login');

console.log('\nBrowse the app and visit each screen.');
console.log('Press Resume in the Playwright Inspector after EACH screen; close the window to finish.\n');
if (email && password) console.log('Use the test account from .env.test.');

for (let i = 3; !page.isClosed(); i++) {
  try {
    await page.pause();
    await snapshot(`${String(i).padStart(2, '0')}-screen`);
    await writeFile('discovery/api-calls.txt', [...calls].sort().join('\n'));
  } catch {
    break;
  }
}
await browser.close().catch(() => {});
