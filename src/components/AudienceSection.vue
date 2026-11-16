<script setup>
import AppIcon from './AppIcon.vue'
import SpinBadge from './SpinBadge.vue'
import { audience, hero } from '../content/malawi'
import floor from '../assets/images/industry-floor-1200.webp'
</script>

<template>
  <section id="who" class="section who">
    <div class="wrap">
      <div v-reveal class="who__block">
        <div class="who__copy">
          <span class="tag">{{ audience.tag }}</span>
          <h2 class="h2">{{ audience.title }}</h2>
          <ul class="chips">
            <li v-for="group in audience.groups" :key="group.label">
              <AppIcon :name="group.icon" />{{ group.label }}
            </li>
          </ul>
        </div>

        <div class="who__media" aria-hidden="true">
          <img :src="floor" alt="" width="1200" height="800" loading="lazy" decoding="async" />
          <SpinBadge class="who__badge" :text="hero.badge" />
        </div>
      </div>

      <div class="who__cards">
        <article v-reveal class="card card--paper">
          <h3>{{ audience.assesses.title }}</h3>
          <ul class="icons">
            <li v-for="item in audience.assesses.items" :key="item.label">
              <span class="icons__disc"><AppIcon :name="item.icon" /></span>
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
    </div>
  </section>
</template>

<style scoped>
.who__block {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
  gap: clamp(2rem, 5vw, 4.5rem);
  align-items: end;
  padding: clamp(1.75rem, 5vw, 4.5rem);
  padding-bottom: 0;
  border-radius: var(--r-xl);
  background: var(--gold);
  color: var(--ink);
}

.who__copy {
  padding-bottom: clamp(1.75rem, 5vw, 4.5rem);
}

.who__copy h2 {
  max-width: 13ch;
  margin-top: 1.5rem;
}

.who__copy .chips {
  margin-top: 2.25rem;
}

/* Photo in an arch that stands on the bottom edge of the block. */
.who__media {
  position: relative;
  align-self: end;
}

.who__media img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  object-position: 62% 50%;
  border-radius: 999px 999px 0 0;
}

.who__badge {
  --spin-size: clamp(110px, 12vw, 150px);
  --spin-bg: var(--ink);
  --spin-fg: var(--on-ink);
  position: absolute;
  left: -14%;
  top: 14%;
}

.who__cards {
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
  gap: 1.25rem;
  margin-top: 1.25rem;
}

/* ---------- icon list ---------- */
.icons {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem 1.5rem;
  margin-top: 1.5rem;
}

.icons li {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  font-family: var(--font-display);
  font-size: 1.08rem;
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.01em;
}

.icons__disc {
  display: grid;
  flex: none;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: var(--ground);
  color: var(--blue);
  font-size: 1.1rem;
}

@media (max-width: 900px) {
  .who__block,
  .who__cards {
    grid-template-columns: 1fr;
  }

  .who__block {
    border-radius: var(--r-lg);
  }

  .who__copy {
    padding-bottom: 0;
  }

  .who__media {
    width: min(70%, 320px);
    margin-inline: auto;
  }

  .who__badge {
    left: -22%;
  }
}

@media (max-width: 480px) {
  .icons {
    grid-template-columns: 1fr;
  }
}
</style>
