<template>
  <div class="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
    <!-- MAIN CONTENT (sans sidebar) -->
    <main class="p-4 md:p-6 lg:p-8 relative">
      
      <!-- Éléments décoratifs de fond -->
      <div class="fixed inset-0 overflow-hidden pointer-events-none">
        <div class="absolute -top-40 -right-40 w-80 h-80 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <!-- HEADER avec bannière (importée) -->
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
          <!-- Conteneur avec ratio pour garder les proportions -->
          <div class="relative w-full" style="padding-bottom: 25%;"></div>
        </div>
      </div>

      <!-- BOUTON RETOUR avec effet glassmorphism -->
      <div class="relative mb-8">
        <router-link 
          to="/cotedivoire/utilisateur/documents-civils" 
          class="inline-flex items-center gap-3 px-6 py-3 bg-white/80 backdrop-blur-md text-[#f89b00] font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-x-2 group border border-white/50"
        >
          <i class='bx bx-arrow-back text-xl group-hover:-translate-x-2 transition-transform duration-300'></i>
          <span>Retour aux services</span>
        </router-link>
      </div>

      <!-- TITRE SERVICES avec effet wahoo -->
      <div class="text-center mb-12 relative">
        <h1 class="text-4xl md:text-5xl lg:text-4xl font-black text-transparent bg-clip-text bg-linear-to-r from-[#f89b00] via-[#ffad33] to-[#f89b00] animate-gradient-x mb-4">
          Documents CNI
        </h1>
        <div class="flex justify-center gap-2">
          <span class="w-16 h-1 bg-linear-to-r from-[#f89b00] to-transparent rounded-full"></span>
          <span class="w-16 h-1 bg-linear-to-r from-[#ffad33] to-transparent rounded-full"></span>
          <span class="w-16 h-1 bg-linear-to-r from-[#f89b00] to-transparent rounded-full"></span>
        </div>
      </div>

      <!-- SERVICES CARDS - Grille spéciale 5 cartes (3-2) -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto relative z-10">
        
        <!-- Génération dynamique des cartes à partir des données -->
        <router-link
          v-for="service in services"
          :key="service.id"
          :to="service.path"
          class="group relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 overflow-hidden cursor-pointer border border-white/50"
        >
          <!-- Dégradé de fond au survol -->
          <div class="absolute inset-0 bg-linear-to-br from-[#f89b00]/0 via-[#ffad33]/0 to-[#f89b00]/0 group-hover:from-[#f89b00]/10 group-hover:via-[#ffad33]/5 group-hover:to-[#f89b00]/10 transition-all duration-500"></div>
          
          <!-- Badge catégorie -->
          <div class="absolute top-4 right-4">
            <span class="px-3 py-1 text-xs font-semibold text-[#f89b00] bg-white/90 rounded-full shadow-sm border border-[#f89b00]/20">
              {{ service.category }}
            </span>
          </div>
          
          <!-- Contenu de la carte -->
          <div class="p-4 relative">
            <!-- Icône avec animation -->
            <div class="mb-6 relative">
              <div class="w-20 h-20 bg-linear-to-br from-[#f89b00] to-[#ffad33] rounded-2xl rotate-3 group-hover:rotate-6 transition-all duration-500 shadow-lg flex items-center justify-center">
                <i :class="[service.icon, 'text-4xl text-white']"></i>
              </div>
              <!-- Effet de brillance -->
              <div class="absolute -top-2 -right-2 w-24 h-24 bg-linear-to-br from-white/60 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            
            <!-- Titre -->
            <h3 class="text-2xl font-bold text-gray-800 mb-3 group-hover:text-[#f89b00] transition-colors duration-300">
              {{ service.title }}
            </h3>
            
            <!-- Description -->
            <p class="text-gray-600 mb-6 leading-relaxed">
              {{ service.description }}
            </p>
            
            <!-- Lien "Accéder" avec animation -->
            <div class="flex items-center text-[#f89b00] font-medium group-hover:gap-3 transition-all duration-300">
              <span>Accéder au service</span>
              <i class='bx bx-right-arrow-alt text-xl group-hover:translate-x-2 transition-transform duration-300'></i>
            </div>
          </div>
          
          <!-- Effet de bordure lumineuse au survol -->
          <div class="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-[#f89b00]/20 transition-all duration-500"></div>
        </router-link>
      </div>

      <!-- Message d'information -->
      <div class="text-center mt-16">
        <div class="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm px-8 py-4 rounded-2xl shadow-lg border border-white/50">
          <i class='bx bx-info-circle text-2xl text-[#f89b00]'></i>
          <p class="text-gray-600">
            Cliquez sur un service pour accéder au formulaire correspondant
          </p>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
// Import de la bannière
import bannerImage from '@/assets/images/Banniereoneci.png'

export default {
  name: 'DocumentsCivilsView',
  data() {
    return {
      // Image de la bannière
      images: {
        banner: bannerImage,
      },
      
      // Données des services (5 cartes)
      services: [
        {
          id: 1,
          title: 'Nouvelle demande',
          icon: 'bx bx-file',
          description: 'Soumettre une nouvelle demande de document civil',
          category: 'Création',
          path: '/cotedivoire/utilisateur/nouvelle-demande'
        },
        {
          id: 2,
          title: 'Modifications',
          icon: 'bx bx-pencil',
          description: 'Demander une modification sur un document existant',
          category: 'Mise à jour',
          path: '/modifications'
        },
        {
          id: 3,
          title: 'Renouvellement',
          icon: 'bx bx-reset',
          description: 'Renouveler un document civil expiré ou périmé',
          category: 'Renouvellement',
          path: '/renouvellement'
        },
        {
          id: 4,
          title: 'Duplicata',
          icon: 'bx bx-copy',
          description: 'Demander un duplicata de document perdu ou détruit',
          category: 'Copie',
          path: '/duplicata'
        },
        {
          id: 5,
          title: 'Demande NNI',
          icon: 'bx bx-barcode',
          description: 'Numéro National d\'Identification - Demande et suivi',
          category: 'Identification',
          path: '/demande-nni'
        }
      ]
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

/* Responsive pour la bannière */
@media (max-width: 640px) {
  [style*="padding-bottom: 25%"] {
    padding-bottom: 35% !important;
  }
  
  .group {
    animation: fadeInScale 0.4s ease-out forwards;
  }
}

@media (max-width: 768px) {
  [style*="padding-bottom: 25%"] {
    padding-bottom: 30% !important;
  }
}

/* Ajustement spécial pour la grille 5 cartes */
@media (min-width: 1024px) {
  .group:nth-child(5) {
    grid-column: 2;
  }
}
</style>