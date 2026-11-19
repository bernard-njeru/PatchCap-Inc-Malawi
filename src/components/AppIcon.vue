<script setup>
// Line icons used across the page, looked up by the `icon` names in the
// content file. Only the icons imported here end up in the build.
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Banknote,
  Boxes,
  Briefcase,
  Building2,
  Calculator,
  Check,
  Cog,
  Cpu,
  Factory,
  FileSearch,
  FileText,
  Globe,
  Handshake,
  HeartPulse,
  Landmark,
  Layers,
  Mail,
  MapPin,
  Microscope,
  Package,
  PenLine,
  Phone,
  Receipt,
  Search,
  ShieldCheck,
  Ship,
  Sprout,
  Tractor,
  Truck,
  User,
  Users,
  Wallet,
  Wrench,
} from 'lucide-vue-next'

const icons = {
  'arrow-right': ArrowRight,
  'arrow-up-right': ArrowUpRight,
  'badge-check': BadgeCheck,
  banknote: Banknote,
  boxes: Boxes,
  briefcase: Briefcase,
  building: Building2,
  calculator: Calculator,
  check: Check,
  cog: Cog,
  cpu: Cpu,
  factory: Factory,
  'file-search': FileSearch,
  'file-text': FileText,
  globe: Globe,
  handshake: Handshake,
  'heart-pulse': HeartPulse,
  landmark: Landmark,
  layers: Layers,
  mail: Mail,
  'map-pin': MapPin,
  microscope: Microscope,
  package: Package,
  'pen-line': PenLine,
  phone: Phone,
  receipt: Receipt,
  search: Search,
  'shield-check': ShieldCheck,
  ship: Ship,
  sprout: Sprout,
  tractor: Tractor,
  truck: Truck,
  user: User,
  users: Users,
  wallet: Wallet,
  wrench: Wrench,
}

defineProps({
  name: { type: String, required: true },
  stroke: { type: Number, default: 1.75 },
})
</script>

<template>
  <component :is="icons[name]" class="app-icon" :stroke-width="stroke" aria-hidden="true" />
</template>

<style>
.app-icon {
  flex: none;
  width: 1.25em;
  height: 1.25em;
}
</style>
