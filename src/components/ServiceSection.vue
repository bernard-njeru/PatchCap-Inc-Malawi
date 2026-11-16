<script setup>
import AppIcon from './AppIcon.vue'
import PartyFlow from './PartyFlow.vue'

defineProps({
  service: { type: Object, required: true },
})

const pad = (n) => String(n).padStart(2, '0')
</script>

<template>
  <section
    :id="service.id"
    class="section svc"
    :class="{ sheet: service.theme === 'dark', 'on-ink': service.theme === 'dark', 'svc--dark': service.theme === 'dark' }"
  >
    <div class="wrap">
      <div class="svc__head">
        <div v-reveal>
          <span class="tag">Service {{ service.number }}</span>
          <h2 class="h2">{{ service.title }}</h2>
        </div>
        <div v-reveal class="svc__intro">
          <p class="svc__lead">{{ service.lead }}</p>
          <a class="btn" :class="{ 'btn--gold': service.theme === 'dark' }" href="#enquiry">Discuss this service</a>
        </div>
      </div>

      <!-- Five steps as one track: icon first, a few words under it. -->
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
.svc__head {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: clamp(1.5rem, 6vw, 5.5rem);
  align-items: end;
}

.svc__head h2 {
  margin-top: 1.5rem;
}

.svc__lead {
  font-size: clamp(1.05rem, 1.4vw, 1.2rem);
  line-height: 1.5;
}

.svc__intro .btn {
  margin-top: 1.5rem;
}

/* ---------- steps ---------- */
.steps {
  position: relative;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0.75rem;
  margin-top: clamp(2.5rem, 5vw, 4rem);
}

/* A line running behind the cards shows through the gaps as connectors. */
.steps::before {
  content: '';
  position: absolute;
  left: 3rem;
  right: 3rem;
  top: calc(1.4rem + 32px);
  border-top: 2px dashed var(--gold);
}

.step {
  position: relative;
  padding: 1.4rem 1.3rem 1.5rem;
  border-radius: var(--r-md);
  background: var(--paper);
}

.svc--dark .step {
  background: var(--ink-soft);
}

.step__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.step__icon {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--gold);
  color: var(--ink);
  font-size: 1.5rem;
}

.step__number {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 500;
  opacity: 0.5;
}

.step h3 {
  margin-top: 1.2rem;
  font-size: 1.25rem;
  line-height: 1.12;
  letter-spacing: -0.025em;
}

.step p {
  margin-top: 0.5rem;
  font-size: 0.93rem;
  line-height: 1.45;
}

/* ---------- diagram + bento ---------- */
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
  font-size: clamp(1.15rem, 1.6vw, 1.4rem);
  font-weight: 400;
  line-height: 1.3;
  letter-spacing: -0.01em;
}

.card__footer {
  padding-top: 1.15rem;
  border-top: 1.5px solid rgba(255, 255, 255, 0.35);
  font-weight: 600;
}

@media (max-width: 1020px) {
  .svc__head {
    grid-template-columns: 1fr;
  }

  /* Stacked rows: icon on the left, words on the right. */
  .steps {
    grid-template-columns: 1fr;
    gap: 0.6rem;
  }

  .steps::before {
    left: calc(1.1rem + 26px);
    right: auto;
    top: 2rem;
    bottom: 2rem;
    border-top: 0;
    border-left: 2px dashed var(--gold);
  }

  .step {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    column-gap: 1.1rem;
    align-items: center;
    padding: 1.1rem;
  }

  .step__top {
    grid-row: 1 / span 2;
  }

  .step__icon {
    width: 52px;
    height: 52px;
    font-size: 1.25rem;
  }

  .step__number {
    display: none;
  }

  .step h3 {
    align-self: end;
    margin-top: 0;
    font-size: 1.15rem;
  }

  .step p {
    align-self: start;
    margin-top: 0.25rem;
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
}
</style>
