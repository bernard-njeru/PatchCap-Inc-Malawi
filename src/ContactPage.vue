<script setup>
// Contact page: the enquiry section on its own, with the shared header and footer.
import EnquirySection from './components/EnquirySection.vue'
import SiteFooter from './components/SiteFooter.vue'
import SiteHeader from './components/SiteHeader.vue'
</script>

<template>
  <a class="skip" href="#main">Skip to content</a>
  <SiteHeader />
  <main id="main" class="contact-page">
    <EnquirySection heading-level="h1" />
  </main>
  <SiteFooter />
</template>

<style scoped>
.contact-page {
  min-height: calc(100vh - var(--header-h));
}
</style>
