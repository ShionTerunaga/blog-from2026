import type { OxContentCustomHostModule } from "@ox-content/vite-plugin/custom-host";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";
import { SITE_DESCRIPTION, SITE_TITLE } from "../consts";
import Blog from "./Blog.vue";
import blogCss from "/src/site/Blog.vue?vue&type=style&index=0&inline&lang.css";
import headerCss from "/src/site/Header.vue?vue&type=style&index=0&inline&lang.css";
import homeCss from "/src/site/Home.vue?vue&type=style&index=0&inline&lang.css";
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
          stylesheet: mode === "serve" ? "/src/site.css" : "/site.css",
        });
        const html = await renderToString(app);
        const css = [blogCss, headerCss, homeCss].join("\n");
        return { html: `<!doctype html>\n${html.replace("</head>", () => `<style>${css}</style></head>`)}` };
      },
    }));
  },
} satisfies OxContentCustomHostModule;
