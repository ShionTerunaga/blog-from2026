<script setup lang="ts">
defineProps<{ content: string }>();
</script>

<template>
  <div class="article-content" v-html="content"></div>
</template>

<style scoped>
.article-content {
  --octc-syntax-background: #1e1e1e;
  --octc-syntax-foreground: #d4d4d4;
  --octc-syntax-token-keyword: #569cd6;
  --octc-syntax-token-function: #dcdcaa;
  --octc-syntax-token-string: #ce9178;
  --octc-syntax-token-comment: #6a9955;
  --octc-syntax-token-constant: #b5cea8;
}

.article-content :deep(pre) {
  background: #1e1e1e;
  color: #d4d4d4;
  margin: 1.25rem 0 2rem;
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
  overflow: auto;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, 'Roboto Mono', 'Courier New', monospace;
  font-size: 0.95rem;
  line-height: 1.7;
}

.article-content :deep(pre > code) {
  all: unset;
}

.article-content :deep(pre code) {
  background: transparent;
  color: inherit;
  padding: 0;
  border: none;
  border-radius: 0;
  font-size: inherit;
}

.article-content :deep(:not(pre) > code) {
  display: inline-block;
  padding: 0.18em 0.55em;
  margin: 0 0.2em;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.08);
  color: #ffd98e;
  font-size: 0.9em;
  line-height: 1.4;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, 'Roboto Mono', 'Courier New', monospace;
}

.article-content :deep(:is(h1, h2, h3, h4, h5, h6)) {
  color: inherit;
  padding-bottom: 0.25em;
}

.article-content :deep(h1) {
  font-size: 1.8rem;
  font-weight: 700;
  margin: 0 0 0.5rem 0;
  line-height: 1.15;
}

.article-content :deep(h2) {
  font-size: 1.4rem;
  font-weight: 700;
  margin: 2.5rem 0 1rem 0;
  padding-bottom: 0.4rem;
  border-bottom: 1px solid rgba(229, 233, 240, 0.28);
  line-height: 1.2;
}

.article-content :deep(h3) {
  font-size: 1.25rem;
  font-weight: 700;
  margin: 2rem 0 0.75rem 0;
  line-height: 1.25;
}

.article-content :deep(h4) {
  font-size: 1.125rem;
  font-weight: 700;
}

.article-content :deep(h5) {
  font-size: 1rem;
  font-weight: 700;
}

.article-content :deep(h6) {
  font-size: 0.95rem;
  font-weight: 700;
}

.article-content :deep(blockquote) {
  border-left: 4px solid rgba(229, 233, 240, 0.6);
  margin: 1.5em 0;
  padding-left: 16px;
  color: inherit;
  font-size: 1em;
}

.article-content :deep(.ox-container) {
  margin: 1.75rem 0;
  padding: 1rem 1.1rem;
  border: 1px solid rgba(94, 174, 255, 0.52);
  border-radius: 10px;
  background: rgba(38, 112, 180, 0.14);
}

.article-content :deep(.ox-container--info) {
  --box-icon: url("lucide-static/icons/info.svg");
  --box-icon-color: #5eaeff;
}

.article-content :deep(.ox-container--warning) {
  --box-icon: url("lucide-static/icons/triangle-alert.svg");
  --box-icon-color: #f5be4b;
  border-color: rgba(245, 190, 75, 0.56);
  background: rgba(158, 109, 15, 0.16);
}

.article-content :deep(.ox-container--alert),
.article-content :deep(.ox-container--danger) {
  --box-icon: url("lucide-static/icons/circle-alert.svg");
  --box-icon-color: #f46670;
  border-color: rgba(244, 102, 112, 0.56);
  background: rgba(164, 46, 58, 0.16);
}

.article-content :deep(.ox-container-title) {
  display: flex;
  align-items: center;
  gap: 0.4em;
  margin: 0 0 0.45rem;
  font-size: 0.9rem;
  font-weight: 700;
}

.article-content :deep(:is(.ox-container--info, .ox-container--warning, .ox-container--alert, .ox-container--danger) > .ox-container-title::before) {
  content: "";
  flex: none;
  width: 1.2em;
  height: 1.2em;
  background-color: var(--box-icon-color);
  mask: var(--box-icon) center / contain no-repeat;
}

.article-content :deep(.ox-container > :last-child) {
  margin-bottom: 0;
}

.article-content :deep(:is(.ox-ogp-card, .ox-ogp-simple)) {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1rem 0;
  padding: 0.75rem;
  border: 1px solid rgba(var(--gray), 0.28);
  border-radius: 12px;
  background: rgba(var(--gray-light), 0.08);
  color: inherit;
  text-decoration: none;
}

.article-content :deep(:is(.ox-ogp-card, .ox-ogp-simple):hover) {
  box-shadow: var(--box-shadow);
  color: inherit;
}

.article-content :deep(.ox-ogp-content) {
  flex: 1;
  min-width: 0;
}

.article-content :deep(.ox-ogp-title) {
  font-size: 0.95rem;
  font-weight: 700;
}

.article-content :deep(.ox-ogp-description),
.article-content :deep(.ox-ogp-domain) {
  font-size: 0.78rem;
}

.article-content :deep(.ox-ogp-image) {
  width: 112px;
  height: 72px;
  object-fit: cover;
}

.article-content :deep(.ox-ogp-favicon) {
  width: 16px;
  height: 16px;
  margin-right: 0.4rem;
  vertical-align: middle;
}

.article-content :deep(.ox-ogp-simple > svg) {
  width: 20px;
  height: 20px;
  flex: none;
}
</style>
