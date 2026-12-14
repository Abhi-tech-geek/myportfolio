// Daily health check of https://theabhinavsaxena.in (npm run test:live). Read-only.
import { test, expect } from '@playwright/test';

const PAGES = ['/', '/abhinova', '/aurago', '/discova', '/abhimate'];
const SECURITY_HEADERS = [
  'strict-transport-security',
  'content-security-policy',
  'x-frame-options',
  'x-content-type-options',
  'referrer-policy',
  'cross-origin-opener-policy',
  'permissions-policy',
];

for (const path of PAGES) {
  test(`${path} is up, with every security header`, async ({ request }) => {
    const res = await request.get(path);
    expect(res.status()).toBe(200);
    const headers = res.headers();
    for (const h of SECURITY_HEADERS) expect(headers[h], h).toBeTruthy();
    expect(await res.text()).toContain('Abhinav Saxena');
  });
}

test('the home page renders in a real browser without errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('[data-ql]')).toBeAttached();
  expect(errors).toEqual([]);
});

test('quick links are served as a list of https links', async ({ request }) => {
  const res = await request.get('/links.json');
  expect(res.status()).toBe(200);
  const { links } = await res.json();
  expect(Array.isArray(links)).toBe(true);
  for (const l of links) expect(l.url).toMatch(/^https:\/\//);
});

test('Dev Mode refuses visitors and other sites', async ({ request }) => {
  const switchAs = (origin: string) =>
    request.post('/owner/switch', {
      headers: { origin, 'content-type': 'application/json' },
      data: { to: 'neon', scope: 'everyone' },
      maxRedirects: 0,
    });
  expect((await switchAs('https://theabhinavsaxena.in')).status(), 'no session').toBe(401);
  expect((await switchAs('https://evil.example')).status(), 'cross-site').toBe(403);
  const links = await request.post('/owner/links', {
    headers: { origin: 'https://theabhinavsaxena.in', 'content-type': 'application/json' },
    data: { links: [] },
  });
  expect(links.status()).toBe(401);
});

test('private files are not served', async ({ request }) => {
  for (const p of ['/middleware.js', '/site-ui.config.js', '/PROJECT_NOTES.md', '/.env', '/.git/config']) {
    expect((await request.get(p)).status(), p).toBe(404);
  }
});

test('sitemap lists all five public pages', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text();
  for (const p of PAGES) expect(xml).toContain(`https://theabhinavsaxena.in${p === '/' ? '' : p}<`);
});
