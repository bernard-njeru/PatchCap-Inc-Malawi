<script setup>
import { computed, reactive, ref } from 'vue'
import { contact, enquiry, site } from '../content/malawi'
import AppIcon from './AppIcon.vue'
import MalawiFlag from './MalawiFlag.vue'
import RichTitle from './RichTitle.vue'

// On the contact page this section is the page itself, so its title is the h1.
defineProps({ headingLevel: { type: String, default: 'h2' } })

// There is no server behind this page. Submitting the form composes an email
// in the visitor's own mail app, addressed to the Malawi office. Nothing leaves
// the browser until the visitor presses send.
const form = reactive({
  first: '',
  last: '',
  email: '',
  dial: enquiry.dialCodes[0].code,
  phone: '',
  message: '',
})

const composed = ref(false)
const copied = ref(false)

const fullName = computed(() => [form.first, form.last].map((v) => v.trim()).filter(Boolean).join(' '))

const message = computed(() =>
  [
    `Enquiry for ${site.entityFull}`,
    [
      `Name: ${fullName.value}`,
      `Email: ${form.email.trim()}`,
      form.phone.trim() ? `Phone: ${form.dial} ${form.phone.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n'),
    form.message.trim(),
  ]
    .filter(Boolean)
    .join('\n\n'),
)

const mailto = computed(
  () =>
    `mailto:${contact.email}?subject=${encodeURIComponent(`Enquiry from ${fullName.value}`)}&body=${encodeURIComponent(message.value)}`,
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
  <section id="enquiry" class="section enquiry">
    <div class="wrap enquiry__grid">
      <!-- ---------- left: how to reach us ---------- -->
      <div class="enquiry__lead">
        <span v-reveal class="label"><AppIcon name="mail" :stroke="2" />{{ enquiry.label }}</span>
        <RichTitle v-reveal :as="headingLevel" class="enquiry__title" :text="enquiry.title" />
        <p v-reveal class="enquiry__intro">{{ enquiry.intro }}</p>

        <ul v-reveal class="reach">
          <li>
            <span class="reach__icon"><AppIcon name="mail" :stroke="2" /></span>
            <span>
              <span class="reach__label">Email:</span>
              <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
            </span>
          </li>
          <li>
            <span class="reach__icon"><AppIcon name="phone" :stroke="2" /></span>
            <span>
              <span class="reach__label">Phone:</span>
              <a :href="contact.phoneHref">{{ contact.phoneDisplay }}</a>
            </span>
          </li>
          <li>
            <span class="reach__icon"><AppIcon name="map-pin" :stroke="2" /></span>
            <span>
              <span class="reach__label">Location:</span>
              <a :href="contact.mapUrl" target="_blank" rel="noopener">{{ contact.address.join(', ') }}</a>
              <span class="reach__note">{{ contact.landmark }}</span>
            </span>
          </li>
        </ul>
      </div>

      <!-- ---------- right: the form ---------- -->
      <div v-reveal class="form-card">
        <div v-if="composed" class="composed" role="status">
          <h3>Ready to send</h3>
          <p>
            If your mail app did not open, copy this and send it to
            <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>.
          </p>
          <pre class="composed__text">{{ message }}</pre>
          <div class="composed__actions">
            <button class="submit" type="button" @click="copy">{{ copied ? 'Copied' : 'Copy text' }}</button>
            <a class="ghost" :href="mailto">Open email</a>
            <button class="ghost" type="button" @click="composed = false">Edit</button>
          </div>
        </div>

        <form v-else class="form" @submit.prevent="submit">
          <label class="field">
            <span>First name<i>*</i></span>
            <input v-model="form.first" type="text" name="first" autocomplete="given-name" placeholder="First name" required />
          </label>
          <label class="field">
            <span>Last name<i>*</i></span>
            <input v-model="form.last" type="text" name="last" autocomplete="family-name" placeholder="Last name" required />
          </label>
          <label class="field field--wide">
            <span>Work email<i>*</i></span>
            <input v-model="form.email" type="email" name="email" autocomplete="email" placeholder="Enter email" required />
          </label>

          <div class="field field--wide">
            <label for="enquiry-phone">Phone number<i>*</i></label>
            <div class="phone">
              <span class="phone__code">
                <span class="phone__flag" aria-hidden="true">
                  <MalawiFlag v-if="form.dial === '+265'" />
                  <AppIcon v-else name="globe" :stroke="2" />
                </span>
                <span class="phone__shown" aria-hidden="true">{{ form.dial }}</span>
                <svg class="phone__chev" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 8l5 5 5-5" /></svg>
                <!-- The real select sits invisibly on top, so the whole area opens it. -->
                <select v-model="form.dial" aria-label="Country dialling code">
                  <option v-for="c in enquiry.dialCodes" :key="c.code + c.country" :value="c.code">
                    {{ c.country }} {{ c.code }}
                  </option>
                </select>
              </span>
              <input
                id="enquiry-phone"
                v-model="form.phone"
                type="tel"
                name="phone"
                autocomplete="tel-national"
                placeholder="Enter phone number"
                required
              />
            </div>
          </div>

          <label class="field field--wide">
            <span>Message<i>*</i></span>
            <textarea v-model="form.message" name="message" rows="5" :placeholder="enquiry.messagePlaceholder" required></textarea>
          </label>

          <div class="field--wide form__submit">
            <button class="submit" type="submit">Submit</button>
            <p>Opens in your mail app. Nothing is sent until you press send.</p>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.enquiry {
  background: var(--paper);
}

.enquiry__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(2.5rem, 6vw, 6rem);
  align-items: center;
}

/* ---------- left ---------- */
.label {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.35rem 0.75rem;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--paper);
  box-shadow: 0 1px 2px rgba(15, 42, 74, 0.06);
  font-size: 0.95rem;
  font-weight: 500;
}

.label .app-icon {
  width: 16px;
  height: 16px;
  color: var(--blue);
}

.enquiry__title {
  max-width: 12ch;
  margin-top: 1.5rem;
  font-size: clamp(2.4rem, 4.6vw, 3.8rem);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.03em;
}

.enquiry__intro {
  max-width: 28rem;
  margin-top: 1.4rem;
  color: var(--muted);
  font-size: clamp(1.02rem, 1.4vw, 1.2rem);
  line-height: 1.6;
}

.reach {
  display: grid;
  gap: 1.5rem;
  margin-top: 2.5rem;
}

.reach li {
  display: flex;
  align-items: center;
  gap: 1.1rem;
}

.reach__icon {
  display: grid;
  flex: none;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 12px;
  background: var(--blue-tint);
  color: var(--blue);
}

.reach__icon .app-icon {
  width: 24px;
  height: 24px;
}

.reach__label {
  display: block;
  color: var(--muted);
  font-size: 0.95rem;
}

.reach a {
  display: block;
  margin-top: 0.1rem;
  color: var(--ink);
  font-family: var(--font-display);
  font-size: clamp(1.05rem, 1.5vw, 1.25rem);
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.35;
  text-decoration: none;
  overflow-wrap: anywhere;
}

.reach a:hover {
  color: var(--blue);
}

.reach__note {
  display: block;
  margin-top: 0.15rem;
  color: var(--muted);
  font-size: 0.85rem;
}

/* ---------- form card ---------- */
.form-card {
  padding: clamp(1.5rem, 3.5vw, 3rem);
  border: 1px solid var(--line);
  border-radius: 28px;
  background: #f8fafd;
}

.form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.4rem 1.25rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.field--wide {
  grid-column: 1 / -1;
}

.field > span,
.field > label {
  font-size: 1rem;
  font-weight: 500;
}

.field i {
  font-style: normal;
}

input,
textarea {
  width: 100%;
  min-height: 52px;
  padding: 0.75rem 1rem;
  border: 1px solid #dfe3eb;
  border-radius: 10px;
  background: #fff;
  color: var(--ink);
  font-size: 1rem;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}

textarea {
  resize: vertical;
  min-height: 150px;
  line-height: 1.5;
}

::placeholder {
  color: #8a93a3;
}

input:focus,
textarea:focus {
  outline: none;
  border-color: var(--blue);
  box-shadow: 0 0 0 3px rgba(53, 81, 241, 0.16);
}

/* Phone: a dialling-code picker joined to the number. */
.phone {
  display: flex;
  border: 1px solid #dfe3eb;
  border-radius: 10px;
  background: #fff;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}

.phone:focus-within {
  border-color: var(--blue);
  box-shadow: 0 0 0 3px rgba(53, 81, 241, 0.16);
}

.phone input {
  min-width: 0;
  border: 0;
  box-shadow: none !important;
}

.phone__code {
  position: relative;
  display: flex;
  flex: none;
  align-items: center;
  gap: 0.5rem;
  padding: 0 0.9rem;
  border-right: 1px solid #dfe3eb;
}

.phone__code select {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
  opacity: 0;
  cursor: pointer;
}

.phone__flag {
  display: block;
  width: 22px;
  color: var(--muted);
}

.phone__flag :deep(.mw-flag) {
  border-radius: 2px;
  box-shadow: none;
}

.phone__flag .app-icon {
  width: 18px;
  height: 18px;
}

.phone__chev {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: var(--ink);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.phone__code:has(select:focus-visible) {
  outline: 2px solid var(--blue);
  outline-offset: -2px;
  border-radius: 10px 0 0 10px;
}

/* ---------- submit ---------- */
.form__submit {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.25rem;
  margin-top: 0.25rem;
}

.form__submit p {
  flex: 1 1 14rem;
  color: var(--muted);
  font-size: 0.85rem;
}

.submit {
  min-height: 50px;
  padding: 0 1.6rem;
  border: 0;
  border-radius: 10px;
  background: var(--blue);
  color: #fff;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 8px 18px -8px rgba(53, 81, 241, 0.7);
  transition: background-color 0.2s ease;
}

.submit:hover {
  background: var(--blue-deep);
}

.ghost {
  display: inline-flex;
  align-items: center;
  min-height: 50px;
  padding: 0 1.3rem;
  border: 1px solid #dfe3eb;
  border-radius: 10px;
  background: #fff;
  color: var(--ink);
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
}

/* ---------- composed state ---------- */
.composed h3 {
  font-size: 1.5rem;
}

.composed p {
  margin-top: 0.6rem;
}

.composed a:not(.ghost) {
  color: var(--blue);
  font-weight: 600;
}

.composed__text {
  max-height: 320px;
  margin: 1.25rem 0 0;
  padding: 1.1rem 1.25rem;
  overflow: auto;
  border: 1px solid #dfe3eb;
  border-radius: 10px;
  background: #fff;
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

@media (max-width: 960px) {
  .enquiry__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .form {
    grid-template-columns: 1fr;
  }

  .reach__icon {
    width: 48px;
    height: 48px;
  }
}
</style>
