// What happens in each "how it works" film, on the shared story clock (ms).
// The player (src/components/ProcessPlayer.vue) handles the title card, the
// step cards, the end card and the clock; a script says, per step, where the
// camera looks and what moves on the set.
//
// Party keys are the scene's nodes: 'supplier', 'patchcap', 'customer'.
// Label keys (`label`) are looked up in the service's `playerLabels`.
//
// Steps run at the same story times in every film:
//   1: 4800–9400   2: 9400–14000   3: 14000–18800   4: 18800–23600   5: 23600–29600

const mid = (A, B) => ({ x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 })

// Steps 2 in both films: in on Patch Cap with a pulse, then out to see every
// party ticked.
const review = {
  ring: { at: 'patchcap', a: 9900, b: 11400 },
  checks: [
    { at: 'customer', t: 11500 },
    { at: 'supplier', t: 11950 },
    { at: 'patchcap', t: 12400 },
  ],
  checksUntil: 14000,
}
const reviewKeys = (N, center) => [
  { t: 9900, f: N.patchcap.at, z: 1.8 },
  { t: 10900, f: N.patchcap.at, z: 1.8 },
  { t: 11700, f: center, z: 1.05 },
]

export const scripts = {
  // Buy overseas, resell in MWK, goods ship straight to the customer.
  procurement: (N, center) => ({
    keys: [
      // 1 · The customer's requirement goes to Patch Cap.
      { t: 5400, f: N.customer.at, z: 1.75 },
      { t: 6800, f: N.customer.at, z: 1.75 },
      { t: 8300, f: mid(N.customer.at, N.patchcap.at), z: 1.45 },
      ...reviewKeys(N, center),
      // 3 · Patch Cap and the supplier.
      { t: 14700, f: mid(N.supplier.at, N.patchcap.at), z: 1.5 },
      { t: 18200, f: mid(N.supplier.at, N.patchcap.at), z: 1.5 },
      // 4 · Patch Cap and the customer.
      { t: 19500, f: mid(N.patchcap.at, N.customer.at), z: 1.5 },
      { t: 23000, f: mid(N.patchcap.at, N.customer.at), z: 1.5 },
      // 5 · Ride with the truck (the player follows it while it drives).
      { t: 24100, f: 'truck', z: 1.6 },
      { t: 28700, f: 'truck-end', z: 1.6 },
    ],
    truck: { drive: [24200, 28600] },
    flights: [
      { type: 'doc', from: 'customer', to: 'patchcap', a: 6900, b: 8600 },
      { type: 'doc', from: 'patchcap', to: 'supplier', a: 14900, b: 16300 },
      { type: 'coin', from: 'patchcap', to: 'supplier', a: 16500, b: 17900 },
      { type: 'doc', from: 'patchcap', to: 'customer', a: 19700, b: 21100 },
      { type: 'coin', from: 'customer', to: 'patchcap', a: 21300, b: 22700, mwk: true },
    ],
    ...review,
    lines: [
      { from: 'supplier', to: 'patchcap', label: 'supplierLink', a: 14700 },
      { from: 'patchcap', to: 'customer', label: 'customerLink', a: 19500 },
    ],
    notes: [],
    roadLabel: { label: 'road', a: 24400, b: 29400 },
    active: [['customer'], ['patchcap'], ['patchcap', 'supplier'], ['patchcap', 'customer'], ['supplier', 'customer']],
  }),

  // The goods are already delivered (the truck is parked at the customer).
  // Patch Cap buys the supplier's receivable; the customer then pays Patch Cap.
  receivables: (N, center) => ({
    keys: [
      // 1 · The supplier's invoice to the customer: payment is owed.
      { t: 5400, f: N.customer.at, z: 1.7 },
      { t: 6300, f: N.customer.at, z: 1.7 },
      { t: 7300, f: mid(N.supplier.at, N.customer.at), z: 1.15 },
      { t: 9000, f: mid(N.supplier.at, N.customer.at), z: 1.15 },
      ...reviewKeys(N, center),
      // 3 · The supplier sells and assigns the receivable to Patch Cap.
      { t: 14700, f: mid(N.supplier.at, N.patchcap.at), z: 1.5 },
      { t: 18200, f: mid(N.supplier.at, N.patchcap.at), z: 1.5 },
      // 4 · Patch Cap pays the supplier.
      { t: 19400, f: mid(N.supplier.at, N.patchcap.at), z: 1.6 },
      { t: 23000, f: mid(N.supplier.at, N.patchcap.at), z: 1.6 },
      // 5 · The customer pays Patch Cap.
      { t: 24300, f: mid(N.patchcap.at, N.customer.at), z: 1.5 },
      { t: 29000, f: mid(N.patchcap.at, N.customer.at), z: 1.5 },
    ],
    truck: { parked: 'end' },
    flights: [
      { type: 'invoice', from: 'supplier', to: 'customer', a: 6500, b: 8300 },
      { type: 'doc', from: 'supplier', to: 'patchcap', a: 14900, b: 16500 },
      { type: 'coin', from: 'patchcap', to: 'supplier', a: 19900, b: 21600 },
      { type: 'coin', from: 'customer', to: 'patchcap', a: 24900, b: 26600 },
    ],
    ...review,
    lines: [
      { from: 'supplier', to: 'customer', label: 'invoiceLink', a: 6400 },
      { from: 'supplier', to: 'patchcap', label: 'supplierLink', a: 14700 },
      { from: 'patchcap', to: 'customer', label: 'customerLink', a: 24500 },
    ],
    notes: [{ at: 'supplier', label: 'price', a: 21400, b: 23500 }],
    roadLabel: null,
    active: [['supplier', 'customer'], ['patchcap'], ['supplier', 'patchcap'], ['patchcap', 'supplier'], ['customer', 'patchcap']],
  }),
}
