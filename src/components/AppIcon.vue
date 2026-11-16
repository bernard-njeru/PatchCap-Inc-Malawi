<script setup>
// Line icons used across the page, looked up by the `icon` names in the
// content file. Only the icons imported here end up in the build.
import {
  BadgeCheck,
  Banknote,
  Boxes,
  Briefcase,
  Calculator,
  Cog,
  Cpu,
  Factory,
  FileSearch,
  FileText,
  Globe,
  Handshake,
  HeartPulse,
  Landmark,
  Microscope,
  Package,
  PenLine,
  Receipt,
  Scale,
  Search,
  Settings,
  Shield,
  ShieldCheck,
  Ship,
  Sprout,
  Tractor,
  Truck,
  Users,
  Wallet,
  Wrench,
} from 'lucide-vue-next'

const icons = {
  'badge-check': BadgeCheck,
  banknote: Banknote,
  boxes: Boxes,
  briefcase: Briefcase,
  calculator: Calculator,
  cog: Cog,
  cpu: Cpu,
  factory: Factory,
  'file-search': FileSearch,
  'file-text': FileText,
  globe: Globe,
  handshake: Handshake,
  'heart-pulse': HeartPulse,
  landmark: Landmark,
  microscope: Microscope,
  package: Package,
  'pen-line': PenLine,
  receipt: Receipt,
  scale: Scale,
  search: Search,
  settings: Settings,
  shield: Shield,
  'shield-check': ShieldCheck,
  ship: Ship,
  sprout: Sprout,
  tractor: Tractor,
  truck: Truck,
  users: Users,
  wallet: Wallet,
  wrench: Wrench,
}

defineProps({
  name: { type: String, required: true },
})
</script>

<template>
  <component :is="icons[name]" class="app-icon" :stroke-width="1.75" aria-hidden="true" />
</template>

<style>
.app-icon {
  flex: none;
  width: 1.25em;
  height: 1.25em;
}
</style>
