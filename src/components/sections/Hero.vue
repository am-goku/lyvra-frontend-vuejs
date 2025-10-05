<template>
  <section
    v-motion
    :initial="{ opacity: 0, y: 30 }"
    :enter="{ opacity: 1, y: 0, transition: { duration: 600, easing: 'easeOut' } }"
    class="relative overflow-hidden bg-background"
  >
    <div class="max-w-7xl mx-auto px-6 py-28 flex flex-col md:flex-row items-center gap-12">
      <div class="flex-1">
        <h1 class="font-heading text-5xl md:text-6xl font-semibold mb-6 text-text-primary leading-tight">
          Discover Timeless<br />Luxury Essentials
        </h1>
        <p class="text-lg text-text-secondary mb-10 max-w-lg">
          Elevate your style with thoughtfully designed pieces that blend modern elegance and lasting quality.
        </p>
        <RouterLink
          to="/shop"
          class="inline-block bg-primary text-white px-8 py-3 rounded-full font-medium hover:scale-[1.02] transition-all duration-300 shadow-sm"
        >
          Shop Now
        </RouterLink>
      </div>

      <div
        v-motion
        :initial="{ opacity: 0, scale: 0.95 }"
        :enter="{ opacity: 1, scale: 1, transition: { delay: 200, duration: 600 } }"
        class="flex-1"
      >
        <img
          src="/images/hero-product.jpg"
          alt="Hero Product"
          class="rounded-3xl shadow-xl object-cover w-full h-[450px]"
        />
      </div>
    </div>
  </section>
</template>
