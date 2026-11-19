<script setup>
// Footer modelled on the group site (patchcap.net): white ground, centred
// black logo, then three columns in a 2fr / 1fr / 2fr grid with Caviar Dreams
// headings. The group site's "Licensing" column lists registrations held
// outside Malawi; those are not presented on this page (see the content
// file), so that column carries the Malawi legal notice instead.
import PatchCapLogo from './PatchCapLogo.vue'
import { contact, legal, site } from '../content/malawi'

const year = new Date().getFullYear()

const quickLinks = [
  { label: 'Home', href: './' },
  { label: 'About', href: 'https://www.patchcap.net/about', external: true },
  { label: 'Solutions', href: 'https://www.patchcap.net/solutions', external: true },
  { label: 'FAQ', href: './#faq' },
  { label: 'Contact', href: 'contact.html' },
  { label: 'Terms of Use', href: site.termsUrl, external: true },
  { label: 'Privacy Policy', href: site.privacyUrl, external: true },
]
</script>

<template>
  <footer class="footer">
    <div class="footer__inner">
      <a class="footer__logo" href="./" aria-label="Patch Cap, home"><PatchCapLogo /></a>

      <div class="footer__grid">
        <div class="footer__col">
          <h2>Important Information</h2>
          <p class="footer__notice">{{ legal.disclaimer }}</p>
        </div>

        <div class="footer__col footer__middle">
          <h2>Quick Links</h2>
          <a
            v-for="link in quickLinks"
            :key="link.label"
            class="footer__item"
            :href="link.href"
            v-bind="link.external ? { target: '_blank', rel: 'noopener' } : {}"
          >
            {{ link.label }}
          </a>
        </div>

        <div class="footer__col">
          <h2>Contact Us</h2>
          <a class="footer__item" :href="contact.mapUrl" target="_blank" rel="noopener">
            <svg class="footer__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
            </svg>
            <span>
              {{ site.entity }}<br />
              <template v-for="line in contact.address" :key="line">{{ line }}<br /></template>
              <em>({{ contact.landmark }})</em>
            </span>
          </a>
          <a class="footer__item" :href="contact.phoneHref">
            <svg class="footer__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3a9 9 0 0 0-9 9v6a3 3 0 0 0 3 3h1a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2H5v-1a7 7 0 0 1 14 0v1h-2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1a3 3 0 0 0 3-3v-6a9 9 0 0 0-9-9z" />
            </svg>
            <span>{{ contact.phoneDisplay }}</span>
          </a>
          <a class="footer__item" :href="`mailto:${contact.supportEmail}`">
            <svg class="footer__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm8 7.2L4.5 6.5h15L12 11.2zM4 8.3V18h16V8.3l-8 5-8-5z" />
            </svg>
            <span>{{ contact.supportEmail }}</span>
          </a>
        </div>
      </div>

      <p class="footer__copy">© {{ year }} {{ site.entity }}. Part of the Patch Cap group.</p>
    </div>
  </footer>
</template>

<style scoped>
/* The group site's heading face, served from its own CDN. */
@font-face {
  font-family: 'Caviar Dreams';
  src: url('https://cdn.prod.website-files.com/6284498d5ee04d0a27e964c4/628928c838db65b4f5076730_Caviar_Dreams_Bold.ttf')
    format('truetype');
  font-weight: 700;
  font-display: swap;
}

.footer {
  --logo-mark: #000;
  --logo-accent: #000;
  --logo-word: #000;
  padding: clamp(2.5rem, 5vw, 3.5rem) var(--gutter) 2rem;
  border-top: 1px solid var(--line);
  background: #fff;
  color: #000;
  font-family: Inter, var(--font-body);
}

.footer__inner {
  max-width: 1000px;
  margin-inline: auto;
}

.footer__logo {
  display: block;
  width: fit-content;
  height: 60px;
  margin: 0 auto clamp(2.5rem, 5vw, 3.5rem);
}

.footer__grid {
  display: grid;
  grid-template-columns: 2fr 1fr 2fr;
  gap: 16px;
}

.footer__col {
  display: flex;
  flex-direction: column;
  align-items: stretch;
}

.footer__middle {
  margin-inline: 40px;
  padding-inline: 40px;
}

h2 {
  margin: 0 0 10px;
  font-family: 'Caviar Dreams', 'Trebuchet MS', sans-serif;
  font-size: 2.3em;
  font-weight: 700;
  line-height: 1em;
  letter-spacing: 0;
  text-wrap: wrap;
}

.footer__notice {
  margin-top: 10px;
  color: #1a56a8;
  font-size: 0.9em;
  line-height: 1.4em;
}

.footer__item {
  display: flex;
  align-items: center;
  padding-block: 10px;
  color: #000;
  font-size: 1rem;
  line-height: 1.35;
  text-decoration: none;
  overflow-wrap: anywhere;
}

.footer__item:hover {
  text-decoration: underline;
}

.footer__item em {
  font-size: 0.85em;
}

.footer__icon {
  flex: none;
  width: 22px;
  height: 22px;
  margin-right: 12px;
  fill: #000;
}

.footer__copy {
  margin-top: 2.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--line);
  color: var(--grey);
  font-size: 0.85rem;
  text-align: center;
}

@media (max-width: 991px) {
  h2 {
    font-size: 2em;
  }

  .footer__grid {
    grid-template-columns: 1fr 1fr 1fr;
  }

  .footer__middle {
    margin-inline: 0;
    padding-inline: 20px;
  }
}

@media (max-width: 767px) {
  .footer__grid {
    grid-template-columns: 1fr 1fr;
  }

  .footer__grid > .footer__col:first-child {
    grid-column: 1 / -1;
    order: 3;
  }

  .footer__middle {
    padding-inline: 0;
  }

  h2 {
    font-size: 1.8em;
  }
}

@media (max-width: 479px) {
  .footer__grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .footer__logo {
    height: 44px;
  }
}
</style>
