<script setup lang="ts">
defineProps<{ title: string; icon: string }>();
</script>

<template>
  <html lang="ja">
    <head>
      <meta charset="utf-8" />
    </head>
    <body>
      <header>TERUSI'S BLOG</header>
      <main><h1>{{ title }}</h1></main>
      <footer><img :src="icon" alt="" />てるし〜</footer>
    </body>
  </html>
</template>

<style>
* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  padding: 84px 92px 58px;
  color: #f5f6f7;
  background: radial-gradient(circle at 88% 0%, #87ceeb33, transparent 38%),
    linear-gradient(135deg, #17191d, #292d34);
  font: 700 30px "Noto Sans JP", sans-serif;
}
header, footer { display: flex; align-items: center; }
header { height: 24px; color: #aeb4be; font-size: 22px; letter-spacing: 3px; }
header::before {
  content: ""; width: 62px; height: 7px; margin-right: 18px;
  border-radius: 4px; background: #87ceeb;
}
main { height: 325px; display: flex; align-items: center; }
h1 {
  margin: 0; font-size: 68px; line-height: 1.32; letter-spacing: -1px;
  overflow: hidden; overflow-wrap: anywhere;
  display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3;
}
footer { border-top: 1px solid #ffffff1f; padding-top: 28px; gap: 24px; }
img { width: 92px; height: 92px; border: 4px solid #87ceeb; border-radius: 50%; object-fit: cover; }
</style>
