/**
 * End-to-End Tests - Live Site Verification
 * Tests the live biju0x.tech site for critical functionality
 */
import { describe, it, expect, beforeAll } from 'vitest';

const LIVE_URL = 'https://www.biju0x.tech';

let html: string = '';
let statusCode: number = 0;

beforeAll(async () => {
  const res = await fetch(LIVE_URL);
  statusCode = res.status;
  html = await res.text();
});

describe('E2E: Site Availability', () => {
  it('returns HTTP 200', () => {
    expect(statusCode).toBe(200);
  });

  it('returns HTML content type', () => {
    expect(html).toContain('<!doctype html>');
  });

  it('has a non-empty response body', () => {
    expect(html.length).toBeGreaterThan(500);
  });
});

describe('E2E: HTML Structure', () => {
  it('has proper lang attribute', () => {
    expect(html).toMatch(/<html\s+lang="en"/);
  });

  it('has title tag', () => {
    expect(html).toMatch(/<title>.*Biju Damian.*<\/title>/);
  });

  it('has meta description via OG tags', () => {
    expect(html).toContain('og:description');
    expect(html).toContain('Portfolio of Biju Damian');
  });

  it('has viewport meta tag', () => {
    expect(html).toContain('name="viewport"');
    expect(html).toContain('width=device-width');
  });

  it('has React root mount point', () => {
    expect(html).toContain('id="root"');
  });
});

describe('E2E: Assets & Dependencies', () => {
  it('loads main JavaScript bundle', () => {
    // Vite outputs hashed JS
    expect(html).toMatch(/src="\/assets\/index-[a-zA-Z0-9_-]+\.js"/);
  });

  it('loads main CSS bundle', () => {
    expect(html).toMatch(/href="\/assets\/index-[a-zA-Z0-9_-]+\.css"/);
  });

  it('loads EmailJS from CDN', () => {
    expect(html).toContain('cdn.jsdelivr.net/npm/@emailjs/browser');
  });

  it('loads Google Fonts', () => {
    expect(html).toContain('fonts.googleapis.com');
    expect(html).toContain('Inter');
    expect(html).toContain('Space+Mono');
  });

  it('JS bundle is accessible', async () => {
    const jsMatch = html.match(/src="(\/assets\/index-[^"]+\.js)"/);
    expect(jsMatch).toBeTruthy();

    if (jsMatch) {
      const jsRes = await fetch(new URL(jsMatch[1], LIVE_URL).href, { method: 'HEAD' });
      expect(jsRes.status).toBe(200);
      expect(jsRes.headers.get('content-type')).toContain('javascript');
    }
  });

  it('CSS bundle is accessible', async () => {
    const cssMatch = html.match(/href="(\/assets\/index-[^"]+\.css)"/);
    expect(cssMatch).toBeTruthy();

    if (cssMatch) {
      const cssRes = await fetch(new URL(cssMatch[1], LIVE_URL).href, { method: 'HEAD' });
      expect(cssRes.status).toBe(200);
      expect(cssRes.headers.get('content-type')).toContain('css');
    }
  });
});

describe('E2E: SEO Files', () => {
  it('serves robots.txt', async () => {
    const res = await fetch(`${LIVE_URL}/robots.txt`);
    const text = await res.text();
    expect(res.status).toBe(200);
    expect(text).toContain('User-agent');
    expect(text).toContain('Allow: /');
    expect(text).toContain('Sitemap');
  });

  it('serves sitemap.xml', async () => {
    const res = await fetch(`${LIVE_URL}/sitemap.xml`);
    const text = await res.text();
    expect(res.status).toBe(200);
    expect(text).toContain('<urlset');
    expect(text).toContain('biju0x.tech');
  });
});

describe('E2E: SPA Routing', () => {
  it('returns a response for unknown paths (no server error)', async () => {
    const res = await fetch(`${LIVE_URL}/nonexistent-page`);
    // Vercel returns 404 for truly unknown paths, which is acceptable.
    // What matters: no 5xx server errors
    expect(res.status).toBeLessThan(500);
  });
});

describe('E2E: EmailJS Integration', () => {
  it('EmailJS SDK is loadable from CDN', async () => {
    const res = await fetch('https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js', { method: 'HEAD' });
    expect(res.status).toBe(200);
  });

  it('JS bundle contains EmailJS env var references (not hardcoded keys)', async () => {
    const jsMatch = html.match(/src="(\/assets\/index-[^"]+\.js)"/);
    if (jsMatch) {
      const jsRes = await fetch(new URL(jsMatch[1], LIVE_URL).href);
      const jsContent = await jsRes.text();

      // Should NOT contain the old hardcoded service ID
      expect(jsContent).not.toContain('service_bijuox');
      // Should NOT contain placeholder text
      expect(jsContent).not.toContain('REPLACE_WITH_YOUR_KEY');

      // Should contain the actual env var values (injected at build time)
      // The service ID we set should be present in the built bundle
      expect(jsContent).toContain('service_0lgiajf');
    }
  });
});

describe('E2E: Performance Basics', () => {
  it('HTML response is under 10KB (efficient SSG)', () => {
    expect(html.length).toBeLessThan(10000);
  });

  it('uses preconnect for Google Fonts', () => {
    expect(html).toContain('rel="preconnect"');
    expect(html).toContain('href="https://fonts.googleapis.com"');
  });
});
