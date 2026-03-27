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
      <div class="text-center mb-8 relative">
        <h1 class="text-3xl md:text-4xl lg:text-3xl font-black text-transparent bg-clip-text bg-linear-to-r from-[#f89b00] via-[#ffad33] to-[#f89b00] animate-gradient-x mb-3">
          Documents Civils
        </h1>
        <div class="flex justify-center gap-2">
          <span class="w-12 h-1 bg-linear-to-r from-[#f89b00] to-transparent rounded-full"></span>
          <span class="w-12 h-1 bg-linear-to-r from-[#ffad33] to-transparent rounded-full"></span>
          <span class="w-12 h-1 bg-linear-to-r from-[#f89b00] to-transparent rounded-full"></span>
        </div>
      </div>

      <!-- SERVICES CARDS - Version WAHOO - CARTES RÉDUITES -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-2xl mx-auto relative z-10">
        
        <!-- CNI Card -->
        <router-link 
          to="/cotedivoire/utilisateur/cni" 
          class="group relative"
        >
          <div class="absolute inset-0 bg-linear-to-r from-[#f89b00] to-[#ffad33] rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-30"></div>
          <div class="relative bg-white/90 backdrop-blur-sm rounded-2xl p-2 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border border-white/50 hover:border-[#f89b00]/30">
            <!-- Barre de couleur supérieure animée -->
            <div class="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-[#f89b00] to-[#ffad33] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
            
            <!-- Éléments décoratifs -->
            <div class="absolute top-0 right-0 w-24 h-24 bg-[#f89b00]/5 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-700"></div>
            <div class="absolute bottom-0 left-0 w-20 h-20 bg-[#ffad33]/5 rounded-full -ml-6 -mb-6 group-hover:scale-150 transition-transform duration-700"></div>
            
            <div class="flex flex-col items-center text-center relative z-10">
              <!-- Conteneur icône avec effet 3D -->
              <div class="relative mt-2">
                <div class="absolute inset-0 bg-linear-to-r from-[#f89b00] to-[#ffad33] rounded-full blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
                <div class="relative w-20 h-20 bg-linear-to-br from-[#f89b00] to-[#ffad33] rounded-xl rotate-12 flex items-center justify-center group-hover:rotate-0 group-hover:scale-110 transition-all duration-500 shadow-lg">
                  <i class='bx bx-id-card text-4xl text-white -rotate-12 group-hover:rotate-0 transition-all duration-500'></i>
                </div>
              </div>
              
              <h3 class="text-xl font-bold text-gray-800 mt-2 group-hover:text-[#f89b00] transition-colors">CNI</h3>
              <p class="text-xs text-gray-500 mt-2 font-medium">Carte Nationale d'Identité</p>
              <p class="text-gray-600 text-xs leading-relaxed max-w-xs">
                Demande et renouvellement de carte nationale d'identité
              </p>
              
              <!-- Bouton découverte -->
              <div class="flex items-center gap-2 mt-4 text-[#f89b00] opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                <span class="text-xs font-semibold">Commencer</span>
                <i class='bx bx-right-arrow-alt text-lg'></i>
              </div>
            </div>
          </div>
        </router-link>

        <!-- NNI Card -->
        <router-link 
          to="/cotedivoire/utilisateur/NNI" 
          class="group relative"
        >
          <div class="absolute inset-0 bg-linear-to-r from-[#f89b00] to-[#ffad33] rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-30"></div>
          <div class="relative bg-white/90 backdrop-blur-sm rounded-2xl p-2 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border border-white/50 hover:border-[#f89b00]/30">
            <!-- Barre de couleur supérieure animée -->
            <div class="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-[#f89b00] to-[#ffad33] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
            
            <!-- Éléments décoratifs -->
            <div class="absolute top-0 right-0 w-24 h-24 bg-[#f89b00]/5 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-700"></div>
            <div class="absolute bottom-0 left-0 w-20 h-20 bg-[#ffad33]/5 rounded-full -ml-6 -mb-6 group-hover:scale-150 transition-transform duration-700"></div>
            
            <div class="flex flex-col items-center text-center relative z-10">
              <!-- Conteneur icône avec effet 3D -->
              <div class="relative mt-2">
                <div class="absolute inset-0 bg-linear-to-r from-[#f89b00] to-[#ffad33] rounded-full blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
                <div class="relative w-20 h-20 bg-linear-to-br from-[#f89b00] to-[#ffad33] rounded-xl rotate-12 flex items-center justify-center group-hover:rotate-0 group-hover:scale-110 transition-all duration-500 shadow-lg">
                  <i class='bx bx-id-card text-4xl text-white -rotate-12 group-hover:rotate-0 transition-all duration-500'></i>
                </div>
              </div>
              
              <h3 class="text-xl font-bold text-gray-800 mt-2 group-hover:text-[#f89b00] transition-colors">NNI</h3>
              <p class="text-xs text-gray-500 mt-2 font-medium">Numéro Nationale d'Identification</p>
              <p class="text-gray-600 text-xs leading-relaxed max-w-xs">
                Demande et renouvellement de carte nationale d'identité
              </p>
              
              <!-- Bouton découverte -->
              <div class="flex items-center gap-2 mt-4 text-[#f89b00] opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                <span class="text-xs font-semibold">Commencer</span>
                <i class='bx bx-right-arrow-alt text-lg'></i>
              </div>
            </div>
          </div>
        </router-link>

        <!-- Birth Certificate Card -->
        <router-link 
          to="/cotedivoire/utilisateur/formulaire-naissance" 
          class="group relative"
        >
          <div class="absolute inset-0 bg-linear-to-r from-[#f89b00] to-[#ffad33] rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-30"></div>
          <div class="relative bg-white/90 backdrop-blur-sm rounded-2xl p-2 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border border-white/50 hover:border-[#f89b00]/30">
            <div class="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-[#f89b00] to-[#ffad33] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
            
            <div class="absolute top-0 right-0 w-24 h-24 bg-[#f89b00]/5 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-700"></div>
            <div class="absolute bottom-0 left-0 w-20 h-20 bg-[#ffad33]/5 rounded-full -ml-6 -mb-6 group-hover:scale-150 transition-transform duration-700"></div>
            
            <div class="flex flex-col items-center text-center relative z-10">
              <div class="relative mt-2">
                <div class="absolute inset-0 bg-linear-to-r from-[#f89b00] to-[#ffad33] rounded-full blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
                <div class="relative w-20 h-20 bg-linear-to-br from-[#f89b00] to-[#ffad33] rounded-xl rotate-12 flex items-center justify-center group-hover:rotate-0 group-hover:scale-110 transition-all duration-500 shadow-lg">
                  <i class='bx bx-child text-4xl text-white -rotate-12 group-hover:rotate-0 transition-all duration-500'></i>
                </div>
              </div>
              
              <h3 class="text-xl font-bold text-gray-800 mt-2 group-hover:text-[#f89b00] transition-colors">Birth Certificate</h3>
              <p class="text-xs text-gray-500 mt-2 font-medium">Certificat de naissance</p>
              <p class="text-gray-600 text-xs leading-relaxed max-w-xs">
                Acte officiel de naissance
              </p>
              
              <div class="flex items-center gap-2 mt-4 text-[#f89b00] opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                <span class="text-xs font-semibold">Commencer</span>
                <i class='bx bx-right-arrow-alt text-lg'></i>
              </div>
            </div>
          </div>
        </router-link>

        <!-- Marriage Transcript Card -->
        <router-link 
          to="/cotedivoire/utilisateur/formulaire-mariage" 
          class="group relative"
        >
          <div class="absolute inset-0 bg-linear-to-r from-[#f89b00] to-[#ffad33] rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-30"></div>
          <div class="relative bg-white/90 backdrop-blur-sm rounded-2xl p-2 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border border-white/50 hover:border-[#f89b00]/30">
            <div class="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-[#f89b00] to-[#ffad33] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
            
            <div class="absolute top-0 right-0 w-24 h-24 bg-[#f89b00]/5 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-700"></div>
            <div class="absolute bottom-0 left-0 w-20 h-20 bg-[#ffad33]/5 rounded-full -ml-6 -mb-6 group-hover:scale-150 transition-transform duration-700"></div>
            
            <div class="flex flex-col items-center text-center relative z-10">
              <div class="relative mt-2">
                <div class="absolute inset-0 bg-linear-to-r from-[#f89b00] to-[#ffad33] rounded-full blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
                <div class="relative w-20 h-20 bg-linear-to-br from-[#f89b00] to-[#ffad33] rounded-xl rotate-12 flex items-center justify-center group-hover:rotate-0 group-hover:scale-110 transition-all duration-500 shadow-lg">
                  <i class='bx bx-heart text-4xl text-white -rotate-12 group-hover:rotate-0 transition-all duration-500'></i>
                </div>
              </div>
              
              <h3 class="text-xl font-bold text-gray-800 mt-2 group-hover:text-[#f89b00] transition-colors">Marriage Transcript</h3>
              <p class="text-xs text-gray-500 mt-2 font-medium">Extrait d'acte de mariage</p>
              <p class="text-gray-600 text-xs leading-relaxed max-w-xs">
                Acte officiel de mariage
              </p>
              
              <div class="flex items-center gap-2 mt-4 text-[#f89b00] opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                <span class="text-xs font-semibold">Commencer</span>
                <i class='bx bx-right-arrow-alt text-lg'></i>
              </div>
            </div>
          </div>
        </router-link>

        <!-- Death Transcript Card - 5ème carte plus longue -->
        <router-link 
          to="/cotedivoire/utilisateur/formulaire-deces" 
          class="group relative md:col-span-2 md:max-w-md md:mx-auto"
        >
          <div class="absolute inset-0 bg-linear-to-r from-[#f89b00] to-[#ffad33] rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-30"></div>
          <div class="relative bg-white/90 backdrop-blur-sm rounded-2xl p-3 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border border-white/50 hover:border-[#f89b00]/30">
            <div class="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-[#f89b00] to-[#ffad33] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
            
            <div class="absolute top-0 right-0 w-24 h-24 bg-[#f89b00]/5 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-700"></div>
            <div class="absolute bottom-0 left-0 w-20 h-20 bg-[#ffad33]/5 rounded-full -ml-6 -mb-6 group-hover:scale-150 transition-transform duration-700"></div>
            
            <div class="flex flex-col items-center text-center relative z-10">
              <div class="relative mt-2">
                <div class="absolute inset-0 bg-linear-to-r from-[#f89b00] to-[#ffad33] rounded-full blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
                <div class="relative w-20 h-20 bg-linear-to-br from-[#f89b00] to-[#ffad33] rounded-xl rotate-12 flex items-center justify-center group-hover:rotate-0 group-hover:scale-110 transition-all duration-500 shadow-lg">
                  <i class='bx bx-cross text-4xl text-white -rotate-12 group-hover:rotate-0 transition-all duration-500'></i>
                </div>
              </div>
              
              <h3 class="text-xl font-bold text-gray-800 mt-2 group-hover:text-[#f89b00] transition-colors">Death Transcript</h3>
              <p class="text-xs text-gray-500 mt-2 font-medium">Extrait d'acte de décès</p>
              <p class="text-gray-600 text-xs leading-relaxed max-w-md px-4">
                Acte officiel de décès - Document officiel attestant de décès
              </p>
              
              <div class="flex items-center gap-2 mt-4 mb-1 text-[#f89b00] opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                <span class="text-xs font-semibold">Commencer</span>
                <i class='bx bx-right-arrow-alt text-lg'></i>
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
  name: 'DocumentsCivilsView',
  data() {
    return {
      images: {
        banner: bannerImage,
      }
    }
  },
  mounted() {
    console.log('DocumentsCivilsView mounted')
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
.group:nth-child(3) { animation-delay: 0.3s; }
.group:nth-child(4) { animation-delay: 0.4s; }
.group:nth-child(5) { animation-delay: 0.5s; }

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