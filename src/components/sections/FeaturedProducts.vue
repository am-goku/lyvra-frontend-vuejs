<template>
  <section
    v-motion="'fadeUp'"
    class="max-w-7xl mx-auto px-6 py-20"
  >
    <div class="flex items-center justify-between mb-10">
      <h2 class="font-heading text-3xl md:text-4xl font-semibold text-text-primary">
        Featured Products
      </h2>
      <RouterLink
        to="/shop"
        class="text-primary text-sm hover:underline"
      >
        View all
      </RouterLink>
    </div>

    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
      <div
        v-for="(product, i) in products"
        :key="product.id"
        v-motion
        :initial="{ opacity: 0, y: 30 }"
        :enter="{ opacity: 1, y: 0, transition: { delay: i * 100, duration: 500 } }"
        class="group cursor-pointer bg-surface rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
      >
        <div class="relative overflow-hidden">
          <img
            :src="product.image"
            :alt="product.name"
            class="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-105"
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
    name: 'Classic Leather Tote',
    category: 'Bags',
    price: 120,
    image: '/images/products/bag-1.jpg'
  },
  {
    id: 2,
    name: 'Minimalist Watch',
    category: 'Accessories',
    price: 95,
    image: '/images/products/watch-1.jpg'
  },
  {
    id: 3,
    name: 'Linen Overshirt',
    category: 'Apparel',
    price: 80,
    image: '/images/products/shirt-1.jpg'
  },
  {
    id: 4,
    name: 'Essential Sneakers',
    category: 'Footwear',
    price: 140,
    image: '/images/products/shoes-1.jpg'
  }
]
</script>
