<script setup>
import { intro } from '../content/malawi'
</script>

<template>
  <section id="services" class="section section--paper intro">
    <div class="wrap">
      <div v-reveal class="head">
        <div>
          <span class="tag">Our services</span>
          <h2 class="h2">
            <span v-for="line in intro.titleLines" :key="line" class="intro__line">{{ line }}</span>
          </h2>
        </div>
        <p class="soft">{{ intro.text }}</p>
      </div>

      <ul class="cards">
        <li v-for="card in intro.cards" :key="card.number" v-reveal>
          <a class="svc-card" :href="card.href">
            <span class="svc-card__media">
              <img :src="card.image.src" :alt="card.image.alt" loading="lazy" decoding="async" />
              <span class="svc-card__number">{{ card.number }}</span>
            </span>
            <span class="svc-card__body">
              <span class="tag">{{ card.tag }}</span>
              <strong class="svc-card__title">{{ card.title }}</strong>
              <span class="svc-card__text">{{ card.text }}</span>
              <span class="more">
                How it works
                <svg class="ico ico--follow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
            </span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.intro__line {
  display: block;
}

/* Second line set back, so the pair reads as statement and answer. */
.intro__line + .intro__line {
  color: var(--grey);
}

.cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
  margin-top: clamp(2.5rem, 5vw, 3.5rem);
}

.cards li {
  display: flex;
}

/* ---------- service card: photo on top, words below ---------- */
.svc-card {
  display: flex;
  flex: 1;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--r-lg);
  background: var(--paper);
  text-decoration: none;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.svc-card:hover {
  border-color: transparent;
  box-shadow: 0 24px 48px -28px rgba(11, 19, 32, 0.45);
}

.svc-card__media {
  position: relative;
  display: block;
  overflow: hidden;
  aspect-ratio: 16 / 9;
}

.svc-card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.svc-card:hover .svc-card__media img {
  transform: scale(1.04);
}

/* Service number on a solid tab in the photo's corner. */
.svc-card__number {
  position: absolute;
  left: 0;
  bottom: 0;
  padding: 0.55rem 1rem;
  border-top-right-radius: var(--r-sm);
  background: var(--blue);
  color: #fff;
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 700;
}

.svc-card__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  padding: clamp(1.4rem, 2.6vw, 2rem);
}

.svc-card__title {
  margin-top: 1rem;
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 2.4vw, 2rem);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.03em;
}

.svc-card__text {
  max-width: 30rem;
  margin-top: 0.75rem;
  color: var(--muted);
  line-height: 1.55;
}

.svc-card .more {
  margin-top: auto;
  padding-top: 1.5rem;
}

@media (max-width: 860px) {
  .cards {
    grid-template-columns: 1fr;
  }
}
</style>
