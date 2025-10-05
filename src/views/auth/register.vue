<template>
    <section class="min-h-[80vh] flex items-center justify-center px-6">
        <motion-div v-motion :initial="{ opacity: 0, y: 20 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 500 } }"
            class="max-w-md w-full bg-white dark:bg-gray-800 p-10 rounded-3xl shadow-md space-y-6">
            <h1 class="font-heading text-3xl font-semibold text-gray-900 dark:text-gray-100 text-center">
                Create Account
            </h1>

            <div class="space-y-4">
                <input type="text" placeholder="Full Name"
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" />
                <input type="email" placeholder="Email Address"
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" />
                <input type="password" placeholder="Password"
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" />
                <input type="password" placeholder="Confirm Password"
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" />
            </div>

            <button
                class="w-full py-3 bg-blue-500 text-white rounded-full font-medium hover:scale-[1.03] transition-all duration-300">
                Register
            </button>

            <p class="text-center text-sm text-gray-500 dark:text-gray-400">
                Already have an account?
                <RouterLink to="/auth/login" class="text-blue-500 hover:underline">Login</RouterLink>
            </p>

            <div class="flex items-center gap-4 my-4">
                <hr class="flex-1 border-gray-300 dark:border-gray-600" />
                <span class="text-gray-500 dark:text-gray-400 text-sm">or register with</span>
                <hr class="flex-1 border-gray-300 dark:border-gray-600" />
            </div>

            <div class="flex justify-center gap-4">
                <button
                    class="flex-1 py-2 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                    Google
                </button>
                <button
                    class="flex-1 py-2 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                    Facebook
                </button>
            </div>
        </motion-div>
    </section>
</template>

<script setup lang="ts">
</script>
