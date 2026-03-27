<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex">

    <!-- SIDEBAR FIXE AVEC SCROLL -->
    <aside
      class="w-72 fixed inset-y-0 left-0 bg-gradient-to-b from-orange-400 to-orange-400
             shadow-2xl flex flex-col z-50"
      style="font-family: 'Futura', 'Trebuchet MS', sans-serif;"
    >
      <!-- Effet torpor -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute -top-24 -right-24 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div class="absolute -bottom-32 -left-16 w-80 h-80 bg-orange-200 rounded-full blur-3xl"></div>
      </div>

      <!-- CONTENU -->
      <div class="relative z-10 flex flex-col h-full overflow-hidden">

        <!-- LOGO -->
        <div class="pt-6 pb-5 px-6 border-b border-white/20 flex-shrink-0">
          <router-link
            to="/"
            class="bg-white rounded-xl shadow-md p-3 flex justify-center
                   transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            <img
              :src="logoPrincipale"
              alt="ONECI Logo"
              class="h-14 object-contain"
            />
          </router-link>
        </div>

        <!-- ZONE SCROLL -->
        <div class="flex-1 overflow-y-auto custom-scrollbar px-4 py-4">

          <!-- MENU PRINCIPAL -->
          <div>
            <p class="text-xs uppercase tracking-wider text-white/50 mb-4 px-2">
              Menu principal
            </p>

            <!-- Accueil -->
            <router-link
              to="/cotedivoire/superviseur"
              class="flex items-center gap-4 px-4 py-3.5 mb-1 text-white/90 hover:text-white
                     rounded-xl hover:bg-white/20 transition-all duration-300 group"
            >
              <i class="bx bx-home-alt-2 text-xl w-6"></i>
              <span class="text-base font-medium">Accueil</span>
            </router-link>

            <!-- Application -->
            <router-link
              to="/cotedivoire/superviseur/application"
              class="flex items-center gap-4 px-4 py-3.5 mb-1 text-white/90 hover:text-white
                     rounded-xl hover:bg-white/20 transition-all duration-300 group"
            >
              <i class="bx bx-grid-alt text-xl w-6"></i>
              <span class="text-base font-medium">Application</span>
            </router-link>

            <!-- Mon profil -->
            <router-link
              to="/cotedivoire/superviseur/profil"
              class="flex items-center gap-4 px-4 py-3.5 mb-1 text-white/90 hover:text-white
                     rounded-xl hover:bg-white/20 transition-all duration-300 group"
            >
              <i class="bx bx-user-circle text-xl w-6"></i>
              <span class="text-base font-medium">Mon profil</span>
            </router-link>

            <!-- PICKUP -->
            <div>
              <button
                @click="togglePickup"
                class="w-full flex items-center gap-4 px-4 py-3.5 text-white/90
                       rounded-xl hover:bg-white/20 transition-all duration-300"
              >
                <i class="bx bx-package text-xl w-6"></i>
                <span class="text-base font-medium">Pickup</span>
                <i
                  class="bx bx-chevron-down ml-auto transition-transform duration-300"
                  :class="{ 'rotate-180': pickupOpen }"
                ></i>
              </button>

              <div v-show="pickupOpen" class="ml-10 mt-1 space-y-1 text-white/80">
                <router-link
                  to="/pickup/modifier"
                  class="block px-3 py-2 rounded-lg hover:bg-white/20 transition"
                >
                  Modifier
                </router-link>
                <router-link
                  to="/pickup/supprimer"
                  class="block px-3 py-2 rounded-lg hover:bg-white/20 transition"
                >
                  Supprimer
                </router-link>
              </div>
            </div>

            <!-- Archive -->
            <router-link
              to="/archive"
              class="flex items-center gap-4 px-4 py-3.5 mt-2 text-white/90 hover:text-white
                     rounded-xl hover:bg-white/20 transition-all duration-300"
            >
              <i class="bx bx-archive text-xl w-6"></i>
              <span class="text-base font-medium">Archive</span>
            </router-link>
          </div>

          <!-- ADMIN -->
          <div class="mt-6 pt-4 border-t border-white/20">
            <p class="text-xs uppercase tracking-wider text-white/50 mb-3 px-2">
              Administration
            </p>

            <router-link
              to="/cotedivoire/operateur"
              class="flex items-center gap-4 px-4 py-3 mb-1 text-white/80 hover:text-white
                     rounded-xl hover:bg-white/20 transition-all duration-300"
            >
              <i class="bx bx-headphone text-xl w-6"></i>
              <span class="text-sm font-medium">Opérateur</span>
            </router-link>

            <router-link
              to="/cotedivoire/utilisateur"
              class="flex items-center gap-4 px-4 py-3 mb-1 text-white/80 hover:text-white
                     rounded-xl hover:bg-white/20 transition-all duration-300"
            >
              <i class="bx bx-shield-quarter text-xl w-6"></i>
              <span class="text-sm font-medium">Utilisateur</span>
            </router-link>
          </div>

          <!-- LANGUE -->
          <div class="mt-6 pt-4 border-t border-white/20">
            <button
              @click="toggleLang"
              class="w-full flex items-center gap-4 px-4 py-3 text-white/90
                     rounded-xl hover:bg-white/20 transition-all duration-300"
            >
              <i class="bx bx-world text-xl w-6"></i>
              <span class="text-sm font-medium">Langue</span>
              <i
                class="bx bx-chevron-down ml-auto transition-transform duration-300"
                :class="{ 'rotate-180': langOpen }"
              ></i>
            </button>

            <div v-show="langOpen" class="ml-10 mt-1 space-y-1 text-white/80">
              <button class="block w-full text-left px-3 py-2 rounded-lg hover:bg-white/20">
                Français
              </button>
              <button class="block w-full text-left px-3 py-2 rounded-lg hover:bg-white/20">
                English
              </button>
            </div>
          </div>

        </div>

        <!-- DECONNEXION -->
        <div class="px-4 py-4 border-t border-white/20 flex-shrink-0">
          <router-link
            to="/"
            class="flex items-center gap-4 px-4 py-3 text-white/70 hover:text-white
                   rounded-xl hover:bg-white/20 transition-all duration-300"
          >
            <i class="bx bx-log-out-circle text-xl w-6"></i>
            <span class="text-sm font-medium">Déconnexion</span>
          </router-link>
        </div>

      </div>
    </aside>

  </div>
</template>

<script>
import logoPrincipale from '@/assets/images/logoprincipale.png'

export default {
  name: 'SidebarView',
  data() {
    return {
      pickupOpen: false,
      langOpen: false,
      logoPrincipale
    }
  },
  methods: {
    togglePickup() {
      this.pickupOpen = !this.pickupOpen
    },
    toggleLang() {
      this.langOpen = !this.langOpen
    }
  }
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 8px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: #fb923c;
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #f97316;
  border-radius: 10px;
  border: 2px solid #fb923c;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #ea580c;
}
.custom-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: #f97316 #fb923c;
}
</style>