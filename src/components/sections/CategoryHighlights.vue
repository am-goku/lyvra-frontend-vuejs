<template>
  <section class="max-w-7xl mx-auto px-6 py-20">
    <h2
      v-motion="'fadeUp'"
      class="font-heading text-3xl md:text-4xl font-semibold text-text-primary mb-10 text-center"
    >
      Shop by Category
    </h2>

    <div class="grid md:grid-cols-3 gap-8">
      <RouterLink
        v-for="(cat, i) in categories"
        :key="cat.id"
        :to="`/collections/${cat.slug}`"
        v-motion
        :initial="{ opacity: 0, scale: 0.95 }"
        :enter="{ opacity: 1, scale: 1, transition: { delay: i * 150, duration: 500 } }"
        class="relative group rounded-3xl overflow-hidden cursor-pointer"
      >
        <img
          :src="cat.image"
          :alt="cat.name"
          class="w-full h-[380px] object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div
          class="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors"
        ></div>
        <h3
          class="absolute bottom-8 left-8 text-white text-2xl font-semibold drop-shadow-md"
        >
          {{ cat.name }}
        </h3>
      </RouterLink>
    </div>
  </section>
</template>

<script setup lang="ts">
const categories = [
  { id: 1, name: 'Women', slug: 'women', image: '/images/categories/women.jpg' },
  { id: 2, name: 'Men', slug: 'men', image: '/images/categories/men.jpg' },
  { id: 3, name: 'Accessories', slug: 'accessories', image: '/images/categories/accessories.jpg' }
]
</script>
