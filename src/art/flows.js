// Scenes for the animated "how it works" players. Each returns the static
// scene, a separate truck layer (moved by the player), and screen-space
// anchor points the player animates tokens between. Everything shares one
// projection, so all coordinates line up inside the same viewBox.
import { createScene } from './iso.js'
import { crates, factory, office, road, truck, warehouse } from './objects.js'

function procurement() {
  const s = createScene()

  // Diorama base: a raised slab the whole set stands on.
  s.box(-104, -262, -12, 548, 324, 12, { t: '#eef1f8', l: '#c8d0e2', r: '#aab5cd' })
  s.rectZ(0.02, -98, -256, 536, 312, '#e6eaf3')

  // Road from the supplier to the customer: the physical route.
  const roadStart = -44
  const roadLen = 380
  const roadY = -20
  road(s, roadStart, roadY, roadLen)

  // Back left: the international supplier. Back right: Patch Cap.
  factory(s, -70, -128)
  crates(s, 36, -84, { cols: 2, rows: 2, tiers: 2 })
  office(s, 150, -230)

  // Front right, at the end of the road: the Malawi customer. Drawn in its
  // own layer above the truck, so the truck pulls in behind it.
  const front = createScene()
  warehouse(front, 336, -34, { sign: 'MALAWI' })
  const [fx, fy, fw, fh] = front.viewBox(0).split(' ').map(Number)
  s.grow(fx, fy)
  s.grow(fx + fw, fy + fh)

  // Truck layer, parked at the supplier until the delivery step.
  const t = createScene()
  const truckX = roadStart + 8
  truck(t, truckX, roadY + 1, { len: 78 })
  const travel = 316 - (truckX + 108) // stop at the warehouse
  const [x0, y0] = s.P(0, 0, 0)
  const [x1, y1] = s.P(travel, 0, 0)

  const pt = (x, y, z) => {
    const [px, py] = s.P(x, y, z)
    return { x: Math.round(px), y: Math.round(py) }
  }

  // Account for the truck's furthest position in the viewBox.
  s.grow(...s.P(truckX, roadY, 40))
  s.grow(...s.P(truckX + 108 + travel, roadY + 24, 0))

  const viewBox = s.viewBox(16)
  const [bx, by, bw, bh] = viewBox.split(' ').map(Number)
  return {
    viewBox,
    // The set's box in scene units, for the film's camera.
    box: { x: bx, y: by, w: bw, h: bh, cx: bx + bw / 2, cy: by + bh / 2 },
    svg: s.svg(),
    truck: t.svg(),
    front: front.svg(),
    truckTravel: { x: x1 - x0, y: y1 - y0 },
    nodes: {
      // `at`: where tokens arrive; `label`: where the name tag sits.
      supplier: { at: pt(-22, -93, 46), label: pt(-22, -93, 112) },
      patchcap: { at: pt(177, -207, 70), label: pt(177, -207, 116) },
      customer: { at: pt(381, -2, 34), label: pt(381, -2, 70) },
    },
    // Middle of the truck where it's parked, for the camera to follow.
    truckAt: pt(truckX + 54, roadY + 12, 18),
    // Middle of the road, for the shipment label.
    road: pt(roadStart + roadLen / 2, roadY + 13, 0),
  }
}

const shared = procurement()

// Both films use the same set: the supplier, Patch Cap and the Malawi customer.
export const flows = {
  procurement: shared,
  receivables: shared,
}
