<template>
  <div class="min-h-screen flex bg-gray-100">
    <!-- Sidebar Utilisateur -->
    <SidebarExpress />

    <!-- MAIN CONTENT -->
    <main class="flex-1 ml-72 p-6 overflow-y-auto">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import SidebarExpress from '@/components/sidebars/SidebarExpress.vue'
</script>