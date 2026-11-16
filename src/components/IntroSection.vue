<script setup>
import { intro } from '../content/malawi'
</script>

<template>
  <section id="services" class="section intro">
    <div class="wrap">
      <div class="intro__head">
        <h2 v-reveal class="h2">
          <span v-for="line in intro.titleLines" :key="line">{{ line }}</span>
        </h2>
        <p v-reveal class="intro__text">{{ intro.text }}</p>
      </div>

      <ul class="cards">
        <li v-for="card in intro.cards" :key="card.number" v-reveal>
          <a class="scard" :class="`scard--${card.tone}`" :href="card.href">
            <span class="scard__top">
              <span class="tag">{{ card.tag }}</span>
              <span class="scard__number" aria-hidden="true">{{ card.number }}</span>
            </span>

            <!-- Photo with a notch cut out of its corner for the arrow button. -->
            <span class="scard__media">
              <img :src="card.image.src" :alt="card.image.alt" loading="lazy" decoding="async" />
              <span class="scard__notch">
                <span class="scard__go">
                  <svg class="ico ico--follow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M6 18L18 6M8 6h10v10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
              </span>
            </span>

            <strong class="scard__title">{{ card.title }}</strong>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.intro__head {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
  gap: clamp(1.5rem, 6vw, 5.5rem);
  align-items: end;
}

.intro__head h2 span {
  display: block;
}

/* Second line set back, so the pair reads as statement and answer. */
.intro__head h2 span + span {
  color: var(--grey);
}

.intro__text {
  font-size: clamp(1.05rem, 1.4vw, 1.2rem);
  line-height: 1.5;
}

.cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
  margin-top: clamp(2.5rem, 5vw, 4rem);
}

.cards li {
  display: flex;
}

/* ---------- service card ---------- */
.scard {
  --card-bg: var(--gold);
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: clamp(1.4rem, 2.6vw, 2.25rem);
  border-radius: var(--r-xl);
  background: var(--card-bg);
  color: var(--ink);
  text-decoration: none;
}

.scard--ink {
  --card-bg: var(--ink);
  color: var(--on-ink);
}

.scard__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.scard__number {
  font-family: var(--font-display);
  font-size: clamp(3.5rem, 6vw, 5.5rem);
  font-weight: 600;
  line-height: 0.8;
  letter-spacing: -0.05em;
}

.scard__media {
  position: relative;
  display: block;
  margin-top: 1.5rem;
  overflow: hidden;
  border-radius: var(--r-lg);
  aspect-ratio: 16 / 9;
}

.scard__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.scard:hover .scard__media img {
  transform: scale(1.05);
}

.scard__notch {
  --n: 22px;
  position: absolute;
  right: 0;
  bottom: 0;
  padding: 12px 0 0 12px;
  border-top-left-radius: 36px;
  background: var(--card-bg);
}

.scard__notch::before,
.scard__notch::after {
  content: '';
  position: absolute;
  width: var(--n);
  height: var(--n);
  background: radial-gradient(circle at 0 0, transparent calc(var(--n) - 0.5px), var(--card-bg) var(--n));
}

.scard__notch::before {
  right: 0;
  bottom: calc(100% - 0.5px);
}

.scard__notch::after {
  right: calc(100% - 0.5px);
  bottom: 0;
}

.scard__go {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--ink);
  color: var(--on-ink);
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.scard--ink .scard__go {
  background: var(--gold);
  color: var(--ink);
}

.scard:hover .scard__go {
  background: var(--blue);
  color: #fff;
}

.scard__go .ico {
  width: 26px;
  height: 26px;
}

.scard__title {
  max-width: 17ch;
  margin-top: 1.75rem;
  font-family: var(--font-display);
  font-size: clamp(1.7rem, 3vw, 2.5rem);
  font-weight: 600;
  line-height: 1.04;
  letter-spacing: -0.035em;
}

@media (max-width: 860px) {
  .intro__head,
  .cards {
    grid-template-columns: 1fr;
  }

  .scard {
    border-radius: var(--r-lg);
  }

  .scard__media {
    border-radius: var(--r-md);
  }
}
</style>
