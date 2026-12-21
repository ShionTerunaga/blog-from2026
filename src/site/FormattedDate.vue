<script setup lang="ts">
import { computed } from "vue";
import { postDate } from "./post-utils";

const props = defineProps<{ value: string }>();
const date = computed(() => postDate(props.value));
const label = computed(() => date.value.toLocaleDateString("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
}));
</script>

<template>
  <time :datetime="date.toISOString()">{{ label }}</time>
</template>
