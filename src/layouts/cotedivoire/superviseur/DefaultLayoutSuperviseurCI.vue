<template>
  <div class="min-h-screen flex bg-gray-200">
    <SidebarSuperviseur />

    <main class="flex-1 ml-72 p-6 overflow-y-auto">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import SidebarSuperviseur from '@/components/sidebars/SidebarSuperviseur.vue'
</script>