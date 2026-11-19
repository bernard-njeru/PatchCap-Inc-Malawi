// Small isometric drawing kit for the page illustrations.
//
// World axes: x runs to the lower right of the screen, y to the lower left,
// z straight up. The viewer looks from (+1, +1, +1), so the visible faces of
// a box are its top (+z), its right side (+x) and its left side (+y).
// Everything is drawn painter-style: call shapes back to front.

const C = Math.cos(Math.PI / 6)
const S = 0.5

const toRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const toHex = (rgb) => '#' + rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')

export const mix = (a, b, t) => {
  const A = toRgb(a)
  const B = toRgb(b)
  return toHex(A.map((v, i) => v + (B[i] - v) * t))
}

// Three shades per material: top, left (+y) side, right (+x) side.
export const tone = {
  white: { t: '#ffffff', l: '#e7ebf4', r: '#cbd3e4' },
  paper: { t: '#ffffff', l: '#eef1f7', r: '#d9dfeb' },
  blue: { t: '#6077ff', l: '#3551f1', r: '#2336c4' },
  navy: { t: '#24476e', l: '#163454', r: '#0c2038' },
  gold: { t: '#ffcf5a', l: '#f0ad0c', r: '#c88a00' },
  sky: { t: '#d6deff', l: '#b3c1fb', r: '#93a5f2' },
  grey: { t: '#e3e7ef', l: '#c3cad8', r: '#a6afc2' },
  steel: { t: '#9aa6bb', l: '#7c879c', r: '#5f697d' },
  dark: { t: '#3b4352', l: '#262d38', r: '#161b23' },
  kraft: { t: '#f3d29a', l: '#e0b26a', r: '#c79650' },
  glass: { t: '#3c5d8f', l: '#25426e', r: '#1a3157' },
}

const n1 = (v) => Math.round(v * 10) / 10

export function createScene({ ox = 0, oy = 0, k = 1 } = {}) {
  const out = []
  const add = (s) => out.push(s)

  // Bounds of everything drawn, so a scene can size its own viewBox.
  const b = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity }
  const grow = (x, y) => {
    b.x0 = Math.min(b.x0, x)
    b.y0 = Math.min(b.y0, y)
    b.x1 = Math.max(b.x1, x)
    b.y1 = Math.max(b.y1, y)
  }

  const P = (x, y, z = 0) => [ox + (x - y) * C * k, oy + ((x + y) * S - z) * k]
  const pts = (list) =>
    list
      .map((p) => P(...p))
      .map(([x, y]) => (grow(x, y), `${n1(x)},${n1(y)}`))
      .join(' ')

  // A filled polygon in world coordinates. The hairline stroke in the same
  // colour hides anti-aliasing seams between neighbouring faces.
  const poly = (list, fill, extra = '') =>
    add(`<polygon points="${pts(list)}" fill="${fill}" stroke="${fill}" stroke-width="0.5" stroke-linejoin="round"${extra}/>`)

  const line = (a, b, stroke, w = 1, extra = '') => {
    const [x1, y1] = P(...a)
    const [x2, y2] = P(...b)
    grow(x1, y1)
    grow(x2, y2)
    add(
      `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" stroke="${stroke}" stroke-width="${w * k}" stroke-linecap="round"${extra}/>`,
    )
  }

  const polyline = (list, stroke, w = 1, extra = '') =>
    add(
      `<polyline points="${pts(list)}" fill="none" stroke="${stroke}" stroke-width="${w * k}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`,
    )

  // Rectangles lying in one plane.
  const rectX = (x, y0, z0, dy, dz, fill, extra) =>
    poly([[x, y0, z0], [x, y0 + dy, z0], [x, y0 + dy, z0 + dz], [x, y0, z0 + dz]], fill, extra)
  const rectY = (y, x0, z0, dx, dz, fill, extra) =>
    poly([[x0, y, z0], [x0 + dx, y, z0], [x0 + dx, y, z0 + dz], [x0, y, z0 + dz]], fill, extra)
  const rectZ = (z, x0, y0, dx, dy, fill, extra) =>
    poly([[x0, y0, z], [x0 + dx, y0, z], [x0 + dx, y0 + dy, z], [x0, y0 + dy, z]], fill, extra)

  const box = (x, y, z, w, d, h, m) => {
    rectY(y + d, x, z, w, h, m.l)
    rectX(x + w, y, z, d, h, m.r)
    rectZ(z + h, x, y, w, d, m.t)
  }

  // Circles lying in a plane, as polygons.
  const ring = (fn, r, from = 0, to = 360, n = 32) => {
    const list = []
    for (let i = 0; i <= n; i++) {
      const a = ((from + ((to - from) * i) / n) * Math.PI) / 180
      list.push(fn(Math.cos(a) * r, Math.sin(a) * r))
    }
    return list
  }
  const discY = (y, cx, cz, r, fill) => poly(ring((u, v) => [cx + u, y, cz + v], r), fill)
  const discX = (x, cy, cz, r, fill) => poly(ring((u, v) => [x, cy + u, cz + v], r), fill)
  const discZ = (z, cx, cy, r, fill, extra) => poly(ring((u, v) => [cx + u, cy + v, z], r), fill, extra)

  // Upright cylinder: the near half of the side in two shades, then the cap.
  const cyl = (cx, cy, z, r, h, m) => {
    const side = (from, to, fill) => {
      const bottom = ring((u, v) => [cx + u, cy + v, z], r, from, to, 12)
      const top = ring((u, v) => [cx + u, cy + v, z + h], r, from, to, 12).reverse()
      poly([...bottom, ...top], fill)
    }
    side(-45, 45, m.r)
    side(45, 135, m.l)
    discZ(z + h, cx, cy, r, m.t)
  }

  // Wheel standing on the +y side of a vehicle.
  const wheel = (y, cx, r) => {
    discY(y, cx, r, r, tone.dark.l)
    discY(y + 0.2, cx, r, r * 0.5, tone.grey.r)
    discY(y + 0.3, cx, r, r * 0.22, tone.dark.t)
  }

  // Upright prism from a floor plan (list of [x, y]). Faces turned away from
  // the viewer are skipped; the rest are shaded by the way they face.
  const prism = (plan, z, h, m) => {
    let area = 0
    plan.forEach(([x1, y1], i) => {
      const [x2, y2] = plan[(i + 1) % plan.length]
      area += x1 * y2 - x2 * y1
    })
    const sign = area > 0 ? 1 : -1
    plan.forEach(([x1, y1], i) => {
      const [x2, y2] = plan[(i + 1) % plan.length]
      const nx = (y2 - y1) * sign
      const ny = -(x2 - x1) * sign
      if (nx + ny <= 0) return
      const len = Math.hypot(nx, ny)
      const facingX = Math.max(0, nx / len)
      const facingY = Math.max(0, ny / len)
      const fill = mix(m.l, m.r, facingX / (facingX + facingY || 1))
      poly([[x1, y1, z], [x2, y2, z], [x2, y2, z + h], [x1, y1, z + h]], fill)
    })
    poly(plan.map(([x, y]) => [x, y, z + h]), m.t)
  }

  // Soft ground shadow under a footprint.
  const shadow = (x, y, w, d, opacity = 0.14, spread = 4) =>
    rectZ(0, x - spread + 3, y - spread + 5, w + spread * 2, d + spread * 2, '#0c2038', ` opacity="${opacity}" filter="url(#iso-soft)"`)

  // Text painted on a side. `face` is 'y' (left side) or 'x' (right side).
  const text = (face, plane, u, z, str, { size = 10, fill = '#fff', weight = 700, spacing = 0 } = {}) => {
    const [X, Y] = face === 'y' ? P(u, plane, z) : P(plane, u, z)
    const m = face === 'y' ? `${C} ${S} 0 1` : `${C} ${-S} 0 1`
    add(
      `<text transform="matrix(${m} ${n1(X)} ${n1(Y)})" font-family="Inter Tight Variable, Inter Tight, Inter, sans-serif" font-size="${size * k}" font-weight="${weight}" letter-spacing="${spacing}" fill="${fill}">${str}</text>`,
    )
  }

  // Map pin standing on a point, drawn flat to the screen.
  const pin = (x, y, z, { fill = tone.blue.l, size = 1, dot = '#fff' } = {}) => {
    const [X, Y] = P(x, y, z)
    const s = size * k
    grow(X - 11 * s, Y - 34 * s)
    grow(X + 11 * s, Y + 4 * s)
    add(
      `<g transform="translate(${n1(X)} ${n1(Y)}) scale(${s})">` +
        `<ellipse cx="0" cy="0" rx="7" ry="3.2" fill="#0c2038" opacity=".18"/>` +
        `<path d="M0 0C-3 -7 -11 -13 -11 -22a11 11 0 0 1 22 0c0 9 -8 15 -11 22z" fill="${fill}"/>` +
        `<circle cx="0" cy="-22" r="4.6" fill="${dot}"/>` +
        `</g>`,
    )
  }

  // Raw SVG in screen space at a world point (for flat badges and the like).
  const at = (x, y, z, svg) => {
    const [X, Y] = P(x, y, z)
    add(`<g transform="translate(${n1(X)} ${n1(Y)})">${svg}</g>`)
  }

  return {
    P,
    add,
    poly,
    line,
    polyline,
    rectX,
    rectY,
    rectZ,
    box,
    discX,
    discY,
    discZ,
    cyl,
    wheel,
    prism,
    shadow,
    text,
    pin,
    at,
    grow,
    svg: () => out.join(''),
    viewBox: (pad = 8) => {
      const f = (v) => Math.floor(v)
      return `${f(b.x0 - pad)} ${f(b.y0 - pad)} ${Math.ceil(b.x1 - b.x0 + 2 * pad)} ${Math.ceil(b.y1 - b.y0 + 2 * pad)}`
    },
  }
}

// Shared <defs> for every illustration: the soft blur used by shadows.
export const defs =
  '<defs><filter id="iso-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.5"/></filter></defs>'
