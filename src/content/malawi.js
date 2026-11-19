// All copy for the Malawi landing page lives here.
//
// Source: the public "Cross-Border Procurement and Trade Receivables
// Solutions" brochure for Patch Cap Limited (Malawi). Internal operating
// material (for example the four-stream brief) is NOT a source for page copy:
// only the two brochure services are presented.
//
// Wording rules applied on this page (review before changing copy):
//  - Name "Patch Cap Limited (Malawi)" wherever the text says who contracts,
//    buys, owns or is paid. Plain "Patch Cap" is a brand reference only.
//  - Never describe the services as currency conversion, a loan, a financing
//    facility, or a way around any exchange-control or licensing requirement.
//  - Never promise approval, pricing, timing or completion. Keep the hedges
//    ("may", "ordinarily", "eligible", "approved") when shortening.
//  - Group registrations held outside Malawi are not presented here.
//
// Headings mark their one accent word or phrase with *asterisks*.
// `icon` values are names from src/components/AppIcon.vue.
// `art` values are scene names from src/art/scenes.js.

import handover700 from '../assets/images/consult-handover-700.webp'
import handover1200 from '../assets/images/consult-handover-1200.webp'

export const site = {
  entity: 'Patch Cap Limited',
  entityFull: 'Patch Cap Limited (Malawi)',
  country: 'Malawi',
  parentUrl: 'https://www.patchcap.net/',
  parentLabel: 'patchcap.net',
  termsUrl: 'https://www.patchcap.net/terms-of-use',
  privacyUrl: 'https://www.patchcap.net/privacy-policy',
  tagline: 'Structured transactions. Documented execution. Cross-border capability.',
}

export const contact = {
  name: 'Innocent Chithenga',
  role: 'Country Director, Malawi',
  // Public address for the page and the enquiry form. No personal
  // addresses on the website.
  email: 'support@patchcap.net',
  supportEmail: 'support@patchcap.net',
  phoneDisplay: '(+265) 999-955-050',
  phoneHref: 'tel:+265999955050',
  address: ['Villa A1, Fairview Villas', 'Area 13, City Centre', 'Lilongwe, Malawi'],
  landmark: 'Adjacent to the Golden Peacock Hotel',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Golden+Peacock+Hotel+Lilongwe+Malawi',
}

// Navbar: the same items as the group site (patchcap.net), minus "About".
// Pricing and Log in are left out on purpose.
export const nav = [
  { label: 'Home', href: './' },
  { label: 'FAQ', href: './#faq' },
  { label: 'Contact', href: 'contact.html' },
]

// Every "Discuss a transaction" button goes to the contact page on this site.
export const primaryCta = { label: 'Discuss a transaction', href: 'contact.html' }


export const hero = {
  title: 'Cross-Border *Procurement* & Trade Receivables for Malawi.',
  // Plain-language summary of procurement. "Pay in kwacha at a fixed price
  // agreed upfront" is the agreed fixed MWK resale price, not a conversion.
  lede: 'We help Malawi businesses buy goods from overseas suppliers and pay for them in Malawi kwacha, at a fixed price agreed upfront.',
  // Strip under the hero, in the place a logo row would sit.
  strip: {
    label: 'Suitable procurement requirements may include',
    items: [
      { icon: 'cog', label: 'Industrial machinery' },
      { icon: 'factory', label: 'Manufacturing inputs' },
      { icon: 'tractor', label: 'Agricultural equipment' },
      { icon: 'microscope', label: 'Medical & lab equipment' },
      { icon: 'cpu', label: 'Technology & telecoms' },
      { icon: 'wrench', label: 'Spare parts' },
    ],
  },
}

export const servicesIntro = {
  title: 'Two defined *services*',
  text: 'Patch Cap Limited is the Patch Cap group’s Malawi entity.',
  cards: [
    {
      number: '01',
      audience: 'For Malawi businesses',
      title: 'Cross-border principal procurement',
      text: 'Goods bought from approved international suppliers and resold to you at an agreed fixed MWK price.',
      href: '#procurement',
      art: 'procurement',
    },
    {
      number: '02',
      audience: 'For international suppliers',
      title: 'Purchase of qualifying trade receivables',
      text: 'An existing receivable owed by an eligible Malawi business, purchased at an agreed value.',
      href: '#receivables',
      art: 'receivables',
    },
  ],
}

export const reach = {
  title: 'A broader group. A defined *Malawi* offering.',
  text: 'Connecting Malawi requirements with overseas suppliers, counterparties and payment infrastructure.',
  office: { title: 'Patch Cap Limited', text: 'Area 13, Lilongwe' },
  legend: ['International suppliers', 'Malawi office'],
}

export const fit = {
  title: 'When to choose *procurement* or *receivables*',
  text: 'It depends on whether the goods have already been bought.',
  panels: [
    {
      art: 'fitGoods',
      title: 'Choose procurement when',
      href: '#procurement',
      items: [
        'The goods are not yet bought',
        'You have a preferred supplier',
        'You want an agreed MWK price',
        'You will ordinarily be importer of record',
      ],
    },
    {
      art: 'fitInvoice',
      title: 'Choose receivables when',
      href: '#receivables',
      items: [
        'The goods are already delivered',
        'The supplier holds an unpaid invoice',
        'The Malawi customer acknowledges it',
        'The supplier will sell and assign it',
      ],
    },
  ],
}

export const services = [
  {
    id: 'procurement',
    band: 'navy',
    art: 'roadBand',
    title: 'Cross-border principal *procurement*',
    lead: 'Patch Cap Limited (Malawi) purchases specified goods from approved international suppliers and separately resells them to you at an agreed fixed MWK price.',
    stepsTitle: 'How procurement *works*',
    // Animated explainer (src/art/flows.js) in place of a static diagram.
    player: 'procurement',
    playerLabels: {
      supplier: 'International supplier',
      patchcap: 'Patch Cap Limited (Malawi)',
      customer: 'Malawi customer',
      supplierLink: 'Sale of goods',
      customerLink: 'Separate resale in MWK',
      road: 'Goods may ship directly to you',
    },
    // Who acts in each step, as shown on the film's caption card.
    playerActors: {
      customer: { icon: 'user', label: 'Customer' },
      patchcap: { logo: true, label: 'Patch Cap' },
      supplier: { icon: 'factory', label: 'Supplier' },
    },
    // The film's title card and end card.
    playerTitle: {
      company: 'Patch Cap',
      country: 'Malawi',
      lines: [{ text: 'How overseas' }, { text: 'procurement works' }, { pre: 'with ', brand: 'Patch Cap Malawi' }],
      plain: 'how overseas procurement works with Patch Cap Malawi',
      endLine: 'Structured transactions. Documented execution.',
      endSub: 'Patch Cap Limited (Malawi)',
    },
    // `actor` is who acts in the step (shown on the film's caption card);
    // `detail` is the fuller line under the step title.
    steps: [
      {
        icon: 'search',
        actor: 'customer',
        title: 'You identify the requirement',
        text: 'The goods you need, and your preferred supplier.',
        detail: 'You identify the goods your business needs and may introduce your preferred international supplier.',
      },
      {
        icon: 'shield-check',
        actor: 'patchcap',
        title: 'Patch Cap reviews',
        text: 'Customer, supplier, goods, pricing and compliance.',
        detail: 'Patch Cap assesses the customer, supplier, goods, pricing, documents, delivery arrangements and compliance requirements.',
      },
      {
        icon: 'handshake',
        actor: 'patchcap',
        title: 'Purchase as principal',
        text: 'Patch Cap Limited (Malawi) contracts with and pays the supplier.',
        detail: 'If the transaction is approved, Patch Cap Limited (Malawi) contracts with the supplier as purchaser and pays the agreed price.',
      },
      {
        icon: 'banknote',
        actor: 'customer',
        title: 'Resale in MWK',
        text: 'The goods are resold to you at the agreed fixed price.',
        detail: 'You buy the goods from Patch Cap Limited (Malawi) under documented terms, at an agreed fixed MWK price.',
      },
      {
        icon: 'truck',
        actor: 'supplier',
        title: 'Delivery',
        text: 'The supplier may ship directly to you, ordinarily as importer of record.',
        detail: 'The supplier may ship directly to you. You will ordinarily be the consignee and importer of record.',
      },
    ],
  },
  {
    id: 'receivables',
    band: 'sky',
    art: 'invoiceBand',
    title: 'Purchase of qualifying trade *receivables*',
    lead: 'Where a supplier has delivered and holds a genuine receivable from an eligible Malawi business, Patch Cap Limited (Malawi) may purchase it at an agreed value.',
    stepsTitle: 'How a receivables purchase *works*',
    // Animated explainer on the same set as procurement (src/art/scripts.js).
    player: 'receivables',
    playerLabels: {
      supplier: 'International supplier',
      patchcap: 'Patch Cap Limited (Malawi)',
      customer: 'Malawi customer',
      invoiceLink: 'Unpaid invoice',
      supplierLink: 'Sells and assigns the receivable',
      customerLink: 'Pays under approved terms',
      price: 'Agreed purchase price',
    },
    playerTitle: {
      company: 'Patch Cap',
      country: 'Malawi',
      lines: [{ text: 'How a receivables' }, { text: 'purchase works' }, { pre: 'with ', brand: 'Patch Cap Malawi' }],
      plain: 'how a receivables purchase works with Patch Cap Malawi',
      endLine: 'Structured transactions. Documented execution.',
      endSub: 'Patch Cap Limited (Malawi)',
    },
    playerActors: {
      customer: { icon: 'user', label: 'Customer' },
      patchcap: { logo: true, label: 'Patch Cap' },
      supplier: { icon: 'factory', label: 'Supplier' },
    },
    steps: [
      {
        icon: 'receipt',
        actor: 'customer',
        title: 'An obligation exists',
        text: 'The Malawi customer has bought, and payment is owed.',
        detail: 'The Malawi customer has already bought goods or services from the supplier, and a genuine payment obligation exists.',
      },
      {
        icon: 'file-search',
        actor: 'patchcap',
        title: 'Patch Cap verifies',
        text: 'Supplier, customer, invoice, amount and assignability.',
        detail: 'Patch Cap reviews the supplier, customer, invoice, amount, currency, maturity, assignability and settlement readiness.',
      },
      {
        icon: 'pen-line',
        actor: 'supplier',
        title: 'Sale and assignment',
        text: 'The supplier sells and assigns the receivable.',
        detail: 'If the transaction is approved, the supplier sells and assigns the receivable to Patch Cap Limited (Malawi).',
      },
      {
        icon: 'banknote',
        actor: 'patchcap',
        title: 'Supplier is paid',
        text: 'The agreed purchase price goes to the verified supplier.',
        detail: 'Patch Cap Limited (Malawi) pays the agreed purchase price to the verified supplier.',
      },
      {
        icon: 'landmark',
        actor: 'customer',
        title: 'Customer pays',
        text: 'The Malawi customer pays Patch Cap Limited (Malawi) under the approved terms.',
        detail: 'The Malawi customer acknowledges the assignment and pays Patch Cap Limited (Malawi) under the approved settlement terms.',
      },
    ],
  },
]

export const audience = {
  title: 'Who we *work with*',
  // One sliding strip: photo cards (brochure photos) and icon cards.
  groups: [
    { label: 'Importers', note: 'Goods needed from overseas', image: 'importers', alt: 'Container truck on a highway through green hills' },
    { label: 'Manufacturers', note: 'Machinery and production inputs', image: 'manufacturers', alt: 'Steel coil running through a factory production line' },
    { label: 'Agricultural and industrial businesses', note: 'Equipment and inputs', icon: 'sprout' },
    { label: 'Distributors', note: 'Stock for the Malawi market', image: 'distributors', alt: 'Worker loading boxes into a van at a warehouse' },
    { label: 'Healthcare and technology companies', note: 'Medical, lab and telecoms equipment', icon: 'heart-pulse' },
    { label: 'International suppliers', note: 'Selling into Malawi', image: 'suppliers', alt: 'Bow of a loaded container ship at sea' },
    { label: 'Treasury and procurement teams', note: 'Structured cross-border purchasing', icon: 'calculator' },
  ],
}



export const consult = {
  title: 'Discuss a qualifying transaction',
  text: 'Patch Cap evaluates each proposed transaction individually.',
  image: {
    src: handover1200,
    srcset: `${handover700} 700w, ${handover1200} 1200w`,
    alt: 'A document folder handed across a desk',
  },
}

export const faq = {
  title: 'Have questions? We have *answers*',
  items: [
    {
      q: 'Who handles shipping and customs?',
      a: 'The supplier may ship directly to the Malawi customer, who ordinarily acts as importer of record and handles permits, clearance, duties and taxes where applicable.',
    },
    {
      q: 'What does the Malawi customer pay in?',
      a: 'Procured goods are resold at an agreed fixed MWK price. Assigned receivables are paid under the approved assignment and settlement terms.',
    },
    {
      q: 'Who may introduce a receivable?',
      a: 'The international supplier that owns it, the Malawi customer that owes it, or an approved professional or commercial intermediary. The supplier must take part directly in the sale and assignment.',
    },
    {
      q: 'Is a transaction approved once I enquire?',
      a: 'No. Each transaction is evaluated individually and remains subject to eligibility review, due diligence, documentation and applicable legal and regulatory requirements.',
    },
  ],
}

export const enquiry = {
  label: 'Contact',
  title: 'How can we help you today?',
  intro: 'Our Lilongwe team is just a message or call away.',
  messagePlaceholder: 'The goods you need, or the receivable you hold, and anything else we should know…',
  // Dialling codes for the phone field; Malawi first (the default).
  dialCodes: [
    { country: 'Malawi', code: '+265' },
    { country: 'South Africa', code: '+27' },
    { country: 'Zambia', code: '+260' },
    { country: 'Tanzania', code: '+255' },
    { country: 'Kenya', code: '+254' },
    { country: 'Mozambique', code: '+258' },
    { country: 'Zimbabwe', code: '+263' },
    { country: 'United Arab Emirates', code: '+971' },
    { country: 'India', code: '+91' },
    { country: 'China', code: '+86' },
    { country: 'United Kingdom', code: '+44' },
    { country: 'Germany', code: '+49' },
    { country: 'United States', code: '+1' },
  ],
}

export const legal = {
  disclaimer:
    'All transactions are subject to eligibility review, due diligence, documentation, counterparty verification, commercial approval and applicable legal, regulatory, tax, customs, banking and operational requirements. Service availability may vary by transaction, counterparty, jurisdiction and currency. Nothing on this page constitutes a binding offer, commitment to transact, extension of credit, legal advice or guarantee of approval or execution.',
}
