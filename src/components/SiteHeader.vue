<script setup>
// Navbar styled after the group site (patchcap.net): white-smoke bar with a
// soft shadow, black logo, grey links and a 1px outlined button.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import PatchCapLogo from './PatchCapLogo.vue'
import { nav, navCta } from '../content/malawi'

const open = ref(false)

const onKey = (event) => {
  if (event.key === 'Escape') open.value = false
}

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <header class="navbar" :class="{ 'is-open': open }">
    <div class="navbar__container">
      <a class="navbar__brand" href="#top" aria-label="Patch Cap Malawi, back to top" @click="open = false">
        <span class="navbar__logo"><PatchCapLogo /></span>
      </a>

      <nav class="navbar__menu" aria-label="Primary">
        <a v-for="item in nav" :key="item.href" class="navbar__item" :href="item.href">{{ item.label }}</a>
        <a class="navbar__cta" :href="navCta.href">{{ navCta.label }}</a>
      </nav>

      <button
        class="navbar__toggle"
        type="button"
        :aria-expanded="open"
        aria-controls="mobile-menu"
        @click="open = !open"
      >
        <span class="sr-only">{{ open ? 'Close menu' : 'Open menu' }}</span>
        <span class="navbar__bars" aria-hidden="true"></span>
      </button>
    </div>

    <nav id="mobile-menu" class="navbar__panel" aria-label="Mobile" :hidden="!open">
      <a v-for="item in nav" :key="item.href" class="navbar__item" :href="item.href" @click="open = false">
        {{ item.label }}
      </a>
      <a class="navbar__cta" :href="navCta.href" @click="open = false">{{ navCta.label }}</a>
    </nav>
  </header>
</template>

<style scoped>
.navbar {
  --logo-mark: #000;
  --logo-accent: #000;
  --logo-word: #000;
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--ground);
  box-shadow: 1px 1px 5px 0 rgba(0, 0, 0, 0.15);
  font-family: var(--font-body);
}

.navbar__container {
  display: flex;
  align-items: center;
  /* Same measure as patchcap.net: a 1000px bar centred in the window. */
  max-width: 1000px;
  height: var(--header-h);
  margin-inline: auto;
  padding-inline: 10px;
}

/* Below that width, fall back to the page gutter so nothing touches the edge. */
@media (max-width: 1060px) {
  .navbar__container {
    padding-inline: var(--gutter);
  }
}

.navbar__brand {
  display: inline-flex;
  align-items: center;
  padding-block: 10px;
  text-decoration: none;
}

.navbar__logo {
  display: block;
  height: 40px;
}

.navbar__menu {
  display: flex;
  align-items: stretch;
  gap: 20px;
  margin-left: auto;
}

.navbar__item,
.navbar__cta {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 7px;
  color: var(--grey);
  font-size: 1rem;
  line-height: 1.25;
  text-decoration: none;
  white-space: nowrap;
}

.navbar__item {
  padding: 8px 15px;
  border: 1px solid transparent;
  transition: background-color 0.2s;
}

.navbar__item:hover {
  border-color: #fff;
  background: #fff;
}

.navbar__cta {
  padding: 8px 20px;
  border: 1px solid var(--grey);
  transition:
    color 0.2s,
    background-color 0.2s;
}

.navbar__cta:hover {
  background: var(--grey);
  color: var(--ground);
}

/* ---------- small screens ---------- */
.navbar__toggle {
  display: none;
  place-items: center;
  width: 44px;
  height: 44px;
  margin-left: auto;
  margin-right: -0.5rem;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: transparent;
  cursor: pointer;
}

.navbar__bars,
.navbar__bars::before,
.navbar__bars::after {
  display: block;
  width: 22px;
  height: 2px;
  border-radius: 2px;
  background: #000;
  transition:
    transform 0.2s ease,
    background-color 0.2s ease;
}

.navbar__bars {
  position: relative;
}

.navbar__bars::before,
.navbar__bars::after {
  content: '';
  position: absolute;
  left: 0;
}

.navbar__bars::before {
  top: -7px;
}

.navbar__bars::after {
  top: 7px;
}

.is-open .navbar__bars {
  background: transparent;
}

.is-open .navbar__bars::before {
  transform: translateY(7px) rotate(45deg);
}

.is-open .navbar__bars::after {
  transform: translateY(-7px) rotate(-45deg);
}

/* Overlays the page instead of pushing it down, so anchor jumps land correctly. */
.navbar__panel {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: calc(100vh - var(--header-h));
  padding: 24px var(--gutter) 32px;
  overflow-y: auto;
  background: var(--ground);
  box-shadow: 0 12px 20px -8px rgba(0, 0, 0, 0.2);
}

.navbar__panel[hidden] {
  display: none;
}

.navbar__panel .navbar__item {
  justify-content: flex-start;
  padding: 12px 15px;
  font-size: 1.05rem;
}

.navbar__panel .navbar__cta {
  margin: 10px 0 0;
  padding: 13px 20px;
  font-size: 1.05rem;
}

@media (min-width: 901px) {
  .navbar__panel {
    display: none;
  }
}

@media (max-width: 900px) {
  .navbar__menu {
    display: none;
  }

  .navbar__toggle {
    display: grid;
  }
}

@media (max-width: 480px) {
  .navbar__logo {
    height: 32px;
  }
}
</style>
