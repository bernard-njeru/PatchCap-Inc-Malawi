<script setup>
// Round sticker with text running around the edge and the Patch Cap symbol
// in the middle. Purely decorative.
import PatchCapLogo from './PatchCapLogo.vue'

defineProps({
  text: { type: String, required: true },
})

const id = `spin-${Math.random().toString(36).slice(2, 8)}`
</script>

<template>
  <span class="spin" aria-hidden="true">
    <svg class="spin__ring" viewBox="0 0 200 200">
      <defs>
        <path :id="id" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
      </defs>
      <text>
        <textPath :href="`#${id}`" textLength="470" lengthAdjust="spacing">{{ text }}</textPath>
      </text>
    </svg>
    <span class="spin__mark"><PatchCapLogo mark /></span>
  </span>
</template>

<style scoped>
.spin {
  --logo-mark: var(--spin-fg, var(--ink));
  --logo-accent: var(--spin-accent, var(--gold));
  position: relative;
  display: grid;
  place-items: center;
  width: var(--spin-size, 150px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--spin-bg, var(--paper));
  color: var(--spin-fg, var(--ink));
}

.spin__ring {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  animation: spin 24s linear infinite;
}

.spin__ring text {
  fill: currentColor;
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 500;
  text-transform: uppercase;
}

.spin__mark {
  display: block;
  height: 36%;
}
</style>
