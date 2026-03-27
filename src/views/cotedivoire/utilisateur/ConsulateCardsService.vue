<template>
  <div class="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
    <!-- MAIN CONTENT -->
    <main class="p-4 md:p-6 lg:p-8 relative">
     
      <!-- HEADER avec bannière - VERSION CLAIRE -->
      <div class="relative mb-8">
        <div 
          class="w-full rounded-3xl md:rounded-4xl bg-cover bg-center bg-no-repeat relative shadow-2xl overflow-hidden"
          :style="{ 
            backgroundImage: `url(${images.banner})`,
            backgroundSize: 'contain',
            backgroundPosition: 'center',
            backgroundColor: '#f8fafc'
          }"
        >
          <!-- Conteneur avec ratio pour garder les proportions de l'image -->
          <div class="relative w-full" style="padding-bottom: 25%;">
            <!-- Pas d'overlay, pas de gradient, rien qui cache l'image -->
          </div>
        </div>
      </div>

      <!-- BOUTON RETOUR avec effet glassmorphism -->
      <div class="relative mb-8">
        <router-link 
          to="/cotedivoire/utilisateur/service" 
          class="inline-flex items-center gap-3 px-6 py-3 bg-white/80 backdrop-blur-md text-[#f89b00] font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-x-2 group border border-white/50"
        >
          <i class='bx bx-arrow-back text-xl group-hover:-translate-x-2 transition-transform duration-300'></i>
          <span>Retour aux services</span>
        </router-link>
      </div>

      <!-- TITRE SERVICES avec effet wahoo -->
      <div class="text-center mb-12 relative">
        <h1 class="text-4xl md:text-5xl lg:text-4xl font-black text-transparent bg-clip-text bg-linear-to-r from-[#f89b00] via-[#ffad33] to-[#f89b00] animate-gradient-x mb-4">
          Services Consulaires
        </h1>
        <div class="flex justify-center gap-2">
          <span class="w-16 h-1 bg-linear-to-r from-[#f89b00] to-transparent rounded-full"></span>
          <span class="w-16 h-1 bg-linear-to-r from-[#ffad33] to-transparent rounded-full"></span>
          <span class="w-16 h-1 bg-linear-to-r from-[#f89b00] to-transparent rounded-full"></span>
        </div>
      </div>

      <!-- SERVICES CARDS - Version WAHOO - 2 CARTES SEULEMENT -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-2xl mx-auto relative z-10">
        
        <!-- Première demande Card -->
        <router-link 
          to="/cotedivoire/utilisateur/consulat-premiere-demande" 
          class="group relative"
        >
          <div class="absolute inset-0 bg-linear-to-r from-[#f89b00] to-[#ffad33] rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-30"></div>
          <div class="relative bg-white/90 backdrop-blur-sm rounded-3xl p-3 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border border-white/50 hover:border-[#f89b00]/30">
            <!-- Barre de couleur supérieure animée -->
            <div class="absolute top-0 left-0 right-0 h-2 bg-linear-to-r from-[#f89b00] to-[#ffad33] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
            
            <!-- Éléments décoratifs -->
            <div class="absolute top-0 right-0 w-32 h-32 bg-[#f89b00]/5 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-700"></div>
            <div class="absolute bottom-0 left-0 w-24 h-24 bg-[#ffad33]/5 rounded-full -ml-8 -mb-8 group-hover:scale-150 transition-transform duration-700"></div>
            
            <div class="flex flex-col items-center text-center relative z-10">
              <!-- Conteneur icône avec effet 3D -->
              <div class="relative mt-3">
                <div class="absolute inset-0 bg-linear-to-r from-[#f89b00] to-[#ffad33] rounded-full blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
                <div class="relative w-24 h-24 bg-linear-to-br from-[#f89b00] to-[#ffad33] rounded-2xl rotate-12 flex items-center justify-center group-hover:rotate-0 group-hover:scale-110 transition-all duration-500 shadow-lg">
                  <i class="bi bi-file-text text-5xl text-white -rotate-12 group-hover:rotate-0 transition-all duration-500"></i>
                </div>
              </div>
              
              <h3 class="text-2xl font-bold text-gray-800 mt-3 group-hover:text-[#f89b00] transition-colors">Première demande</h3>
              <p class="text-sm text-gray-500 mt-3 font-medium">Nouvelle inscription consulaire</p>
              <p class="text-gray-600 text-sm leading-relaxed max-w-xs">
                Première immatriculation auprès du consulat pour les nouveaux arrivants
              </p>
              
              <!-- Bouton découverte -->
              <div class="flex items-center gap-2 mt-6 text-[#f89b00] opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                <span class="text-sm font-semibold">Commencer</span>
                <i class='bx bx-right-arrow-alt text-xl'></i>
              </div>
            </div>
          </div>
        </router-link>

        <!-- Renouvellement Card -->
        <router-link 
          to="/cotedivoire/utilisateur/consulat-renouvellement" 
          class="group relative"
        >
          <div class="absolute inset-0 bg-linear-to-r from-[#f89b00] to-[#ffad33] rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-30"></div>
          <div class="relative bg-white/90 backdrop-blur-sm rounded-3xl p-3 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border border-white/50 hover:border-[#f89b00]/30">
            <!-- Barre de couleur supérieure animée -->
            <div class="absolute top-0 left-0 right-0 h-2 bg-linear-to-r from-[#f89b00] to-[#ffad33] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
            
            <!-- Éléments décoratifs -->
            <div class="absolute top-0 right-0 w-32 h-32 bg-[#f89b00]/5 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-700"></div>
            <div class="absolute bottom-0 left-0 w-24 h-24 bg-[#ffad33]/5 rounded-full -ml-8 -mb-8 group-hover:scale-150 transition-transform duration-700"></div>
            
            <div class="flex flex-col items-center text-center relative z-10">
              <!-- Conteneur icône avec effet 3D -->
              <div class="relative mt-3">
                <div class="absolute inset-0 bg-linear-to-r from-[#f89b00] to-[#ffad33] rounded-full blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
                <div class="relative w-24 h-24 bg-linear-to-br from-[#f89b00] to-[#ffad33] rounded-2xl rotate-12 flex items-center justify-center group-hover:rotate-0 group-hover:scale-110 transition-all duration-500 shadow-lg">
                  <i class="bi bi-arrow-repeat text-5xl text-white -rotate-12 group-hover:rotate-0 transition-all duration-500"></i>
                </div>
              </div>
              
              <h3 class="text-2xl font-bold text-gray-800 mt-3 group-hover:text-[#f89b00] transition-colors">Renouvellement</h3>
              <p class="text-sm text-gray-500 mb-3 font-medium">Mise à jour consulaire</p>
              <p class="text-gray-600 text-sm leading-relaxed max-w-xs">
                Renouvellement de l'inscription consulaire ou mise à jour des informations
              </p>
              
              <!-- Bouton découverte -->
              <div class="flex items-center gap-2 mt-6 text-[#f89b00] opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                <span class="text-sm font-semibold">Commencer</span>
                <i class='bx bx-right-arrow-alt text-xl'></i>
              </div>
            </div>
          </div>
        </router-link>
      </div>
    </main>
  </div>
</template>

<script>
import bannerImage from '@/assets/images/Banniereoneci.png'

export default {
  name: 'ServicesConsulairesView',
  data() {
    return {
      images: {
        banner: bannerImage,
      }
    }
  },
  mounted() {
    console.log('ServicesConsulairesView mounted')
    console.log('Bannière chargée:', this.images.banner)
  }
}
</script>

<style scoped>
/* Animations personnalisées */
@keyframes blob {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(30px, -50px) scale(1.1);
  }
  66% {
    transform: translate(-20px, 20px) scale(0.9);
  }
}

.animate-blob {
  animation: blob 7s infinite;
}

.animation-delay-2000 {
  animation-delay: 2s;
}

.animation-delay-4000 {
  animation-delay: 4s;
}

@keyframes gradient-x {
  0%, 100% {
    background-size: 200% 200%;
    background-position: left center;
  }
  50% {
    background-size: 200% 200%;
    background-position: right center;
  }
}

.animate-gradient-x {
  animation: gradient-x 3s ease infinite;
  background-size: 200% 200%;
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

/* Style Boxicons */
.bx {
  display: inline-block;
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