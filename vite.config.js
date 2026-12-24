import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __dirname = dirname(fileURLToPath(import.meta.url));

function cleanMultiPageRoutes() {
  const rewriteMiddleware = (req, _res, next) => {
    if (!req.url) return next();
    const [pathname, search = ''] = req.url.split('?');
    const qs = search ? `?${search}` : '';

    if (pathname === '/services' || pathname === '/services/' || pathname === '/services.html') {
      req.url = `/services/index.html${qs}`;
    } else if (
      pathname === '/contact' ||
      pathname === '/contact/' ||
      pathname === '/contact.html'
    ) {
      req.url = `/contact/index.html${qs}`;
    }
    next();
  };

  return {
    name: 'knight-clean-mpa-routes',
    configureServer(server) {
      server.middlewares.use(rewriteMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewriteMiddleware);
    },
  };
}

export default defineConfig({
  plugins: [cleanMultiPageRoutes()],
  build: {
    target: ['es2018', 'chrome70', 'firefox68', 'safari13.1', 'edge79'],
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        services: resolve(__dirname, 'services/index.html'),
        contact: resolve(__dirname, 'contact/index.html'),
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 1726,
    strictPort: true,
    hmr: false,
    allowedHosts: ['knight.cyberpunk.co.in'],
  },
  preview: {
    host: '0.0.0.0',
    port: 1726,
    strictPort: true,
    allowedHosts: ['knight.cyberpunk.co.in'],
  },
});
