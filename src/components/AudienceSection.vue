<script setup>
import AppIcon from './AppIcon.vue'
import { audience } from '../content/malawi'
import factory1800 from '../assets/images/factory-wide-1800.webp'
import factory900 from '../assets/images/factory-wide-900.webp'
</script>

<template>
  <section id="who" class="who">
    <!-- Full-width photo band with the counterparties over it. -->
    <div class="band on-ink">
      <img
        class="band__photo"
        :src="factory1800"
        :srcset="`${factory900} 900w, ${factory1800} 1800w`"
        sizes="100vw"
        width="1800"
        height="764"
        alt=""
        loading="lazy"
        decoding="async"
      />
      <div class="wrap band__inner">
        <div v-reveal class="band__copy">
          <span class="tag">{{ audience.tag }}</span>
          <h2 class="h2">{{ audience.title }}</h2>
          <p class="soft">{{ audience.text }}</p>
        </div>
        <ul v-reveal class="band__list">
          <li v-for="group in audience.groups" :key="group.label">
            <AppIcon :name="group.icon" />
            <span>{{ group.label }}</span>
          </li>
        </ul>
      </div>
    </div>

    <div class="wrap who__cards">
      <article v-reveal class="card card--paper">
        <h3>{{ audience.assesses.title }}</h3>
        <ul class="icons">
          <li v-for="item in audience.assesses.items" :key="item.label">
            <span class="icons__box"><AppIcon :name="item.icon" /></span>
            {{ item.label }}
          </li>
        </ul>
      </article>

      <article v-reveal class="card card--ink">
        <h3>{{ audience.receive.title }}</h3>
        <p class="soft">{{ audience.receive.intro }}</p>
        <ul class="checks">
          <li v-for="item in audience.receive.items" :key="item">{{ item }}</li>
        </ul>
      </article>
    </div>
  </section>
</template>

<style scoped>
.who {
  padding-bottom: var(--section);
  background: var(--paper);
}

/* ---------- photo band ---------- */
.band {
  position: relative;
  overflow: hidden;
  background: var(--ink);
  color: var(--on-ink);
}

.band__photo {
  position: absolute;
  inset: 0;
  width: 100%;
  max-width: none;
  height: 100%;
  object-fit: cover;
  object-position: 50% 55%;
}

.band::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    linear-gradient(90deg, rgba(11, 19, 32, 0.94) 0%, rgba(11, 19, 32, 0.82) 45%, rgba(11, 19, 32, 0.45) 100%),
    linear-gradient(0deg, rgba(11, 19, 32, 0.9) 0%, rgba(11, 19, 32, 0) 45%);
}

.band__inner {
  position: relative;
  z-index: 2;
  padding-block: clamp(4.5rem, 9vw, 7rem) clamp(2.5rem, 5vw, 3.5rem);
}

.band__copy {
  max-width: 40rem;
}

.band__copy h2 {
  margin-top: 1rem;
}

.band__copy p {
  margin-top: 1.1rem;
  font-size: clamp(1rem, 1.3vw, 1.12rem);
}

/* Counterparties: one row of icon cells along the bottom of the band. */
.band__list {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  margin-top: clamp(3rem, 7vw, 5rem);
  border-top: 1px solid var(--line-on-ink);
}

.band__list li {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1.25rem 1rem 0 0;
  font-size: 0.95rem;
  font-weight: 500;
  line-height: 1.3;
}

.band__list li + li {
  padding-left: 1rem;
  border-left: 1px solid var(--line-on-ink);
}

.band__list .app-icon {
  color: var(--gold);
  font-size: 1.3rem;
}

/* ---------- cards ---------- */
.who__cards {
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
  gap: 1.25rem;
  margin-top: clamp(-2.5rem, -3vw, -1.5rem);
  position: relative;
  z-index: 3;
}

.icons {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.85rem 1.5rem;
  margin-top: 1.5rem;
}

.icons li {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  font-weight: 500;
  line-height: 1.25;
}

.icons__box {
  display: grid;
  flex: none;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: var(--r-sm);
  background: var(--blue-tint);
  color: var(--blue);
}

@media (max-width: 1020px) {
  .band__list {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    row-gap: 1.25rem;
  }

  .band__list li:nth-child(5) {
    padding-left: 0;
    border-left: 0;
  }

  .who__cards {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .band__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .band__list li:nth-child(odd) {
    padding-left: 0;
    border-left: 0;
  }

  .band__list li:nth-child(5) {
    padding-left: 0;
  }

  .band__list li:nth-child(even) {
    padding-left: 1rem;
    border-left: 1px solid var(--line-on-ink);
  }

  .icons {
    grid-template-columns: 1fr;
  }
}
</style>
