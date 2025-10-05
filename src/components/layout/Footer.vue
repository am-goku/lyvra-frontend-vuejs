<template>
  <footer
    v-motion
    :initial="{ opacity: 0, y: 20 }"
    :enter="{ opacity: 1, y: 0, transition: { duration: 600 } }"
    class="border-t border-border bg-surface text-text-secondary py-10 mt-20"
  >
    <div class="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
      <div>
        <h3 class="font-heading text-lg text-text-primary mb-4">Lyvra</h3>
        <p class="text-sm leading-relaxed">
          Where craftsmanship meets elegance. Redefining modern luxury through timeless design.
        </p>
      </div>

      <div>
        <h4 class="font-medium text-text-primary mb-3">Shop</h4>
        <ul class="space-y-2">
          <li><RouterLink to="/collections/men" class="hover:text-primary transition-colors">Men</RouterLink></li>
          <li><RouterLink to="/collections/women" class="hover:text-primary transition-colors">Women</RouterLink></li>
          <li><RouterLink to="/collections/new" class="hover:text-primary transition-colors">New Arrivals</RouterLink></li>
        </ul>
      </div>

      <div>
        <h4 class="font-medium text-text-primary mb-3">Company</h4>
        <ul class="space-y-2">
          <li><RouterLink to="/about" class="hover:text-primary transition-colors">About Us</RouterLink></li>
          <li><RouterLink to="/contact" class="hover:text-primary transition-colors">Contact</RouterLink></li>
          <li><RouterLink to="/careers" class="hover:text-primary transition-colors">Careers</RouterLink></li>
        </ul>
      </div>

      <div>
        <h4 class="font-medium text-text-primary mb-3">Follow Us</h4>
        <div class="flex gap-4">
          <Instagram class="w-5 h-5 hover:text-primary cursor-pointer transition-colors" />
          <Twitter class="w-5 h-5 hover:text-primary cursor-pointer transition-colors" />
          <Facebook class="w-5 h-5 hover:text-primary cursor-pointer transition-colors" />
        </div>
      </div>
    </div>
    <div class="text-center text-xs mt-10 text-gray-500">
      © {{ new Date().getFullYear() }} Lyvra. All rights reserved.
    </div>
  </footer>
</template>

<script setup lang="ts">
import { Instagram, Twitter, Facebook } from 'lucide-vue-next'
</script>
