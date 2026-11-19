// Isometric objects built from the kit in iso.js. Each takes a scene `s`
// and a world position. Long objects (containers, trucks, ships) lie along x.
import { mix, tone } from './iso.js'

// Shipping container with corrugated long side and doors on the near end.
export function container(s, x, y, z, { len = 60, wid = 24, ht = 26, m = tone.blue, label = '' } = {}) {
  s.box(x, y, z, len, wid, ht, m)
  // Corrugation on the long (+y) side.
  const rib = mix(m.l, m.r, 0.45)
  for (let u = x + 4; u < x + len - 4; u += 5) s.rectY(y + wid, u, z + 2, 2.2, ht - 4, rib)
  // Top and bottom rails.
  s.rectY(y + wid, x, z, len, 1.6, m.r)
  s.rectY(y + wid, x, z + ht - 1.6, len, 1.6, mix(m.l, m.t, 0.5))
  // Doors on the +x end.
  const door = mix(m.r, '#000000', 0.12)
  s.rectX(x + len, y + 1.5, z + 1.5, wid / 2 - 2, ht - 3, door)
  s.rectX(x + len, y + wid / 2 + 0.5, z + 1.5, wid / 2 - 2, ht - 3, door)
  for (const f of [0.22, 0.4, 0.6, 0.78]) {
    s.line([x + len, y + wid * f, z + 3], [x + len, y + wid * f, z + ht - 3], mix(m.r, '#ffffff', 0.25), 0.7)
  }
  if (label) s.text('y', y + wid, x + 7, z + ht * 0.36, label, { size: Math.min(8, ht * 0.32), spacing: 0.6 })
}

// Articulated truck pulling a container, driving towards +x.
export function truck(s, x, y, { m = tone.blue, cab = tone.white, label = 'PATCH CAP', len = 78 } = {}) {
  const wid = 24
  s.shadow(x, y, len + 30, wid, 0.16, 3)
  // Chassis.
  s.box(x + 2, y + 3, 5, len + 24, wid - 6, 4, tone.dark)
  // Container on the trailer.
  container(s, x, y, 9, { len, wid, ht: 28, m, label })
  // Cab.
  const cx = x + len + 4
  s.box(cx, y + 1, 7, 24, wid - 2, 25, cab)
  s.box(cx, y + 2, 32, 15, wid - 4, 4, cab) // roof fairing
  // Windscreen and side window.
  s.rectX(cx + 24, y + 3, 20, wid - 6, 10, tone.glass.r)
  s.rectX(cx + 24, y + 3, 26.5, wid - 6, 2.2, mix(tone.glass.r, '#ffffff', 0.25))
  s.rectY(y + wid - 1, cx + 10, 20, 10, 10, tone.glass.l)
  // Brand stripe, grille, bumper and lamps.
  s.rectY(y + wid - 1, cx, 13, 24, 3, m.l)
  s.rectX(cx + 24, y + 1, 13, wid - 2, 3, m.r)
  s.rectX(cx + 24, y + 7, 9, wid - 14, 3.2, tone.dark.l)
  s.box(cx + 23, y + 1, 4, 3, wid - 2, 4, tone.dark)
  s.rectX(cx + 24, y + 2.5, 9, 3, 2.4, tone.gold.t)
  s.rectX(cx + 24, y + wid - 5.5, 9, 3, 2.4, tone.gold.t)
  // Wheels on the near side.
  for (const u of [x + 10, x + 20, x + len - 6, cx + 17]) s.wheel(y + wid - 2, u, 6)
}

// Container ship with a stern bridge and a stacked deck.
export function ship(s, x, y, { len = 210, wid = 52, seed = 3 } = {}) {
  const bow = 44
  const plan = [
    [x, y + 4],
    [x + len - bow, y],
    [x + len, y + wid / 2],
    [x + len - bow, y + wid],
    [x, y + wid - 4],
  ]
  s.prism(plan, 0, 7, tone.blue)
  s.prism(plan, 7, 15, tone.navy)
  // Name on the bow quarter.
  s.text('y', y + wid - 0.5, x + 18, 12, 'PATCH CAP', { size: 7, spacing: 1.2, fill: '#dfe5ff' })

  // Bridge and funnel at the stern.
  s.box(x + 8, y + 9, 22, 26, wid - 18, 40, tone.white)
  for (const z of [50, 38]) {
    s.rectX(x + 34, y + 11, z, wid - 22, 4.5, tone.glass.r)
    s.rectY(y + wid - 9, x + 10, z, 22, 4.5, tone.glass.l)
  }
  s.box(x + 4, y + 6, 62, 32, wid - 12, 3, tone.white)
  s.box(x + 12, y + wid / 2 - 6, 65, 12, 12, 14, tone.blue)
  s.box(x + 12, y + wid / 2 - 6, 79, 12, 12, 3, tone.gold)

  // Deck containers: a stable pseudo-random mix of heights and colours.
  const colours = [tone.blue, tone.navy, tone.gold, tone.white, tone.sky, tone.blue, tone.navy]
  let r = seed
  const rand = () => ((r = (r * 9301 + 49297) % 233280), r / 233280)
  const rows = 3
  const cw = (wid - 14) / rows
  const bays = []
  for (let bx = x + 40; bx + 26 <= x + len - bow + 8; bx += 28) bays.push(bx)
  bays.forEach((bx) => {
    for (let j = 0; j < rows; j++) {
      const stack = 1 + Math.floor(rand() * 3)
      for (let k = 0; k < stack; k++) {
        const m = colours[Math.floor(rand() * colours.length)]
        container(s, bx, y + 7 + j * cw, 22 + k * 11, { len: 26, wid: cw, ht: 11, m })
      }
    }
  })
}

// Supplier factory: sawtooth-roof hall, office block and chimney.
export function factory(s, x, y, { w = 96, d = 70, h = 34 } = {}) {
  s.shadow(x, y, w, d, 0.14, 5)
  s.cyl(x + 12, y + 12, 0, 6, h + 44, tone.white)
  s.cyl(x + 12, y + 12, h + 36, 6.3, 5, tone.blue)
  s.box(x, y, 0, w, d, h, tone.white)
  // Sawtooth roof: north lights face +x.
  const teeth = 4
  const tw = w / teeth
  for (let i = 0; i < teeth; i++) {
    const x0 = x + i * tw
    s.poly([[x0, y, h], [x0 + tw, y, h + 12], [x0 + tw, y + d, h + 12], [x0, y + d, h]], mix(tone.white.t, tone.grey.t, 0.5))
    s.rectX(x0 + tw, y, h, d, 12, tone.sky.r)
    s.poly([[x0, y + d, h], [x0 + tw, y + d, h], [x0 + tw, y + d, h + 12]], tone.white.l)
  }
  // Doors, band and windows.
  s.rectY(y + d, x + 12, 0, 22, 22, tone.grey.r)
  s.rectY(y + d, x + 40, 0, 22, 22, tone.grey.r)
  for (let z = 3; z < 22; z += 4) {
    s.line([x + 12, y + d, z], [x + 34, y + d, z], tone.steel.l, 0.6)
    s.line([x + 40, y + d, z], [x + 62, y + d, z], tone.steel.l, 0.6)
  }
  s.rectY(y + d, x, h - 6, w, 3, tone.blue.l)
  s.rectX(x + w, y, h - 6, d, 3, tone.blue.r)
  for (let v = y + 8; v < y + d - 8; v += 14) s.rectX(x + w, v, 12, 9, 10, tone.glass.r)
}

// Malawi customer warehouse: flat roof, parapet, roller doors and a dock.
export function warehouse(s, x, y, { w = 90, d = 64, h = 36, sign = 'MALAWI' } = {}) {
  s.shadow(x, y, w, d, 0.14, 5)
  s.box(x, y, 0, w, d, h, tone.white)
  // Parapet.
  s.box(x, y, h, w, 3, 3, tone.white)
  s.box(x, y, h, 3, d, 3, tone.white)
  s.rectZ(h + 0.1, x + 3, y + 3, w - 3, d - 3, mix(tone.white.t, tone.grey.t, 0.6))
  s.box(x + 50, y + 18, h, 18, 14, 7, tone.grey) // roof plant
  // Roller doors on the near side.
  for (const u of [x + 10, x + 38, x + 66]) {
    s.rectY(y + d, u, 0, 18, 24, tone.navy.l)
    for (let z = 3; z < 24; z += 3.2) s.line([u, y + d, z], [u + 18, y + d, z], tone.navy.t, 0.6)
  }
  // Fascia band with the sign.
  s.rectY(y + d, x, h - 9, w, 7, tone.blue.l)
  s.rectX(x + w, y, h - 9, d, 7, tone.blue.r)
  if (sign) s.text('y', y + d, x + 8, h - 7.4, sign, { size: 5.5, spacing: 1.4 })
  // Office windows on the +x end.
  for (let v = y + 8; v < y + d - 6; v += 13) s.rectX(x + w, v, 8, 9, 14, tone.glass.r)
  // Loading dock apron.
  s.rectZ(0.2, x + 4, y + d, w - 8, 12, tone.grey.t)
}

// A small stack of documents with a header bar, lines and a seal.
export function documents(s, x, y, z, { w = 46, d = 34, sheets = 3, seal = true } = {}) {
  for (let i = 0; i < sheets; i++) {
    const o = (sheets - 1 - i) * 2.2
    s.box(x - o, y + o, z + i * 1.4, w, d, 1.2, tone.paper)
  }
  const top = z + sheets * 1.4 + 0.05
  const tx = x
  const ty = y
  s.rectZ(top, tx + 4, ty + 4, w - 8, 6, tone.blue.l)
  for (let i = 0; i < 4; i++) s.rectZ(top, tx + 4, ty + 14 + i * 4, (w - 8) * (i === 3 ? 0.55 : 1), 1.4, tone.grey.l)
  if (seal) {
    s.discZ(top, tx + w - 10, ty + d - 8, 5.5, tone.gold.l)
    s.discZ(top + 0.05, tx + w - 10, ty + d - 8, 3.6, tone.gold.t)
  }
  s.polyline(
    [
      [tx + 5, ty + d - 6, top],
      [tx + 9, ty + d - 9, top],
      [tx + 12, ty + d - 5, top],
      [tx + 16, ty + d - 9, top],
      [tx + 20, ty + d - 6, top],
    ],
    tone.navy.l,
    0.9,
  )
}

// Stack of coins.
export function coins(s, cx, cy, n = 4, { r = 9 } = {}) {
  for (let i = 0; i < n; i++) {
    s.cyl(cx, cy, i * 3.2, r, 2.6, tone.gold)
    s.discZ(i * 3.2 + 2.65, cx, cy, r * 0.62, mix(tone.gold.t, tone.gold.l, 0.5))
  }
}

// Cardboard boxes on a pallet.
export function crates(s, x, y, { cols = 2, rows = 2, tiers = 2, size = 14 } = {}) {
  const w = cols * size + 2
  const d = rows * size + 2
  s.shadow(x, y, w, d, 0.14, 2)
  s.box(x, y, 0, w, d, 3, tone.blue)
  for (let k = 0; k < tiers; k++) {
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const bx = x + 1 + i * size
        const by = y + 1 + j * size
        const bz = 3 + k * size
        s.box(bx, by, bz, size - 0.6, size - 0.6, size - 0.6, tone.kraft)
        s.rectZ(bz + size - 0.55, bx + size / 2 - 1.6, by, 3.2, size - 0.6, mix(tone.kraft.t, '#ffffff', 0.45))
      }
    }
  }
}

// Flat water area with a few ripple strokes.
export function water(s, x, y, w, d) {
  s.rectZ(0, x, y, w, d, '#dfe6ff')
  s.rectZ(0, x + 4, y + 4, w - 8, d - 8, '#d3dcff')
  const ripples = [
    [0.18, 0.3],
    [0.62, 0.22],
    [0.35, 0.72],
    [0.8, 0.66],
  ]
  for (const [u, v] of ripples) {
    s.line([x + w * u, y + d * v, 0], [x + w * u + 14, y + d * v, 0], '#ffffff', 1.2)
  }
}

// Dashed route on the ground through a list of [x, y] points.
export function route(s, list, { colour = tone.blue.l, width = 1.6 } = {}) {
  s.polyline(
    list.map(([x, y]) => [x, y, 0]),
    colour,
    width,
    ' stroke-dasharray="4 5" class="iso-route"',
  )
}

// Patch Cap office: a glazed block with a branded roof sign.
export function office(s, x, y, { w = 54, d = 46, h = 78 } = {}) {
  s.shadow(x, y, w, d, 0.14, 5)
  s.box(x, y, 0, w, d, h, tone.white)
  // Window bands on both visible sides.
  for (let z = 10; z < h - 8; z += 12) {
    s.rectY(y + d, x + 4, z, w - 8, 6, tone.glass.l)
    s.rectX(x + w, y + 4, z, d - 8, 6, tone.glass.r)
  }
  // Entrance.
  s.rectY(y + d, x + w / 2 - 8, 0, 16, 9, tone.blue.l)
  // Roof cap and sign.
  s.box(x - 2, y - 2, h, w + 4, d + 4, 4, tone.blue)
  s.box(x + 8, y + d / 2 - 2, h + 4, w - 16, 4, 14, tone.blue)
  s.text('y', y + d / 2 + 2, x + 11, h + 8, 'PATCH CAP', { size: 7.2, spacing: 0.8 })
}

// Flat road along x with a dashed centre line.
export function road(s, x, y, len, { wid = 26 } = {}) {
  s.rectZ(0, x, y, len, wid, '#dde2ec')
  s.rectZ(0.05, x, y + 1.5, len, 1.2, '#ffffff')
  s.rectZ(0.05, x, y + wid - 2.7, len, 1.2, '#ffffff')
  s.line([x + 4, y + wid / 2, 0.1], [x + len - 4, y + wid / 2, 0.1], '#ffffff', 1.4, ' stroke-dasharray="7 7"')
}
