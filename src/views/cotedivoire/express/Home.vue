<template>
  <div class="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
    
    <!-- BANNIÈRE -->
    <div 
      class="w-full h-48 md:h-56 lg:h-56 rounded-xl md:rounded-2xl shadow-lg md:shadow-2xl mb-6 md:mb-10 relative bg-cover bg-center"
      :style="{ backgroundImage: `url(${bannerImage})` }"
    >
      <div class="absolute bottom-3 md:bottom-4 left-4 md:left-6 text-white"></div>
    </div>
    
    <!-- TROIS BOUTONS ALIGNÉS -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 mb-6 md:mb-8">
      <!-- Bouton Pays -->
      <div class="relative">
        <select 
          v-model="selectedCountry"
          class="w-full appearance-none bg-white border-2 border-gray-200 rounded-full pl-10 md:pl-12 pr-10 md:pr-12 py-3 md:py-4 text-sm md:text-base text-gray-700 font-medium shadow-md md:shadow-lg hover:border-[#3291CD] focus:border-[#3291CD] focus:outline-none transition-all duration-300 cursor-pointer"
        >
          <option value="" disabled selected>Pays</option>
          <option v-for="country in africanCountries" :key="country.code" :value="country.code">
            {{ country.name }}
          </option>
        </select>
        <div class="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <i class='bx bx-world text-xl md:text-2xl text-[#3291CD]'></i>
        </div>
        <div class="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <i class='bx bx-chevron-down text-xl md:text-2xl text-[#3291CD]'></i>
        </div>
      </div>
      
      <!-- Bouton Ambassade -->
      <div class="relative">
        <select 
          v-model="selectedEmbassy"
          class="w-full appearance-none bg-white border-2 border-gray-200 rounded-full pl-10 md:pl-12 pr-10 md:pr-12 py-3 md:py-4 text-sm md:text-base text-gray-700 font-medium shadow-md md:shadow-lg hover:border-[#3291CD] focus:border-[#3291CD] focus:outline-none transition-all duration-300 cursor-pointer"
        >
          <option value="" disabled selected>Ambassade</option>
          <option v-for="embassy in africanEmbassies" :key="embassy.code" :value="embassy.code">
            {{ embassy.name }}
          </option>
        </select>
        <div class="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <i class='bx bx-building-house text-xl md:text-2xl text-[#3291CD]'></i>
        </div>
        <div class="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <i class='bx bx-chevron-down text-xl md:text-2xl text-[#3291CD]'></i>
        </div>
      </div>
      
      <!-- Bouton Mettre à jour -->
      <button 
        @click="updateData"
        class="sm:col-span-2 lg:col-span-1 bg-[#3291CD] text-white font-bold py-3 md:py-4 px-4 md:px-6 rounded-full shadow-md md:shadow-lg hover:bg-[#3291CD]/80 hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 md:gap-3 group text-sm md:text-base"
      >
        <i class='bx bx-refresh text-lg md:text-xl group-hover:rotate-180 transition-transform duration-500'></i>
        <span>Mettre à jour</span>
      </button>
    </div>
    
    <!-- EN-TÊTE APPLICATIONS AVEC BOUTON -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
      <h3 class="text-xl md:text-2xl font-bold text-gray-800"></h3>

      <router-link
        to="/cotedivoire/utilisateur/service"
        class="w-full sm:w-auto bg-[#3291CD] hover:bg-[#3291CD]/80 text-white px-4 md:px-6 py-2.5 md:py-3 rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group text-sm md:text-base"
      >
        <i class="bx bx-plus-circle text-lg md:text-xl group-hover:rotate-90 transition-transform duration-300"></i>
        <span>Nouvelle application</span>
      </router-link>
    </div>
    
    <!-- BARRE DE RECHERCHE -->
    <div class="flex justify-end mb-8">
      <div class="relative w-full sm:w-72 md:w-96">
        <i class='bx bx-search absolute left-3 md:left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg md:text-xl'></i>
        <input 
          type="text" 
          v-model="searchQuery"
          placeholder="Rechercher..." 
          class="w-full pl-10 md:pl-12 pr-3 md:pr-4 py-2.5 md:py-3 rounded-xl border-2 border-gray-200 focus:border-[#3291CD] focus:outline-none shadow-md transition-all duration-300 text-sm md:text-base"
        >
      </div>
    </div>
       <!-- GRAND CARRE PLEINE LARGEUR -->
<section class="px-6 flex-1 mt-12">
  <div
    class="w-full min-h-[60vh]
           border border-gray-300
           rounded-2xl bg-white
           shadow-sm
           flex flex-col justify-center items-center
           gap-10
           p-10"
  >

    <!-- Titre Application -->
    <h2 class="text-3xl md:text-3xl font-bold text-gray-800 mb-32">
      Application
    </h2>

    <!-- Bouton Nouvelle demande -->
<!-- Bouton Nouvelle demande -->
<RouterLink
  to="/cotedivoire/utilisateur"
  class="inline-block bg-[#3291CD] text-white font-semibold
         px-3 py-2 rounded-full
         text-lg
         hover:bg-[#3291CD]/80 transition"
>
  Nouvelle demande
</RouterLink>



  </div>
</section>
    
    
  </div>
</template>

<script>
import bannerImage from '@/assets/images/Banniereexpress.png'

export default {
  name: 'HomeView',
  data() {
    return {
      bannerImage,
      selectedCountry: '',
      selectedEmbassy: '',
      searchQuery: '',
      currentPage: 1,
      itemsPerPage: 5,
      
      
      
      africanCountries: [
        { code: 'CI', name: 'Côte d\'Ivoire' },
        { code: 'SN', name: 'Sénégal' },
        { code: 'ML', name: 'Mali' },
        { code: 'BF', name: 'Burkina Faso' },
        { code: 'GN', name: 'Guinée' },
        { code: 'TG', name: 'Togo' },
        { code: 'BJ', name: 'Bénin' },
        { code: 'GH', name: 'Ghana' },
        { code: 'NG', name: 'Nigéria' },
        { code: 'CM', name: 'Cameroun' }
      ],
      
      africanEmbassies: [
        { code: 'ABJ', name: 'Ambassade d\'Abidjan' },
        { code: 'DKR', name: 'Ambassade de Dakar' },
        { code: 'BKO', name: 'Ambassade de Bamako' },
        { code: 'OUA', name: 'Ambassade de Ouagadougou' },
        { code: 'CKY', name: 'Ambassade de Conakry' },
        { code: 'LFW', name: 'Ambassade de Lomé' },
        { code: 'COO', name: 'Ambassade de Cotonou' },
        { code: 'ACC', name: 'Ambassade d\'Accra' },
        { code: 'ABV', name: 'Ambassade d\'Abuja' },
        { code: 'YAO', name: 'Ambassade de Yaoundé' }
      ],
      
      
    }
  },
  
  computed: {
    filteredApplications() {
      if (!this.searchQuery) {
        return this.applications
      }
      const query = this.searchQuery.toLowerCase()
      return this.applications.filter(app => 
        app.name.toLowerCase().includes(query) ||
        app.uidn.toLowerCase().includes(query) ||
        app.tracking.includes(query)
      )
    },
    
    paginatedApplications() {
      const start = (this.currentPage - 1) * this.itemsPerPage
      const end = start + this.itemsPerPage
      return this.filteredApplications.slice(start, end)
    },
    
    totalPages() {
      return Math.ceil(this.filteredApplications.length / this.itemsPerPage)
    },
    
    displayedPages() {
      const pages = []
      const maxVisible = 5
      let start = Math.max(1, this.currentPage - Math.floor(maxVisible / 2))
      let end = Math.min(this.totalPages, start + maxVisible - 1)
      
      if (end - start + 1 < maxVisible) {
        start = Math.max(1, end - maxVisible + 1)
      }
      
      for (let i = start; i <= end; i++) {
        pages.push(i)
      }
      return pages
    }
  },
  
  watch: {
    searchQuery() {
      this.currentPage = 1
    }
  },
  
  methods: {
    updateData() {
      if (this.selectedCountry && this.selectedEmbassy) {
        alert(`Mise à jour pour ${this.selectedCountry} - ${this.selectedEmbassy}`)
      } else if (this.selectedCountry) {
        alert(`Mise à jour pour le pays sélectionné`)
      } else if (this.selectedEmbassy) {
        alert(`Mise à jour pour l'ambassade sélectionnée`)
      } else {
        alert('Veuillez sélectionner un pays ou une ambassade')
      }
    },
    
    viewDetails(app) {
      alert(`Détails de l'application pour ${app.name}`)
    },
    
    getStatusClass(status) {
      const classes = {
        'En cours': 'bg-orange-100 text-orange-800',
        'Soumis': 'bg-blue-100 text-blue-800',
        'Validé': 'bg-green-100 text-green-800',
        'En attente': 'bg-yellow-100 text-yellow-800'
      }
      return classes[status] || 'bg-gray-100 text-gray-800'
    },
    
    getSupervisorStatusClass(status) {
      const classes = {
        'Validé': 'bg-green-100 text-green-800',
        'En attente': 'bg-yellow-100 text-yellow-800',
        'En cours': 'bg-orange-100 text-orange-800'
      }
      return classes[status] || 'bg-gray-100 text-gray-800'
    },
    
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--
      }
    },
    
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++
      }
    },
    
    goToPage(page) {
      this.currentPage = page
    }
  }
}
</script>

<style scoped>
/* Animation pour le chevron */
.bx-chevron-down {
  transition: transform 0.3s ease;
}

select:hover + div .bx-chevron-down {
  transform: translateY(2px);
}

/* Style pour l'autofill */
input:-webkit-autofill,
input:-webkit-autofill:hover,
input:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0px 1000px white inset;
  transition: background-color 5000s ease-in-out 0s;
}

/* Animation pour le bouton refresh */
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.group:hover .bx-refresh {
  animation: spin 1s ease infinite;
}

/* SCROLLBAR CACHÉE POUR LE TABLEAU */
.scrollbar-hidden::-webkit-scrollbar {
  display: none;
}

.scrollbar-hidden {
  -ms-overflow-style: none;
  scrollbar-width: none;
  overflow-x: auto;
}

/* Animation pour le tableau */
tr {
  transition: all 0.2s ease;
}

/* Style pour les badges */
span.rounded-full {
  display: inline-block;
  white-space: nowrap;
}

/* Animation pour les cartes de documents */
.router-link-active {
  border-color: #3291CD;
}

/* Effet de pulse au survol */
@keyframes softPulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
}

.group:hover .bx-file {
  animation: softPulse 0.5s ease;
}
</style>