<template>
  <div class="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-4 md:p-6 lg:p-8">
    
    <!-- BANNIÈRE CORRIGÉE - IMAGE COMPLÈTE VISIBLE -->
    <div 
      class="w-full rounded-2xl md:rounded-3xl 
             shadow-2xl relative mb-8 overflow-hidden group"
      :style="{ 
        backgroundImage: `url(${bannerImage})`,
        backgroundSize: 'contain',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundColor: '#f8fafc'
      }"
    >
      <!-- Conteneur avec ratio pour garder les proportions -->
      <div class="relative w-full" style="padding-bottom: 25%;">
        <!-- Overlay gradient léger -->
        <div class="absolute inset-0 bg-linear-to-r from-orange-300/20 to-amber-300/20 group-hover:opacity-0 transition-opacity duration-700"></div>
        
        
      </div>
    </div>

    <!-- RETOUR + TITRE AVEC DESIGN AMÉLIORÉ -->
    <div class="relative mb-12 flex items-center justify-center ">
      
      <!-- Bouton retour avec animation -->
      <router-link
        to="/cotedivoire/utilisateur/documents-civils"
        class="absolute left-0 bg-white/95 backdrop-blur-sm hover:bg-white
               text-orange-500 hover:text-orange-600 px-5 py-2.5
               rounded-xl shadow-lg hover:shadow-xl transition-all duration-300
               flex items-center gap-2 group border border-orange-100"
      >
        <i class="bi bi-arrow-left text-lg group-hover:-translate-x-1 transition-transform duration-300"></i>
        <span class="font-medium">Retour</span>
      </router-link>

      <!-- Titre avec effet de glow -->
      <div class="text-center">
        <h1 class="text-3xl md:text-4xl lg:text-4xl font-black text-transparent bg-clip-text bg-linear-to-r from-orange-500 via-amber-500 to-orange-500 animate-gradient">
          SERVICES
        </h1>
        <p class="text-gray-500 mt-2 text-sm md:text-base">Sélectionnez le service souhaité</p>
      </div>
    </div>

    <!-- GRILLE DE CARTES SERVICES ENHANCÉE -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10 max-w-5xl mx-auto">
      
      <!-- Visa Service -->
      <router-link to="/cotedivoire/utilisateur/visa-service" class="group block">
        <div class="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border border-white/50 hover:border-orange-200">
          <div class="h-2 bg-linear-to-r from-orange-400 to-amber-400"></div>
          <div class="p-8 flex flex-col items-center text-center relative">
            <!-- Cercle décoratif -->
            <div class="absolute top-0 right-0 w-24 h-24 bg-orange-100 rounded-full -mr-8 -mt-8 opacity-50 group-hover:scale-150 transition-transform duration-700"></div>
            
            <div class="w-24 h-24 bg-linear-to-br from-orange-400 to-amber-400 rounded-2xl rotate-45 flex items-center justify-center mb-6 group-hover:rotate-0 transition-all duration-500 shadow-lg">
              <i class="bi bi-passport text-4xl text-white -rotate-45 group-hover:rotate-0 transition-all duration-500"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-800 mb-2 group-hover:text-orange-500 transition-colors">Visa Service</h3>
            <p class="text-sm text-gray-500 mb-4">Demande et traitement des visas</p>
            <div class="flex items-center gap-2 text-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span class="text-sm font-medium">En savoir plus</span>
              <i class='bx bx-right-arrow-alt'></i>
            </div>
          </div>
        </div>
      </router-link>
      
      <!-- Passeport Visa -->
      <router-link to="/cotedivoire/utilisateur/passport-service" class="group block">
        <div class="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border border-white/50 hover:border-orange-200">
          <div class="h-2 bg-linear-to-r from-orange-400 to-amber-400"></div>
          <div class="p-8 flex flex-col items-center text-center relative">
            <div class="absolute top-0 right-0 w-24 h-24 bg-orange-100 rounded-full -mr-8 -mt-8 opacity-50 group-hover:scale-150 transition-transform duration-700"></div>
            
            <div class="w-24 h-24 bg-linear-to-br from-orange-400 to-amber-400 rounded-2xl rotate-45 flex items-center justify-center mb-6 group-hover:rotate-0 transition-all duration-500 shadow-lg">
              <i class="bi bi-passport-fill text-4xl text-white -rotate-45 group-hover:rotate-0 transition-all duration-500"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-800 mb-2 group-hover:text-orange-500 transition-colors">Passeport Visa</h3>
            <p class="text-sm text-gray-500 mb-4">Émission et renouvellement de passeports</p>
            <div class="flex items-center gap-2 text-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span class="text-sm font-medium">En savoir plus</span>
              <i class='bx bx-right-arrow-alt'></i>
            </div>
          </div>
        </div>
      </router-link>
      
      <!-- Consular Card -->
      <router-link to="/cotedivoire/utilisateur/consulate-cards-service" class="group block">
        <div class="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border border-white/50 hover:border-orange-200">
          <div class="h-2 bg-linear-to-r from-orange-400 to-amber-400"></div>
          <div class="p-8 flex flex-col items-center text-center relative">
            <div class="absolute top-0 right-0 w-24 h-24 bg-orange-100 rounded-full -mr-8 -mt-8 opacity-50 group-hover:scale-150 transition-transform duration-700"></div>
            
            <div class="w-24 h-24 bg-linear-to-br from-orange-400 to-amber-400 rounded-2xl rotate-45 flex items-center justify-center mb-6 group-hover:rotate-0 transition-all duration-500 shadow-lg">
               <i class="bi bi-credit-card-2-front text-4xl text-white -rotate-45 group-hover:rotate-0 transition-all duration-500"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-800 mb-2 group-hover:text-orange-500 transition-colors">Consular Card</h3>
            <p class="text-sm text-gray-500 mb-4">Carte consulaire et inscriptions</p>
            <div class="flex items-center gap-2 text-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span class="text-sm font-medium">En savoir plus</span>
              <i class='bx bx-right-arrow-alt'></i>
            </div>
          </div>
        </div>
      </router-link>
      
      <!-- Delivery Express -->
      <router-link to="/services/delivery-express" class="group block">
        <div class="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border border-white/50 hover:border-orange-200">
          <div class="h-2 bg-linear-to-r from-orange-400 to-amber-400"></div>
          <div class="p-8 flex flex-col items-center text-center relative">
            <div class="absolute top-0 right-0 w-24 h-24 bg-orange-100 rounded-full -mr-8 -mt-8 opacity-50 group-hover:scale-150 transition-transform duration-700"></div>
            
            <div class="w-24 h-24 bg-linear-to-br from-orange-400 to-amber-400 rounded-2xl rotate-45 flex items-center justify-center mb-6 group-hover:rotate-0 transition-all duration-500 shadow-lg">
               <i class="bi bi-truck text-4xl text-white -rotate-45 group-hover:rotate-0 transition-all duration-500"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-800 mb-2 group-hover:text-orange-500 transition-colors">Delivery Express</h3>
            <p class="text-sm text-gray-500 mb-4">Livraison express de documents</p>
            <div class="flex items-center gap-2 text-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span class="text-sm font-medium">En savoir plus</span>
              <i class='bx bx-right-arrow-alt'></i>
            </div>
          </div>
        </div>
      </router-link>
      
      <!-- Other Documents -->
      <router-link to="/services/autres-documents" class="group block">
        <div class="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border border-white/50 hover:border-orange-200">
          <div class="h-2 bg-linear-to-r from-orange-400 to-amber-400"></div>
          <div class="p-8 flex flex-col items-center text-center relative">
            <div class="absolute top-0 right-0 w-24 h-24 bg-orange-100 rounded-full -mr-8 -mt-8 opacity-50 group-hover:scale-150 transition-transform duration-700"></div>
            
            <div class="w-24 h-24 bg-linear-to-br from-orange-400 to-amber-400 rounded-2xl rotate-45 flex items-center justify-center mb-6 group-hover:rotate-0 transition-all duration-500 shadow-lg">
              <i class="bi bi-file-earmark-text text-4xl text-white -rotate-45 group-hover:rotate-0 transition-all duration-500"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-800 mb-2 group-hover:text-orange-500 transition-colors">Other Documents</h3>
            <p class="text-sm text-gray-500 mb-4">Divers documents administratifs</p>
            <div class="flex items-center gap-2 text-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span class="text-sm font-medium">En savoir plus</span>
              <i class='bx bx-right-arrow-alt'></i>
            </div>
          </div>
        </div>
      </router-link>
      
      <!-- Civils Documents -->
      <router-link to="/cotedivoire/utilisateur/documents-civils" class="group block">
        <div class="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border border-white/50 hover:border-orange-200">
          <div class="h-2 bg-linear-to-r from-orange-400 to-amber-400"></div>
          <div class="p-8 flex flex-col items-center text-center relative">
            <div class="absolute top-0 right-0 w-24 h-24 bg-orange-100 rounded-full -mr-8 -mt-8 opacity-50 group-hover:scale-150 transition-transform duration-700"></div>
            
            <div class="w-24 h-24 bg-linear-to-br from-orange-400 to-amber-400 rounded-2xl rotate-45 flex items-center justify-center mb-6 group-hover:rotate-0 transition-all duration-500 shadow-lg">
              <i class="bi bi-file-earmark-person text-4xl text-white -rotate-45 group-hover:rotate-0 transition-all duration-500"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-800 mb-2 group-hover:text-orange-500 transition-colors">Civils Documents</h3>
            <p class="text-sm text-gray-500 mb-4">Actes d'état civil et extraits</p>
            <div class="flex items-center gap-2 text-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span class="text-sm font-medium">En savoir plus</span>
              <i class='bx bx-right-arrow-alt'></i>
            </div>
          </div>
        </div>
      </router-link>
      
    </div>

    
  </div>
</template>

<script>
import bannerImage from '@/assets/images/Banniereoneci.png'

export default {
  name: 'ServicesView',
  data() {
    return {
      bannerImage
    }
  }
}
</script>

<style scoped>
/* Animation pour le titre gradient */
@keyframes gradient {
  0%, 100% {
    background-size: 200% 200%;
    background-position: left center;
  }
  50% {
    background-size: 200% 200%;
    background-position: right center;
  }
}

.animate-gradient {
  animation: gradient 3s ease infinite;
  background-size: 200% 200%;
}

/* Effets de hover améliorés */
.group {
  transition: all 0.3s ease;
}

.group:hover .bg-gradient-to-br {
  box-shadow: 0 10px 40px -10px rgba(249, 115, 22, 0.3);
}

/* Animation d'entrée des cartes */
@keyframes fadeInScale {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.group {
  animation: fadeInScale 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  opacity: 0;
}

.group:nth-child(1) { animation-delay: 0.1s; }
.group:nth-child(2) { animation-delay: 0.2s; }
.group:nth-child(3) { animation-delay: 0.3s; }
.group:nth-child(4) { animation-delay: 0.4s; }
.group:nth-child(5) { animation-delay: 0.5s; }
.group:nth-child(6) { animation-delay: 0.6s; }

/* Style des liens */
a {
  text-decoration: none;
  color: inherit;
}

/* Responsive */
@media (max-width: 640px) {
  .group {
    animation: fadeInScale 0.4s ease-out forwards;
  }
  
  /* Ajuster la hauteur de la bannière sur mobile */
  [style*="padding-bottom: 25%"] {
    padding-bottom: 35% !important;
  }
}

@media (max-width: 768px) {
  [style*="padding-bottom: 25%"] {
    padding-bottom: 30% !important;
  }
}
</style>