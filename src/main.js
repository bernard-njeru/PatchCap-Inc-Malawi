import { createApp } from 'vue'

import '@fontsource-variable/inter'
import '@fontsource-variable/inter-tight'
import './styles/base.css'

import App from './App.vue'

// v-reveal: fades an element in the first time it scrolls into view.
// Content stays fully visible when the observer is unavailable or the
// visitor prefers reduced motion.
const canReveal =
  typeof window !== 'undefined' &&
  'IntersectionObserver' in window &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

let observer = null
if (canReveal) {
  document.documentElement.classList.add('reveal-ready')
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
  )
}

const reveal = {
  mounted(el) {
    if (!observer) return
    el.setAttribute('data-reveal', '')
    observer.observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}

createApp(App).directive('reveal', reveal).mount('#app')
