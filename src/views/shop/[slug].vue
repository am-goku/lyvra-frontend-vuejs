<template>
    <section class="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">
      <!-- Left: Image gallery -->
      <div class="space-y-4">
        <img
          :src="selectedImage"
          alt="Product image"
          class="w-full h-[500px] object-cover rounded-3xl shadow-lg"
          v-motion
          :initial="{ opacity: 0, scale: 0.95 }"
          :enter="{ opacity: 1, scale: 1, transition: { duration: 500 } }"
        />

        <div class="flex gap-4">
          <img
            v-for="(img, i) in product.images"
            :key="i"
            :src="img"
            @click="selectedImage = img"
            class="w-24 h-24 object-cover rounded-xl cursor-pointer border-2 transition-all duration-300"
            :class="selectedImage === img ? 'border-primary' : 'border-transparent hover:border-gray-300'"
          />
        </div>
      </div>

      <!-- Right: Product info -->
      <div class="space-y-6">
        <h1 class="font-heading text-4xl font-semibold text-text-primary">{{ product.name }}</h1>
        <p class="text-2xl font-bold text-text-primary">${{ product.price }}</p>
        <p class="text-text-secondary leading-relaxed">{{ product.description }}</p>

        <!-- Variants -->
        <div class="space-y-4">
          <div>
            <h3 class="font-medium text-text-primary mb-2">Color</h3>
            <div class="flex gap-3">
              <span
                v-for="color in product.colors"
                :key="color"
                @click="selectedColor = color"
                :style="{ backgroundColor: color }"
                class="w-8 h-8 rounded-full border-2 cursor-pointer transition-all duration-300"
                :class="selectedColor === color ? 'border-primary scale-110' : 'border-gray-200 hover:scale-105'"
              ></span>
            </div>
          </div>

          <div>
            <h3 class="font-medium text-text-primary mb-2">Size</h3>
            <div class="flex gap-3">
              <button
                v-for="size in product.sizes"
                :key="size"
                @click="selectedSize = size"
                class="px-4 py-2 rounded-lg border transition-all duration-300"
                :class="selectedSize === size
                  ? 'border-primary bg-primary/10 text-text-primary'
                  : 'border-gray-200 hover:bg-gray-100'"
              >
                {{ size }}
              </button>
            </div>
          </div>
        </div>

        <!-- Add to cart -->
        <button
          class="bg-primary text-white px-8 py-3 rounded-full font-medium shadow-md hover:scale-[1.03] transition-all duration-300"
        >
          Add to Cart
        </button>
      </div>
    </section>

    <!-- Tabs Section -->
    <section class="max-w-7xl mx-auto px-6 mt-16">
      <div class="border-b border-border flex space-x-6">
        <button
          v-for="tab in tabs"
          :key="tab"
          @click="activeTab = tab"
          class="pb-2 font-medium text-sm transition-all duration-300"
          :class="activeTab === tab ? 'border-b-2 border-primary text-text-primary' : 'text-text-secondary hover:text-primary'"
        >
          {{ tab }}
        </button>
      </div>

      <div class="mt-6">
        <motion-div
          v-motion
          :initial="{ opacity: 0, y: 10 }"
          :enter="{ opacity: 1, y: 0, transition: { duration: 400 } }"
          class="text-text-secondary"
        >
          <div v-if="activeTab === 'Description'">
            <p>{{ product.description }}</p>
            <p class="mt-4">
              Crafted with precision and attention to detail. This premium backpack combines elegance and practicality for everyday use.
            </p>
          </div>

          <div v-if="activeTab === 'Reviews'">
            <ul class="space-y-4">
              <li v-for="review in reviews" :key="review.id" class="border rounded-xl p-4 shadow-sm">
                <div class="flex items-center justify-between mb-2">
                  <span class="font-medium text-text-primary">{{ review.user }}</span>
                  <span class="text-yellow-400">{{ '★'.repeat(review.rating) }}</span>
                </div>
                <p class="text-sm">{{ review.comment }}</p>
              </li>
            </ul>
          </div>

          <div v-if="activeTab === 'Shipping'">
            <p class="mb-2">Free shipping on orders over $50.</p>
            <p class="mb-2">Delivery within 5–7 business days.</p>
            <p>Returns accepted within 30 days of purchase.</p>
          </div>
        </motion-div>
      </div>
    </section>

    <RelatedProducts />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import RelatedProducts from '@/components/sections/RelatedProducts.vue'

// Product info (using Picsum images)
const product = {
  name: 'Elegant Leather Backpack',
  price: 180,
  description:
    'Crafted from premium leather with minimal design. Perfect for everyday carry and stylish enough for work or travel.',
  images: [
    'https://picsum.photos/id/1011/800/800',
    'https://picsum.photos/id/1012/800/800',
    'https://picsum.photos/id/1013/800/800',
    'https://picsum.photos/id/1015/800/800'
  ],
  colors: ['#000000', '#A0522D', '#D4AF37'],
  sizes: ['S', 'M', 'L']
}

const selectedImage = ref(product.images[0])
const selectedColor = ref(product.colors[0])
const selectedSize = ref(product.sizes[0])

// Tabs
const tabs = ['Description', 'Reviews', 'Shipping']
const activeTab = ref('Description')

// Sample reviews
const reviews = [
  { id: 1, user: 'Alice', rating: 5, comment: 'Beautiful craftsmanship and high quality.' },
  { id: 2, user: 'John', rating: 4, comment: 'Very stylish, but wish it had more compartments.' },
  { id: 3, user: 'Sophia', rating: 5, comment: 'Perfect size and looks amazing in person!' }
]
</script>
