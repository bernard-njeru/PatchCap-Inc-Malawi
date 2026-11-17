<script setup>
import AppIcon from './AppIcon.vue'
import { hero } from '../content/malawi'
import port2000 from '../assets/images/hero-port-wide-2000.webp'
import port1000 from '../assets/images/hero-port-wide-1000.webp'
import truck from '../assets/images/procurement-truck-1100.webp'
</script>

<template>
  <section id="top" class="hero">
    <!-- One full-bleed photo; a light fade on the left carries the text. -->
    <img
      class="hero__photo"
      :src="port2000"
      :srcset="`${port1000} 1000w, ${port2000} 2000w`"
      sizes="100vw"
      width="2000"
      height="1493"
      alt=""
      fetchpriority="high"
    />

    <div class="wrap hero__inner">
      <div class="hero__copy">
        <h1>
          <span class="hero__accent">{{ hero.titleAccent }}</span> {{ hero.title }}
        </h1>
        <p class="hero__lede">{{ hero.lede }}</p>
        <div class="hero__cta">
          <a class="btn btn--accent" :href="hero.primaryCta.href">
            {{ hero.primaryCta.label }}
            <svg class="ico" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      <div class="hero__base">
        <div class="panel">
          <div class="panel__head">
            <span class="panel__mark"><AppIcon name="globe" /></span>
            <div>
              <strong>{{ hero.panel.title }}</strong>
              <span>{{ hero.panel.subtitle }}</span>
            </div>
          </div>
          <ul class="panel__facts">
            <li v-for="fact in hero.panel.facts" :key="fact.title">
              <AppIcon :name="fact.icon" />
              <strong>{{ fact.title }}</strong>
              <span>{{ fact.text }}</span>
            </li>
          </ul>
        </div>

        <a class="stat" :href="hero.card.href">
          <span class="stat__text">
            <strong>{{ hero.card.value }}</strong>
            <span>{{ hero.card.label }}</span>
          </span>
          <img class="stat__thumb" :src="truck" width="1100" height="733" alt="" loading="lazy" />
          <span class="stat__go" aria-hidden="true">
            <svg class="ico" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
/*
  The navbar and this section together fill exactly one screen. Sizes scale
  with the window height (vh) so everything fits; on very short windows the
  section grows rather than clipping.
*/
.hero {
  --avail: calc(100vh - var(--header-h));
  position: relative;
  display: flex;
  min-height: var(--avail);
  overflow: hidden;
  background: #cfdbe6;
}

@supports (height: 100svh) {
  .hero {
    --avail: calc(100svh - var(--header-h));
  }
}

/* The ship sits right of centre; the cranes on the left fade under the text. */
.hero__photo {
  position: absolute;
  top: 0;
  left: 8%;
  width: 116%;
  max-width: none;
  height: 100%;
  object-fit: cover;
  object-position: 50% 62%;
}

.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    linear-gradient(
      90deg,
      var(--ground) 0%,
      rgba(244, 244, 244, 0.94) 26%,
      rgba(244, 244, 244, 0.6) 44%,
      rgba(244, 244, 244, 0) 62%
    ),
    linear-gradient(0deg, rgba(11, 19, 32, 0.35) 0%, rgba(11, 19, 32, 0) 28%);
}

.hero__inner {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  padding-block: clamp(1.5rem, 5vh, 4rem) clamp(1.25rem, 4vh, 2.5rem);
}

/* ---------- copy ---------- */
.hero__copy {
  max-width: 50rem;
  margin-block: auto;
  padding-bottom: clamp(1.25rem, 3vh, 2.5rem);
}

/* Sets as: Cross-border procurement / and trade receivables / solutions */
h1 {
  max-width: 12.4em;
  font-size: clamp(2.5rem, min(4.7vw, 8vh), 4.25rem);
  font-weight: 750;
  line-height: 1.02;
  letter-spacing: -0.032em;
  text-wrap: wrap;
}

.hero__accent {
  color: var(--blue);
}

.hero__lede {
  max-width: 30rem;
  margin-top: clamp(0.9rem, 2.6vh, 1.6rem);
  color: #2b3442;
  font-size: clamp(1rem, min(1.4vw, 2.5vh), 1.2rem);
  line-height: 1.55;
}

.hero__cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.5rem;
  margin-top: clamp(1.1rem, 3.4vh, 2.25rem);
}

/* ---------- bottom row ---------- */
.hero__base {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
}

.panel {
  width: min(640px, 58%);
  padding: clamp(1rem, 2.4vh, 1.5rem) clamp(1.1rem, 2vw, 1.75rem);
  border-radius: var(--r-md);
  background: rgba(11, 19, 32, 0.9);
  color: var(--on-ink);
  backdrop-filter: blur(8px);
}

.panel__head {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding-bottom: clamp(0.75rem, 1.8vh, 1.1rem);
  border-bottom: 1px solid var(--line-on-ink);
}

.panel__mark {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--blue);
  font-size: 1.05rem;
}

.panel__head strong {
  display: block;
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.01em;
}

.panel__head span {
  font-size: 0.85rem;
  opacity: 0.7;
}

.panel__facts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-top: clamp(0.75rem, 1.8vh, 1.1rem);
}

.panel__facts li {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding-right: 1rem;
}

.panel__facts li + li {
  padding-left: 1.1rem;
  border-left: 1px solid var(--line-on-ink);
}

.panel__facts .app-icon {
  margin-bottom: 0.4rem;
  color: var(--gold);
  font-size: 1.1rem;
}

.panel__facts strong {
  font-size: 0.95rem;
  font-weight: 600;
}

.panel__facts span {
  font-size: 0.82rem;
  line-height: 1.35;
  opacity: 0.68;
}

/* White card with a photo and an accent arrow block. */
.stat {
  display: flex;
  align-items: stretch;
  overflow: hidden;
  border-radius: var(--r-md);
  background: var(--paper);
  box-shadow: 0 20px 40px -24px rgba(11, 19, 32, 0.6);
  text-decoration: none;
}

.stat__text {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 1rem 1.25rem;
}

.stat__text strong {
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 5vh, 3rem);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.04em;
}

.stat__text span {
  margin-top: 0.35rem;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.stat__thumb {
  width: clamp(120px, 12vw, 170px);
  margin: 0.6rem 0.6rem 0.6rem 0;
  border-radius: var(--r-sm);
  object-fit: cover;
}

.stat__go {
  display: grid;
  place-items: center;
  width: 64px;
  background: var(--blue);
  color: #fff;
  font-size: 1.3rem;
  transition: background-color 0.2s ease;
}

.stat:hover .stat__go {
  background: var(--blue-deep);
}

.stat:hover .ico {
  transform: translateX(3px);
}

/* Short desktop windows: the facts row goes first, the panel title stays. */
@media (min-width: 901px) and (max-height: 760px) {
  .panel__facts {
    display: none;
  }

  .panel__head {
    padding-bottom: 0;
    border-bottom: 0;
  }
}

/* ---------- stacked layout ---------- */
@media (max-width: 1100px) {
  .stat__thumb {
    display: none;
  }
}

@media (max-width: 900px) {
  .hero__photo {
    left: 0;
    width: 100%;
    object-position: 46% 70%;
  }

  .hero::before {
    background: linear-gradient(
      180deg,
      var(--ground) 0%,
      rgba(244, 244, 244, 0.95) 40%,
      rgba(244, 244, 244, 0.4) 58%,
      rgba(244, 244, 244, 0) 72%
    );
  }

  .hero__copy {
    margin-block: 0 auto;
  }

  h1 {
    font-size: clamp(2.3rem, min(9vw, 6.6vh), 3.75rem);
  }

  .panel {
    display: none;
  }

  .hero__base {
    justify-content: flex-start;
  }
}
</style>
