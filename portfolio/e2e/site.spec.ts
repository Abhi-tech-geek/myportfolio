// Browser tests for both designs: Neon (/...) and Paper (/v2/...).
// Each test guards something that has broken (or nearly broken) before: overflow on small
// phones, layout jumps in the hero, dark/light mode, the Dev Mode dialog, unsafe quick links.
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PROJECTS = ['abhinova', 'aurago', 'discova', 'abhimate'];
const NEON = ['/', ...PROJECTS.map((p) => `/${p}`)];
const PAPER = ['/v2', ...PROJECTS.map((p) => `/v2/${p}`)];
const PAGES = [...NEON, ...PAPER];

// The live site's CSP says `upgrade-insecure-requests`. Chrome and Firefox exempt http://localhost
// from it, but WebKit (Safari) does not, so against the local http preview it would rewrite every
// CSS/JS request to https and fail. Only for local runs, drop that one directive from the page.
test.beforeEach(async ({ page, baseURL }) => {
  if (!baseURL?.startsWith('http://localhost')) return;
  await page.route('**/*', async (route) => {
    if (route.request().resourceType() !== 'document') return route.fallback();
    const response = await route.fetch();
    const body = (await response.text()).replace(/;?\s*upgrade-insecure-requests/, '');
    await route.fulfill({ response, body });
  });
});

// Collects uncaught errors and console errors while a page is open
function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    const text = m.text();
    // Locally there is no middleware, so /links.json is a 404 by design
    if (/(links|now)\.json|Failed to load resource.*404/.test(text + (m.location().url ?? ''))) return;
    errors.push(`console: ${text}`);
  });
  return errors;
}

// Finish the intro animations so checks see the page at rest
const settle = (page: Page) =>
  page.evaluate(() => document.getAnimations().forEach((a) => {
    const t = a.effect?.getTiming();
    if (t && t.iterations !== Infinity) a.finish();
  }));

for (const path of PAGES) {
  test.describe(path, () => {
    test('loads without errors and fits the screen', async ({ page }) => {
      const errors = watchErrors(page);
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page).toHaveTitle(/Abhinav Saxena/);
      await expect(page.locator('h1')).toHaveCount(1);
      await settle(page);

      // Nothing wider than the screen (the page must never scroll sideways)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, 'horizontal overflow in px').toBeLessThanOrEqual(1);

      // Every image has alt text, and the ones on screen actually loaded
      const images = await page.locator('img').evaluateAll((imgs) =>
        (imgs as HTMLImageElement[]).map((i) => ({
          src: i.currentSrc || i.src,
          alt: i.hasAttribute('alt'),
          broken: i.complete && i.loading !== 'lazy' && i.naturalWidth === 0,
        })),
      );
      for (const img of images) {
        expect(img.alt, `alt on ${img.src}`).toBe(true);
        expect(img.broken, `loaded: ${img.src}`).toBe(false);
      }
      expect(errors).toEqual([]);
    });
  });
}

test.describe('links', () => {
  test.skip(({ browserName, isMobile }) => browserName !== 'chromium' || isMobile, 'one engine is enough for link checks');

  for (const path of PAGES) {
    test(`internal links on ${path} all resolve`, async ({ page, request }) => {
      await page.goto(path);
      const hrefs = await page.locator('a[href^="/"], link[rel="icon"], link[rel="apple-touch-icon"]').evaluateAll((els) =>
        [...new Set(els.map((e) => (e.getAttribute('href') ?? '').split('#')[0]).filter((h) => h && h !== '/links.json'))],
      );
      for (const href of hrefs) {
        const res = await request.get(href);
        expect(res.status(), href).toBeLessThan(400);
      }
    });
  }

  test('unknown pages return the 404 page', async ({ page }) => {
    const res = await page.goto('/this-page-does-not-exist');
    expect(res?.status()).toBe(404);
    await expect(page.locator('h1')).toBeVisible();
  });
});

test.describe('accessibility (WCAG 2.1 AA)', () => {
  test.skip(({ browserName, isMobile }) => browserName !== 'chromium' || isMobile, 'axe runs once, on desktop Chrome');

  for (const path of PAGES) {
    for (const theme of ['dark', 'light'] as const) {
      test(`${path} in ${theme} mode has no serious or critical issues`, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.goto(path);
        await page.evaluate((t) => { document.documentElement.dataset.theme = t; }, theme);
        await settle(page);
        const { violations } = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
          .analyze();
        const serious = violations
          .filter((v) => v.impact === 'serious' || v.impact === 'critical')
          .map((v) => `${v.id}: ${v.help} (${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')})`);
        expect(serious).toEqual([]);
      });
    }
  }
});

test.describe('layout stability', () => {
  test.skip(({ browserName }) => browserName !== 'chromium', 'the Layout Instability API is Chromium-only');

  test('the Neon hero does not jump while its words rotate and type', async ({ page }) => {
    await page.goto('/');
    // Watch for 9 seconds: covers several word swaps, a qa.truth retype and the hire.feature run
    const cls = await page.evaluate(
      () =>
        new Promise<number>((resolve) => {
          let total = 0;
          new PerformanceObserver((list) => {
            for (const e of list.getEntries() as any[]) if (!e.hadRecentInput) total += e.value;
          }).observe({ type: 'layout-shift', buffered: true });
          setTimeout(() => resolve(total), 9000);
        }),
    );
    expect(cls, 'cumulative layout shift').toBeLessThan(0.1);
  });
});

test.describe('controls', () => {
  for (const [design, path] of [['Neon', '/'], ['Paper', '/v2']] as const) {
    test(`${design}: the theme button switches and remembers the choice`, async ({ page }) => {
      await page.goto(path);
      const root = page.locator('html');
      const before = await root.getAttribute('data-theme');
      await page.locator('[data-theme-toggle]').click();
      await expect(root).not.toHaveAttribute('data-theme', before ?? '');
      const after = await root.getAttribute('data-theme');
      await page.reload();
      await expect(root).toHaveAttribute('data-theme', after!);
    });

    test(`${design}: the Dev Mode lock opens a password dialog that fits the screen`, async ({ page }) => {
      await page.goto(path);
      await page.locator('[data-owner-open]').first().click();
      const dialog = page.locator('[data-owner-dialog]');
      await expect(dialog).toBeVisible();
      const input = dialog.locator('form:not([hidden]) input').first();
      await expect(input).toBeFocused();
      // 16px or more, or iPhones zoom the page when the field is tapped
      expect(parseFloat(await input.evaluate((el) => getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(16);
      const box = (await dialog.boundingBox())!;
      const view = page.viewportSize()!;
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(view.width);
      await page.keyboard.press('Escape');
      await expect(dialog).toBeHidden();
    });

    test(`${design}: quick links show only safe https links`, async ({ page }) => {
      await page.route('**/links.json', (route) =>
        route.fulfill({
          json: {
            links: [
              { label: 'Secret Santa', url: 'https://secret-santa-rho-ivory.vercel.app/' },
              { label: 'Bad', url: 'javascript:alert(1)' },
              { label: 'Plain', url: 'http://example.com' },
            ],
          },
        }),
      );
      await page.goto(path);
      const box = page.locator('[data-ql]');
      await expect(box).toBeVisible();
      const links = box.locator('a');
      await expect(links).toHaveCount(1);
      await expect(links.first()).toHaveAttribute('href', 'https://secret-santa-rho-ivory.vercel.app/');
      await expect(links.first()).toHaveAttribute('rel', /noopener/);
      await expect(box.locator('[data-ql-edit]')).toBeHidden(); // visitors never see Edit
    });

    test(`${design}: the quick links box stays hidden when there are no links`, async ({ page }) => {
      await page.route('**/links.json', (route) => route.fulfill({ json: { links: [] } }));
      await page.goto(path);
      await expect(page.locator('[data-ql]')).toBeHidden();
    });
  }

  test('Paper: the Currently strip shows the saved lines and only safe links', async ({ page }) => {
    await page.route('**/now.json', (route) =>
      route.fulfill({
        json: {
          now: {
            working: { text: 'Senior QA at Example', url: 'https://example.com/' },
            building: { text: 'Something new', url: 'javascript:alert(1)' },
            learning: { text: 'Appium', url: '/abhimate' },
          },
        },
      }),
    );
    await page.goto('/v2');
    const strip = page.locator('[data-now]');
    await expect(strip.locator('[data-now-row="working"] a')).toHaveText('Senior QA at Example');
    await expect(strip.locator('[data-now-row="working"] a')).toHaveAttribute('target', '_blank');
    await expect(strip.locator('[data-now-row="building"] [data-now-v]')).toHaveText('Something new');
    await expect(strip.locator('[data-now-row="building"] a'), 'an unsafe link stays plain text').toHaveCount(0);
    await expect(strip.locator('[data-now-row="learning"] a')).toHaveAttribute('href', '/abhimate');
    await expect(strip.locator('[data-now-edit]')).toBeHidden();
  });

  test('Paper: without saved lines, the strip keeps the built-in defaults', async ({ page }) => {
    await page.goto('/v2'); // locally /now.json is a 404
    await expect(page.locator('[data-now-row="building"] a')).toHaveAttribute('href', '/abhinova');
    await expect(page.locator('[data-now-row="working"] [data-now-v]')).toHaveText('Quality Engineering Analyst at Accenture');
  });

  for (const [name, path, open, dialogSel] of [
    ['Currently strip', '/v2', '[data-now-edit]', '[data-now-dialog]'],
    ['Quick links', '/', '[data-ql-edit]', '[data-ql-dialog]'],
  ] as const) {
    test(`${name}: Edit appears in Dev Mode and the editor fits the screen`, async ({ page, context, baseURL }) => {
      const exp = Math.floor(Date.now() / 1000) + 600;
      await context.addCookies([{ name: 'owner_ui', value: String(exp), url: baseURL! }]); // marker only; saving is checked on the server
      await page.route('**/links.json', (route) => route.fulfill({ json: { links: [{ label: 'Secret Santa', url: 'https://secret-santa-rho-ivory.vercel.app/' }] } }));
      await page.goto(path);
      await page.locator(open).click();
      const dialog = page.locator(dialogSel);
      await expect(dialog).toBeVisible();
      const box = (await dialog.boundingBox())!;
      const view = page.viewportSize()!;
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(view.width);
      const input = dialog.locator('input').first();
      await expect(input).not.toHaveValue('');
      expect(parseFloat(await input.evaluate((el) => getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(16);
      // An unsafe link is refused before anything is sent
      const url = dialog.locator('input[name="url"]').first();
      await url.fill('javascript:alert(1)');
      await dialog.locator('.qd-save').click();
      await expect(url).toHaveAttribute('aria-invalid', 'true');
      await page.keyboard.press('Escape');
      await expect(dialog).toBeHidden();
    });
  }

  test('with reduced motion, the hero is readable straight away', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    expect(await page.locator('h1').evaluate((el) => getComputedStyle(el.firstElementChild ?? el).opacity)).toBe('1');
  });
});
