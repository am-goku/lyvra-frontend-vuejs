<template>
  <header
    v-motion
    :initial="{ opacity: 0, y: -20 }"
    :enter="{ opacity: 1, y: 0, transition: { duration: 500 } }"
    class="sticky top-0 z-50 bg-surface/80 backdrop-blur-lg border-b border-border"
  >
    <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
      <RouterLink to="/" class="flex items-center gap-2 group">
        <ShoppingBag class="w-6 h-6 text-primary group-hover:scale-110 transition-transform duration-200" />
        <span class="font-heading text-xl text-text-primary">Lyvra</span>
      </RouterLink>

      <nav class="hidden md:flex items-center gap-8 text-sm font-medium text-text-secondary">
        <RouterLink to="/shop" class="hover:text-primary transition-colors">Shop</RouterLink>
        <RouterLink to="/collections" class="hover:text-primary transition-colors">Collections</RouterLink>
        <RouterLink to="/about" class="hover:text-primary transition-colors">About</RouterLink>
        <RouterLink to="/contact" class="hover:text-primary transition-colors">Contact</RouterLink>
      </nav>

      <div class="flex items-center gap-4">
        <Search class="w-5 h-5 text-text-secondary hover:text-primary transition-colors cursor-pointer" />
        <User class="w-5 h-5 text-text-secondary hover:text-primary transition-colors cursor-pointer" />
        <ShoppingCart class="w-5 h-5 text-text-secondary hover:text-primary transition-colors cursor-pointer" />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ShoppingBag, Search, User, ShoppingCart } from 'lucide-vue-next'
</script>
