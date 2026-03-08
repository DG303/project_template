# AetherOps Website

Marketing site for [aetherops.ai](https://www.aetherops.ai) — AI-powered operations for modern infrastructure.

Built with Next.js static export, deployed to S3 + CloudFront via Terraform.

## Stack

- **Framework:** Next.js 14 (App Router, static export)
- **Language:** TypeScript
- **Styling:** CSS-in-JS via `styled-jsx` (scoped per component)
- **Testing:** Playwright (navigation, accessibility, visual)
- **Infrastructure:** S3 origin → CloudFront distribution → Route 53 (see Terraform repo)

## Project Structure

```
app/
  layout.tsx        # Root layout, metadata, global CSS import
  page.tsx          # Single-page composition (Header → Hero → Services → About → Contact → Footer)
  globals.css       # Design tokens, reset, global typography
components/
  Header.tsx        # Sticky nav with mobile hamburger menu
  Hero.tsx          # Headline, subheadline, CTA buttons
  Services.tsx      # Automation / Observability / Reliability cards
  About.tsx         # Trust signals and company positioning
  Contact.tsx       # Contact CTA with mailto link
  Footer.tsx        # Footer nav and copyright
tests/
  navigation.spec.ts   # Functional tests (links, sections, mobile menu)
  accessibility.spec.ts
  visual.spec.ts
directives/            # SOPs for infrastructure and content delivery
```

## Local Development

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build

```bash
npm run build      # Generates static export to ./out/
```

The `out/` directory is the artifact uploaded to S3.

## Tests

Playwright tests run against the local dev server. Start the server first, then run tests in a separate terminal.

```bash
# Terminal 1
npm run dev

# Terminal 2
npm test                    # Run all tests (headless)
npm run test:ui             # Run with Playwright UI
npm run test:update-snapshots  # Refresh visual snapshots
```

Test suites cover:

| Suite | What it checks |
|---|---|
| `navigation.spec.ts` | Header logo, nav links, mobile menu, section headings, CTAs, footer |
| `accessibility.spec.ts` | axe-core audit on each page |
| `visual.spec.ts` | Pixel-level snapshots |

## Infrastructure

The site deploys as a static export (`next.config.js` sets `output: 'export'`). Infrastructure lives in the Terraform repo at `live-config/envs/prod` and follows the directives in `directives/aetherops_website_delivery.md`.

Architecture:

```
Browser → CloudFront (www.aetherops.ai) → S3 origin (private)
         aetherops.ai → redirect → www.aetherops.ai
```

DNS cutover from Namecheap → Route 53 is a separate deferred step.

## Linting

```bash
npm run lint
```

ESLint config extends `eslint-config-next`.
