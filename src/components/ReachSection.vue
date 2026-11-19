<script setup>
// Dotted world map with arcs from supplier regions into Lilongwe. The dot
// data is pre-generated (src/art/world-map.json) so nothing is computed at
// runtime. Origin points are illustrative, not a list of markets.
import RichTitle from './RichTitle.vue'
import map from '../art/world-map.json'
import { reach } from '../content/malawi'

const target = map.lilongwe

const arcs = map.origins.map((o) => {
  const mx = (o.x + target.x) / 2
  const my = (o.y + target.y) / 2
  const dist = Math.hypot(target.x - o.x, target.y - o.y)
  return { ...o, d: `M${o.x} ${o.y}Q${mx} ${my - dist * 0.35} ${target.x} ${target.y}` }
})

const pct = (v, total) => `${(v / total) * 100}%`
</script>

<template>
  <section class="section reach">
    <div class="wrap">
      <div v-reveal class="head">
        <RichTitle class="h2" :text="reach.title" />
        <p class="soft">{{ reach.text }}</p>
      </div>

      <figure v-reveal class="map">
        <svg :viewBox="`0 0 ${map.width} ${map.height}`" aria-hidden="true">
          <path class="map__land" :d="map.land" />
          <path class="map__home" :d="map.malawi" />
          <path v-for="(arc, index) in arcs" :key="index" class="map__arc" :d="arc.d" />
          <g v-for="(arc, index) in arcs" :key="`o${index}`">
            <circle class="map__pulse" :cx="arc.x" :cy="arc.y" r="0.9" :style="{ animationDelay: `${index * 0.35}s` }" />
            <circle class="map__origin" :cx="arc.x" :cy="arc.y" r="0.75" />
          </g>
          <g :transform="`translate(${target.x} ${target.y})`">
            <ellipse cx="0" cy="0" rx="1.4" ry="0.6" fill="#0c2038" opacity=".2" />
            <path d="M0 0C-.8-1.6-2.6-2.9-2.6-4.9a2.6 2.6 0 0 1 5.2 0c0 2-1.8 3.3-2.6 4.9z" fill="#3551f1" />
            <circle cx="0" cy="-4.9" r="1" fill="#fff" />
          </g>
        </svg>

        <div class="map__label" :style="{ left: pct(target.x, map.width), top: pct(target.y, map.height) }">
          <strong>{{ reach.office.title }}</strong>
          <span>{{ reach.office.text }}</span>
        </div>

        <figcaption class="map__legend">
          <span><i class="dot dot--origin"></i>{{ reach.legend[0] }}</span>
          <span><i class="dot dot--home"></i>{{ reach.legend[1] }}</span>
        </figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.reach {
  background: var(--paper);
}

.map {
  position: relative;
  margin: clamp(2rem, 5vw, 3.5rem) 0 0;
}

.map svg {
  width: 100%;
  height: auto;
  overflow: visible;
}

.map__land {
  fill: none;
  stroke: #cdd3df;
  stroke-width: 0.62;
  stroke-linecap: round;
}

.map__home {
  fill: none;
  stroke: var(--blue);
  stroke-width: 0.8;
  stroke-linecap: round;
}

.map__arc {
  fill: none;
  stroke: var(--blue);
  stroke-width: 0.22;
  stroke-dasharray: 0.7 0.7;
  stroke-linecap: round;
  animation: arc-flow 2.4s linear infinite;
}

@keyframes arc-flow {
  to {
    stroke-dashoffset: -2.8;
  }
}

.map__origin {
  fill: var(--navy);
  stroke: #fff;
  stroke-width: 0.25;
}

.map__pulse {
  fill: var(--blue);
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
  animation: pulse 2.8s ease-out infinite;
}

@keyframes pulse {
  0% {
    opacity: 0.35;
    transform: scale(1);
  }
  100% {
    opacity: 0;
    transform: scale(3.2);
  }
}

/* Label card beside the Lilongwe pin. */
.map__label {
  position: absolute;
  display: flex;
  flex-direction: column;
  padding: 0.55rem 0.8rem;
  border-left: 3px solid var(--blue);
  border-radius: var(--r-sm);
  background: var(--paper);
  box-shadow: 0 10px 26px -12px rgba(15, 42, 74, 0.45);
  font-size: 0.78rem;
  line-height: 1.3;
  white-space: nowrap;
  transform: translate(28px, -110%);
}

.map__label strong {
  font-family: var(--font-display);
  font-size: 0.9rem;
}

.map__label span {
  color: var(--muted);
}

.map__legend {
  display: flex;
  justify-content: center;
  gap: 1.75rem;
  margin-top: 1.25rem;
  color: var(--muted);
  font-size: 0.82rem;
  font-weight: 500;
}

.map__legend span {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.dot--origin {
  border: 2px solid #fff;
  background: var(--navy);
  box-shadow: 0 0 0 1px var(--navy);
}

.dot--home {
  background: var(--blue);
}

@media (max-width: 640px) {
  .map__label {
    padding: 0.4rem 0.6rem;
    font-size: 0.7rem;
    transform: translate(14px, -120%);
  }

  .map__label strong {
    font-size: 0.78rem;
  }
}
</style>
