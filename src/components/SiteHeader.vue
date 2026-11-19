<script setup>
// Two-row header: a slim contact bar, then the main navigation. The logo sits
// on a blue flag that hangs from the top edge across both rows. Navigation
// items match the group site (patchcap.net).
import { onBeforeUnmount, onMounted, ref } from 'vue'
import AppIcon from './AppIcon.vue'
import PatchCapLogo from './PatchCapLogo.vue'
import { contact, nav, primaryCta } from '../content/malawi'

const open = ref(false)
const scrolled = ref(false)

const onKey = (event) => {
  if (event.key === 'Escape') open.value = false
}
const onScroll = () => {
  scrolled.value = window.scrollY > 8
}

onMounted(() => {
  window.addEventListener('keydown', onKey)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header class="header" :class="{ 'is-open': open, 'is-scrolled': scrolled }">
    <div class="header__inner wrap">
      <a class="flag" href="./" aria-label="Patch Cap Malawi, home" @click="open = false">
        <span class="flag__mark"><PatchCapLogo mark /></span>
        <span class="flag__name">Patch Cap</span>
        <span class="flag__country">Malawi</span>
      </a>

      <a class="brand" href="./" aria-label="Patch Cap Malawi, home" @click="open = false">
        <PatchCapLogo />
      </a>

      <div class="header__rows">
        <div class="utility">
          <a :href="`mailto:${contact.supportEmail}`"><AppIcon name="mail" />{{ contact.supportEmail }}</a>
          <span class="utility__push"></span>
          <a :href="contact.phoneHref"><AppIcon name="phone" />{{ contact.phoneDisplay }}</a>
          <a :href="contact.mapUrl" target="_blank" rel="noopener"><AppIcon name="map-pin" />Lilongwe, Malawi</a>
        </div>

        <div class="main">
          <nav class="menu" aria-label="Primary">
            <a v-for="item in nav" :key="item.href" class="menu__item" :href="item.href">{{ item.label }}</a>
          </nav>
          <a class="btn btn--cta main__cta" :href="primaryCta.href">{{ primaryCta.label }}</a>

          <button
            class="toggle"
            type="button"
            :aria-expanded="open"
            aria-controls="mobile-menu"
            @click="open = !open"
          >
            <span class="sr-only">{{ open ? 'Close menu' : 'Open menu' }}</span>
            <span class="toggle__bars" aria-hidden="true"></span>
          </button>
        </div>
      </div>
    </div>

    <nav id="mobile-menu" class="panel" aria-label="Mobile" :hidden="!open">
      <a v-for="item in nav" :key="item.href" class="panel__item" :href="item.href" @click="open = false">
        {{ item.label }}
      </a>
      <div class="panel__actions">
        <a class="btn btn--cta" :href="primaryCta.href" @click="open = false">{{ primaryCta.label }}</a>
      </div>
      <div class="panel__contact">
        <a :href="contact.phoneHref"><AppIcon name="phone" />{{ contact.phoneDisplay }}</a>
        <a :href="`mailto:${contact.supportEmail}`"><AppIcon name="mail" />{{ contact.supportEmail }}</a>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--paper);
  transition: box-shadow 0.2s ease;
}

.header.is-scrolled {
  box-shadow: 0 6px 20px -12px rgba(11, 22, 38, 0.35);
}

.header__inner {
  position: relative;
  display: flex;
}

/* ---------- logo flag ---------- */
.flag {
  --logo-mark: #fff;
  --logo-accent: var(--gold);
  position: absolute;
  top: 0;
  left: var(--gutter);
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 92px;
  height: calc(var(--header-h) + 18px);
  padding-top: 14px;
  background: var(--blue);
  color: #fff;
  text-decoration: none;
  box-shadow: 0 8px 18px -10px rgba(38, 57, 201, 0.7);
}

/* Folded corner, as on a bookmark. */
.flag::after {
  content: '';
  position: absolute;
  top: 0;
  right: -10px;
  border-bottom: 10px solid var(--blue-deep);
  border-right: 10px solid transparent;
}

.flag__mark {
  display: block;
  height: 40px;
}

.flag__name {
  margin-top: 8px;
  font-family: var(--font-display);
  font-size: 0.86rem;
  font-weight: 800;
  line-height: 1;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.flag__country {
  margin-top: 5px;
  color: var(--gold);
  font-size: 0.6rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.brand {
  display: none;
}

.header__rows {
  flex: 1;
  min-width: 0;
  padding-left: 124px;
}

/* ---------- contact bar ---------- */
.utility {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  height: var(--utility-h);
  border-bottom: 1px solid var(--line);
  color: var(--muted);
  font-size: 0.78rem;
}

.utility a {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  text-decoration: none;
  white-space: nowrap;
}

.utility a:hover {
  color: var(--blue);
}

.utility .app-icon {
  width: 14px;
  height: 14px;
  color: var(--blue);
}

.utility__push {
  flex: 1;
}

/* ---------- main row ---------- */
.main {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.75rem;
  height: var(--nav-h);
}

.menu {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  margin-right: 0.75rem;
}

.menu__item {
  padding: 0.5rem 0.85rem;
  border-radius: var(--r-sm);
  color: var(--ink);
  font-size: 0.9rem;
  font-weight: 500;
  text-decoration: none;
  transition:
    color 0.2s,
    background-color 0.2s;
}

.menu__item:hover {
  background: var(--ground);
  color: var(--blue);
}

.main .btn {
  min-height: 40px;
  padding-inline: 1rem;
  font-size: 0.74rem;
}

/* ---------- small screens ---------- */
.toggle {
  display: none;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: var(--r-sm);
  background: var(--blue);
  cursor: pointer;
}

.toggle__bars,
.toggle__bars::before,
.toggle__bars::after {
  display: block;
  width: 20px;
  height: 2px;
  border-radius: 2px;
  background: #fff;
  transition:
    transform 0.2s ease,
    background-color 0.2s ease;
}

.toggle__bars {
  position: relative;
}

.toggle__bars::before,
.toggle__bars::after {
  content: '';
  position: absolute;
  left: 0;
}

.toggle__bars::before {
  top: -6px;
}

.toggle__bars::after {
  top: 6px;
}

.is-open .toggle__bars {
  background: transparent;
}

.is-open .toggle__bars::before {
  transform: translateY(6px) rotate(45deg);
}

.is-open .toggle__bars::after {
  transform: translateY(-6px) rotate(-45deg);
}

.panel {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  max-height: calc(100vh - var(--header-h));
  padding: 0.75rem var(--gutter) 1.75rem;
  overflow-y: auto;
  border-top: 1px solid var(--line);
  background: var(--paper);
  box-shadow: 0 16px 24px -12px rgba(11, 22, 38, 0.25);
}

.panel[hidden] {
  display: none;
}

.panel__item {
  padding: 0.9rem 0;
  border-bottom: 1px solid var(--line);
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 600;
  text-decoration: none;
}

.panel__actions {
  display: grid;
  gap: 0.6rem;
  margin-top: 1.25rem;
}

.panel__contact {
  display: grid;
  gap: 0.6rem;
  margin-top: 1.25rem;
  color: var(--muted);
  font-size: 0.92rem;
}

.panel__contact a {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
}

.panel__contact .app-icon {
  width: 16px;
  height: 16px;
  color: var(--blue);
}

@media (min-width: 961px) {
  .panel {
    display: none;
  }
}

@media (max-width: 960px) {
  .utility,
  .menu,
  .main .btn,
  .flag {
    display: none;
  }

  .brand {
    --logo-mark: var(--blue);
    --logo-word: var(--navy);
    display: flex;
    align-items: center;
    height: var(--nav-h);
    padding-block: 18px;
  }

  .header__rows {
    padding-left: 0;
  }

  .toggle {
    display: grid;
  }
}
</style>
