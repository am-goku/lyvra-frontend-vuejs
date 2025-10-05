<template>
  <div class="min-h-screen flex bg-background">
    <Sidebar />
    <main class="flex-1 p-6"><RouterView /></main>
  </div>
</template>

<script setup lang="ts">
import Sidebar from '@/components/account/Sidebar.vue'
import { RouterView } from 'vue-router'
</script>
