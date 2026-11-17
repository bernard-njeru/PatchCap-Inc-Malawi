// All copy for the Malawi landing page lives here.
//
// Source: the public "Cross-Border Procurement and Trade Receivables Solutions"
// brochure for Patch Cap Limited (Malawi). The copy is a short version of it:
// icons, step tracks and diagrams carry the detail the brochure puts in prose.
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
// `icon` values are names from src/components/AppIcon.vue.

import truck from '../assets/images/procurement-truck-1100.webp'
import documents from '../assets/images/receivables-documents-1100.webp'

export const site = {
  entity: 'Patch Cap Limited',
  entityFull: 'Patch Cap Limited (Malawi)',
  country: 'Malawi',
  parentUrl: 'https://www.patchcap.net/',
  parentLabel: 'patchcap.net',
  termsUrl: 'https://www.patchcap.net/terms-of-use',
  privacyUrl: 'https://www.patchcap.net/privacy-policy',
  tagline: ['Structured transactions.', 'Documented execution.', 'Cross-border capability.'],
}

export const contact = {
  name: 'Innocent Chithenga',
  role: 'Country Director, Malawi',
  email: 'innocent.chithenga@patchcap.net',
  supportEmail: 'support@patchcap.net',
  phoneDisplay: '(+265) 999-955-050',
  phoneHref: 'tel:+265999955050',
  address: ['Villa A1, Fairview Villas', 'Area 13, City Centre', 'Lilongwe, Malawi'],
  landmark: 'Adjacent to the Golden Peacock Hotel',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Golden+Peacock+Hotel+Lilongwe+Malawi',
}

// Navbar: the same items as the group site (patchcap.net), minus "About".
// Home, FAQ and Contact stay on this page. Pricing and Log in go to the
// group site, because this page has no pricing section or client login.
export const nav = [
  { label: 'Home', href: '#top' },
  { label: 'Pricing', href: 'https://www.patchcap.net/pricing' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#enquiry' },
]

export const navCta = { label: 'Log in', href: 'https://dashboard.patchcap.net/login' }

// Footer: every section of the page.
export const sections = [
  { label: 'Procurement', href: '#procurement' },
  { label: 'Receivables', href: '#receivables' },
  { label: 'Who we work with', href: '#who' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#enquiry' },
]

export const hero = {
  titleAccent: 'Cross-border',
  title: 'procurement and trade receivables solutions',
  // Plain-language summary of the two services. "Buy ... and resell" is
  // principal procurement; "buy unpaid invoices" is the receivables purchase.
  lede: 'We buy goods overseas and resell them to Malawi businesses in kwacha. We also buy suppliers’ unpaid invoices.',
  primaryCta: { label: 'Discuss a transaction', href: '#enquiry' },
  // Dark panel at the bottom of the hero. Facts from the brochure only.
  panel: {
    title: 'Patch Cap Limited',
    subtitle: 'Area 13, Lilongwe, Malawi',
    facts: [
      { icon: 'shield-check', title: 'Reviewed', text: 'Each transaction, individually' },
      { icon: 'file-text', title: 'Documented', text: 'Defined roles and contracts' },
      { icon: 'banknote', title: 'Priced in MWK', text: 'Agreed fixed price for goods' },
    ],
  },
  // Card at the bottom right, linking to the two services.
  card: { value: '02', label: 'Defined services', href: '#services' },
}

export const intro = {
  titleLines: ['Cross-border capability.', 'Commercial execution.'],
  text: 'Patch Cap is a cross-border commercial infrastructure group. Patch Cap Limited is its Malawi entity, with two defined services.',
  cards: [
    {
      number: '01',
      tag: 'For Malawi businesses',
      title: 'Cross-border principal procurement',
      text: 'Goods bought from approved international suppliers and resold to you at a fixed MWK price.',
      href: '#procurement',
      image: { src: truck, alt: 'Container truck on a rural highway' },
    },
    {
      number: '02',
      tag: 'For international suppliers',
      title: 'Purchase of qualifying trade receivables',
      text: 'An existing receivable from an eligible Malawi business, purchased at an agreed value.',
      href: '#receivables',
      image: { src: documents, alt: 'Two people exchanging a document folder across a desk' },
    },
  ],
}

export const services = [
  {
    id: 'procurement',
    number: '01',
    theme: 'light',
    title: 'Cross-border principal procurement',
    lead: 'Patch Cap Limited (Malawi) buys goods from approved international suppliers and resells them to eligible Malawi businesses at an agreed fixed MWK price.',
    steps: [
      { icon: 'search', title: 'You identify the requirement', text: 'The goods you need and your preferred supplier.' },
      { icon: 'shield-check', title: 'Patch Cap reviews', text: 'Customer, supplier, goods, pricing and compliance.' },
      {
        icon: 'handshake',
        title: 'Purchase as principal',
        text: 'Patch Cap Limited (Malawi) contracts with the supplier, and the supplier is paid.',
      },
      { icon: 'banknote', title: 'Resale in MWK', text: 'The goods are resold to you at the agreed fixed price.' },
      {
        icon: 'truck',
        title: 'Delivery',
        text: 'The supplier may ship directly to you, ordinarily as importer of record.',
      },
    ],
    flow: {
      title: 'Who contracts with whom',
      parties: [
        { name: 'International Supplier', role: 'Contractual seller', tone: 'plain' },
        { name: 'Patch Cap Limited (Malawi)', role: 'Purchaser and reseller', tone: 'accent' },
        { name: 'Malawi Customer', role: 'Purchaser / importer', tone: 'solid' },
      ],
      links: [{ forward: 'Sale of goods' }, { forward: 'Separate resale' }],
      bracket: 'Physical shipment may move directly to the customer',
    },
    aside: {
      style: 'chips',
      tone: 'ground',
      title: 'Goods may include',
      items: [
        { icon: 'cog', label: 'Industrial machinery' },
        { icon: 'factory', label: 'Manufacturing inputs' },
        { icon: 'tractor', label: 'Agricultural equipment' },
        { icon: 'microscope', label: 'Medical and lab equipment' },
        { icon: 'cpu', label: 'Technology and telecoms' },
        { icon: 'wrench', label: 'Spare parts' },
        { icon: 'package', label: 'Other business goods' },
      ],
    },
    panels: [
      {
        tone: 'ink',
        title: 'Patch Cap’s role',
        items: [
          'Buys the goods for its own account',
          'Contracts with the supplier as purchaser',
          'Becomes the customer’s contractual seller',
          'Maintains the transaction documents',
        ],
      },
      {
        tone: 'paper',
        title: 'The customer’s role',
        items: [
          'Provides product and supplier details',
          'Accepts the agreed MWK price and terms',
          'Provides corporate and transaction documents',
          'Handles permits, customs, duties and taxes as importer of record, where applicable',
        ],
      },
    ],
  },
  {
    id: 'receivables',
    number: '02',
    theme: 'dark',
    title: 'Purchase of qualifying trade receivables',
    lead: 'Where an international supplier has delivered and holds a genuine receivable from an eligible Malawi business, Patch Cap Limited (Malawi) may purchase that receivable at an agreed value.',
    steps: [
      { icon: 'receipt', title: 'An obligation already exists', text: 'The Malawi customer has bought, and payment is owed.' },
      { icon: 'file-search', title: 'Patch Cap verifies', text: 'Supplier, customer, invoice, amount and assignability.' },
      {
        icon: 'pen-line',
        title: 'Supplier sells and assigns',
        text: 'The supplier signs the sale and assignment with Patch Cap Limited (Malawi).',
      },
      { icon: 'banknote', title: 'Supplier is paid', text: 'The agreed purchase price goes to the verified supplier.' },
      {
        icon: 'landmark',
        title: 'Customer pays',
        text: 'The Malawi customer pays Patch Cap Limited (Malawi) under the approved terms.',
      },
    ],
    flow: {
      title: 'How ownership and payment move',
      parties: [
        { name: 'International Supplier', role: 'Seller of the existing payment right', tone: 'plain' },
        { name: 'Patch Cap Limited (Malawi)', role: 'Purchaser and new owner', tone: 'accent' },
        { name: 'Malawi Customer', role: 'Debtor acknowledges assignment', tone: 'solid' },
      ],
      links: [
        { forward: 'Sells and assigns the receivable', back: 'Agreed purchase price' },
        { back: 'Pays under the approved settlement terms' },
      ],
    },
    aside: {
      style: 'checks',
      tone: 'ink-soft',
      title: 'A qualifying receivable is ordinarily',
      items: [
        'Existing, not future or speculative',
        'Genuine, with a real underlying obligation',
        'Documented and verifiable',
        'Owned by the seller',
        'Legally assignable',
        'Undisputed, with no competing claims',
        'Acknowledged by the Malawi customer',
        'Backed by a credible payment arrangement',
      ],
    },
    panels: [
      {
        tone: 'ink-soft',
        title: 'An outright purchase',
        text: 'Patch Cap Limited (Malawi) buys a payment right that already exists, becomes its owner and collects it for its own account.',
      },
      {
        tone: 'blue',
        title: 'Who may introduce it',
        items: ['The international supplier', 'The Malawi customer', 'An approved intermediary'],
        footer: 'The supplier must take part directly in the sale and assignment.',
      },
    ],
  },
]

export const audience = {
  tag: 'Who we work with',
  title: 'Corporate and institutional counterparties',
  text: 'Businesses with genuine, documented cross-border requirements.',
  groups: [
    { icon: 'ship', label: 'Importers' },
    { icon: 'factory', label: 'Manufacturers' },
    { icon: 'boxes', label: 'Distributors' },
    { icon: 'sprout', label: 'Agriculture and industry' },
    { icon: 'heart-pulse', label: 'Healthcare and technology' },
    { icon: 'globe', label: 'International suppliers' },
    { icon: 'briefcase', label: 'Treasury and procurement teams' },
  ],
  assesses: {
    title: 'What Patch Cap may assess',
    items: [
      { icon: 'users', label: 'Counterparty eligibility' },
      { icon: 'handshake', label: 'Commercial substance' },
      { icon: 'badge-check', label: 'Supplier and beneficiary' },
      { icon: 'package', label: 'Goods or receivable' },
      { icon: 'file-text', label: 'Documentation' },
      { icon: 'calculator', label: 'Pricing and economics' },
      { icon: 'wallet', label: 'Settlement readiness' },
      { icon: 'scale', label: 'Legal, tax and customs' },
      { icon: 'shield', label: 'Credit and integrity' },
      { icon: 'settings', label: 'Operational capacity' },
    ],
  },
  receive: {
    title: 'What clients receive',
    intro: 'For approved opportunities:',
    items: [
      'A defined commercial structure',
      'Documented counterparty roles',
      'Coordinated cross-border execution',
      'Transaction-level review and controls',
      'Defined payment and settlement mechanics',
    ],
  },
}

export const faq = {
  title: 'Before you get in touch',
  items: [
    {
      q: 'How do the two services differ?',
      a: [
        'Procurement is for goods a Malawi business still needs to buy. A receivables purchase is for goods already delivered, where the supplier holds a genuine unpaid receivable.',
      ],
    },
    {
      q: 'Who handles shipping and customs?',
      a: [
        'The supplier may ship directly to the Malawi customer, who ordinarily acts as importer of record and handles permits, clearance, duties and taxes where applicable.',
      ],
    },
    {
      q: 'What does the Malawi customer pay in?',
      a: [
        'Procured goods are resold at an agreed fixed MWK price. Assigned receivables are paid under the approved assignment and settlement terms.',
      ],
    },
    {
      q: 'Is a transaction approved once I enquire?',
      a: [
        'No. Each transaction is evaluated individually and remains subject to eligibility review, due diligence, documentation and applicable legal and regulatory requirements.',
      ],
    },
  ],
}

export const enquiry = {
  title: 'Discuss a qualifying transaction',
  intro: 'Each proposed transaction is evaluated individually.',
  formTitle: 'Initial discussion',
  formIntro: 'Share what you have now. We will ask for anything else as the review progresses.',
  partyTypes: ['Malawi business', 'International supplier', 'Intermediary'],
  serviceOptions: ['Principal procurement', 'Trade receivables', 'Not sure yet'],
}

export const legal = {
  disclaimer:
    'All transactions are subject to eligibility review, due diligence, documentation, counterparty verification, commercial approval and applicable legal, regulatory, tax, customs, banking and operational requirements. Service availability may vary by transaction, counterparty, jurisdiction and currency. Nothing on this page constitutes a binding offer, commitment to transact, extension of credit, legal advice or guarantee of approval or execution.',
}
