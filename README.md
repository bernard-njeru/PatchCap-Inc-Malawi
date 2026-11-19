# Patch Cap Malawi landing page

Site for Patch Cap Limited (Malawi), built with Vue 3 and Vite. It has two pages: the landing page (`index.html`, `src/App.vue`) and the contact page with the enquiry form (`contact.html`, `src/ContactPage.vue`).

## Run it

```bash
npm install
npm run dev       # local development server
npm run build     # production build in dist/
npm run preview   # serve the production build locally
```

The build uses relative asset paths, so `dist/` can be hosted at a domain root or in a subfolder.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/content/malawi.js` | All page copy, contact details and links. Edit wording here. |
| `src/styles/base.css` | Brand colours, fonts and shared styles. |
| `src/components/` | One component per page section. |
| `src/assets/images/` | Optimised WebP images taken from the services brochure. |
| `src/art/` | Isometric illustrations drawn in code (`iso.js` kit, `objects.js`, `scenes.js`) and the dotted world map data. |

## Copy rules

The copy follows the public services brochure (`Patch_Cap_Malawi_IC.pdf`). The internal four-stream brief is not a source for page copy. Before changing it, read the wording rules at the top of
`src/content/malawi.js`. In short:

- Name "Patch Cap Limited (Malawi)" wherever the text says who contracts, buys, owns or is paid.
- Do not describe the services as currency conversion, a loan or a financing facility.
- Do not promise approval, pricing, timing or completion.

## Enquiry form

There is no backend. Submitting the form opens a pre-filled email in the visitor's mail app, addressed to
the address set as `contact.email` in the content file. To post to a server instead, replace `submit()` in
`src/components/EnquirySection.vue`.
