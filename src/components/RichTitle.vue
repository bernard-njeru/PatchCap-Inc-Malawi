<script setup>
// Renders a heading whose accent words are wrapped in *asterisks*.
import { computed } from 'vue'

const props = defineProps({
  text: { type: String, required: true },
  as: { type: String, default: 'h2' },
})

const parts = computed(() =>
  props.text.split('*').map((value, index) => ({ value, accent: index % 2 === 1 })),
)
</script>

<template>
  <component :is="as">
    <template v-for="(part, index) in parts" :key="index">
      <span v-if="part.accent" class="accent">{{ part.value }}</span>
      <template v-else>{{ part.value }}</template>
    </template>
  </component>
</template>
