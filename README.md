# Talha Durrani — Liquid Intelligence

A Next.js 15 / React 19 portfolio with a procedural Three.js glass sculpture, an interactive capability atlas, and an editorial project archive.

## Local development

```sh
npm install
npm run dev
```

Development uses port 9002. If another process already occupies it, run `npx next dev --turbopack -p 9004`.

```sh
npm run typecheck
npm run build
npm start -- -p 9004
```

## Architecture

- Routes: `/`, `/artifacts`, `/expertise`, `/contact`.
- Shared content: `src/lib/content.ts`.
- Three.js and React Three Fiber render the homepage sculpture only, dynamically loaded above 768px. The local WebP poster was captured from the implemented scene.
- GSAP owns scroll choreography; Motion owns UI state changes and entrances; CSS owns material treatments.
- The Effects setting persists locally. Reduced motion disables live 3D and scroll pinning. No animation gates essential reading content.
- Existing Firebase App Hosting and Genkit configuration is retained.

## Content and contact

Project imagery is illustrative. Existing project descriptions and supplied metrics are retained. Demo/repository and social destinations that were `#` are marked unavailable. Online form delivery is not configured; direct email and WhatsApp remain available. No new backend, authentication, analytics, or deployment was introduced.

## Verification

Explicit TypeScript checking and the production build pass. Chromium browser checks cover the rendered sculpture, mobile menu, route navigation, capability selection, and disabled form submission. The deferred 3D chunks total approximately 245 KiB gzip. Safari/Firefox review and field Core Web Vitals remain to be measured; no cross-browser or LCP guarantee is implied by the build.
