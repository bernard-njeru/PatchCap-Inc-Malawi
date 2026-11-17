<script setup>
// Maintenance mode: only the navbar and a notice are shown.
// The full landing page is unchanged in src/components. To bring it back,
// restore the section imports and the <main> content below (see git history).
import SiteHeader from './components/SiteHeader.vue'
</script>

<template>
  <SiteHeader />
  <main id="main" class="maintenance">
    <h1>Website maintenance is ongoing</h1>
  </main>
</template>

<style scoped>
.maintenance {
  display: grid;
  place-items: center;
  min-height: calc(100vh - var(--header-h));
  padding: 2rem var(--gutter);
  text-align: center;
}

@supports (height: 100svh) {
  .maintenance {
    min-height: calc(100svh - var(--header-h));
  }
}

h1 {
  max-width: 16ch;
  font-size: clamp(2rem, 5vw, 3.5rem);
}
</style>
