<script setup>
import { hero } from '../content/malawi'
import port1600 from '../assets/images/hero-port-1600.webp'
import port900 from '../assets/images/hero-port-900.webp'
</script>

<template>
  <section id="top" class="hero">
    <!--
      Wave shapes from the brochure cover. Coordinates run 0 to 1 across the
      box they clip, so the curves scale with the section at any size.
      "photo" is the image; "band" is the bright blue sweep behind it.
    -->
    <svg class="hero__defs" width="0" height="0" aria-hidden="true">
      <defs>
        <!-- wide screens: low tail under the text, crest and dip on the right -->
        <clipPath id="hero-wave-photo" clipPathUnits="objectBoundingBox">
          <path
            d="M0,1 L0,0.955 C0.2,0.955 0.36,0.94 0.46,0.8 C0.53,0.71 0.55,0.34 0.66,0.34 C0.73,0.34 0.75,0.5 0.82,0.58 C0.87,0.63 0.92,0.56 1,0.4 L1,1 Z"
          />
        </clipPath>
        <clipPath id="hero-wave-band" clipPathUnits="objectBoundingBox">
          <path
            d="M0,1 L0,0.955 C0.2,0.955 0.36,0.94 0.46,0.8 C0.53,0.71 0.55,0.34 0.66,0.34 C0.71,0.34 0.73,0.44 0.78,0.45 C0.83,0.46 0.86,0.34 0.9,0.25 L1,0.02 L1,1 Z"
          />
        </clipPath>
        <!-- stacked layout: the cover's own silhouette across the full width -->
        <clipPath id="hero-wave-photo-sm" clipPathUnits="objectBoundingBox">
          <path d="M0,1 L0,0.52 C0.12,0.42 0.24,0.16 0.38,0.16 C0.5,0.16 0.54,0.38 0.64,0.42 C0.74,0.46 0.86,0.36 1,0.22 L1,1 Z" />
        </clipPath>
        <clipPath id="hero-wave-band-sm" clipPathUnits="objectBoundingBox">
          <path d="M0,1 L0,0.52 C0.12,0.42 0.24,0.16 0.38,0.16 C0.47,0.16 0.51,0.29 0.58,0.3 C0.66,0.31 0.72,0.22 0.8,0.15 L1,0 L1,1 Z" />
        </clipPath>
      </defs>
    </svg>

    <div class="hero__visual" aria-hidden="true">
      <div class="hero__band"></div>
      <div class="hero__photo">
        <img
          :src="port1600"
          :srcset="`${port900} 900w, ${port1600} 1600w`"
          sizes="(max-width: 900px) 100vw, 80vw"
          width="1600"
          height="893"
          alt=""
          fetchpriority="high"
        />
      </div>
    </div>

    <!-- The two service names sit on the image, as on the cover. -->
    <ul class="hero__labels">
      <li v-for="label in hero.labels" :key="label.href">
        <a :href="label.href">{{ label.label }}</a>
      </li>
    </ul>

    <div class="wrap hero__grid">
      <div class="hero__copy">
        <span class="tag tag--dot">{{ hero.kicker }}</span>
        <h1>
          <span class="hero__accent">{{ hero.titleAccent }}</span> {{ hero.title }}
        </h1>
        <p class="hero__lede">{{ hero.lede }}</p>
        <span class="hero__rule" aria-hidden="true"></span>
        <div class="hero__cta">
          <a class="btn" :href="hero.primaryCta.href">
            {{ hero.primaryCta.label }}
            <svg class="ico" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 18L18 6M8 6h10v10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
          <a class="btn btn--outline" :href="hero.secondaryCta.href">{{ hero.secondaryCta.label }}</a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/*
  The navbar and this section together fill exactly one screen. Type and
  spacing scale with the window height (vh) so the copy always fits; on very
  short windows the section grows rather than clipping.
*/
.hero {
  --avail: calc(100vh - var(--header-h));
  position: relative;
  display: flex;
  min-height: var(--avail);
  overflow: hidden;
}

@supports (height: 100svh) {
  .hero {
    --avail: calc(100svh - var(--header-h));
  }
}

.hero__defs {
  position: absolute;
}

.hero__grid {
  position: relative;
  z-index: 2;
  display: flex;
  flex: 1;
  align-items: center;
  padding-block: clamp(1.75rem, 6vh, 5rem);
  /* Lets clicks reach the labels on the image; the copy re-enables them. */
  pointer-events: none;
}

/* ---------- copy ---------- */
.hero__copy {
  max-width: 610px;
  pointer-events: auto;
}

h1 {
  margin-top: clamp(1rem, 3vh, 1.75rem);
  font-size: clamp(2.5rem, min(5.3vw, 9.4vh), 4.5rem);
  line-height: 1;
  letter-spacing: -0.045em;
  /* Fill each line in turn, as on the cover, instead of balancing them. */
  text-wrap: wrap;
}

.hero__accent {
  color: var(--blue);
}

.hero__lede {
  max-width: 30rem;
  margin-top: clamp(1rem, 2.8vh, 1.6rem);
  font-size: clamp(1.05rem, 1.5vw, 1.25rem);
  line-height: 1.5;
}

/* Short gold rule, a motif from the brochure. */
.hero__rule {
  display: block;
  width: 64px;
  height: 4px;
  margin-top: clamp(1rem, 2.8vh, 1.5rem);
  border-radius: 2px;
  background: var(--gold);
}

.hero__cta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: clamp(1.25rem, 3.6vh, 2.25rem);
}

.hero__cta .btn {
  min-height: clamp(48px, 7vh, 58px);
}

/* ---------- wave image ---------- */
.hero__visual {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.hero__band,
.hero__photo {
  position: absolute;
  inset: 0;
}

/* Brightest at the top-right corner, deepening towards the crest. */
.hero__band {
  background: linear-gradient(to bottom left, #12a5ff 0%, #2f55f0 34%, #10206e 68%);
  clip-path: url(#hero-wave-band);
}

/* The blue-to-navy ground shows in the low tail on the left, where the
   photo fades out, like the blue block on the cover. */
.hero__photo {
  background: linear-gradient(90deg, var(--blue) 0%, #14297f 24%, #0a1c3d 46%);
  clip-path: url(#hero-wave-photo);
}

.hero__photo img {
  position: absolute;
  inset: 0 0 0 24%;
  width: 76%;
  max-width: none;
  height: 100%;
  object-fit: cover;
  object-position: 50% 62%;
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 20%);
  mask-image: linear-gradient(90deg, transparent 0%, #000 20%);
}

/* Deep navy at the top of the photo, so the crest reads as one dark shape. */
.hero__photo::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(8, 24, 62, 0.7) 30%, rgba(8, 24, 62, 0.25) 52%, rgba(8, 24, 62, 0) 68%);
}

/* ---------- labels on the image ---------- */
.hero__labels li {
  position: absolute;
  z-index: 2;
  max-width: 11.5rem;
}

.hero__labels li:nth-child(1) {
  left: 60%;
  top: 46%;
}

.hero__labels li:nth-child(2) {
  left: 84.5%;
  top: 67%;
}

.hero__labels a {
  position: relative;
  display: block;
  padding-left: 1.1rem;
  color: #fff;
  font-size: clamp(0.68rem, 0.82vw, 0.8rem);
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: 0.05em;
  text-decoration: none;
  text-transform: uppercase;
}

.hero__labels a::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.32em;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #fff;
}

.hero__labels a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

/* ---------- stacked layout: copy on top, the wave fills what is left ---------- */
@media (max-width: 900px) {
  .hero {
    flex-direction: column;
  }

  .hero__grid {
    flex: 0 0 auto;
    padding-bottom: 0;
  }

  .hero__copy {
    max-width: none;
  }

  h1 {
    font-size: clamp(2.3rem, min(9vw, 7vh), 3.75rem);
  }

  .hero__visual {
    position: relative;
    inset: auto;
    order: 2;
    flex: 1 1 auto;
    min-height: 230px;
    margin-top: clamp(0.5rem, 2vh, 1.5rem);
  }

  .hero__band {
    clip-path: url(#hero-wave-band-sm);
  }

  .hero__photo {
    background: #0a1c3d;
    clip-path: url(#hero-wave-photo-sm);
  }

  .hero__photo img {
    inset: 0;
    width: 100%;
    object-position: 50% 78%;
    -webkit-mask-image: none;
    mask-image: none;
  }

  .hero__photo::after {
    background: linear-gradient(180deg, rgba(8, 24, 62, 0.75) 16%, rgba(8, 24, 62, 0.25) 46%, rgba(8, 24, 62, 0) 62%);
  }

  .hero__labels {
    display: none;
  }
}

/* Small, short phones: drop the second button so the image still shows. */
@media (max-width: 480px) and (max-height: 720px) {
  .hero__cta .btn--outline {
    display: none;
  }

  .hero__visual {
    min-height: 170px;
  }
}
</style>
