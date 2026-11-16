<script setup>
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import MarqueeBand from './components/MarqueeBand.vue'
import IntroSection from './components/IntroSection.vue'
import ServiceSection from './components/ServiceSection.vue'
import AudienceSection from './components/AudienceSection.vue'
import FaqSection from './components/FaqSection.vue'
import EnquirySection from './components/EnquirySection.vue'
import SiteFooter from './components/SiteFooter.vue'
import { services } from './content/malawi'
</script>

<template>
  <a class="skip" href="#main">Skip to content</a>
  <SiteHeader />
  <main id="main">
    <HeroSection />
    <MarqueeBand />
    <IntroSection />
    <ServiceSection v-for="service in services" :key="service.id" :service="service" />
    <AudienceSection />
    <FaqSection />
    <EnquirySection />
  </main>
  <SiteFooter />
</template>
