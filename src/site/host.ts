import type { OxContentCustomHostModule } from "@ox-content/vite-plugin/custom-host";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";
import { SITE_DESCRIPTION, SITE_TITLE } from "../consts";
import Blog from "./Blog.vue";
import { readPosts, siteUrl } from "./posts";

export default {
  async routes() {
    const posts = await readPosts();
    const cards = posts.map(({ path, data }) => ({ url: path, title: data.title, frontmatter: data }));

    return [{ path: "/", title: SITE_TITLE, description: SITE_DESCRIPTION },
      ...posts.map(({ path, filename, data }) => ({
        path,
        inputPath: filename,
        title: data.title,
        description: data.description,
        frontmatter: data,
      })),
    ].map((route) => ({
      ...route,
      async render({ markdown, mode, root }) {
        const post = posts.find(({ path }) => path === route.path);
        const documentPath = post && resolve(root, post.filename);
        const content = documentPath
          ? (await markdown.render({ documentPath, source: await readFile(documentPath, "utf8") })).html
          : "";
        const app = createSSRApp(Blog, {
          path: route.path,
          siteUrl: siteUrl.href,
          post: post?.data,
          posts: cards,
          content,
          dev: mode === "serve",
        });
        const html = await renderToString(app);
        return { html: `<!doctype html>${html}` };
      },
    }));
  },
} satisfies OxContentCustomHostModule;
