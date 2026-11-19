<script setup>
// Flag of Malawi (2:3): black, red and green bands, with a red rising sun of
// 31 rays on the black band.
const W = 900
const H = 600
const cx = W / 2
const cy = 200 // sun centre sits on the bottom edge of the black band
const r = 85
const rays = Array.from({ length: 31 }, (_, i) => {
  // Fan the rays across the upper half, from left horizon to right.
  const a = Math.PI + (Math.PI * (i + 0.5)) / 31
  const half = Math.PI / 31 / 2.2
  const inner = r * 0.92
  const outer = r * 1.95
  const p = (rad, ang) => `${(cx + rad * Math.cos(ang)).toFixed(1)},${(cy + rad * Math.sin(ang)).toFixed(1)}`
  return `${p(inner, a - half)} ${p(outer, a)} ${p(inner, a + half)}`
})
</script>

<template>
  <svg class="mw-flag" viewBox="0 0 900 600" role="img" aria-label="Flag of Malawi">
    <rect width="900" height="200" fill="#000" />
    <rect y="200" width="900" height="200" fill="#ce1126" />
    <rect y="400" width="900" height="200" fill="#339e35" />
    <g fill="#ce1126">
      <polygon v-for="(points, i) in rays" :key="i" :points="points" />
      <path :d="`M${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx + r} ${cy}Z`" />
    </g>
  </svg>
</template>

<style>
.mw-flag {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 3px;
  box-shadow: 0 6px 18px -6px rgba(0, 0, 0, 0.45);
}
</style>
