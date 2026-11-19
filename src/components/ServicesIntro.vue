<script setup>
import AppIcon from './AppIcon.vue'
import IsoArt from './IsoArt.vue'
import RichTitle from './RichTitle.vue'
import { servicesIntro } from '../content/malawi'
</script>

<template>
  <section id="services" class="section section--ground">
    <div class="wrap">
      <div v-reveal class="head">
        <RichTitle class="h2" :text="servicesIntro.title" />
        <p class="soft">{{ servicesIntro.text }}</p>
      </div>

      <div class="cards">
        <a v-for="card in servicesIntro.cards" :key="card.number" v-reveal class="card" :href="card.href">
          <div class="card__art">
            <IsoArt :name="card.art" />
          </div>
          <div class="card__body">
            <span class="card__meta">
              <strong>{{ card.number }}</strong>
              {{ card.audience }}
            </span>
            <h3 class="h3">{{ card.title }}</h3>
            <p class="soft">{{ card.text }}</p>
            <span class="more">How it works <AppIcon name="arrow-right" :stroke="2.4" /></span>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
  margin-top: clamp(2.5rem, 5vw, 3.5rem);
}

.card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--r-lg);
  background: var(--paper);
  text-decoration: none;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;
}

.card:hover {
  border-color: rgba(53, 81, 241, 0.35);
  box-shadow: 0 22px 40px -28px rgba(15, 42, 74, 0.45);
  transform: translateY(-3px);
}

.card__art {
  aspect-ratio: 16 / 9;
  padding: clamp(1.25rem, 3vw, 2rem) clamp(1.5rem, 5vw, 3.5rem);
  background: linear-gradient(180deg, #f6f8fc, #eceff6);
}

.card__art :deep(.iso-art) {
  width: 100%;
  height: 100%;
}

.card__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
  padding: clamp(1.4rem, 2.6vw, 2rem);
}

.card__meta {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  color: var(--muted);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.card__meta strong {
  display: grid;
  place-items: center;
  min-width: 30px;
  height: 22px;
  border-radius: var(--r-sm);
  background: var(--blue);
  color: #fff;
  font-size: 0.72rem;
  letter-spacing: 0.02em;
}

.card .h3 {
  max-width: 20ch;
}

.card .more {
  margin-top: auto;
  padding-top: 0.5rem;
}

@media (max-width: 760px) {
  .cards {
    grid-template-columns: 1fr;
  }
}
</style>
