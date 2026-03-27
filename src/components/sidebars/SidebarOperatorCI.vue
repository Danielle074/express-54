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

      <!-- CONTENU AVEC SCROLLBAR -->
      <div class="relative z-10 flex flex-col h-full overflow-hidden">

        <!-- LOGO (fixe en haut / cliquable) -->
        <div class="pt-6 pb-5 px-6 border-b border-white/20 flex-shrink-0">
          <router-link
            to="/"
            class="bg-white rounded-xl shadow-md p-3 flex justify-center
                   transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            <img
              :src="logo"
              alt="ONECI Logo"
              class="h-14 object-contain"
            />
          </router-link>
        </div>

        <!-- ZONE SCROLLABLE -->
        <div class="flex-1 overflow-y-auto custom-scrollbar px-4 py-4">

          <!-- MENU PRINCIPAL -->
          <div>
            <p class="text-xs uppercase tracking-wider text-white/50 mb-4 px-2">
              Menu principal
            </p>

            <!-- Accueil -->
            <router-link
              to="/cotedivoire/operateur"
              class="flex items-center gap-4 px-4 py-3.5 mb-1 text-white/90 hover:text-white
                     rounded-xl hover:bg-white/20 transition-all duration-300 group"
              :class="{ 'bg-white/20 text-white shadow-lg': $route.path === '/accueil' }"
            >
              <i class="bx bx-home-alt-2 text-xl w-6"></i>
              <span class="text-base font-medium">Accueil</span>
              <i class="bx bx-chevron-right ml-auto opacity-0 group-hover:opacity-100"></i>
            </router-link>

            <!-- Application -->
            <router-link
              to="/application"
              class="flex items-center gap-4 px-4 py-3.5 mb-1 text-white/90 hover:text-white
                     rounded-xl hover:bg-white/20 transition-all duration-300 group"
              :class="{ 'bg-white/20 text-white shadow-lg': $route.path === '/application' }"
            >
              <i class="bx bx-grid-alt text-xl w-6"></i>
              <span class="text-base font-medium">Application</span>
              <i class="bx bx-chevron-right ml-auto opacity-0 group-hover:opacity-100"></i>
            </router-link>

            <!-- Mon profil -->
            <router-link
              to="/cotedivoire/operateur/profil"
              class="flex items-center gap-4 px-4 py-3.5 mb-1 text-white/90 hover:text-white
                     rounded-xl hover:bg-white/20 transition-all duration-300 group"
              :class="{ 'bg-white/20 text-white shadow-lg': $route.path === '/profil' }"
            >
              <i class="bx bx-user-circle text-xl w-6"></i>
              <span class="text-base font-medium">Mon profil</span>
              <i class="bx bx-chevron-right ml-auto opacity-0 group-hover:opacity-100"></i>
            </router-link>

            <!-- Paramètres -->
            <router-link
              to="/parametres"
              class="flex items-center gap-4 px-4 py-3.5 mb-1 text-white/90 hover:text-white
                     rounded-xl hover:bg-white/20 transition-all duration-300 group"
              :class="{ 'bg-white/20 text-white shadow-lg': $route.path === '/parametres' }"
            >
              <i class="bx bx-cog text-xl w-6"></i>
              <span class="text-base font-medium">Paramètres</span>
              <i class="bx bx-chevron-right ml-auto opacity-0 group-hover:opacity-100"></i>
            </router-link>

            <!-- Archive -->
            <router-link
              to="/archive"
              class="flex items-center gap-4 px-4 py-3.5 mb-1 text-white/90 hover:text-white
                     rounded-xl hover:bg-white/20 transition-all duration-300 group"
              :class="{ 'bg-white/20 text-white shadow-lg': $route.path === '/archive' }"
            >
              <i class="bx bx-archive text-xl w-6"></i>
              <span class="text-base font-medium">Archive</span>
              <i class="bx bx-chevron-right ml-auto opacity-0 group-hover:opacity-100"></i>
            </router-link>
          </div>

          <!-- ADMIN -->
          <div class="mt-6 pt-4 border-t border-white/20">
            <p class="text-xs uppercase tracking-wider text-white/50 mb-3 px-2">
              Administration
            </p>

            <!-- Utilisateur -->
            <router-link
              to="/cotedivoire/utilisateur"
              class="flex items-center gap-4 px-4 py-3 mb-1 text-white/80 hover:text-white
                     rounded-xl hover:bg-white/20 transition-all duration-300 group"
              :class="{ 'bg-white/20 text-white shadow-lg': $route.path === '/cotedivoire/utilisateur' }"
            >
              <i class="bx bx-headphone text-xl w-6"></i>
              <span class="text-sm font-medium">Utilisateur</span>
              <span class="ml-auto bg-orange-200 text-orange-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                4
              </span>
            </router-link>

            <!-- Superviseur -->
            <router-link
              to="/cotedivoire/superviseur"
              class="flex items-center gap-4 px-4 py-3 mb-1 text-white/80 hover:text-white
                     rounded-xl hover:bg-white/20 transition-all duration-300 group"
              :class="{ 'bg-white/20 text-white shadow-lg': $route.path === '/cotedivoire/superviseur' }"
            >
              <i class="bx bx-shield-quarter text-xl w-6"></i>
              <span class="text-sm font-medium">Superviseur</span>
              <i class="bx bx-crown ml-auto text-yellow-300 text-sm"></i>
            </router-link>
          </div>
        </div>

        <!-- DÉCONNEXION -->
        <div class="px-4 py-4 border-t border-white/20 flex-shrink-0">
          <router-link
            to="/"
            class="flex items-center gap-4 px-4 py-3 text-white/70 hover:text-white
                   rounded-xl hover:bg-white/20 transition-all duration-300 group"
          >
            <i class="bx bx-log-out-circle text-xl w-6"></i>
            <span class="text-sm font-medium">Déconnexion</span>
            <i class="bx bx-exit ml-auto opacity-0 group-hover:opacity-100"></i>
          </router-link>
        </div>

      </div>
    </aside>
  </div>
</template>

<script>
import logo from '@/assets/images/logoprincipale.png'

export default {
  name: 'SidebarView',
  data() {
    return {
      logo
    }
  }
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 10px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}

.custom-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.3) rgba(255, 255, 255, 0.1);
}
</style>