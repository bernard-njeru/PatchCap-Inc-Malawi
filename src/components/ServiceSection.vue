<script setup>
import AppIcon from './AppIcon.vue'
import PartyFlow from './PartyFlow.vue'

defineProps({
  service: { type: Object, required: true },
})

const pad = (n) => String(n).padStart(2, '0')
</script>

<template>
  <section :id="service.id" class="section svc" :class="{ 'sheet on-ink svc--dark': service.theme === 'dark' }">
    <div class="wrap">
      <div v-reveal class="head">
        <div>
          <span class="tag">Service {{ service.number }}</span>
          <h2 class="h2">{{ service.title }}</h2>
        </div>
        <div>
          <p class="svc__lead soft">{{ service.lead }}</p>
          <a class="btn" :class="{ 'btn--accent': service.theme === 'dark' }" href="#enquiry">
            Discuss this service
            <svg class="ico" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      <!-- Five steps as one numbered track: icon, a few words. -->
      <ol class="steps">
        <li v-for="(step, index) in service.steps" :key="step.title" v-reveal class="step">
          <span class="step__top">
            <span class="step__icon"><AppIcon :name="step.icon" /></span>
            <span class="step__number" aria-hidden="true">{{ pad(index + 1) }}</span>
          </span>
          <h3>{{ step.title }}</h3>
          <p class="soft">{{ step.text }}</p>
        </li>
      </ol>

      <PartyFlow v-reveal class="svc__flow" :flow="service.flow" :dark="service.theme !== 'dark'" />

      <div class="svc__bento">
        <article v-reveal class="card" :class="`card--${service.aside.tone}`">
          <h3>{{ service.aside.title }}</h3>
          <ul :class="service.aside.style">
            <li v-for="item in service.aside.items" :key="item.label || item">
              <template v-if="item.label"><AppIcon :name="item.icon" />{{ item.label }}</template>
              <template v-else>{{ item }}</template>
            </li>
          </ul>
        </article>

        <article
          v-for="panel in service.panels"
          :key="panel.title"
          v-reveal
          class="card"
          :class="`card--${panel.tone}`"
        >
          <h3>{{ panel.title }}</h3>
          <p v-if="panel.text" class="card__statement">{{ panel.text }}</p>
          <ul v-if="panel.items" class="checks">
            <li v-for="item in panel.items" :key="item">{{ item }}</li>
          </ul>
          <p v-if="panel.footer" class="card__footer">{{ panel.footer }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.svc__lead {
  font-size: clamp(1rem, 1.3vw, 1.12rem);
  line-height: 1.55;
}

.head .btn {
  margin-top: 1.5rem;
}

/* ---------- steps ---------- */
.steps {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0.75rem;
  margin-top: clamp(2.5rem, 5vw, 3.5rem);
  counter-reset: step;
}

.step {
  position: relative;
  padding: 1.35rem 1.25rem 1.5rem;
  border: 1px solid var(--line);
  border-radius: var(--r-md);
  background: var(--paper);
}

.svc--dark .step {
  border-color: var(--line-on-ink);
  background: var(--ink-soft);
}

/* Small arrow in the gap pointing to the next step. */
.step:not(:last-child)::after {
  content: '';
  position: absolute;
  top: calc(1.35rem + 20px);
  right: calc(-0.375rem - 4px);
  z-index: 1;
  width: 8px;
  height: 8px;
  border-top: 2px solid var(--blue);
  border-right: 2px solid var(--blue);
  transform: rotate(45deg);
}

.svc--dark .step:not(:last-child)::after {
  border-color: var(--gold);
}

.step__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.step__icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: var(--r-sm);
  background: var(--blue-tint);
  color: var(--blue);
  font-size: 1.15rem;
}

.svc--dark .step__icon {
  background: rgba(244, 244, 244, 0.07);
  color: var(--gold);
}

.step__number {
  color: var(--muted);
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.svc--dark .step__number {
  color: rgba(244, 244, 244, 0.5);
}

.step h3 {
  margin-top: 1.1rem;
  font-size: 1.15rem;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.step p {
  margin-top: 0.45rem;
  font-size: 0.92rem;
  line-height: 1.45;
}

/* ---------- diagram + panels ---------- */
.svc__flow {
  margin-top: 1.25rem;
}

.svc__bento {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr) minmax(0, 1fr);
  gap: 1.25rem;
  margin-top: 1.25rem;
}

.card__statement {
  font-family: var(--font-display);
  font-size: clamp(1.1rem, 1.5vw, 1.3rem);
  font-weight: 500;
  line-height: 1.35;
  letter-spacing: -0.01em;
}

.card__footer {
  padding-top: 1.1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.3);
  font-weight: 600;
}

/* One column of tiles inside the narrow aside card. */
.svc__bento .chips {
  grid-template-columns: 1fr 1fr;
}

@media (max-width: 1020px) {
  /* Stacked rows: icon on the left, words on the right. */
  .steps {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }

  .step {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    column-gap: 1rem;
    align-items: center;
    padding: 1rem 1.1rem;
  }

  .step:not(:last-child)::after {
    display: none;
  }

  .step__top {
    grid-row: 1 / span 2;
  }

  .step__number {
    display: none;
  }

  .step h3 {
    align-self: end;
    margin-top: 0;
  }

  .step p {
    align-self: start;
    margin-top: 0.2rem;
  }

  .svc__bento {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .svc__bento > :first-child {
    grid-column: 1 / -1;
  }
}

@media (max-width: 680px) {
  .svc__bento {
    grid-template-columns: 1fr;
  }

  .svc__bento .chips {
    grid-template-columns: 1fr;
  }
}
</style>
