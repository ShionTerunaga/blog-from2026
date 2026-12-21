import { generateFeedBodies, generateSiteMapBodies } from "@ox-content/napi";
import { access, mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { isUndefined } from "ts-utility-kit/is";
import vue from "@vitejs/plugin-vue";
import { createServer, type Plugin, type ViteDevServer } from "vite";
import { SITE_DESCRIPTION, SITE_TITLE } from "../consts";
import { ogPath, postDate } from "./post-utils";
import { readPosts, siteUrl } from "./posts";

type Posts = Awaited<ReturnType<typeof readPosts>>;

function rss(posts: Posts) {
  const { rssXml } = generateFeedBodies({
    enabled: true,
    siteUrl: siteUrl.href,
    siteName: SITE_TITLE,
    siteDescription: SITE_DESCRIPTION,
    homePageUrl: siteUrl.href,
    rssUrl: new URL("/rss.xml", siteUrl).href,
    atomUrl: "",
    jsonUrl: "",
    formats: ["rss"],
    limit: posts.length,
    language: "ja",
  }, posts.map(({ path, data }) => ({
    loc: new URL(path, siteUrl).href,
    title: data.title,
    description: data.description,
    date: postDate(data.pubDate).toISOString(),
  })));

  if (!rssXml) throw new Error("Ox Content could not generate the RSS feed.");
  return rssXml;
}

function sitemapIndex() {
  const sitemap = new URL("/sitemap.xml", siteUrl).href.replaceAll("&", "&amp;");
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${sitemap}</loc></sitemap>
</sitemapindex>
`;
}

async function devSitemap() {
  const posts = await readPosts();
  const pages = [{ loc: siteUrl.href, title: SITE_TITLE }, ...posts.map(({ path, data }) => ({
    loc: new URL(path, siteUrl).href,
    title: data.title,
  }))];
  return generateSiteMapBodies({
    enabled: true,
    siteUrl: siteUrl.href,
    sitemapLoc: new URL("/sitemap.xml", siteUrl).href,
    siteName: SITE_TITLE,
    robots: false,
    llms: false,
  }, pages).sitemapXml;
}

async function loadOgRenderer(server: ViteDevServer) {
  return await server.ssrLoadModule("/src/utils/og-image.ts") as typeof import("../utils/og-image");
}

export function staticAssets(outDir: string, build: boolean): Plugin {
  return {
    name: "blog-static-assets",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.method !== "GET" && req.method !== "HEAD") return next();
        const path = req.url?.split("?")[0];

        try {
          if (path === "/rss.xml") {
            res.setHeader("Content-Type", "application/rss+xml; charset=utf-8");
            res.end(rss(await readPosts()));
            return;
          }
          if (path === "/sitemap.xml" || path === "/sitemap-index.xml") {
            res.setHeader("Content-Type", "application/xml; charset=utf-8");
            res.end(path === "/sitemap.xml" ? await devSitemap() : sitemapIndex());
            return;
          }
          if (!path?.startsWith("/og/") || !path.endsWith(".png")) return next();

          const title = path === ogPath("/")
            ? SITE_TITLE
            : (await readPosts()).find((post) => ogPath(post.path) === path)?.data.title;
          if (isUndefined(title)) {
            res.statusCode = 404;
            res.end();
            return;
          }
          const { withOgImages } = await loadOgRenderer(server);
          const bytes = await withOgImages((render) => render(title));
          res.setHeader("Content-Type", "image/png");
          res.end(bytes);
        } catch (error) {
          next(error);
        }
      });
    },
    closeBundle: build ? {
      order: "post",
      sequential: true,
      async handler() {
        const posts = await readPosts();
        const pages = [{ path: "/", title: SITE_TITLE },
          ...posts.map(({ path, data }) => ({ path, title: data.title }))];
        await Promise.all(pages.map(({ path }) =>
          access(join(outDir, decodeURIComponent(path), "index.html")),
        ));
        const server = await createServer({
          configFile: false,
          plugins: [vue()],
          server: { middlewareMode: true, ws: false },
        });
        try {
          const { withOgImages } = await loadOgRenderer(server);
          await withOgImages(async (render) => {
            for (const { path, title } of pages) {
              const output = join(outDir, decodeURIComponent(ogPath(path)));
              await mkdir(dirname(output), { recursive: true });
              await writeFile(output, await render(title));
            }
          });
        } finally {
          await server.close();
        }

        await writeFile(join(outDir, "rss.xml"), rss(posts));

        await writeFile(join(outDir, "sitemap-index.xml"), sitemapIndex());
      },
    } : undefined,
  };
}
