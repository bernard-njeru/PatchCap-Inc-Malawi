<script setup>
// One service: a full-width band with the illustration, then the steps
// beside an animated walkthrough.
import IsoArt from './IsoArt.vue'
import ProcessPlayer from './ProcessPlayer.vue'
import RichTitle from './RichTitle.vue'

defineProps({
  service: { type: Object, required: true },
})
</script>

<template>
  <section :id="service.id" class="svc">
    <div class="band" :class="[`band--${service.band}`, { 'on-ink': service.band === 'navy' }]">
      <svg v-if="service.band === 'sky'" class="band__clouds" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g fill="#fff">
          <path d="M96 128a26 26 0 0 1 48-14 20 20 0 0 1 34 10h2a16 16 0 0 1 0 32H104a18 18 0 0 1-8-28z" opacity=".9" />
          <path d="M960 92a30 30 0 0 1 56-16 24 24 0 0 1 40 12h2a19 19 0 0 1 0 38H970a21 21 0 0 1-10-34z" />
          <path d="M1040 300a22 22 0 0 1 40-12 17 17 0 0 1 29 8h2a14 14 0 0 1 0 28h-64a15 15 0 0 1-7-24z" opacity=".75" />
          <path d="M180 320a18 18 0 0 1 33-10 14 14 0 0 1 24 7h1a11 11 0 0 1 0 23h-52a12 12 0 0 1-6-20z" opacity=".7" />
        </g>
      </svg>
      <svg v-else class="band__skyline" viewBox="0 0 1200 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path
          d="M0 160V118h40V96h28v22h22V70h36v48h20V88h30v30h26V54h40v64h24V100h34v18h30V76h26v42h40V92h22V60h44v58h18V84h36v34h30V102h28v16h22V66h38v52h26V90h30v28h24V48h42v70h20V94h28v24h34V80h26v38h40V58h36v60h22V96h30v22h28V74h34v44h24V100h36v60z"
        />
      </svg>

      <!-- Illustration on the left, text on the right. -->
      <div class="band__inner wrap">
        <div class="band__art"><IsoArt :name="service.art" /></div>
        <div v-reveal class="band__copy">
          <RichTitle class="h2 band__title" :text="service.title" />
          <p class="soft">{{ service.lead }}</p>
        </div>
      </div>
    </div>

    <div class="section body">
      <div class="wrap">
        <!-- How it works: the steps beside an animated walkthrough. -->
        <ProcessPlayer
          :name="service.player"
          :steps="service.steps"
          :labels="service.playerLabels"
          :title="service.playerTitle"
          :actors="service.playerActors"
          :heading="service.stepsTitle"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ---------- band ---------- */
.band {
  position: relative;
  overflow: hidden;
  padding-block: clamp(4rem, 8vw, 6rem);
}

.band--navy {
  background:
    radial-gradient(ellipse 45% 70% at 25% 60%, rgba(53, 81, 241, 0.32), transparent 70%),
    var(--navy);
}

.band--sky {
  background: linear-gradient(180deg, #d9e3ff 0%, #eef2ff 62%, #ffffff 100%);
}

.band__clouds,
.band__skyline {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.band__skyline {
  top: auto;
  height: 38%;
  fill: rgba(255, 255, 255, 0.035);
}

.band__inner {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(2rem, 5vw, 4.5rem);
  align-items: center;
}

.band__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
}

.band__title {
  max-width: 16ch;
  font-size: clamp(2.1rem, 4.4vw, 3.4rem);
  font-weight: 800;
}

.band__copy p {
  max-width: 34rem;
  font-size: 1.05rem;
}


.band__art {
  height: clamp(220px, 30vw, 380px);
}

.band__art :deep(.iso-art) {
  width: 100%;
  height: 100%;
}

/* Phones and small tablets: stack, text first, art below. */
@media (max-width: 860px) {
  .band__inner {
    grid-template-columns: 1fr;
  }

  .band__copy {
    order: -1;
  }

  .band__art {
    height: clamp(200px, 50vw, 300px);
  }
}

/* ---------- body ---------- */
.body {
  padding-top: clamp(5rem, 9vw, 7rem);
}
</style>
