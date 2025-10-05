<template>
  <section class="max-w-7xl mx-auto px-6 py-20">
    <h2
      v-motion="'fadeUp'"
      class="font-heading text-3xl md:text-4xl font-semibold text-text-primary mb-10 text-center"
    >
      You Might Also Like
    </h2>

    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
      <div
        v-for="(product, i) in products"
        :key="product.id"
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :enter="{ opacity: 1, y: 0, transition: { delay: i * 100, duration: 500 } }"
        class="group cursor-pointer bg-surface rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
      >
        <div class="relative overflow-hidden">
          <img
            :src="product.image"
            :alt="product.name"
            class="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div class="absolute top-3 right-3 bg-white/70 backdrop-blur-md rounded-full p-2 hover:bg-white">
            <Heart class="w-4 h-4 text-gray-700 hover:text-red-500 transition-colors" />
          </div>
        </div>

        <div class="p-5">
          <h3 class="text-lg font-medium text-text-primary mb-1 truncate">{{ product.name }}</h3>
          <p class="text-sm text-text-secondary mb-3">{{ product.category }}</p>
          <div class="flex items-center justify-between">
            <span class="text-lg font-semibold text-text-primary">${{ product.price }}</span>
            <button
              class="text-sm px-4 py-2 rounded-full bg-primary text-white hover:scale-[1.03] transition-all duration-300"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Heart } from 'lucide-vue-next'

const products = [
  {
    id: 1,
    name: 'Minimalist Watch',
    category: 'Accessories',
    price: 95,
    image: 'https://picsum.photos/id/1025/400/400'
  },
  {
    id: 2,
    name: 'Leather Tote',
    category: 'Bags',
    price: 120,
    image: 'https://picsum.photos/id/1031/400/400'
  },
  {
    id: 3,
    name: 'Linen Overshirt',
    category: 'Apparel',
    price: 80,
    image: 'https://picsum.photos/id/1035/400/400'
  },
  {
    id: 4,
    name: 'Classic Sneakers',
    category: 'Footwear',
    price: 140,
    image: 'https://picsum.photos/id/1040/400/400'
  }
]
</script>
