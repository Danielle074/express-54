<template>
  <div class="min-h-screen flex bg-gray-100">
    <!-- Sidebar Utilisateur -->
    <SidebarUserCI />

    <!-- MAIN CONTENT -->
    <main class="flex-1 ml-72 p-6 overflow-y-auto">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import SidebarUserCI from '@/components/sidebars/SidebarUserCI.vue'
</script>