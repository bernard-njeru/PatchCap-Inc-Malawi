<script setup>
// Three-party diagram: who sells, who buys, and what moves between them.
// Lays out left-to-right on wide screens and top-to-bottom on phones.
// `dark` draws it on an ink panel (for light sections); otherwise on a light
// panel (for dark sections).
defineProps({
  flow: { type: Object, required: true },
  dark: { type: Boolean, default: false },
})
</script>

<template>
  <figure class="flow" :class="{ 'flow--dark': dark }">
    <figcaption class="flow__title">{{ flow.title }}</figcaption>

    <div class="flow__row">
      <template v-for="(party, index) in flow.parties" :key="party.name">
        <div class="party" :class="`party--${party.tone}`">
          <span class="party__index" aria-hidden="true">{{ index + 1 }}</span>
          <strong class="party__name">{{ party.name }}</strong>
          <span class="party__role">{{ party.role }}</span>
        </div>

        <div v-if="flow.links[index]" class="link">
          <div v-if="flow.links[index].forward" class="link__item link__item--forward">
            <span class="link__label">{{ flow.links[index].forward }}</span>
            <span class="arrow arrow--forward" aria-hidden="true"></span>
          </div>
          <div v-if="flow.links[index].back" class="link__item link__item--back">
            <span class="arrow arrow--back" aria-hidden="true"></span>
            <span class="link__label">{{ flow.links[index].back }}</span>
          </div>
        </div>
      </template>
    </div>

    <div v-if="flow.bracket" class="bracket">
      <span class="bracket__line" aria-hidden="true"></span>
      <span class="bracket__label">{{ flow.bracket }}</span>
    </div>

    <p v-if="flow.caption" class="flow__caption">{{ flow.caption }}</p>
  </figure>
</template>

<style scoped>
.flow {
  --link: 176px;
  --panel: var(--ground);
  --fg: var(--ink);
  --plain: var(--paper);
  --solid: var(--ink);
  --solid-fg: var(--on-ink);
  --rule: rgba(11, 19, 32, 0.45);
  margin: 0;
  padding: clamp(1.6rem, 3.5vw, 3rem);
  border-radius: var(--r-xl);
  background: var(--panel);
  color: var(--fg);
}

.flow--dark {
  --panel: var(--ink);
  --fg: var(--on-ink);
  --plain: var(--ground);
  --solid: var(--ink-soft);
  --solid-fg: var(--on-ink);
  --rule: rgba(244, 244, 244, 0.5);
}

.flow__title {
  margin-bottom: 2.25rem;
  font-family: var(--font-display);
  font-size: clamp(1.4rem, 2.4vw, 1.9rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.03em;
}

.flow__row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) var(--link) minmax(0, 1fr) var(--link) minmax(0, 1fr);
  align-items: stretch;
}

/* ---- parties ---- */
.party {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-height: 168px;
  padding: 4.6rem 1.5rem 1.5rem;
  border-radius: var(--r-md);
}

.party--plain {
  background: var(--plain);
  color: var(--ink);
}

/* Patch Cap Limited (Malawi): the one accent box in each diagram. */
.party--accent {
  background: var(--blue);
  color: #fff;
}

.party--solid {
  border: 1px solid var(--line-on-ink);
  background: var(--solid);
  color: var(--solid-fg);
}

.party__index {
  position: absolute;
  top: 1.25rem;
  left: 1.5rem;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border: 1.5px solid currentColor;
  border-radius: 50%;
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 500;
}

.party__name {
  font-family: var(--font-display);
  font-size: clamp(1.2rem, 1.8vw, 1.45rem);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.025em;
}

.party__role {
  margin-top: 0.4rem;
  font-size: 0.93rem;
  line-height: 1.35;
  opacity: 0.8;
}

/* ---- links between parties ---- */
.link {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1rem;
  padding-inline: 0.9rem;
}

.link__item {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.link__label {
  font-size: 0.86rem;
  font-weight: 600;
  line-height: 1.3;
  text-align: center;
}

.arrow {
  position: relative;
  display: block;
  height: 2px;
  background: currentColor;
}

.arrow::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 9px;
  height: 9px;
  border-top: 2px solid currentColor;
  border-right: 2px solid currentColor;
}

.arrow--forward::after {
  right: 0;
  transform: translateY(-50%) rotate(45deg);
}

.arrow--back::after {
  left: 0;
  transform: translateY(-50%) rotate(-135deg);
}

/* ---- dashed bracket: goods move straight from party 1 to party 3 ---- */
.bracket {
  margin-top: 0.9rem;
  text-align: center;
}

.bracket__line {
  position: relative;
  display: block;
  height: 32px;
  margin-inline: calc((100% - 2 * var(--link)) / 6);
  border: 2px dashed var(--rule);
  border-top: 0;
  border-radius: 0 0 18px 18px;
}

.bracket__line::after {
  content: '';
  position: absolute;
  right: -6px;
  top: -2px;
  width: 10px;
  height: 10px;
  border-top: 2px solid var(--rule);
  border-left: 2px solid var(--rule);
  transform: rotate(45deg);
}

.bracket__label {
  display: inline-block;
  margin-top: 0.7rem;
  font-size: 0.95rem;
  font-weight: 500;
}

.flow__caption {
  max-width: 44rem;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1.5px solid var(--rule);
  font-family: var(--font-display);
  font-size: clamp(1.1rem, 1.8vw, 1.35rem);
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: -0.015em;
}

/* ---- stacked layout ---- */
@media (max-width: 860px) {
  .flow {
    border-radius: var(--r-lg);
  }

  .flow__title {
    margin-bottom: 1.5rem;
  }

  .flow__row {
    grid-template-columns: 1fr;
  }

  .party {
    min-height: 0;
    padding-top: 4.4rem;
  }

  .link {
    flex-direction: row;
    justify-content: flex-start;
    gap: 1.5rem;
    padding: 0.7rem 0 0.7rem 2.3rem;
  }

  .link__item,
  .link__item--back {
    flex-direction: row;
    align-items: center;
    gap: 0.75rem;
  }

  .link__label {
    max-width: 11rem;
    text-align: left;
  }

  .arrow {
    flex: none;
    width: 2px;
    height: 42px;
  }

  .arrow::after {
    top: auto;
    left: 50%;
    right: auto;
  }

  .arrow--forward::after {
    bottom: 0;
    transform: translateX(-50%) rotate(135deg);
  }

  .arrow--back::after {
    top: 0;
    left: 50%;
    transform: translateX(-50%) rotate(-45deg);
  }

  .link__item--forward .arrow {
    order: -1;
  }

  .bracket {
    margin-top: 1.25rem;
    padding-left: 1rem;
    border-left: 2px dashed var(--rule);
    text-align: left;
  }

  .bracket__line {
    display: none;
  }

  .bracket__label {
    margin-top: 0;
  }
}
</style>
