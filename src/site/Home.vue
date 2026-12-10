<script setup lang="ts">
import type { PostCard } from "./posts";

defineProps<{ posts: PostCard[] }>();
</script>

<template>
  <div class="home-intro">
    <div class="home-avatar" aria-hidden="true">
      <img src="https://avatars.githubusercontent.com/u/69517378" alt="" width="96" height="96" />
    </div>
    <div class="home-bio">
      <p class="home-bio-text">てるし〜です。webアプリ開発をメインにしています。<br />好きな食べ物は焼きとんです。</p>
    </div>
  </div>
  <ul class="posts-grid">
    <li v-for="{ title, url, frontmatter } in posts" :key="url" class="posts-list-item">
      <a class="post-card" :href="url">
        <div class="post-card-glyph" aria-hidden="true">{{ frontmatter.heroImage ?? "📝" }}</div>
        <div class="post-card-title">{{ title }}</div>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.home-intro {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  max-width: 720px;
  margin: 2.5rem auto;
  padding: 1rem;
}

.home-avatar {
  width: 96px;
  height: 96px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  overflow: hidden;
  background: linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02));
}

.home-bio {
  text-align: center;
}

.home-bio-text {
  margin: 0;
  font-size: 0.95rem;
  color: inherit;
}

.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 16px;
  list-style: none;
  margin: 0;
  padding: 0;
  align-items: start;
}

.posts-list-item {
  display: flex;
  justify-content: center;
}

.post-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  padding: 12px;
  width: 160px;
  min-height: 140px;
  border-radius: 12px;
  text-decoration: none;
  color: inherit;
  background: linear-gradient(180deg, rgba(var(--gray-light),0.04), rgba(255,255,255,0.02));
  border: 1px solid rgba(255,255,255,0.04);
  transition: transform 160ms ease, box-shadow 160ms ease;
}

.post-card:hover {
  box-shadow: 0 0 15px 4px skyBlue;
  transform: none;
}

.post-card-glyph {
  margin-top: 20px;
  font-size: 38px;
  line-height: 1;
  align-self: center;
}

.post-card-title {
  font-size: 14px;
  font-weight: 700;
  text-align: center;
}
</style>
