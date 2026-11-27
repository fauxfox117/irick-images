import { defineConfig } from "vite";
import { basename, dirname, resolve } from "path";
import { readdirSync } from "fs";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const pagesDir = resolve(__dirname, "pages");
const pageFiles = readdirSync(pagesDir).filter((file) =>
  file.endsWith(".html"),
);

const pageRoutes = new Map(
  pageFiles.map((file) => [`/${basename(file, ".html")}`, `/pages/${file}`]),
);

const pageAliases = new Map([["/admin", "/admin-login"]]);

function resolvePageRoute(url) {
  const normalizedUrl = (url?.split("?")[0] || "").replace(/\/$/, "");
  const route = pageAliases.get(normalizedUrl) || normalizedUrl;

  return pageRoutes.get(route) || null;
}

function mpaRewritePlugin() {
  return {
    name: "mpa-rewrite",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const pageRoute = resolvePageRoute(req.url);
        if (pageRoute) {
          req.url = pageRoute;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [mpaRewritePlugin()],
  appType: "mpa",
  optimizeDeps: {
    include: ["three", "gsap", "gsap/SplitText"],
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        ...Object.fromEntries(
          pageFiles.map((file) => [
            basename(file, ".html"),
            resolve(pagesDir, file),
          ]),
        ),
      },
    },
    assetsInclude: [
      "**/*.webp",
      "**/*.jpeg",
      "**/*.jpg",
      "**/*.png",
      "**/*.svg",
      "**/*.gif",
    ],
    copyPublicDir: true,
  },
});
