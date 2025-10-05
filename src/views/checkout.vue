<template>
    <section class="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12">
      <!-- Left: Billing & Shipping -->
      <motion-div
        v-motion
        :initial="{ opacity: 0, x: 20 }"
        :enter="{ opacity: 1, x: 0, transition: { duration: 500 } }"
        class="space-y-8"
      >
        <h1 class="font-heading text-4xl font-semibold text-text-primary">Checkout</h1>

        <!-- Billing Form -->
        <div class="bg-surface rounded-2xl p-6 shadow-sm space-y-4">
          <h2 class="text-2xl font-semibold text-text-primary mb-4">Billing Details</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="First Name" class="input-field" />
            <input type="text" placeholder="Last Name" class="input-field" />
            <input type="email" placeholder="Email Address" class="input-field md:col-span-2" />
            <input type="text" placeholder="Phone Number" class="input-field md:col-span-2" />
          </div>
        </div>

        <!-- Shipping Address -->
        <div class="bg-surface rounded-2xl p-6 shadow-sm space-y-4">
          <h2 class="text-2xl font-semibold text-text-primary mb-4">Shipping Address</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Street Address" class="input-field md:col-span-2" />
            <input type="text" placeholder="City" class="input-field" />
            <input type="text" placeholder="State/Province" class="input-field" />
            <input type="text" placeholder="ZIP/Postal Code" class="input-field" />
            <input type="text" placeholder="Country" class="input-field md:col-span-2" />
          </div>
        </div>

        <!-- Payment Method -->
        <div class="bg-surface rounded-2xl p-6 shadow-sm space-y-4">
          <h2 class="text-2xl font-semibold text-text-primary mb-4">Payment</h2>
          <div class="flex flex-col gap-3">
            <label class="flex items-center gap-3">
              <input type="radio" name="payment" checked class="form-radio" />
              <span>Credit / Debit Card</span>
            </label>
            <label class="flex items-center gap-3">
              <input type="radio" name="payment" class="form-radio" />
              <span>PayPal</span>
            </label>
          </div>
        </div>
      </motion-div>

      <!-- Right: Order Summary -->
      <motion-div
        v-motion
        :initial="{ opacity: 0, x: -20 }"
        :enter="{ opacity: 1, x: 0, transition: { duration: 500 } }"
        class="bg-surface rounded-2xl p-6 shadow-sm flex flex-col gap-6"
      >
        <h2 class="text-2xl font-semibold text-text-primary">Order Summary</h2>
        <div class="flex flex-col gap-4">
          <div
            v-for="item in cartItems"
            :key="item.id"
            class="flex items-center justify-between"
          >
            <div class="flex items-center gap-4">
              <img :src="item.image" alt="item.name" class="w-16 h-16 object-cover rounded-lg" />
              <div>
                <p class="text-text-primary">{{ item.name }}</p>
                <p class="text-text-secondary text-sm">Qty: {{ item.quantity }}</p>
              </div>
            </div>
            <p class="text-text-primary font-medium">${{ item.price * item.quantity }}</p>
          </div>
        </div>

        <div class="border-t border-border pt-4 flex justify-between text-text-primary font-medium">
          <span>Subtotal</span>
          <span>${{ subtotal }}</span>
        </div>
        <div class="flex justify-between text-text-primary font-medium">
          <span>Shipping</span>
          <span>${{ shipping }}</span>
        </div>
        <div class="border-t border-border pt-4 flex justify-between text-lg font-semibold">
          <span>Total</span>
          <span>${{ total }}</span>
        </div>

        <button
          class="mt-6 w-full bg-primary text-white py-3 rounded-full font-medium hover:scale-[1.03] transition-all duration-300 shadow-md"
        >
          Place Order
        </button>
      </motion-div>
    </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// Demo cart items
const cartItems = ref([
  {
    id: 1,
    name: 'Leather Backpack',
    price: 180,
    quantity: 1,
    image: 'https://picsum.photos/id/1011/400/400'
  },
  {
    id: 2,
    name: 'Minimalist Watch',
    price: 95,
    quantity: 2,
    image: 'https://picsum.photos/id/1025/400/400'
  }
])

const subtotal = computed(() =>
  cartItems.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
)
const shipping = computed(() => (subtotal.value > 0 ? 15 : 0))
const total = computed(() => subtotal.value + shipping.value)
</script>

<style>
.input-field {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #d1d5db; /* gray-300 */
  border-radius: 0.75rem;
  outline: none;
  transition: all 0.3s;
}
.input-field:focus {
  border-color: #3b82f6; /* fallback for primary.500 */
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2); /* primary-500 shadow */
}

.form-radio {
  accent-color: #3b82f6; /* fallback for primary.500 */
  width: 1.2rem;
  height: 1.2rem;
}
</style>
