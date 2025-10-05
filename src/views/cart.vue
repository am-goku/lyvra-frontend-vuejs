<template>
    <section class="max-w-7xl mx-auto px-6 py-20">
      <h1 class="font-heading text-4xl font-semibold text-text-primary mb-12">Your Cart</h1>

      <motion-div
        v-motion
        :initial="{ opacity: 0, y: 10 }"
        :enter="{ opacity: 1, y: 0, transition: { duration: 500 } }"
        class="flex flex-col lg:flex-row gap-12"
      >
        <!-- Cart items -->
        <div class="flex-1 space-y-6">
          <div
            v-for="(item, i) in cartItems"
            :key="item.id"
            v-motion
            :initial="{ opacity: 0, x: 20 }"
            :enter="{ opacity: 1, x: 0, transition: { delay: i * 100, duration: 400 } }"
            class="flex items-center gap-6 bg-surface rounded-2xl p-4 shadow-sm transition-all hover:shadow-md"
          >
            <img
              :src="item.image"
              :alt="item.name"
              class="w-24 h-24 object-cover rounded-lg"
            />
            <div class="flex-1">
              <h3 class="text-lg font-medium text-text-primary">{{ item.name }}</h3>
              <p class="text-text-secondary text-sm">{{ item.category }}</p>
              <p class="text-text-primary font-semibold mt-1">${{ item.price }}</p>
            </div>
            <div class="flex items-center gap-2">
              <button
                @click="decreaseQty(item)"
                class="px-2 py-1 border rounded-lg hover:bg-gray-100 transition"
              >-</button>
              <span class="w-6 text-center">{{ item.quantity }}</span>
              <button
                @click="increaseQty(item)"
                class="px-2 py-1 border rounded-lg hover:bg-gray-100 transition"
              >+</button>
            </div>
            <Trash2
              @click="removeItem(item)"
              class="w-5 h-5 text-text-secondary hover:text-red-500 cursor-pointer transition-colors"
            />
          </div>
        </div>

        <!-- Cart Summary -->
        <div class="w-full lg:w-96 bg-surface rounded-2xl p-6 shadow-sm flex flex-col gap-6">
          <h2 class="text-2xl font-semibold text-text-primary">Summary</h2>
          <div class="flex justify-between text-text-primary">
            <span>Subtotal</span>
            <span>${{ subtotal }}</span>
          </div>
          <div class="flex justify-between text-text-primary">
            <span>Shipping</span>
            <span>${{ shipping }}</span>
          </div>
          <div class="border-t border-border pt-4 flex justify-between text-lg font-semibold">
            <span>Total</span>
            <span>${{ total }}</span>
          </div>
          <button
            class="mt-4 w-full bg-primary text-white py-3 rounded-full font-medium hover:scale-[1.03] transition-all duration-300 shadow-md"
          >
            Proceed to Checkout
          </button>
        </div>
      </motion-div>
    </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Trash2 } from 'lucide-vue-next'

// Demo cart items using Picsum placeholders
const cartItems = ref([
  {
    id: 1,
    name: 'Leather Backpack',
    category: 'Bags',
    price: 180,
    quantity: 1,
    image: 'https://picsum.photos/id/1011/400/400'
  },
  {
    id: 2,
    name: 'Minimalist Watch',
    category: 'Accessories',
    price: 95,
    quantity: 2,
    image: 'https://picsum.photos/id/1025/400/400'
  }
])

const increaseQty = (item: any) => {
  item.quantity++
}

const decreaseQty = (item: any) => {
  if (item.quantity > 1) item.quantity--
}

const removeItem = (item: any) => {
  cartItems.value = cartItems.value.filter(i => i.id !== item.id)
}

const subtotal = computed(() =>
  cartItems.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
)
const shipping = computed(() => (subtotal.value > 0 ? 15 : 0))
const total = computed(() => subtotal.value + shipping.value)
</script>
