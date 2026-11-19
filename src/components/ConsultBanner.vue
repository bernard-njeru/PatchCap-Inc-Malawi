<script setup>
import AppIcon from './AppIcon.vue'
import { consult, contact } from '../content/malawi'
</script>

<template>
  <section class="consult on-ink">
    <img
      class="consult__photo"
      :src="consult.image.src"
      :srcset="consult.image.srcset"
      sizes="(max-width: 760px) 100vw, 55vw"
      :alt="consult.image.alt"
      loading="lazy"
      width="1200"
      height="900"
    />
    <div class="wrap consult__inner">
      <div v-reveal class="consult__copy">
        <h2 class="h2">{{ consult.title }}</h2>
        <p class="soft">{{ consult.text }}</p>
        <div class="consult__actions">
          <a class="btn btn--outline" :href="contact.phoneHref">
            <AppIcon name="phone" :stroke="2.2" /> {{ contact.phoneDisplay }}
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.consult {
  position: relative;
  overflow: hidden;
  background: var(--navy-deep);
}

/* The photo's own background is navy, so it blends into the band. */
.consult__photo {
  position: absolute;
  top: 0;
  right: 0;
  width: 58%;
  height: 100%;
  object-fit: cover;
  object-position: 70% 50%;
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 38%);
  mask-image: linear-gradient(90deg, transparent 0%, #000 38%);
}

.consult__inner {
  position: relative;
  padding-block: clamp(3.5rem, 7vw, 5.5rem);
}

.consult__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
  max-width: 30rem;
}

.consult__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 0.75rem;
}

@media (max-width: 760px) {
  .consult__photo {
    position: relative;
    width: 100%;
    height: 220px;
    -webkit-mask-image: linear-gradient(180deg, #000 55%, transparent 100%);
    mask-image: linear-gradient(180deg, #000 55%, transparent 100%);
  }

  .consult__inner {
    padding-top: 0.5rem;
  }
}
</style>
