<script setup lang="ts">
import { computed } from "vue";
import { SITE_DESCRIPTION, SITE_TITLE } from "../consts";
import ArticleContent from "./ArticleContent.vue";
import FormattedDate from "./FormattedDate.vue";
import Header from "./Header.vue";
import Home from "./Home.vue";
import { ogPath } from "./post-utils";
import type { PostCard, PostFrontmatter } from "./posts";

const props = defineProps<{
  path: string;
  siteUrl: string;
  post?: PostFrontmatter;
  posts: PostCard[];
  content: string;
  dev: boolean;
}>();

const title = computed(() => props.post?.title ?? SITE_TITLE);
const description = computed(() => props.post?.description ?? SITE_DESCRIPTION);
const canonical = computed(() => new URL(props.path, props.siteUrl).href);
const image = computed(() => new URL(ogPath(props.path), props.siteUrl).href);
</script>

<template>
  <html lang="ja">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width,initial-scale=1" />
      <link rel="icon" href="/favicon.ico" />
      <template v-if="dev">
        <link rel="stylesheet" href="/src/site.css" />
        <link
          v-for="name in ['Blog', 'Header', post ? 'ArticleContent' : 'Home']"
          :key="name"
          rel="stylesheet"
          :href="`/src/site/${name}.vue?vue&type=style&index=0&scoped=true&lang.css`"
        />
      </template>
      <link v-else rel="stylesheet" href="/site.css" />
      <link rel="sitemap" href="/sitemap-index.xml" />
      <link rel="alternate" type="application/rss+xml" :title="SITE_TITLE" href="/rss.xml" />
      <link rel="canonical" :href="canonical" />
      <title>{{ title }}</title>
      <meta name="description" :content="description" />
      <meta property="og:type" :content="post ? 'article' : 'website'" />
      <meta property="og:url" :content="canonical" />
      <meta property="og:title" :content="title" />
      <meta property="og:description" :content="description" />
      <meta property="og:image" :content="image" />
      <meta property="og:image:alt" :content="title" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" :content="title" />
      <meta name="twitter:description" :content="description" />
      <meta name="twitter:image" :content="image" />
      <meta name="twitter:image:alt" :content="title" />
    </head>
    <body>
      <Header />
      <main>
        <article v-if="post" class="article-prose">
          <div class="article-title">
            <h1>{{ title }}</h1>
            <div class="article-date">
              <FormattedDate :value="post.pubDate" />
              <div v-if="post.updatedDate" class="article-last-updated-on">
                Last updated on <FormattedDate :value="post.updatedDate" />
              </div>
            </div>
            <hr />
          </div>
          <ArticleContent :content="content" />
        </article>
        <Home v-else :posts="posts" />
      </main>
    </body>
  </html>
</template>

<style scoped>
main {
  width: 720px;
  max-width: calc(100% - 2em);
  margin: auto;
  padding: 3em 1em;
}

@media screen and (max-width: 720px) {
  main {
    padding: 1em;
  }
}

.article-prose {
  width: 720px;
  max-width: calc(100% - 2em);
  margin: 2rem auto;
  padding: 1em;
  color: inherit;
  font-size: 18px;
  line-height: 1.6;
}

.article-title {
  margin-bottom: 1em;
  padding: 1em 0;
  text-align: center;
  line-height: 1;
}

.article-title h1 {
  color: inherit;
  padding-bottom: 0.25em;
  font-size: 1.8rem;
  font-weight: 700;
  line-height: 1.15;
}

.article-date {
  margin-bottom: 1rem;
  color: rgb(var(--gray));
}

.article-last-updated-on {
  font-style: italic;
}
</style>
