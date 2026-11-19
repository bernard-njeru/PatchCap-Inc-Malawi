<script setup>
import RichTitle from './RichTitle.vue'
import { faq } from '../content/malawi'
</script>

<template>
  <section id="faq" class="section section--ground">
    <div class="wrap">
      <div v-reveal class="head">
        <RichTitle class="h2" :text="faq.title" />
      </div>

      <div class="faq">
        <details v-for="(item, index) in faq.items" :key="item.q" v-reveal class="faq__item" :open="index === 0">
          <summary>
            <span>{{ item.q }}</span>
            <span class="faq__icon" aria-hidden="true"></span>
          </summary>
          <p class="faq__answer soft">{{ item.a }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq {
  display: grid;
  gap: 0.75rem;
  max-width: 820px;
  margin: clamp(2rem, 4vw, 3rem) auto 0;
}

.faq__item {
  border: 1px solid var(--line);
  border-radius: var(--r-lg);
  background: var(--paper);
  transition: border-color 0.2s ease;
}

.faq__item[open] {
  border-color: rgba(53, 81, 241, 0.4);
}

summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  padding: 1.15rem 1.35rem;
  font-family: var(--font-display);
  font-size: 1.08rem;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.01em;
  list-style: none;
  cursor: pointer;
}

summary::-webkit-details-marker {
  display: none;
}

summary:hover {
  color: var(--blue);
}

/* Plus that turns into a minus when the answer is open. */
.faq__icon {
  position: relative;
  flex: none;
  width: 32px;
  height: 32px;
  border-radius: var(--r-sm);
  background: var(--blue-tint);
  color: var(--blue);
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.faq__item[open] .faq__icon {
  background: var(--blue);
  color: #fff;
}

.faq__icon::before,
.faq__icon::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  width: 12px;
  height: 2px;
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
  padding: 0 1.35rem 1.35rem;
  font-size: 0.97rem;
}
</style>
