<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import AppIcon from './AppIcon.vue'
import IsoArt from './IsoArt.vue'
import ProcessPlayer from './ProcessPlayer.vue'
import RichTitle from './RichTitle.vue'
import { hero, services } from '../content/malawi'

// The procurement film plays large over the hero when the page opens.
// Closing it (the button or Esc), or reaching its end, stops and removes
// it; it then stays closed
// for the rest of the visit, so coming back from another page won't reopen it.
const film = services.find((s) => s.id === 'procurement')
const KEY = 'pc-hero-film-closed'
const showFilm = ref(false)

function closeFilm() {
  showFilm.value = false
  try {
    sessionStorage.setItem(KEY, '1')
  } catch {
    // Storage may be unavailable (private mode); closing still works.
  }
}

const onKey = (event) => {
  if (event.key === 'Escape' && showFilm.value) closeFilm()
}

onMounted(() => {
  let closed = false
  try {
    closed = sessionStorage.getItem(KEY) === '1'
  } catch {
    closed = false
  }
  showFilm.value = !closed
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <section id="top" class="hero">
    <div class="hero__stage">
      <div class="hero__grid wrap">
        <div class="hero__copy">
          <RichTitle as="h1" class="hero__title" :text="hero.title" />
          <p class="hero__lede">{{ hero.lede }}</p>
        </div>

        <div class="hero__art">
          <IsoArt name="hero" />
        </div>
      </div>

      <!-- The film over the hero. Removing it from the page stops it. -->
      <Transition name="hero-film">
        <div v-if="showFilm" class="hero-film" role="dialog" aria-label="How procurement works: animated walkthrough">
          <div class="hero-film__box">
            <button type="button" class="hero-film__close" aria-label="Close the walkthrough" @click="closeFilm">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
            <!-- Plays once; when it ends it closes itself. -->
            <ProcessPlayer
              film-only
              once
              @ended="closeFilm"
              :name="film.player"
              :steps="film.steps"
              :labels="film.playerLabels"
              :title="film.playerTitle"
              :actors="film.playerActors"
            />
          </div>
        </div>
      </Transition>
    </div>

    <div class="strip">
      <div class="wrap">
        <p class="strip__label">{{ hero.strip.label }}</p>
        <ul class="strip__list">
          <li v-for="item in hero.strip.items" :key="item.label">
            <AppIcon :name="item.icon" />
            {{ item.label }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Header plus this stage fill exactly one screen on desktop. */
.hero__stage {
  position: relative;
  display: flex;
  align-items: center;
  height: calc(100vh - var(--header-h));
  min-height: 560px;
  max-height: 960px;
  overflow: hidden;
  background: var(--ground);
}

@supports (height: 100svh) {
  .hero__stage {
    height: calc(100svh - var(--header-h));
  }
}

/* ---------- film overlay ---------- */
.hero-film {
  position: absolute;
  inset: 0;
  z-index: 5;
  display: grid;
  place-items: center;
  padding: clamp(0.75rem, 2vw, 1.5rem) var(--gutter);
  background: rgba(10, 31, 56, 0.55);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
}

.hero-film__box {
  position: relative;
  width: 100%;
  max-width: 1100px;
}

/* Large: as big as the hero allows. */
.hero-film__box :deep(.film-wrap) {
  max-width: min(100%, calc((100vh - var(--header-h) - 48px) * 1.6));
}

.hero-film__box :deep(.film) {
  box-shadow: 0 40px 80px -30px rgba(5, 15, 30, 0.7);
}

.hero-film__close {
  position: absolute;
  top: -14px;
  right: max(-14px, calc((100% - min(100%, (100vh - var(--header-h) - 48px) * 1.6)) / 2 - 14px));
  z-index: 2;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: #fff;
  color: var(--navy);
  cursor: pointer;
  box-shadow: 0 8px 20px -6px rgba(5, 15, 30, 0.5);
  transition: transform 0.2s ease;
}

.hero-film__close:hover {
  transform: scale(1.08);
}

.hero-film__close svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  stroke-linecap: round;
}

.hero-film-enter-active,
.hero-film-leave-active {
  transition: opacity 0.35s ease;
}

.hero-film-enter-active .hero-film__box,
.hero-film-leave-active .hero-film__box {
  transition: transform 0.35s ease;
}

.hero-film-enter-from,
.hero-film-leave-to {
  opacity: 0;
}

.hero-film-enter-from .hero-film__box,
.hero-film-leave-to .hero-film__box {
  transform: scale(0.96);
}

/* Faint isometric grid behind the illustration. */
.hero__stage::before {
  content: '';
  position: absolute;
  inset: 0 0 0 40%;
  background:
    repeating-linear-gradient(30deg, transparent 0 39px, rgba(15, 42, 74, 0.05) 39px 40px),
    repeating-linear-gradient(150deg, transparent 0 39px, rgba(15, 42, 74, 0.05) 39px 40px);
  -webkit-mask-image: radial-gradient(ellipse at 60% 50%, #000 30%, transparent 72%);
  mask-image: radial-gradient(ellipse at 60% 50%, #000 30%, transparent 72%);
  pointer-events: none;
}

.hero__grid {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(1.5rem, 4vw, 4rem);
  align-items: center;
}

.hero__copy {
  padding-left: clamp(0rem, 1vw, 1rem);
}

.hero__title {
  font-size: clamp(2.7rem, 4.4vw, 4.2rem);
  font-weight: 800;
  line-height: 1.04;
  letter-spacing: -0.035em;
}

.hero__lede {
  max-width: 31rem;
  margin-top: 1.25rem;
  color: var(--muted);
  font-size: clamp(1.02rem, 1.3vw, 1.2rem);
  line-height: 1.6;
}



.hero__art {
  max-height: calc(100vh - var(--header-h) - 80px);
}

.hero__art :deep(.iso-art) {
  max-height: inherit;
}

/* ---------- strip under the hero ---------- */
.strip {
  padding-block: 1.75rem 2rem;
  border-bottom: 1px solid var(--line);
  background: var(--paper);
  text-align: center;
}

.strip__label {
  color: var(--muted);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.strip__list {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.9rem 1.5rem;
  margin-top: 1.1rem;
}

.strip__list li {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  color: #3d4757;
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  white-space: nowrap;
}

.strip__list .app-icon {
  width: 20px;
  height: 20px;
  color: var(--ink);
}

@media (max-width: 1100px) {
  .strip__list {
    justify-content: center;
  }
}

@media (max-width: 960px) {
  .hero__stage {
    height: auto;
    min-height: 0;
    max-height: none;
    padding-block: 2.75rem 2rem;
  }

  .hero__stage::before {
    inset: 45% 0 0 0;
  }

  .hero__grid {
    grid-template-columns: 1fr;
    gap: 2.25rem;
  }

  .hero__copy {
    padding-left: 0;
    text-align: center;
  }

  .hero__title,
  .hero__lede {
    margin-inline: auto;
  }


  .hero__art {
    justify-self: center;
    width: 100%;
    max-width: 620px;
    max-height: none;
  }
}

@media (max-width: 520px) {
  .strip__list {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.9rem 1rem;
    text-align: left;
  }

  .strip__list li {
    font-size: 0.88rem;
  }
}
</style>
