<script setup>
import AudienceSection from './components/AudienceSection.vue'
import ConsultBanner from './components/ConsultBanner.vue'
import FaqSection from './components/FaqSection.vue'
import FitSection from './components/FitSection.vue'
import HeroSection from './components/HeroSection.vue'
import ReachSection from './components/ReachSection.vue'
import ServiceDetail from './components/ServiceDetail.vue'
import ServicesIntro from './components/ServicesIntro.vue'
import SiteFooter from './components/SiteFooter.vue'
import SiteHeader from './components/SiteHeader.vue'
import { defs } from './art/iso.js'
import { services } from './content/malawi'
</script>

<template>
  <a class="skip" href="#main">Skip to content</a>
  <!-- Shared SVG definitions for the isometric illustrations. -->
  <svg class="sr-only" width="0" height="0" aria-hidden="true" focusable="false" v-html="defs"></svg>

  <SiteHeader />
  <main id="main">
    <HeroSection />
    <ServicesIntro />
    <ReachSection />
    <FitSection />
    <ServiceDetail v-for="service in services" :key="service.id" :service="service" />
    <AudienceSection />
    <ConsultBanner />
    <FaqSection />
  </main>
  <SiteFooter />
</template>
