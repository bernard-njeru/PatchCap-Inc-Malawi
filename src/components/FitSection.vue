<script setup>
import AppIcon from './AppIcon.vue'
import IsoArt from './IsoArt.vue'
import RichTitle from './RichTitle.vue'
import { fit } from '../content/malawi'
</script>

<template>
  <section class="section section--ground">
    <div class="wrap">
      <div v-reveal class="head">
        <RichTitle class="h2" :text="fit.title" />
        <p class="soft">{{ fit.text }}</p>
      </div>

      <div class="panels">
        <article v-for="panel in fit.panels" :key="panel.title" v-reveal class="panel">
          <div class="panel__art"><IsoArt :name="panel.art" /></div>
          <div class="panel__body">
            <h3>{{ panel.title }}</h3>
            <ul class="checks">
              <li v-for="item in panel.items" :key="item">{{ item }}</li>
            </ul>
            <a class="more" :href="panel.href">See the steps <AppIcon name="arrow-right" :stroke="2.4" /></a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* The two services side by side: art on top, then the checklist. */
.panels {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
  max-width: 1040px;
  margin: clamp(2.5rem, 5vw, 3.5rem) auto 0;
}

.panel {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--r-lg);
  background: var(--paper);
}

.panel__art {
  height: 180px;
  padding: 1.5rem 2rem;
  background: linear-gradient(180deg, #f6f8fc, #eceff6);
}

.panel__art :deep(.iso-art) {
  width: 100%;
  height: 100%;
}

.panel__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  padding: clamp(1.25rem, 2.5vw, 1.75rem) clamp(1.25rem, 3vw, 2rem);
}

.panel h3 {
  font-size: 1.3rem;
}

.panel .checks {
  margin-top: 1rem;
  font-size: 0.95rem;
}

.panel .more {
  margin-top: auto;
  padding-top: 1.25rem;
}

@media (max-width: 720px) {
  .panels {
    grid-template-columns: 1fr;
  }

  .panel__art {
    height: 140px;
  }
}
</style>
