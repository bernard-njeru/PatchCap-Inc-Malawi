<script setup>
import { faq } from '../content/malawi'
</script>

<template>
  <section id="faq" class="section faq">
    <div class="wrap faq__grid">
      <div v-reveal class="faq__head">
        <h2 class="h2">{{ faq.title }}</h2>
        <a class="btn btn--outline" href="#enquiry">Ask something else</a>
      </div>

      <div class="faq__list">
        <details v-for="(item, index) in faq.items" :key="item.q" v-reveal class="faq__item" :open="index === 0">
          <summary>
            <span>{{ item.q }}</span>
            <span class="faq__icon" aria-hidden="true"></span>
          </summary>
          <div class="faq__answer soft">
            <p v-for="paragraph in item.a" :key="paragraph">{{ paragraph }}</p>
          </div>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq {
  padding-top: 0;
}

.faq__grid {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: clamp(2rem, 6vw, 5.5rem);
  align-items: start;
}

.faq__head {
  position: sticky;
  top: calc(var(--header-h) + 32px);
}

.faq__head h2 {
  max-width: 9ch;
}

.faq__head .btn {
  margin-top: 2rem;
}

.faq__list {
  display: grid;
  gap: 0.65rem;
}

.faq__item {
  border-radius: var(--r-md);
  background: var(--paper);
  transition: background-color 0.2s ease;
}

.faq__item[open] {
  background: var(--ink);
  color: var(--on-ink);
}

summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 1.35rem 1.4rem 1.35rem 1.75rem;
  font-family: var(--font-display);
  font-size: clamp(1.15rem, 1.7vw, 1.35rem);
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.02em;
  list-style: none;
  cursor: pointer;
}

summary::-webkit-details-marker {
  display: none;
}

/* Plus that turns into a minus when the answer is open. */
.faq__icon {
  position: relative;
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--gold);
  color: var(--ink);
}

.faq__icon::before,
.faq__icon::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  width: 16px;
  height: 2.5px;
  border-radius: 2px;
  background: currentColor;
  transform: translate(-50%, -50%);
  transition: transform 0.25s ease;
}

.faq__icon::after {
  transform: translate(-50%, -50%) rotate(90deg);
}

.faq__item[open] .faq__icon::after {
  transform: translate(-50%, -50%) rotate(0deg);
}

.faq__answer {
  max-width: 44rem;
  padding: 0 1.75rem 1.75rem;
}

.faq__answer p + p {
  margin-top: 0.85rem;
}

@media (max-width: 900px) {
  .faq__grid {
    grid-template-columns: 1fr;
  }

  .faq__head {
    position: static;
  }

  .faq__head h2 {
    max-width: none;
  }
}
</style>
