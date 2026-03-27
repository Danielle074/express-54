<template>
  <div class="min-h-screen flex bg-gray-200">
    <SidebarOperatorCI />

    <main class="flex-1 ml-72 p-6 overflow-y-auto">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import SidebarOperatorCI from '@/components/sidebars/SidebarOperatorCI.vue'
</script>