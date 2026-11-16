<script setup>
import PatchCapLogo from './PatchCapLogo.vue'
import { contact, legal, sections, site } from '../content/malawi'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="wrap">
      <div class="footer__top">
        <div class="footer__brand">
          <span class="footer__logo"><PatchCapLogo /></span>
          <p>{{ site.tagline.join(' ') }}</p>
        </div>

        <div>
          <h2>Malawi office</h2>
          <address>
            <span>{{ site.entity }}</span>
            <span v-for="line in contact.address" :key="line">{{ line }}</span>
            <em>({{ contact.landmark }})</em>
          </address>
        </div>

        <div>
          <h2>Contact</h2>
          <ul>
            <li><a :href="contact.phoneHref">{{ contact.phoneDisplay }}</a></li>
            <li><a :href="`mailto:${contact.email}`">{{ contact.email }}</a></li>
            <li><a :href="`mailto:${contact.supportEmail}`">{{ contact.supportEmail }}</a></li>
          </ul>
        </div>

        <div>
          <h2>On this page</h2>
          <ul>
            <li v-for="item in sections" :key="item.href">
              <a :href="item.href">{{ item.label }}</a>
            </li>
          </ul>
        </div>
      </div>

      <p class="footer__disclaimer">{{ legal.disclaimer }}</p>

      <div class="footer__bottom">
        <p>© {{ year }} {{ site.entity }}. Part of the Patch Cap group.</p>
        <ul>
          <li>
            <a :href="site.parentUrl" target="_blank" rel="noopener">{{ site.parentLabel }}</a>
          </li>
          <li><a :href="site.termsUrl" target="_blank" rel="noopener">Terms of Use</a></li>
          <li><a :href="site.privacyUrl" target="_blank" rel="noopener">Privacy Policy</a></li>
        </ul>
      </div>
    </div>

    <!-- Oversized wordmark, cropped by the bottom of the page. -->
    <div class="footer__mark" aria-hidden="true"><PatchCapLogo /></div>
  </footer>
</template>

<style scoped>
.footer {
  --logo-mark: #000;
  --logo-accent: #000;
  --logo-word: #000;
  overflow: hidden;
  padding-top: clamp(3.5rem, 7vw, 5.5rem);
  color: var(--ink);
  font-size: 0.97rem;
}

.footer__top {
  display: grid;
  grid-template-columns: 1.35fr 1fr 1fr 0.8fr;
  gap: 2.5rem;
}

.footer__logo {
  display: block;
  height: 40px;
}

.footer__brand p {
  max-width: 17rem;
  margin-top: 1.25rem;
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: -0.015em;
}

h2 {
  margin-bottom: 1rem;
  color: var(--grey);
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-weight: 500;
  letter-spacing: 0;
}

address {
  display: flex;
  flex-direction: column;
  font-style: normal;
  line-height: 1.6;
}

address em {
  color: var(--grey);
  font-size: 0.9rem;
}

.footer ul {
  display: grid;
  gap: 0.5rem;
}

.footer a {
  text-decoration: none;
  overflow-wrap: anywhere;
}

.footer a:hover {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-decoration-color: var(--gold);
  text-underline-offset: 4px;
}

.footer__disclaimer {
  margin-top: clamp(2.5rem, 5vw, 4rem);
  padding-top: 1.75rem;
  border-top: 1.5px solid var(--ink);
  color: var(--grey);
  font-size: 0.82rem;
  line-height: 1.6;
}

.footer__bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem 2rem;
  margin-top: 1.5rem;
  font-size: 0.9rem;
}

.footer__bottom ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
}

.footer__mark {
  --logo-mark: var(--ground-deep);
  --logo-accent: var(--gold);
  --logo-word: var(--ground-deep);
  margin: clamp(2rem, 5vw, 3.5rem) var(--gutter) -4.5%;
}

.footer__mark :deep(svg) {
  width: 100%;
  height: auto;
}

@media (max-width: 900px) {
  .footer__top {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 520px) {
  .footer__top {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}
</style>
