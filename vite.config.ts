/// <reference types="vitest/config" />

import { Plugin, defineConfig } from 'vite';
import analog from '@analogjs/platform';

import { PAGES, buildRobots, buildSitemap } from './src/app/site';

/**
 * Analog builds the server bundle as a separate `ssr` environment but leaves `ngServerMode` false in
 * both, which strips Angular's server-only code paths. Set it correctly per environment.
 */
function ngServerModePerEnvironment(): Plugin {
  return {
    name: 'ng-server-mode-per-environment',
    configEnvironment(name, _config, env) {
      return env.command === 'build' && name === 'ssr' ? { define: { ngServerMode: 'true' } } : undefined;
    },
  };
}

/** Inlines the global stylesheet into the HTML, so the first paint does not wait for another request. */
function inlineGlobalCss(): Plugin {
  return {
    name: 'inline-global-css',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html;
      return html.replace(/<link rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/g, (tag, href: string) => {
        const asset = Object.values(ctx.bundle!).find(
          (chunk) => chunk.type === 'asset' && href.endsWith('/' + chunk.fileName),
        );
        return asset && asset.type === 'asset' ? `<style>${asset.source}</style>` : tag;
      });
    },
  };
}

/** Emits `sitemap.xml` and `robots.txt`, generated from the page list in src/app/site.ts. */
function seoFiles(): Plugin {
  return {
    name: 'seo-files',
    apply: 'build',
    generateBundle() {
      if (this.environment.name !== 'client') return;
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: buildSitemap() });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: buildRobots() });
    },
  };
}

export default defineConfig({
  // Not the default 5173, so it can run next to the BerryTrace landing.
  server: { port: 5180 },
  preview: { port: 4180 },
  build: { target: ['es2022'] },
  resolve: { mainFields: ['module'] },
  plugins: [
    analog({
      // Every page is pre-rendered to HTML at build time; there is no server in production.
      ssr: true,
      static: true,
      prerender: { routes: PAGES.map((page) => page.path.replace(/(.)\/$/, '$1')) },
    }),
    ngServerModePerEnvironment(),
    inlineGlobalCss(),
    seoFiles(),
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['src/test-setup.ts'],
    include: ['src/**/*.spec.ts'],
    reporters: ['default'],
  },
});
