<script setup>
// "How it works" film. One clock drives everything, like a short video:
//
//   title card → for each step: a full-frame step card (who acts, what
//   happens), then the action on the set → end card → loop.
//
// The set is the isometric diorama from src/art/flows.js. Drawn in SVG and
// HTML rather than a video file, so it stays sharp at any size. It holds
// while off screen, has a pause button, and for people whose device asks for
// less motion it waits to be played. The step list beside it seeks to a step.
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import AppIcon from './AppIcon.vue'
import MalawiFlag from './MalawiFlag.vue'
import PatchCapLogo from './PatchCapLogo.vue'
import RichTitle from './RichTitle.vue'
import { flows } from '../art/flows.js'
import { scripts } from '../art/scripts.js'

const props = defineProps({
  name: { type: String, required: true },
  steps: { type: Array, required: true },
  labels: { type: Object, required: true },
  title: { type: Object, required: true },
  // Who acts in each step: { key: { icon | logo, label } }.
  actors: { type: Object, required: true },
  // Heading shown above the step list, with *accent* markup.
  heading: { type: String, default: '' },
  // Just the film, without the heading and step list (the hero overlay).
  filmOnly: { type: Boolean, default: false },
  // Play through once and emit `ended` instead of looping.
  once: { type: Boolean, default: false },
})

const emit = defineEmits(['ended'])

// `name` picks both the set (src/art/flows.js) and what happens on it
// (src/art/scripts.js).
const flow = flows[props.name]
const N = flow.nodes
const B = flow.box
const center = { x: B.cx, y: B.cy }
const script = scripts[props.name](N, center)

// ── Timeline (ms). ─────────────────────────────────────────────────────────
const TITLE_END = 4000
const BEATS = [
  [4800, 9400],
  [9400, 14000],
  [14000, 18800],
  [18800, 23600],
  [23600, 29600],
]
const END_AT = 30400
const STORY = 34400
// The clock runs longer than the story: it holds the composed title card
// for a moment, and before each step it stops for a full-frame step card.
const STEP_CARD = 3400
const INSERTS = [
  { at: 2300, dur: 1500, kind: 'hold' },
  ...BEATS.map(([at], i) => ({ at, dur: STEP_CARD, kind: 'step', i })),
]
const TOTAL = STORY + INSERTS.reduce((sum, ins) => sum + ins.dur, 0)
// Clock time to story time, and which insert is showing and how far in.
function clock(real) {
  let shift = 0
  for (const ins of INSERTS) {
    const start = ins.at + shift
    if (real < start) break
    if (real < start + ins.dur) return { s: ins.at, u: real - start, ins }
    shift += ins.dur
  }
  return { s: real - shift, u: -1, ins: null }
}
// Story time to clock time (an insert at that moment comes after it).
const realOf = (story) => story + INSERTS.filter((ins) => ins.at < story).reduce((sum, ins) => sum + ins.dur, 0)
// Each step on the clock: from its card to the end of its action.
const STEP_SPANS = BEATS.map(([a, b]) => [realOf(a), realOf(b)])

// ── Easing. ────────────────────────────────────────────────────────────────
const clamp = (x) => Math.min(Math.max(x, 0), 1)
const seg = (t, a, b) => clamp((t - a) / (b - a))
const out = (x) => 1 - (1 - x) ** 3
const inOut = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2)
const back = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.70158 * (x - 1) ** 3 + 1.70158 * (x - 1) ** 2)
const lerp = (a, b, p) => a + (b - a) * p
const mid = (A, B2) => ({ x: (A.x + B2.x) / 2, y: (A.y + B2.y) / 2 })
const window1 = (t, a, b, fadeIn = 300, fadeOut = 400) => Math.min(out(seg(t, a, a + fadeIn)), 1 - seg(t, b - fadeOut, b))

// ── Stage geometry. ────────────────────────────────────────────────────────
const wide = ref(true)
const VW = computed(() => (wide.value ? 1000 : 800))
const VH = computed(() => (wide.value ? 625 : 1000))
// Zoom 1 fits the whole set in the stage.
const fit = computed(() => Math.min((VW.value * 0.92) / B.w, (VH.value * 0.86) / B.h))

const truckEnd = { x: flow.truckAt.x + flow.truckTravel.x, y: flow.truckAt.y + flow.truckTravel.y }
// How far along the road the truck is: driving in a window, or parked.
const truckMove = (t) => {
  if (script.truck.drive) return inOut(seg(t, ...script.truck.drive))
  return script.truck.parked === 'end' ? 1 : 0
}
const truckPoint = (m) => ({ x: lerp(flow.truckAt.x, truckEnd.x, m), y: lerp(flow.truckAt.y, truckEnd.y, m) })

// Camera keyframes: what to look at (scene units), how close, and where on
// the stage it sits (ax, ay as fractions of the stage). The title and end
// shots are shared; the script supplies the rest.
const KEYS = computed(() => {
  const titleShot = wide.value ? { ax: 0.3, ay: 0.5, z: 0.62 } : { ax: 0.5, ay: 0.3, z: 0.9 }
  const look = (f) => (f === 'truck' ? flow.truckAt : f === 'truck-end' ? truckEnd : f)
  return [
    { t: 0, f: center, ...titleShot },
    { t: TITLE_END - 500, f: center, ...titleShot },
    { t: TITLE_END + 500, f: center, z: 1, ax: 0.5, ay: 0.5 },
    ...script.keys.map((k) => ({ ax: 0.5, ay: 0.5, ...k, f: look(k.f) })),
    // Pull back for the end card.
    { t: END_AT - 500, f: center, z: 1, ax: 0.5, ay: 0.5 },
    { t: STORY, f: center, z: 0.88, ax: 0.5, ay: 0.5 },
  ]
})

function camera(t) {
  const keys = KEYS.value
  let i = keys.findIndex((k) => k.t > t)
  if (i <= 0) i = i === 0 ? 1 : keys.length - 1
  const a = keys[i - 1]
  const b = keys[i]
  const p = inOut(seg(t, a.t, b.t))
  let f = { x: lerp(a.f.x, b.f.x, p), y: lerp(a.f.y, b.f.y, p) }
  // While the truck drives, the camera rides with it.
  const drive = script.truck.drive
  if (drive && t >= drive[0] && t <= drive[1] + 100) f = truckPoint(truckMove(t))
  return { f, z: lerp(a.z, b.z, p), ax: lerp(a.ax, b.ax, p), ay: lerp(a.ay, b.ay, p) }
}

// Curve between two parties, bowed towards the upper right so it never cuts
// through a building.
const control = (A, C) => {
  const dx = C.x - A.x
  const dy = C.y - A.y
  const len = Math.hypot(dx, dy) || 1
  let nx = dy / len
  let ny = -dx / len
  if (nx - ny < 0) {
    nx = -nx
    ny = -ny
  }
  return { x: (A.x + C.x) / 2 + nx * 70, y: (A.y + C.y) / 2 + ny * 70 }
}
const along = (A, C, p) => {
  const c = control(A, C)
  const u = 1 - p
  return { x: u * u * A.x + 2 * u * p * c.x + p * p * C.x, y: u * u * A.y + 2 * u * p * c.y + p * p * C.y }
}
const curve = (A, C) => {
  const c = control(A, C)
  return `M${A.x} ${A.y}Q${c.x} ${c.y} ${C.x} ${C.y}`
}

// ── Clock and state. ───────────────────────────────────────────────────────
const t = ref(0)
const loops = ref(0)
const started = ref(false)
const playing = ref(false)
const visible = ref(false)
const root = ref(null)

// Poster frame before it plays: the title card.
const T = computed(() => (started.value ? t.value : 2900))

const f = computed(() => {
  const { s: time, u, ins } = clock(T.value)
  const card = ins && ins.kind === 'step' ? ins : null
  const cam = camera(time)
  const zoom = fit.value * cam.z
  const cameraTransform = `translate(${VW.value * cam.ax} ${VH.value * cam.ay}) scale(${zoom}) translate(${-cam.f.x} ${-cam.f.y})`

  const beat = BEATS.findIndex(([a, b]) => time >= a && time < b)

  // Documents, invoices and payments in flight.
  const tokens = []
  for (const fl of script.flights) {
    const raw = seg(time, fl.a, fl.b)
    if (raw <= 0 || raw >= 1) continue
    tokens.push({
      type: fl.type,
      mwk: fl.mwk,
      ...along(N[fl.from].at, N[fl.to].at, inOut(raw)),
      opacity: Math.min(1, raw * 6, (1 - raw) * 6),
    })
  }

  // Review ticks over each party, popping in one by one.
  const checks = script.checks
    .map((c) => ({ at: N[c.at].at, p: back(seg(time, c.t, c.t + 350)) }))
    .filter((c) => time < script.checksUntil && c.p > 0)

  // Lines appear as each contract or obligation is made, then stay to the end.
  const keep = 1 - seg(time, END_AT, END_AT + 600)
  const lines = script.lines.map((l) => ({
    d: curve(N[l.from].at, N[l.to].at),
    o: out(seg(time, l.a, l.a + 700)) * keep,
    label: props.labels[l.label],
    at: along(N[l.from].at, N[l.to].at, 0.5),
  }))

  // Short notes that pop up over a party for a moment.
  const notes = script.notes.map((n) => ({ ...N[n.at].at, label: props.labels[n.label], o: window1(time, n.a, n.b) })).filter((n) => n.o > 0)

  // Which party tags light up.
  const active = script.active[beat] || []

  const ring = script.ring
  const ringP = seg(time, ring.a, ring.b)
  const m = truckMove(time)

  // Title and end cards.
  const titleIn = time < TITLE_END + 200
  const titleOut = inOut(seg(time, TITLE_END - 900, TITLE_END - 200))
  const endIn = out(seg(time, END_AT, END_AT + 700))
  const endFromLoop = loops.value > 0 ? 1 - seg(time, 0, 600) : 0

  return {
    cameraTransform,
    beat,
    tokens,
    checks,
    lines,
    notes,
    active,
    ringAt: N[ring.at].at,
    ringScale: 1 + ((ringP * 3) % 1) * 1.6,
    ringOpacity: time > ring.a && time < ring.b ? 0.55 * (1 - ((ringP * 3) % 1)) : 0,
    truck: `translate(${(flow.truckTravel.x * m).toFixed(1)} ${(flow.truckTravel.y * m).toFixed(1)})`,
    roadLabel: script.roadLabel ? window1(time, script.roadLabel.a, script.roadLabel.b) : 0,
    setDim: Math.max(
      titleIn ? 1 - inOut(seg(time, TITLE_END - 500, TITLE_END + 200)) : 0,
      card ? Math.min(out(seg(u, 0, 450)), 1 - inOut(seg(u, card.dur - 550, card.dur))) : 0,
      endIn * 0.85,
      endFromLoop * 0.85,
    ),

    titleIn,
    title: { opacity: 1 - titleOut, transform: `scale(${1 - 0.04 * titleOut})` },
    brand: { opacity: out(seg(time, 100, 700)), transform: `translateY(${(1 - out(seg(time, 100, 700))) * 0.8}em) scale(${0.94 + 0.06 * out(seg(time, 100, 700))})` },
    flag: { opacity: out(seg(time, 600, 1100)), transform: `translateY(${(1 - out(seg(time, 600, 1100))) * 0.6}em)` },
    divider: out(seg(time, 400, 1000)),
    titleLines: props.title.lines.map((_, i) => out(seg(time, 700 + i * 140, 1300 + i * 140))),

    // Full-frame step card.
    card: card ? card.i : -1,
    cardFrame: card ? { opacity: Math.min(out(seg(u, 150, 600)), 1 - inOut(seg(u, card.dur - 650, card.dur - 100))) } : {},
    cardWho: card ? { opacity: out(seg(u, 250, 800)), transform: `translateY(${(1 - out(seg(u, 250, 800))) * 0.8}em) scale(${0.94 + 0.06 * out(seg(u, 250, 800))})` } : {},
    cardDivider: card ? out(seg(u, 450, 1000)) : 0,
    cardLines: card ? [out(seg(u, 600, 1150)), out(seg(u, 800, 1350))] : [0, 0],
    // The step being told, on its card or in its action.
    current: card ? card.i : beat,

    end: Math.max(endIn, endFromLoop),
    progress: T.value / TOTAL,
  }
})

// ── The clock: runs while playing and on screen. ───────────────────────────
let raf = 0
let last = 0
function frame(now) {
  const dt = last ? Math.min(now - last, 100) : 0
  last = now
  t.value += dt
  if (t.value >= TOTAL) {
    if (props.once) {
      // Hold on the end card and let the parent close the film.
      t.value = TOTAL - 1
      playing.value = false
      emit('ended')
      return
    }
    t.value -= TOTAL
    loops.value += 1
  }
  raf = requestAnimationFrame(frame)
}
watch([playing, visible], ([p, v]) => {
  if (p && v && !raf) {
    last = 0
    raf = requestAnimationFrame(frame)
  } else if (!(p && v) && raf) {
    cancelAnimationFrame(raf)
    raf = 0
  }
})

function play() {
  if (!started.value) {
    t.value = 0
    started.value = true
  }
  playing.value = true
}
function pause() {
  playing.value = false
}
// Step list: jump to a step's card (and start playing if it hadn't).
function seek(index) {
  started.value = true
  t.value = STEP_SPANS[index][0]
  loops.value = 0
  playing.value = true
}
// How far through each step the clock is, for the list's progress bars.
const stepProgress = (i) => (started.value ? clamp((T.value - STEP_SPANS[i][0]) / (STEP_SPANS[i][1] - STEP_SPANS[i][0])) : 0)

let observer
let mq
const onMq = () => (wide.value = mq.matches)
onMounted(() => {
  mq = window.matchMedia('(min-width: 720px)')
  onMq()
  mq.addEventListener('change', onMq)
  observer = new IntersectionObserver(([entry]) => (visible.value = entry.isIntersecting), { threshold: 0.25 })
  observer.observe(root.value)
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) play()
})
onBeforeUnmount(() => {
  observer?.disconnect()
  mq?.removeEventListener('change', onMq)
  cancelAnimationFrame(raf)
})

const pillW = (text, size = 4.9) => text.length * size + 18
const tagKeys = ['supplier', 'patchcap', 'customer']
</script>

<template>
  <div ref="root" class="how" :class="{ 'how--film-only': filmOnly }">
    <RichTitle v-if="!filmOnly" class="h2 how__head" :text="heading" />

    <!-- The steps as text: click one to jump the film to it. -->
    <ol v-if="!filmOnly" class="how__steps">
      <li v-for="(item, i) in steps" :key="item.title" class="step-item">
        <button
          type="button"
          class="step-row"
          :class="{ 'is-active': started && f.current === i, 'is-done': started && stepProgress(i) >= 1 }"
          @click="seek(i)"
        >
          <span class="step-row__num" aria-hidden="true">{{ i + 1 }}</span>
          <span class="sr-only">Step {{ i + 1 }}:</span>
          <strong>{{ item.title }}</strong>
          <!-- Shown in the film; kept here for screen readers, as the film is hidden from them. -->
          <span class="sr-only">{{ item.detail }}</span>
        </button>
        <!-- Line down to the next step; fills as the film moves through this one. -->
        <span v-if="i < steps.length - 1" class="step-item__line" aria-hidden="true">
          <span :style="{ transform: `scaleY(${stepProgress(i)})` }"></span>
        </span>
      </li>
    </ol>

    <div class="film-wrap">
    <div class="film" role="group" :aria-label="`Animated walkthrough: ${title.plain}`">
      <span class="blob blob--a" aria-hidden="true"></span>
      <span class="blob blob--b" aria-hidden="true"></span>
      <span class="halo halo--inner" aria-hidden="true"></span>
      <span class="halo halo--outer" aria-hidden="true"></span>

      <svg class="film__svg" :viewBox="`0 0 ${VW} ${VH}`" aria-hidden="true" focusable="false">
        <g :transform="f.cameraTransform" :opacity="1 - f.setDim">
          <g v-html="flow.svg"></g>

          <!-- Contract lines between the parties. -->
          <g v-for="(line, i) in f.lines" :key="`l${i}`" :opacity="line.o">
            <path class="film__line" :d="line.d" />
            <g :transform="`translate(${line.at.x} ${line.at.y})`">
              <rect :x="-pillW(line.label) / 2" y="-9" :width="pillW(line.label)" height="18" rx="9" class="film__pill" />
              <text y="3.2" text-anchor="middle" class="film__pill-text">{{ line.label }}</text>
            </g>
          </g>

          <!-- Delivery label on the road. -->
          <g v-if="script.roadLabel" :opacity="f.roadLabel" :transform="`translate(${flow.road.x - 70} ${flow.road.y + 66})`">
            <rect :x="-pillW(labels[script.roadLabel.label]) / 2" y="-9" :width="pillW(labels[script.roadLabel.label])" height="18" rx="9" class="film__pill film__pill--dark" />
            <text y="3.2" text-anchor="middle" class="film__pill-text film__pill-text--light">{{ labels[script.roadLabel.label] }}</text>
          </g>

          <g :transform="f.truck" v-html="flow.truck"></g>
          <g v-html="flow.front"></g>

          <!-- Review pulse around Patch Cap. -->
          <circle :cx="f.ringAt.x" :cy="f.ringAt.y" :r="22 * f.ringScale" class="film__ring" :opacity="f.ringOpacity" />

          <g v-for="(c, i) in f.checks" :key="`c${i}`" :transform="`translate(${c.at.x} ${c.at.y - 26}) scale(${c.p})`">
            <circle r="11" class="film__check" />
            <path d="M-5 0.5l3.4 3.4L5.5-3.5" class="film__check-mark" />
          </g>

          <!-- Notes over a party, for a moment. -->
          <g v-for="(n, i) in f.notes" :key="`n${i}`" :opacity="n.o" :transform="`translate(${n.x} ${n.y - 48})`">
            <rect :x="-pillW(n.label) / 2" y="-9" :width="pillW(n.label)" height="18" rx="9" class="film__pill film__pill--gold" />
            <text y="3.2" text-anchor="middle" class="film__pill-text film__pill-text--dark">{{ n.label }}</text>
          </g>

          <!-- Documents and payments in flight. -->
          <g v-for="(tok, i) in f.tokens" :key="`t${i}`" :transform="`translate(${tok.x} ${tok.y})`" :opacity="tok.opacity">
            <g v-if="tok.type === 'invoice'" class="film__token">
              <rect x="-10" y="-13" width="20" height="26" rx="2.5" fill="#fff" />
              <rect x="-6" y="-8" width="9" height="2.4" rx="1" fill="#0f2a4a" />
              <rect x="-6" y="-3" width="12" height="1.6" fill="#c3cad8" />
              <rect x="-6" y="1" width="12" height="1.6" fill="#c3cad8" />
              <rect x="-6" y="5.5" width="12" height="3.4" rx="1" fill="#f0ad0c" />
            </g>
            <g v-else-if="tok.type === 'doc'" class="film__token">
              <rect x="-10" y="-13" width="20" height="26" rx="2.5" fill="#fff" />
              <rect x="-6" y="-8" width="12" height="3" rx="1" fill="#3551f1" />
              <rect x="-6" y="-2" width="12" height="1.6" fill="#c3cad8" />
              <rect x="-6" y="2" width="12" height="1.6" fill="#c3cad8" />
              <rect x="-6" y="6" width="7" height="1.6" fill="#c3cad8" />
            </g>
            <g v-else class="film__token">
              <circle r="12" fill="#f0ad0c" />
              <circle r="8.5" fill="#ffcf5a" />
              <text v-if="tok.mwk" y="2.6" text-anchor="middle" class="film__coin-text">MWK</text>
            </g>
          </g>

          <!-- Party name tags. -->
          <g
            v-for="key in tagKeys"
            :key="key"
            :transform="`translate(${N[key].label.x} ${N[key].label.y})`"
            class="film__tag"
            :class="{ 'is-active': f.active.includes(key) }"
          >
            <rect :x="-pillW(labels[key], 5.6) / 2" y="-12" :width="pillW(labels[key], 5.6)" height="24" rx="12" />
            <text y="3.6" text-anchor="middle">{{ labels[key] }}</text>
          </g>
        </g>
      </svg>

      <!-- Title card: the brand and Malawi on the left, the title on the right. -->
      <div v-if="f.titleIn" class="title-card" :style="f.title" aria-hidden="true">
        <div class="tc-brand">
          <div :style="f.brand" class="tc-brand__id">
            <span class="tc-brand__mark"><PatchCapLogo mark /></span>
            <span class="tc-brand__name">{{ title.company }}</span>
          </div>
          <div class="tc-brand__flag" :style="f.flag">
            <MalawiFlag />
            <span>{{ title.country }}</span>
          </div>
        </div>
        <span class="tc-divider" :style="{ transform: `scaleY(${f.divider})` }"></span>
        <span class="tc-head">
          <span v-for="(line, i) in title.lines" :key="i" class="tc-line">
            <span :style="{ transform: `translateY(${(1 - f.titleLines[i]) * 110}%)` }">
              <template v-if="line.brand">{{ line.pre }}<em>{{ line.brand }}</em></template>
              <template v-else>{{ line.text }}</template>
            </span>
          </span>
        </span>
      </div>

      <!-- Step card, full frame: who acts on the left, what happens on the right. -->
      <div v-if="f.card >= 0" class="title-card step-card" :style="f.cardFrame" aria-hidden="true">
        <div class="sc-who" :style="f.cardWho">
          <span class="sc-who__num">Step {{ f.card + 1 }}</span>
          <span class="sc-who__avatar" :class="`sc-who__avatar--${steps[f.card].actor}`">
            <PatchCapLogo v-if="actors[steps[f.card].actor].logo" mark />
            <AppIcon v-else :name="actors[steps[f.card].actor].icon" :stroke="1.8" />
          </span>
          <span class="sc-who__name">{{ actors[steps[f.card].actor].label }}</span>
        </div>
        <span class="tc-divider" :style="{ transform: `scaleY(${f.cardDivider})` }"></span>
        <div class="sc-what">
          <span class="tc-line">
            <span class="sc-what__title" :style="{ transform: `translateY(${(1 - f.cardLines[0]) * 110}%)` }">{{ steps[f.card].title }}</span>
          </span>
          <span class="sc-what__text" :style="{ opacity: f.cardLines[1], transform: `translateY(${(1 - f.cardLines[1]) * 0.6}em)` }">{{ steps[f.card].detail }}</span>
        </div>
      </div>

      <!-- End card. -->
      <div class="endcard" :style="{ opacity: f.end, pointerEvents: 'none' }" aria-hidden="true">
        <span class="endcard__logo" :style="{ transform: `scale(${0.9 + 0.1 * f.end})` }"><PatchCapLogo /></span>
        <span class="endcard__line">{{ title.endLine }}</span>
        <span class="endcard__sub">{{ title.endSub }}</span>
      </div>

      <span class="film__progress" aria-hidden="true"><span :style="{ transform: `scaleX(${f.progress})` }"></span></span>

      <!-- Shown only while paused, or before it starts for people who ask
           their device for less motion. -->
      <button v-if="!playing" type="button" class="overlay" :aria-label="started ? 'Resume walkthrough' : 'Play walkthrough'" @click="play">
        <span class="play-ring">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" /></svg>
        </span>
        <span class="overlay__text">{{ started ? 'Resume' : `Watch: ${title.plain}` }}</span>
      </button>

      <button v-if="started" type="button" class="pause" :aria-label="playing ? 'Pause walkthrough' : 'Resume walkthrough'" @click="playing ? pause() : play()">
        <svg v-if="playing" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /></svg>
        <svg v-else viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" /></svg>
      </button>
    </div>

    </div>
  </div>
</template>

<style scoped>
/* Heading and steps on the left, the film on the right. */
.how {
  display: grid;
  grid-template-columns: minmax(0, 0.78fr) minmax(0, 1.22fr);
  grid-template-areas:
    'head film'
    'steps film';
  grid-template-rows: auto 1fr;
  gap: 1.5rem clamp(2rem, 4vw, 3.5rem);
  align-items: start;
}

.how__head {
  grid-area: head;
}

/* Film only: one column, the film fills it. */
.how--film-only {
  display: block;
}

.how--film-only .film-wrap {
  margin-inline: auto;
}

/* Sized from the window height so the whole film fits on one screen. */
.film-wrap {
  grid-area: film;
  align-self: center;
  container-type: inline-size;
  width: 100%;
  max-width: min(100%, calc((100vh - var(--header-h) - 80px) * 1.6));
  margin-left: auto;
}

@supports (height: 100svh) {
  .film-wrap {
    max-width: min(100%, calc((100svh - var(--header-h) - 80px) * 1.6));
  }
}

/* ---------- step list: numbered circles joined by a line ---------- */
.how__steps {
  grid-area: steps;
  display: grid;
  gap: 0;
}

.step-item {
  position: relative;
}

.step-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 100%;
  padding: 0.7rem 0;
  border: 0;
  background: none;
  color: var(--ink);
  text-align: left;
  cursor: pointer;
}

.step-row__num {
  position: relative;
  z-index: 1;
  display: grid;
  flex: none;
  place-items: center;
  width: 38px;
  height: 38px;
  border: 2px solid var(--line);
  border-radius: 50%;
  background: var(--paper);
  color: var(--muted);
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 700;
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease,
    color 0.25s ease;
}

.step-row strong {
  font-family: var(--font-display);
  font-size: 1.08rem;
  line-height: 1.25;
  transition: color 0.25s ease;
}

.step-row:hover strong {
  color: var(--blue);
}

.step-row.is-done .step-row__num {
  border-color: var(--blue);
  color: var(--blue);
}

.step-row.is-active .step-row__num {
  border-color: var(--blue);
  background: var(--blue);
  color: #fff;
  box-shadow: 0 0 0 5px var(--blue-tint);
}

.step-row.is-active strong {
  color: var(--blue);
}

/* Connector from this circle to the next. */
.step-item__line {
  position: absolute;
  left: 18px;
  top: calc(50% + 19px);
  bottom: calc(-50% + 19px);
  width: 2px;
  background: var(--line);
}

.step-item__line span {
  display: block;
  height: 100%;
  background: var(--blue);
  transform-origin: top;
}

/* ---------- stage ---------- */
.film {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: 1.5rem;
  background:
    radial-gradient(ellipse 70% 60% at 50% 45%, #1b3d6b 0%, transparent 70%),
    linear-gradient(160deg, #10305a 0%, var(--navy-deep) 100%);
  isolation: isolate;
}

.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  opacity: 0.55;
  pointer-events: none;
}

.blob--a {
  top: -18%;
  left: -10%;
  width: 46%;
  aspect-ratio: 1;
  background: #3551f1;
}

.blob--b {
  right: -12%;
  bottom: -25%;
  width: 52%;
  aspect-ratio: 1;
  background: #1f6fd1;
  opacity: 0.35;
}

.halo {
  position: absolute;
  left: 50%;
  top: 50%;
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.halo--inner {
  width: 58%;
  aspect-ratio: 1;
}

.halo--outer {
  width: 86%;
  aspect-ratio: 1;
}

.film__svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.film__line {
  fill: none;
  stroke: #8fa0ff;
  stroke-width: 1.8;
  stroke-dasharray: 5 5;
  animation: film-dash 1.2s linear infinite;
}

@keyframes film-dash {
  to {
    stroke-dashoffset: -20;
  }
}

.film__pill {
  fill: #fff;
  stroke: rgba(53, 81, 241, 0.35);
}

.film__pill--dark {
  fill: var(--navy);
  stroke: rgba(255, 255, 255, 0.2);
}

.film__pill-text {
  fill: var(--blue);
  font-family: var(--font-body);
  font-size: 8.5px;
  font-weight: 700;
}

.film__pill-text--light {
  fill: #fff;
}

.film__pill--gold {
  fill: var(--gold);
  stroke: none;
}

.film__pill-text--dark {
  fill: #3d2a00;
}

.film__ring {
  fill: none;
  stroke: #8fa0ff;
  stroke-width: 2.5;
}

.film__check {
  fill: var(--blue);
  stroke: #fff;
  stroke-width: 2.5;
}

.film__check-mark {
  fill: none;
  stroke: #fff;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.film__token {
  filter: drop-shadow(0 4px 5px rgba(5, 15, 30, 0.45));
}

.film__coin-text {
  fill: #7a5200;
  font-family: var(--font-body);
  font-size: 5.6px;
  font-weight: 800;
}

.film__tag rect {
  fill: #fff;
  filter: drop-shadow(0 4px 8px rgba(5, 15, 30, 0.3));
  transition: fill 0.3s ease;
}

.film__tag text {
  fill: var(--navy);
  font-family: var(--font-display);
  font-size: 10px;
  font-weight: 700;
  transition: fill 0.3s ease;
}

.film__tag.is-active rect {
  fill: var(--blue);
}

.film__tag.is-active text {
  fill: #fff;
}

/* ---------- title card ---------- */
.title-card {
  --logo-mark: #fff;
  --logo-accent: var(--gold);
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) auto minmax(0, 1.15fr);
  gap: 6cqw;
  align-items: center;
  padding: 0 7cqw;
  color: #fff;
  pointer-events: none;
}

.tc-brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4cqw;
  text-align: center;
}

.tc-brand__id {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.6cqw;
}

.tc-brand__mark {
  display: block;
  height: clamp(56px, 13cqw, 132px);
}

.tc-brand__name {
  font-family: var(--font-display);
  font-size: clamp(1rem, 3.3cqw, 2.1rem);
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.tc-brand__flag {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.9cqw;
  width: clamp(64px, 12cqw, 120px);
}

.tc-brand__flag span {
  color: rgba(255, 255, 255, 0.75);
  font-size: clamp(0.62rem, 1.3cqw, 0.85rem);
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.tc-divider {
  width: 1px;
  height: 46cqw;
  max-height: 60%;
  background: linear-gradient(transparent, rgba(255, 255, 255, 0.35), transparent);
  transform-origin: center;
}

.tc-head {
  display: block;
  font-family: var(--font-display);
  font-size: clamp(1.1rem, 4.6cqw, 2.9rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.03em;
}

.tc-line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.06em;
}

.tc-line > span {
  display: block;
}

.tc-line em {
  color: #8fa0ff;
  font-style: normal;
}

/* ---------- step card (full frame; shares the title card's grid) ---------- */
.sc-who {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.8cqw;
  text-align: center;
}

.sc-who__num {
  color: #b9c4ff;
  font-size: clamp(0.7rem, 1.6cqw, 1rem);
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.sc-who__avatar {
  display: grid;
  place-items: center;
  width: clamp(64px, 15cqw, 150px);
  height: clamp(64px, 15cqw, 150px);
  border-radius: 50%;
  background: #fff;
  color: var(--navy);
  box-shadow: 0 0 0 1.2cqw rgba(255, 255, 255, 0.08);
}

.sc-who__avatar .app-icon {
  width: 50%;
  height: 50%;
}

.sc-who__avatar--patchcap {
  background: var(--blue);
}

.sc-who__avatar--patchcap :deep(.pc-logo) {
  height: 56%;
}

.sc-who__avatar--supplier {
  background: var(--gold);
  color: #3d2a00;
}

.sc-who__name {
  font-family: var(--font-display);
  font-size: clamp(1rem, 3cqw, 1.9rem);
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.sc-what {
  display: flex;
  flex-direction: column;
  gap: 1.6cqw;
}

.sc-what__title {
  display: block;
  font-family: var(--font-display);
  font-size: clamp(1.1rem, 4.4cqw, 2.8rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.03em;
}

.sc-what__text {
  display: block;
  max-width: 34em;
  color: rgba(255, 255, 255, 0.78);
  font-size: clamp(0.78rem, 1.9cqw, 1.15rem);
  line-height: 1.5;
}

/* ---------- end card ---------- */
.endcard {
  --logo-mark: #fff;
  --logo-accent: var(--gold);
  --logo-word: #fff;
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  color: #fff;
  text-align: center;
}

.endcard__logo {
  display: block;
  height: clamp(30px, 6cqw, 60px);
}

.endcard__line {
  margin-top: 0.75rem;
  font-family: var(--font-display);
  font-size: clamp(1rem, 3.2cqw, 2rem);
  font-weight: 700;
  letter-spacing: -0.02em;
}

.endcard__sub {
  color: rgba(255, 255, 255, 0.7);
  font-size: clamp(0.75rem, 1.6cqw, 1rem);
}

/* ---------- controls ---------- */
.film__progress {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 3px;
  background: rgba(255, 255, 255, 0.12);
}

.film__progress span {
  display: block;
  height: 100%;
  background: #8fa0ff;
  transform-origin: left;
}

.overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 0;
  background: rgba(10, 31, 56, 0.45);
  color: #fff;
  cursor: pointer;
}

.play-ring {
  display: grid;
  place-items: center;
  width: 76px;
  height: 76px;
  border-radius: 50%;
  background: var(--blue);
  box-shadow: 0 0 0 10px rgba(53, 81, 241, 0.25);
}

.play-ring svg {
  width: 30px;
  height: 30px;
  margin-left: 4px;
  fill: #fff;
}

.overlay__text {
  margin-top: 1rem;
  font-size: 0.9rem;
  font-weight: 600;
  opacity: 0.9;
}

.pause {
  position: absolute;
  right: 14px;
  bottom: 16px;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  background: rgba(10, 31, 56, 0.6);
  color: #fff;
  cursor: pointer;
  backdrop-filter: blur(6px);
}

.pause:hover {
  background: var(--blue);
}

.pause svg {
  width: 16px;
  height: 16px;
  fill: currentColor;
}

/* Narrow screens: heading, then the film, then the steps. */
@media (max-width: 960px) {
  .how {
    grid-template-columns: 1fr;
    grid-template-areas:
      'head'
      'film'
      'steps';
    grid-template-rows: auto;
  }

  .film-wrap {
    margin-inline: auto;
  }
}

@media (max-width: 719px) {
  .film-wrap {
    max-width: max(280px, calc((100svh - var(--header-h) - 120px) * 0.8));
  }

  .film {
    aspect-ratio: 4 / 5;
  }

  .title-card {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto auto;
    align-content: center;
    gap: 7cqw;
    padding: 0 9cqw;
    text-align: center;
  }

  .tc-divider {
    width: 30%;
    height: 1px;
    max-height: none;
    margin-inline: auto;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
  }

  .tc-head {
    font-size: clamp(1.4rem, 8cqw, 2.2rem);
  }

  .sc-what {
    gap: 3cqw;
  }

  .sc-what__title {
    font-size: clamp(1.3rem, 7.5cqw, 2rem);
  }

  .sc-what__text {
    font-size: clamp(0.85rem, 4cqw, 1rem);
  }
}
</style>
