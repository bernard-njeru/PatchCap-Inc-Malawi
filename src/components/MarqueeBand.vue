<script setup>
// Scrolling band of the goods categories named in the brochure.
// The second copy only exists to make the loop seamless.
import { marquee } from '../content/malawi'
</script>

<template>
  <div class="marquee">
    <p class="sr-only">Procurement requirements may include: {{ marquee.join(', ') }}.</p>
    <div class="marquee__track" aria-hidden="true">
      <ul v-for="copy in 2" :key="copy" class="marquee__group">
        <li v-for="item in marquee" :key="item">
          {{ item }}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"
              stroke="currentColor"
              stroke-width="2.6"
              stroke-linecap="round"
            />
          </svg>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.marquee {
  overflow: hidden;
  padding-block: 1.35rem;
  background: var(--ink);
  color: var(--on-ink);
}

.marquee__track {
  display: flex;
  width: max-content;
  animation: slide 46s linear infinite;
}

.marquee:hover .marquee__track {
  animation-play-state: paused;
}

.marquee__group {
  display: flex;
  flex: none;
}

.marquee__group li {
  display: flex;
  align-items: center;
  gap: 2.25rem;
  padding-right: 2.25rem;
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 2.2vw, 1.75rem);
  font-weight: 400;
  letter-spacing: -0.01em;
  white-space: nowrap;
}

.marquee__group svg {
  flex: none;
  width: 1.1em;
  height: 1.1em;
  color: var(--gold);
}

@keyframes slide {
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee__group + .marquee__group {
    display: none;
  }

  .marquee__track {
    width: auto;
  }

  .marquee__group {
    flex-wrap: wrap;
    row-gap: 0.75rem;
    padding-inline: var(--gutter);
  }
}
</style>
