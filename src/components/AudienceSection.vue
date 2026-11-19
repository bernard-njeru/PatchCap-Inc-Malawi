<script setup>
// Who we work with: every group as a card in one strip that slides slowly
// from left to right and loops. Photo cards use brochure photos; groups
// without a photo get a navy icon card.
//
// The strip is drawn twice in a row so the loop is seamless; the copy is
// hidden from screen readers. It pauses on hover, and for people whose
// device asks for less motion it stays still and scrolls by hand instead.
import AppIcon from './AppIcon.vue'
import RichTitle from './RichTitle.vue'
import { audience } from '../content/malawi'

// Brochure photos, cropped to portrait (src/assets/images/who-*.webp).
const photos = import.meta.glob('../assets/images/who-*.webp', { eager: true, import: 'default' })
const photo = (name, w) => photos[`../assets/images/who-${name}-${w}.webp`]
</script>

<template>
  <section id="who" class="section who">
    <div class="wrap">
      <RichTitle v-reveal class="h2" :text="audience.title" />
    </div>

    <div class="marquee">
      <div class="marquee__track">
        <ul v-for="copy in 2" :key="copy" class="marquee__set" :aria-hidden="copy === 2 ? 'true' : undefined">
          <li v-for="item in audience.groups" :key="item.label" class="who-card" :class="{ 'who-card--icon': !item.image }">
            <template v-if="item.image">
              <img
                :src="photo(item.image, 800)"
                :srcset="`${photo(item.image, 480)} 480w, ${photo(item.image, 800)} 800w`"
                sizes="300px"
                :alt="copy === 1 ? item.alt : ''"
                loading="lazy"
                width="800"
                height="1000"
              />
            </template>
            <span v-else class="who-card__icon"><AppIcon :name="item.icon" :stroke="1.6" /></span>
            <span class="who-card__text">
              <strong>{{ item.label }}</strong>
              <span>{{ item.note }}</span>
            </span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.who {
  overflow: hidden;
  background: var(--paper);
}

/* ---------- sliding strip ---------- */
.marquee {
  --card: clamp(220px, 22vw, 300px);
  --gap: 1rem;
  margin-top: clamp(2rem, 4vw, 3rem);
  /* Soft fade at both edges. */
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
}

.marquee__track {
  display: flex;
  width: max-content;
  /* Left to right: start one set to the left, slide right by one set. */
  animation: who-slide 48s linear infinite;
}

.marquee:hover .marquee__track {
  animation-play-state: paused;
}

@keyframes who-slide {
  from {
    transform: translateX(-50%);
  }
  to {
    transform: translateX(0);
  }
}

.marquee__set {
  display: flex;
  gap: var(--gap);
  padding-right: var(--gap);
}

/* ---------- cards ---------- */
.who-card {
  position: relative;
  flex: none;
  width: var(--card);
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: var(--r-xl);
  background: var(--navy);
  isolation: isolate;
}

.who-card img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.who-card:hover img {
  transform: scale(1.05);
}

/* Dark fade from the bottom so the name always reads. */
.who-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(10, 31, 56, 0) 40%, rgba(10, 31, 56, 0.88) 100%);
}

/* Groups without a photo: navy with a large line icon. */
.who-card--icon {
  background:
    radial-gradient(circle at 80% 15%, rgba(53, 81, 241, 0.45), transparent 60%),
    linear-gradient(160deg, #143a66 0%, var(--navy-deep) 100%);
}

.who-card--icon::after {
  display: none;
}

.who-card__icon {
  position: absolute;
  top: 1.4rem;
  left: 1.4rem;
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.who-card__icon .app-icon {
  width: 32px;
  height: 32px;
}

.who-card__text {
  position: absolute;
  left: 1.2rem;
  right: 1.2rem;
  bottom: 1.2rem;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  color: #fff;
}

.who-card__text strong {
  font-family: var(--font-display);
  font-size: clamp(1.15rem, 1.6vw, 1.4rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.who-card__text span {
  color: rgba(255, 255, 255, 0.78);
  font-size: 0.9rem;
  line-height: 1.35;
}

/* Less motion: no sliding; one set, scrolled by hand. */
@media (prefers-reduced-motion: reduce) {
  .marquee {
    overflow-x: auto;
    -webkit-mask-image: none;
    mask-image: none;
  }

  .marquee__track {
    animation: none;
    padding-inline: var(--gutter);
  }

  .marquee__set[aria-hidden='true'] {
    display: none;
  }
}
</style>
