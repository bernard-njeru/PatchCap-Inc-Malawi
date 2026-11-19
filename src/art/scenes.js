// The page's isometric illustrations. Each scene returns { viewBox, svg }.
// Scenes are pure functions, so they are built once at import time.
import { createScene, tone } from './iso.js'
import { coins, container, crates, documents, factory, route, ship, truck, warehouse, water } from './objects.js'

// Hero: an overseas supplier, a ship, a truck and the Malawi customer's
// warehouse, joined by one route, with contracts and payment in front.
function hero() {
  const s = createScene()
  // Back: the overseas supplier and goods ready to ship.
  factory(s, 18, -178)
  crates(s, 144, -144, { cols: 2, rows: 2, tiers: 2 })
  // Middle: the ship.
  water(s, -186, 44, 282, 92)
  ship(s, -163, 63, { len: 230, wid: 52, seed: 7 })
  // Route from the supplier to the Malawi customer.
  route(s, [
    [172, -108],
    [172, 100],
    [300, 100],
  ])
  // Front: truck heading for the customer's warehouse; contracts and payment.
  truck(s, 57, 156)
  warehouse(s, 286, 68, { sign: 'LILONGWE' })
  documents(s, 200, 222, 0, { w: 52, d: 38 })
  coins(s, 300, 236, 5)
  coins(s, 312, 206, 3)
  s.pin(159, -129, 31, { size: 1.05 })
  s.pin(331, 100, 45, { size: 1.05, fill: tone.gold.l })
  return { viewBox: s.viewBox(10), svg: s.svg() }
}

// Service card: procurement (goods bought and resold).
function procurement() {
  const s = createScene()
  crates(s, -10, -30, { cols: 2, rows: 2, tiers: 2 })
  truck(s, 20, 0, { len: 74 })
  return { viewBox: s.viewBox(12), svg: s.svg() }
}

// Service card: receivables (an existing invoice and its payment).
function receivables() {
  const s = createScene()
  s.shadow(0, 0, 60, 46, 0.12, 3)
  documents(s, 0, 0, 0, { w: 60, d: 46, sheets: 4 })
  coins(s, 90, 30, 5, { r: 11 })
  coins(s, 74, 58, 3, { r: 11 })
  return { viewBox: s.viewBox(12), svg: s.svg() }
}

// "Which service fits": goods not yet bought.
function fitGoods() {
  const s = createScene()
  crates(s, 0, 0, { cols: 2, rows: 2, tiers: 2, size: 13 })
  container(s, 40, -10, 0, { len: 46, wid: 22, ht: 22, m: tone.blue })
  return { viewBox: s.viewBox(8), svg: s.svg() }
}

// "Which service fits": an invoice already owed.
function fitInvoice() {
  const s = createScene()
  documents(s, 0, 0, 0, { w: 46, d: 34, sheets: 3 })
  coins(s, 70, 20, 3, { r: 9 })
  return { viewBox: s.viewBox(8), svg: s.svg() }
}

// Wide band art: goods waiting at the supplier and the truck taking them on.
function roadBand() {
  const s = createScene()
  crates(s, -40, -46, { cols: 2, rows: 2, tiers: 2 })
  crates(s, -6, -46, { cols: 2, rows: 2, tiers: 1 })
  truck(s, 0, 0, { len: 86 })
  return { viewBox: s.viewBox(10), svg: s.svg() }
}

// Wide band art for receivables: goods already delivered (the container),
// the invoice and its payment.
function invoiceBand() {
  const s = createScene()
  s.shadow(-78, -18, 70, 26, 0.12, 3)
  container(s, -78, -18, 0, { len: 70, wid: 26, ht: 28, m: tone.navy })
  s.shadow(0, 10, 64, 48, 0.12, 3)
  documents(s, 0, 10, 0, { w: 64, d: 48, sheets: 4 })
  coins(s, 98, 18, 6, { r: 12 })
  coins(s, 96, 50, 4, { r: 12 })
  coins(s, 72, 72, 2, { r: 12 })
  return { viewBox: s.viewBox(10), svg: s.svg() }
}

export const scenes = {
  invoiceBand: invoiceBand(),
  hero: hero(),
  procurement: procurement(),
  receivables: receivables(),
  fitGoods: fitGoods(),
  fitInvoice: fitInvoice(),
  roadBand: roadBand(),
}
