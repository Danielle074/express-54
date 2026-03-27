<template>
  <div class="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
    
    <!-- BANNIÈRE PLUS GRANDE SANS OVERLAY ORANGE -->
    <div 
      class="w-full h-48 md:h-56 lg:h-64 rounded-xl md:rounded-2xl shadow-lg md:shadow-2xl mb-6 md:mb-10 relative bg-cover bg-center"
      :style="{ backgroundImage: `url(${bannerImage})` }"
    >
      <!-- OVERLAY SUPPRIMÉ -->
      <div class="absolute bottom-3 md:bottom-4 left-4 md:left-6 text-white"></div>
    </div>
    
    <!-- TROIS BOUTONS ALIGNÉS -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 mb-6 md:mb-8">
      <!-- Bouton Pays avec icône Boxicon -->
      <div class="relative">
        <select 
          v-model="selectedCountry"
          class="w-full appearance-none bg-white border-2 border-gray-200 rounded-full pl-10 md:pl-12 pr-10 md:pr-12 py-3 md:py-4 text-sm md:text-base text-gray-700 font-medium shadow-md md:shadow-lg hover:border-orange-400 focus:border-orange-400 focus:outline-none transition-all duration-300 cursor-pointer"
        >
          <option value="" disabled selected>Pays</option>
          <option v-for="country in africanCountries" :key="country.code" :value="country.code">
            {{ country.name }}
          </option>
        </select>
        <!-- Icône Boxicon à gauche -->
        <div class="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <i class='bx bx-world text-xl md:text-2xl text-orange-400'></i>
        </div>
        <!-- Chevron à droite -->
        <div class="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <i class='bx bx-chevron-down text-xl md:text-2xl text-orange-400'></i>
        </div>
      </div>
      
      <!-- Bouton Ambassade avec icône Boxicon -->
      <div class="relative">
        <select 
          v-model="selectedEmbassy"
          class="w-full appearance-none bg-white border-2 border-gray-200 rounded-full pl-10 md:pl-12 pr-10 md:pr-12 py-3 md:py-4 text-sm md:text-base text-gray-700 font-medium shadow-md md:shadow-lg hover:border-orange-400 focus:border-orange-400 focus:outline-none transition-all duration-300 cursor-pointer"
        >
          <option value="" disabled selected>Ambassade</option>
          <option v-for="embassy in africanEmbassies" :key="embassy.code" :value="embassy.code">
            {{ embassy.name }}
          </option>
        </select>
        <!-- Icône Boxicon à gauche -->
        <div class="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <i class='bx bx-building-house text-xl md:text-2xl text-orange-400'></i>
        </div>
        <!-- Chevron à droite -->
        <div class="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <i class='bx bx-chevron-down text-xl md:text-2xl text-orange-400'></i>
        </div>
      </div>
      
      <!-- Bouton Orange Mettre à jour -->
      <button 
        @click="updateData"
        class="sm:col-span-2 lg:col-span-1 bg-orange-400 text-white font-bold py-3 md:py-4 px-4 md:px-6 rounded-full shadow-md md:shadow-lg hover:bg-orange-500 hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 md:gap-3 group text-sm md:text-base"
      >
        <i class='bx bx-refresh text-lg md:text-xl group-hover:rotate-180 transition-transform duration-500'></i>
        <span>Mettre à jour</span>
      </button>
    </div>
    
    <!-- EN-TÊTE APPLICATIONS AVEC BOUTON -->
<div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
  <h3 class="text-xl md:text-2xl font-bold text-gray-800">Applications</h3>

  <router-link
    to="/cotedivoire/utilisateur/service"
    class="w-full sm:w-auto bg-orange-400 hover:bg-orange-500 text-white px-4 md:px-6 py-2.5 md:py-3 rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group text-sm md:text-base"
  >
    <i class="bx bx-plus-circle text-lg md:text-xl group-hover:rotate-90 transition-transform duration-300"></i>
    <span>Nouvelle application</span>
  </router-link>
</div>

    
    <!-- BARRE DE RECHERCHE -->
    <div class="flex justify-end mb-6">
      <div class="relative w-full sm:w-72 md:w-96">
        <i class='bx bx-search absolute left-3 md:left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg md:text-xl'></i>
        <input 
          type="text" 
          v-model="searchQuery"
          placeholder="Rechercher..." 
          class="w-full pl-10 md:pl-12 pr-3 md:pr-4 py-2.5 md:py-3 rounded-xl border-2 border-gray-200 focus:border-orange-400 focus:outline-none shadow-md transition-all duration-300 text-sm md:text-base"
        >
      </div>
    </div>
    
    <!-- TABLEAU DES APPLICATIONS AVEC SCROLLBAR CACHÉE -->
    <div class="bg-white rounded-xl md:rounded-2xl shadow-lg md:shadow-xl overflow-hidden">
      <div class="overflow-x-auto scrollbar-hidden">
        <table class="w-full min-w-300 lg:min-w-full">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-3 md:px-4 py-3 md:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">N°</th>
              <th class="px-3 md:px-4 py-3 md:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nom</th>
              <th class="px-3 md:px-4 py-3 md:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
              <th class="px-3 md:px-4 py-3 md:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sous-service</th>
              <th class="px-3 md:px-4 py-3 md:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
              <th class="px-3 md:px-4 py-3 md:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
              <th class="px-3 md:px-4 py-3 md:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut Sup.</th>
              <th class="px-3 md:px-4 py-3 md:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reçu</th>
              <th class="px-3 md:px-4 py-3 md:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">UIDN</th>
              <th class="px-3 md:px-4 py-3 md:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">N° Suivi</th>
              <th class="px-3 md:px-4 py-3 md:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pickup</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr v-for="(app, index) in paginatedApplications" :key="app.id" class="hover:bg-orange-50 transition-colors duration-200">
              <td class="px-3 md:px-4 py-3 md:py-4 whitespace-nowrap text-xs md:text-sm text-gray-900">{{ index + 1 + (currentPage - 1) * itemsPerPage }}</td>
              <td class="px-3 md:px-4 py-3 md:py-4 whitespace-nowrap text-xs md:text-sm font-medium text-gray-900">{{ app.name }}</td>
              <td class="px-3 md:px-4 py-3 md:py-4 whitespace-nowrap text-xs md:text-sm text-gray-600">{{ app.service }}</td>
              <td class="px-3 md:px-4 py-3 md:py-4 whitespace-nowrap text-xs md:text-sm text-gray-600">{{ app.subservice }}</td>
              <td class="px-3 md:px-4 py-3 md:py-4 whitespace-nowrap text-xs md:text-sm">
                <button @click="viewDetails(app)" class="text-orange-400 hover:text-orange-500 transition-colors duration-200">
                  <i class='bx bx-show text-lg md:text-xl'></i>
                </button>
              </td>
              <td class="px-3 md:px-4 py-3 md:py-4 whitespace-nowrap">
                <span :class="getStatusClass(app.status)" class="px-2 md:px-3 py-0.5 md:py-1 rounded-full text-[10px] md:text-xs font-medium">
                  {{ app.status }}
                </span>
              </td>
              <td class="px-3 md:px-4 py-3 md:py-4 whitespace-nowrap">
                <span :class="getSupervisorStatusClass(app.supervisorStatus)" class="px-2 md:px-3 py-0.5 md:py-1 rounded-full text-[10px] md:text-xs font-medium">
                  {{ app.supervisorStatus }}
                </span>
              </td>
              <td class="px-3 md:px-4 py-3 md:py-4 whitespace-nowrap text-sm">
                <i class='bx bx-receipt text-lg md:text-xl text-green-600'></i>
              </td>
              <td class="px-3 md:px-4 py-3 md:py-4 whitespace-nowrap text-[10px] md:text-xs font-mono text-gray-600">{{ app.uidn }}</td>
              <td class="px-3 md:px-4 py-3 md:py-4 whitespace-nowrap text-xs md:text-sm text-gray-600">{{ app.tracking }}</td>
              <td class="px-3 md:px-4 py-3 md:py-4 whitespace-nowrap text-xs md:text-sm text-gray-600">{{ app.pickup }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <!-- PAGINATION -->
      <div class="bg-white px-4 md:px-6 py-3 md:py-4 border-t border-gray-200">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div class="text-xs md:text-sm text-gray-700 text-center sm:text-left">
            Page <span class="font-medium">{{ currentPage }}</span> sur <span class="font-medium">{{ totalPages }}</span>
          </div>
          <div class="flex justify-center sm:justify-end">
            <nav class="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
              <button @click="prevPage" :disabled="currentPage === 1" class="relative inline-flex items-center px-2 md:px-3 py-1.5 md:py-2 rounded-l-md border border-gray-300 bg-white text-xs md:text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed">
                <i class='bx bx-chevron-left text-base md:text-lg'></i>
              </button>
              <button v-for="page in displayedPages" :key="page" @click="goToPage(page)" :class="[
                'relative inline-flex items-center px-3 md:px-4 py-1.5 md:py-2 border text-xs md:text-sm font-medium',
                currentPage === page 
                  ? 'z-10 bg-orange-400 border-orange-400 text-white' 
                  : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
              ]">
                {{ page }}
              </button>
              <button @click="nextPage" :disabled="currentPage === totalPages" class="relative inline-flex items-center px-2 md:px-3 py-1.5 md:py-2 rounded-r-md border border-gray-300 bg-white text-xs md:text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed">
                <i class='bx bx-chevron-right text-base md:text-lg'></i>
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import bannerImage from '@/assets/images/Banniereoneci.png'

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
      
      applications: [
        {
          id: 1,
          name: 'Kouamé Jean',
          service: 'Identification',
          subservice: 'CNI',
          status: 'En cours',
          supervisorStatus: 'Validé',
          uidn: 'UIDN001-1234-5678-90AB',
          tracking: '0700000001',
          pickup: '12/01/2026'
        },
        {
          id: 2,
          name: 'Achi Danielle',
          service: 'Identification',
          subservice: 'Extrait',
          status: 'Soumis',
          supervisorStatus: 'En attente',
          uidn: 'UIDN002-5678-ABCD-EF12',
          tracking: '0700000002',
          pickup: '14/01/2026'
        },
        {
          id: 3,
          name: 'Diallo Mamadou',
          service: 'Passeport',
          subservice: 'Nouveau',
          status: 'En cours',
          supervisorStatus: 'Validé',
          uidn: 'UIDN003-ABCD-1234-5678',
          tracking: '0700000003',
          pickup: '18/01/2026'
        },
        {
          id: 4,
          name: 'Traoré Fatou',
          service: 'Carte Consulaire',
          subservice: 'Renouvellement',
          status: 'Soumis',
          supervisorStatus: 'En attente',
          uidn: 'UIDN004-EF12-3456-789A',
          tracking: '0700000004',
          pickup: '20/01/2026'
        },
        {
          id: 5,
          name: 'Bamba Moussa',
          service: 'Passeport',
          subservice: 'Renouvellement',
          status: 'Validé',
          supervisorStatus: 'Validé',
          uidn: 'UIDN005-789A-BCDE-1234',
          tracking: '0700000005',
          pickup: '22/01/2026'
        },
        {
          id: 6,
          name: 'Konan Marie',
          service: 'Identification',
          subservice: 'CNI',
          status: 'En attente',
          supervisorStatus: 'En cours',
          uidn: 'UIDN006-3456-789A-BCDE',
          tracking: '0700000006',
          pickup: '24/01/2026'
        }
      ]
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
  display: none;  /* Chrome, Safari, Opera */
}

.scrollbar-hidden {
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
  overflow-x: auto;  /* Garde la fonctionnalité de scroll */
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
</style>