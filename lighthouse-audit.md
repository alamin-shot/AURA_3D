# AURA — Lighthouse 95+ Audit Guide

## Target scores

| Metric         | Target |
| -------------- | ------ |
| Performance    | 95+    |
| Accessibility  | 98+    |
| Best Practices | 100    |
| SEO            | 100    |

---

## Performance — what already helps

### SSG by default

Every page in /app is statically generated at build time.
Zero server latency. CDN-cacheable HTML.

### Three.js lazy-loaded

All Three.js components use dynamic({ ssr: false }).
The ~600KB three.js bundle is NOT in the critical path.
It loads after first paint.

### Fonts via next/font

Google fonts are self-hosted and preloaded automatically.
Zero FOUT. Zero network roundtrip to fonts.googleapis.com.

### Suspense boundaries

Each route has loading.tsx. Next.js streams the shell
instantly and progressively hydrates sections.

### Image optimisation

All images go through next/image with AVIF + WebP.
Correct sizes attribute prevents layout shift (CLS = 0).

---

## Remaining manual steps

### 1. Add preconnect for any external origins

In layout.tsx <head> section (use Next.js metadata.other):

  <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

### 2. Set explicit width/height on ALL images

Never use layout="fill" without a sized parent.
CSS: position:relative + aspect-ratio on the parent.

### 3. Reduce unused CSS in production

Tailwind purges unused classes automatically via content[] paths.
Verify paths cover all component files.

### 4. Audit third-party scripts

react-hot-toast: ~8KB gzipped — fine.
gsap: ~80KB gzipped — acceptable for animation site.
framer-motion: ~45KB gzipped — tree-shakeable.
three: ~600KB — lazy-loaded, not critical path. Fine.

### 5. CLS = 0 checklist

☐ Every font has display:swap in next/font config
☐ Every image has width + height (or fill with sized parent)
☐ Navigation height is fixed — does not reflow on scroll
☐ No layout-triggering CSS animations (use transform/opacity only)
☐ No dynamically injected content above the fold

### 6. LCP target: hero title < 2.5s

The hero title is server-rendered HTML — LCP is pure text.
Text LCP is near-instant on a CDN.
Ensure no render-blocking CSS above the fold.

### 7. FID / INP < 100ms

All event handlers are on client components only.
GSAP runs on requestAnimationFrame — no main thread blocking.
Three.js runs in WebGL — completely off main thread.

---

## Run the audit locally

```bash
# 1. Build production bundle
npm run build

# 2. Start production server
npm run start

# 3. Run Lighthouse (requires Chrome)
npm run perf

# Or use Lighthouse CI for automated runs:
npx lhci autorun
```

## Common score killers and fixes

| Issue                     | Fix                                                  |
| ------------------------- | ---------------------------------------------------- |
| Missing alt text          | All img/Image tags have descriptive alt              |
| Color contrast fail       | All text on dark bg uses var(--text-primary) #e8e8f0 |
| Missing lang attr         | layout.tsx has lang="en" on <html>                   |
| Missing focus styles      | All interactive elements have focus-visible:ring     |
| Tap target too small      | All buttons min 44×44px (size="md" = 44px height)    |
| Missing aria-label        | Navigation, sections, forms all labelled             |
| Render-blocking resources | Fonts: preloaded. CSS: inlined via Tailwind          |
| Large network payloads    | Three.js lazy. Images AVIF. Fonts subset             |
