import { existsSync, readFileSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { defineConfig, type RsbuildPlugin } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

const contentMarker = '<!--app-content-->';

type ServerEntry = typeof import('./src/entry.server');

function renderPage(template: string, entry: ServerEntry) {
  if (!template.includes(contentMarker)) {
    throw new Error('Missing React content marker in the HTML template');
  }

  return template.replace(contentMarker, () => entry.render());
}

const prerender: RsbuildPlugin = {
  name: 'prerender',
  setup(api) {
    api.onAfterBuild(async ({ environments }) => {
      const htmlPath = join(environments.web.distPath, 'index.html');
      const bundlePath = join(environments.node.distPath, 'index.cjs');
      const template = await readFile(htmlPath, 'utf8');
      const require = createRequire(import.meta.url);
      const entry = require(bundlePath) as ServerEntry;
      await writeFile(htmlPath, renderPage(template, entry));
    });
  },
};

const faviconManifest = new URL('./public/favicons/index.json', import.meta.url);
const faviconHosts = existsSync(faviconManifest) ? readFileSync(faviconManifest, 'utf8') : '[]';

export default defineConfig({
  source: { define: { __FAVICON_HOSTS__: faviconHosts } },
  plugins: [pluginReact(), prerender],
  environments: {
    web: {
      source: { entry: { index: './src/entry.client.tsx' } },
      html: { template: './index.html' },
      output: {
        target: 'web',
        assetPrefix: './',
        distPath: { root: 'dist/client' },
      },
    },
    node: {
      source: { entry: { index: './src/entry.server.tsx' } },
      output: {
        target: 'node',
        module: false,
        autoExternal: true,
        distPath: { root: 'dist/server' },
        filename: { js: '[name].cjs' },
      },
    },
  },
  server: {
    setup({ action, server }) {
      if (action !== 'dev') return;

      const { web, node } = server.environments;
      server.middlewares.use(async (request, response, next) => {
        const pathname = request.url?.split('?')[0];
        if (
          (request.method !== 'GET' && request.method !== 'HEAD') ||
          (pathname !== '/' && pathname !== '/index.html')
        ) {
          next();
          return;
        }

        try {
          const [template, entry] = await Promise.all([
            web.getTransformedHtml('index'),
            node.loadBundle<ServerEntry>('index'),
          ]);
          response.setHeader('Content-Type', 'text/html; charset=utf-8');
          response.end(renderPage(template, entry));
        } catch (error) {
          next(error);
        }
      });
    },
  },
});
