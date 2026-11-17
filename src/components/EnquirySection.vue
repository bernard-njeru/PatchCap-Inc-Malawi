<script setup>
import { computed, reactive, ref } from 'vue'
import { contact, enquiry, site } from '../content/malawi'
import PatchCapLogo from './PatchCapLogo.vue'

// There is no server behind this page. Submitting the form composes an email
// in the visitor's own mail app, addressed to the Malawi office. Nothing leaves
// the browser until the visitor presses send.
const form = reactive({
  name: '',
  business: '',
  email: '',
  phone: '',
  partyType: enquiry.partyTypes[0],
  service: enquiry.serviceOptions[0],
  description: '',
  supplier: '',
  value: '',
  timing: '',
})

const composed = ref(false)
const copied = ref(false)

const block = (rows) =>
  rows
    .filter(([, value]) => value && value.trim())
    .map(([label, value]) => `${label}: ${value.trim()}`)
    .join('\n')

const message = computed(() =>
  [
    `Initial enquiry for ${site.entityFull}`,
    block([
      ['Name', form.name],
      ['Business (full legal name)', form.business],
      ['Enquiring as', form.partyType],
      ['Email', form.email],
      ['Phone', form.phone],
    ]),
    block([
      ['Proposed service', form.service],
      ['Commercial requirement', form.description],
      ['International supplier and jurisdiction', form.supplier],
      ['Estimated value and currency', form.value],
      ['Expected timing', form.timing],
    ]),
  ]
    .filter(Boolean)
    .join('\n\n'),
)

const subject = computed(() => `Transaction enquiry: ${form.service} (${form.business.trim()})`)

const mailto = computed(
  () =>
    `mailto:${contact.email}?subject=${encodeURIComponent(subject.value)}&body=${encodeURIComponent(message.value)}`,
)

function submit() {
  composed.value = true
  copied.value = false
  window.location.href = mailto.value
}

async function copy() {
  try {
    await navigator.clipboard.writeText(message.value)
    copied.value = true
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <section id="enquiry" class="section sheet on-ink enquiry">
    <div class="wrap">
      <div class="enquiry__grid">
        <div class="enquiry__lead">
          <span v-reveal class="tag">Contact</span>
          <h2 v-reveal class="h2">{{ enquiry.title }}</h2>
          <p v-reveal class="enquiry__intro soft">{{ enquiry.intro }}</p>

          <!-- ---------- contact card ---------- -->
          <aside v-reveal class="office">
            <div class="office__who">
              <span class="office__avatar" aria-hidden="true"><PatchCapLogo mark /></span>
              <div>
                <strong>{{ contact.name }}</strong>
                <span>{{ contact.role }}</span>
              </div>
            </div>

            <ul class="office__list">
              <li>
                <span>Call</span>
                <a :href="contact.phoneHref">{{ contact.phoneDisplay }}</a>
              </li>
              <li>
                <span>Email</span>
                <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
              </li>
              <li>
                <span>Visit</span>
                <address>
                  {{ site.entity }}, {{ contact.address.join(', ') }}
                  <em>({{ contact.landmark }})</em>
                  <a :href="contact.mapUrl" target="_blank" rel="noopener">Open in maps</a>
                </address>
              </li>
            </ul>
          </aside>
        </div>

        <!-- ---------- form ---------- -->
        <div v-reveal class="form-card">
          <h3>{{ enquiry.formTitle }}</h3>
          <p class="form-card__intro">{{ enquiry.formIntro }}</p>

          <div v-if="composed" class="composed" role="status">
            <h4>Ready to send</h4>
            <p>
              If your mail app did not open, copy this and send it to
              <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>.
            </p>
            <pre class="composed__text">{{ message }}</pre>
            <div class="composed__actions">
              <button class="btn" type="button" @click="copy">
                {{ copied ? 'Copied' : 'Copy text' }}
              </button>
              <a class="btn btn--outline" :href="mailto">Open email</a>
              <button class="btn btn--outline" type="button" @click="composed = false">Edit</button>
            </div>
          </div>

          <form v-else class="form" @submit.prevent="submit">
            <div class="choice" role="radiogroup" aria-labelledby="party-label">
              <span id="party-label" class="choice__label">I am a</span>
              <div class="choice__options">
                <label v-for="type in enquiry.partyTypes" :key="type" class="pill">
                  <input v-model="form.partyType" type="radio" name="partyType" :value="type" />
                  <span>{{ type }}</span>
                </label>
              </div>
            </div>

            <div class="fields">
              <label class="field">
                <span>Name</span>
                <input v-model="form.name" type="text" name="name" autocomplete="name" required />
              </label>
              <label class="field">
                <span>Business legal name</span>
                <input v-model="form.business" type="text" name="business" autocomplete="organization" required />
              </label>
              <label class="field">
                <span>Email</span>
                <input v-model="form.email" type="email" name="email" autocomplete="email" required />
              </label>
              <label class="field">
                <span>Phone <em>optional</em></span>
                <input v-model="form.phone" type="tel" name="phone" autocomplete="tel" placeholder="+265" />
              </label>
              <label class="field field--wide">
                <span>Service</span>
                <select v-model="form.service" name="service">
                  <option v-for="option in enquiry.serviceOptions" :key="option">{{ option }}</option>
                </select>
              </label>
              <label class="field field--wide">
                <span>Requirement</span>
                <textarea
                  v-model="form.description"
                  name="description"
                  rows="3"
                  required
                  placeholder="The goods, supplier invoice or underlying transaction"
                ></textarea>
              </label>
              <label class="field field--wide">
                <span>Supplier and country <em>optional</em></span>
                <input v-model="form.supplier" type="text" name="supplier" />
              </label>
              <label class="field">
                <span>Value and currency <em>optional</em></span>
                <input v-model="form.value" type="text" name="value" />
              </label>
              <label class="field">
                <span>Timing <em>optional</em></span>
                <input v-model="form.timing" type="text" name="timing" />
              </label>
            </div>

            <div class="form__submit">
              <button class="btn" type="submit">
                Prepare email
                <svg class="ico" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6 18L18 6M8 6h10v10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>
              <p>Opens in your mail app. Nothing is sent until you press send.</p>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.enquiry__grid {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  gap: clamp(2rem, 5vw, 4.5rem);
  align-items: start;
}

.enquiry__lead {
  position: sticky;
  top: calc(var(--header-h) + 32px);
}

.enquiry__lead h2 {
  max-width: 11ch;
  margin-top: 1rem;
}

.enquiry__intro {
  max-width: 32rem;
  margin-top: 1.5rem;
  font-size: 1.08rem;
}

/* ---------- contact card ---------- */
.office {
  --logo-mark: var(--on-ink);
  --logo-accent: var(--gold);
  margin-top: 2.5rem;
  padding: clamp(1.4rem, 2.5vw, 2rem);
  border: 1px solid var(--line-on-ink);
  border-radius: var(--r-lg);
  background: var(--ink-soft);
  color: var(--on-ink);
}

.office__who {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.office__avatar {
  display: grid;
  flex: none;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: var(--r-md);
  background: var(--blue);
}

.office__avatar :deep(svg) {
  height: 34px;
}

.office__who strong {
  display: block;
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.office__who span {
  font-size: 0.92rem;
  opacity: 0.7;
}

.office__list {
  margin-top: 1.5rem;
}

.office__list li {
  display: grid;
  grid-template-columns: 4.25rem minmax(0, 1fr);
  gap: 1rem;
  padding-block: 0.95rem;
  border-top: 1px solid var(--line-on-ink);
}

.office__list li > span {
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.6;
}

.office__list a {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  text-decoration: none;
  overflow-wrap: anywhere;
}

.office__list a:hover {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}

address {
  font-style: normal;
  line-height: 1.5;
}

address em {
  display: block;
  margin: 0.15rem 0 0.5rem;
  color: inherit;
  font-size: 0.9rem;
  font-style: italic;
  opacity: 0.8;
}

address a {
  text-decoration: underline !important;
  text-decoration-thickness: 2px !important;
  text-underline-offset: 4px;
}

/* ---------- form ---------- */
.form-card {
  padding: clamp(1.5rem, 3.5vw, 2.75rem);
  border-radius: var(--r-lg);
  background: var(--ground);
  color: var(--ink);
}

.form-card :focus-visible {
  outline-color: var(--blue);
}

.form-card h3 {
  font-size: clamp(1.6rem, 2.6vw, 2.1rem);
}

.form-card__intro {
  margin-top: 0.7rem;
  opacity: 0.74;
}

em {
  margin-left: 0.3rem;
  color: var(--grey);
  font-family: var(--font-body);
  font-size: 0.8rem;
  font-style: normal;
  font-weight: 400;
  letter-spacing: 0;
}

.fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.field {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 0.4rem;
}

.field--wide {
  grid-column: 1 / -1;
}

.field > span,
.choice__label {
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.35;
}

input[type='text'],
input[type='email'],
input[type='tel'],
select,
textarea {
  width: 100%;
  min-height: 52px;
  padding: 0.75rem 1rem;
  border: 1.5px solid transparent;
  border-radius: var(--r-sm);
  background: var(--paper);
  color: var(--ink);
  font-size: 1rem;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}

textarea {
  resize: vertical;
  line-height: 1.5;
}

select {
  appearance: none;
  padding-right: 2.75rem;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' fill='none'%3E%3Cpath d='M5 8l5 5 5-5' stroke='%230b1320' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
}

::placeholder {
  color: #9a9a9a;
}

input:hover,
select:hover,
textarea:hover {
  border-color: rgba(11, 19, 32, 0.3);
}

input:focus,
select:focus,
textarea:focus {
  outline: none;
  border-color: var(--ink);
  box-shadow: 0 0 0 4px rgba(240, 173, 12, 0.45);
}

.form {
  margin-top: 1.75rem;
}

.fields {
  margin-top: 1.25rem;
}

.choice__options {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.6rem;
}

.pill {
  position: relative;
  cursor: pointer;
}

.pill input {
  position: absolute;
  opacity: 0;
}

.pill span {
  display: inline-flex;
  align-items: center;
  min-height: 46px;
  padding: 0.5rem 1.15rem;
  border: 1.5px solid var(--ink);
  border-radius: var(--r-sm);
  font-family: var(--font-display);
  font-size: 0.98rem;
  font-weight: 500;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;
}

.pill:hover span {
  background: var(--paper);
}

.pill input:checked + span {
  background: var(--ink);
  color: var(--on-ink);
}

.pill input:focus-visible + span {
  outline: 3px solid var(--blue);
  outline-offset: 2px;
}

.form__submit {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.9rem 1.25rem;
  margin-top: 2rem;
}

.form__submit p {
  flex: 1 1 14rem;
  color: var(--grey);
  font-size: 0.88rem;
  line-height: 1.45;
}

/* ---------- composed state ---------- */
.composed {
  margin-top: 1.75rem;
}

.composed h4 {
  font-size: 1.35rem;
}

.composed p {
  margin-top: 0.6rem;
}

.composed a:not(.btn) {
  font-weight: 600;
  text-decoration-thickness: 2px;
  text-decoration-color: var(--gold);
  text-underline-offset: 4px;
}

.composed__text {
  max-height: 320px;
  margin: 1.25rem 0 0;
  padding: 1.15rem 1.3rem;
  overflow: auto;
  border-radius: var(--r-sm);
  background: var(--paper);
  font-family: var(--font-body);
  font-size: 0.92rem;
  line-height: 1.55;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.composed__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 1.25rem;
}

.composed__actions .btn {
  min-height: 50px;
  padding-inline: 1.4rem;
  font-size: 0.98rem;
}

@media (max-width: 980px) {
  .enquiry__grid {
    grid-template-columns: 1fr;
  }

  .enquiry__lead {
    position: static;
  }
}

@media (max-width: 560px) {
  .fields {
    grid-template-columns: 1fr;
  }

  .office__list li {
    grid-template-columns: 1fr;
    gap: 0.15rem;
  }
}
</style>
