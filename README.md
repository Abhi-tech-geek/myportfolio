# theabhinavsaxena.in

[![Portfolio tests](https://github.com/Abhi-tech-geek/myportfolio/actions/workflows/portfolio.yml/badge.svg)](https://github.com/Abhi-tech-geek/myportfolio/actions/workflows/portfolio.yml)

Personal portfolio of Abhinav Saxena, QA tester and automation engineer. Live at
[theabhinavsaxena.in](https://theabhinavsaxena.in).

The site is in [`portfolio/`](portfolio): Astro, hosted on Vercel, with two designs (Neon and Paper)
that the owner can switch between on the live site.

## How it is tested

As a tester, I test my own site the way I would test a release:

| Suite | What it checks | Runs |
| --- | --- | --- |
| Unit (`npm test`) | Owner sign-in, rate limits, CSRF, session expiry, design switch, quick links: 44 tests with a fake Redis | every push |
| Browser (`npm run test:e2e`) | Every page in Chrome, Firefox, WebKit (iPhone) and Android Chrome: loads without errors, fits the screen, images and links work, WCAG 2.1 AA with axe, no layout jumps, theme and dialogs work | every push |
| Live (`npm run test:live`) | The live site: pages up, all security headers present, Dev Mode refuses visitors and other sites, private files not served | every morning |

## Run it locally

```bash
cd portfolio
npm ci
npm run dev            # http://localhost:4321
npm test               # unit tests
npm run build
npx playwright install chromium firefox webkit
npm run test:e2e       # browser tests against the built site
```
