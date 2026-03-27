<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6 lg:p-8">
    
    <!-- BANNIÈRE SPECTACULAIRE -->
    <div class="relative h-[250px] rounded-[35px] mb-8 overflow-hidden group shadow-2xl"
         :style="{ backgroundImage: `url(${bannerImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }">
      <div class="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/20 group-hover:scale-105 transition-transform duration-700"></div>
      <div class="absolute inset-0 bg-gradient-to-t from-orange-500/30 via-transparent to-transparent"></div>
      <div class="absolute bottom-0 left-0 right-0">
        <svg class="w-full h-16 text-white/30" preserveAspectRatio="none" viewBox="0 0 1440 74">
          <path fill="currentColor" d="M0,64L80,58.7C160,53,320,43,480,48C640,53,800,75,960,74.7C1120,75,1280,53,1360,42.7L1440,32L1440,74L1360,74C1280,74,1120,74,960,74C800,74,640,74,480,74C320,74,160,74,80,74L0,74Z"/>
        </svg>
      </div>
    </div>

    <!-- HEADER AVEC BOUTONS -->
    <div class="flex items-center justify-between mb-8">
      <router-link to="/cotedivoire/operateur" 
                   class="group relative flex items-center gap-2 px-6 py-3 bg-white/95 backdrop-blur-xl rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 border border-orange-200/50">
        <i class="bx bx-arrow-back text-xl text-orange-500 group-hover:-translate-x-1 transition-transform"></i>
        <span class="font-medium text-gray-700">Retour</span>
        <div class="absolute inset-0 rounded-2xl bg-gradient-to-r from-orange-400/0 via-orange-400/10 to-orange-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
      </router-link>

      <router-link to="/archives"
                   class="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105">
        <i class="bx bx-archive text-white"></i>
        <span class="font-medium text-white">Demandes archivées</span>
      </router-link>
    </div>

    <!-- PREMIER TABLEAU - ACCÉLÉRER LA DEMANDE -->
    <div class="bg-white/90 backdrop-blur-sm rounded-[30px] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.3)] p-6 mb-8 border border-white/50">
      <h2 class="text-2xl font-bold text-center mb-6 bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
        ⚡ Accélérer la demande
      </h2>
      
      <div class="overflow-x-auto">
        <table class="w-full table-fixed">
          <thead>
            <tr class="border-b-2 border-gray-200">
              <th class="w-[50px] px-4 py-3 text-left text-sm font-semibold text-gray-600 align-middle">N°</th>
              <th class="w-[150px] px-4 py-3 text-left text-sm font-semibold text-gray-600 align-middle">Nom</th>
              <th class="w-[120px] px-4 py-3 text-left text-sm font-semibold text-gray-600 align-middle">Service</th>
              <th class="w-[150px] px-4 py-3 text-left text-sm font-semibold text-gray-600 align-middle">Sous-service</th>
              <th class="w-[70px] px-4 py-3 text-center text-sm font-semibold text-gray-600 align-middle">Action</th>
              <th class="w-[100px] px-4 py-3 text-center text-sm font-semibold text-gray-600 align-middle">Statut</th>
              <th class="w-[120px] px-4 py-3 text-center text-sm font-semibold text-gray-600 align-middle">Statut Superviseur</th>
              <th class="w-[80px] px-4 py-3 text-center text-sm font-semibold text-gray-600 align-middle">Receipt</th>
              <th class="w-[120px] px-4 py-3 text-left text-sm font-semibold text-gray-600 align-middle">Label</th>
              <th class="w-[180px] px-4 py-3 text-left text-sm font-semibold text-gray-600 align-middle">UIDN</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(app, index) in paginatedAccelerate" :key="app.id" 
                class="border-b border-gray-100 hover:bg-orange-50/50 transition-colors">
              <td class="w-[50px] px-4 py-4 text-sm align-middle">{{ (acceleratePage - 1) * itemsPerPage + index + 1 }}</td>
              <td class="w-[150px] px-4 py-4 font-medium text-gray-900 align-middle break-words">{{ app.name }}</td>
              <td class="w-[120px] px-4 py-4 text-sm text-gray-600 align-middle break-words">{{ app.service }}</td>
              <td class="w-[150px] px-4 py-4 text-sm text-gray-600 align-middle break-words">{{ app.subservice }}</td>
              <td class="w-[70px] px-4 py-4 text-center align-middle">
                <router-link :to="`/cotedivoire/operateur/action/${app.id}`" 
                             class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-orange-100 text-orange-500 hover:bg-orange-500 hover:text-white transition-all duration-300 hover:scale-110">
                  <i class="bx bx-show text-xl"></i>
                </router-link>
              </td>
              <td class="w-[100px] px-4 py-4 text-center align-middle">
                <span :class="getStatusClass(app.status)" class="px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                  {{ app.status }}
                </span>
              </td>
              <td class="w-[120px] px-4 py-4 text-center align-middle">
                <span :class="getSupervisorStatusClass(app.supervisorStatus)" class="px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                  {{ app.supervisorStatus }}
                </span>
              </td>
              <td class="w-[80px] px-4 py-4 text-center align-middle">
                <router-link :to="`/cotedivoire/operateur/receipt/${app.id}`" 
                             class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-green-100 text-green-500 hover:bg-green-500 hover:text-white transition-all duration-300 hover:scale-110">
                  <i class="bx bx-receipt text-xl"></i>
                </router-link>
              </td>
              <td class="w-[120px] px-4 py-4 text-sm font-mono text-gray-600 align-middle break-words">{{ app.label }}</td>
              <td class="w-[180px] px-4 py-4 text-sm font-mono text-gray-500 align-middle break-all">{{ app.uidn }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination premier tableau -->
      <div class="flex items-center justify-center gap-4 mt-6">
        <button @click="acceleratePage--" :disabled="acceleratePage === 1"
                class="px-4 py-2 rounded-xl bg-gray-100 text-gray-600 hover:bg-orange-500 hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed">
          <i class="bx bx-chevron-left"></i>
        </button>
        <span class="text-sm text-gray-600">Page {{ acceleratePage }} sur {{ accelerateTotalPages }}</span>
        <button @click="acceleratePage++" :disabled="acceleratePage === accelerateTotalPages"
                class="px-4 py-2 rounded-xl bg-gray-100 text-gray-600 hover:bg-orange-500 hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed">
          <i class="bx bx-chevron-right"></i>
        </button>
      </div>
    </div>

    <!-- DEUXIÈME TABLEAU - APPLICATION NORMALE -->
    <h2 class="text-2xl font-bold text-center mb-6 bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
      📋 Application normale
    </h2>

    <div class="bg-white/90 backdrop-blur-sm rounded-[30px] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.3)] p-6 border border-white/50">
      <div class="overflow-x-auto">
        <table class="w-full table-fixed">
          <thead>
            <tr class="border-b-2 border-gray-200">
              <th class="w-[150px] px-4 py-3 text-left text-sm font-semibold text-gray-600 align-middle">Nom et Prénoms</th>
              <th class="w-[130px] px-4 py-3 text-left text-sm font-semibold text-gray-600 align-middle">Téléphone</th>
              <th class="w-[150px] px-4 py-3 text-left text-sm font-semibold text-gray-600 align-middle">Prestations</th>
              <th class="w-[70px] px-4 py-3 text-center text-sm font-semibold text-gray-600 align-middle">Action</th>
              <th class="w-[100px] px-4 py-3 text-center text-sm font-semibold text-gray-600 align-middle">Statut</th>
              <th class="w-[120px] px-4 py-3 text-center text-sm font-semibold text-gray-600 align-middle">Statut superviseur</th>
              <th class="w-[80px] px-4 py-3 text-center text-sm font-semibold text-gray-600 align-middle">Receipt</th>
              <th class="w-[80px] px-4 py-3 text-center text-sm font-semibold text-gray-600 align-middle">Document</th>
              <th class="w-[120px] px-4 py-3 text-left text-sm font-semibold text-gray-600 align-middle">Label</th>
              <th class="w-[180px] px-4 py-3 text-left text-sm font-semibold text-gray-600 align-middle">UIDN</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="app in paginatedNormal" :key="app.id" 
                class="border-b border-gray-100 hover:bg-orange-50/50 transition-colors">
              <td class="w-[150px] px-4 py-4 font-medium text-gray-900 align-middle break-words">{{ app.name }}</td>
              <td class="w-[130px] px-4 py-4 text-sm text-gray-600 align-middle break-words">{{ app.phone }}</td>
              <td class="w-[150px] px-4 py-4 text-sm text-gray-600 align-middle break-words">{{ app.prestation }}</td>
              <td class="w-[70px] px-4 py-4 text-center align-middle">
                <router-link :to="`/cotedivoire/operateur/action/${app.id}`" 
                             class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-orange-100 text-orange-500 hover:bg-orange-500 hover:text-white transition-all duration-300 hover:scale-110">
                  <i class="bx bx-show text-xl"></i>
                </router-link>
              </td>
              <td class="w-[100px] px-4 py-4 text-center align-middle">
                <span :class="getStatusClass(app.status)" class="px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                  {{ app.status }}
                </span>
              </td>
              <td class="w-[120px] px-4 py-4 text-center align-middle">
                <span :class="getSupervisorStatusClass(app.supervisorStatus)" class="px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                  {{ app.supervisorStatus }}
                </span>
              </td>
              <td class="w-[80px] px-4 py-4 text-center align-middle">
                <router-link :to="`/cotedivoire/operateur/receipt/${app.id}`" 
                             class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-green-100 text-green-500 hover:bg-green-500 hover:text-white transition-all duration-300 hover:scale-110">
                  <i class="bx bx-receipt text-xl"></i>
                </router-link>
              </td>
              <td class="w-[80px] px-4 py-4 text-center align-middle">
                <router-link :to="`/cotedivoire/operateur/document/${app.id}`" 
                             class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 text-blue-500 hover:bg-blue-500 hover:text-white transition-all duration-300 hover:scale-110">
                  <i class="bx bx-file text-xl"></i>
                </router-link>
              </td>
              <td class="w-[120px] px-4 py-4 text-sm font-mono text-gray-600 align-middle break-words">{{ app.label }}</td>
              <td class="w-[180px] px-4 py-4 text-sm font-mono text-gray-500 align-middle break-all">{{ app.uidn }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination deuxième tableau -->
      <div class="flex items-center justify-center gap-4 mt-6">
        <button @click="normalPage--" :disabled="normalPage === 1"
                class="px-4 py-2 rounded-xl bg-gray-100 text-gray-600 hover:bg-orange-500 hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed">
          <i class="bx bx-chevron-left"></i>
        </button>
        <span class="text-sm text-gray-600">Page {{ normalPage }} sur {{ normalTotalPages }}</span>
        <button @click="normalPage++" :disabled="normalPage === normalTotalPages"
                class="px-4 py-2 rounded-xl bg-gray-100 text-gray-600 hover:bg-orange-500 hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed">
          <i class="bx bx-chevron-right"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import bannerImage from '@/assets/images/Banniereoneci.png'

export default {
  name: 'DashboardONECI',
  
  data() {
    return {
      bannerImage,
      itemsPerPage: 4,
      acceleratePage: 1,
      normalPage: 1,
      
      accelerateApps: [
        { id: 1, name: "Kouamé Jean", service: "Identification", subservice: "CNI", status: "En cours", supervisorStatus: "Validé", label: "CNI-2024-001", uidn: "UIDN001-1234-5678-90AB" },
        { id: 2, name: "Achi Danielle", service: "Identification", subservice: "Extrait", status: "Soumis", supervisorStatus: "En attente", label: "EXT-2024-002", uidn: "UIDN002-5678-ABCD-EF12" },
        { id: 3, name: "Diallo Mamadou", service: "Passeport", subservice: "Nouveau", status: "En cours", supervisorStatus: "Validé", label: "PAS-2024-003", uidn: "UIDN003-ABCD-1234-5678" },
        { id: 4, name: "Traoré Fatou", service: "Carte Consulaire", subservice: "Renouvellement", status: "Soumis", supervisorStatus: "En attente", label: "CAR-2024-004", uidn: "UIDN004-EF12-3456-789A" },
        { id: 5, name: "Konan Paul", service: "Identification", subservice: "CNI", status: "En cours", supervisorStatus: "Validé", label: "CNI-2024-005", uidn: "UIDN005-1234-5678-90AB" },
        { id: 6, name: "Yao Martine", service: "Passeport", subservice: "Renouvellement", status: "Soumis", supervisorStatus: "En attente", label: "PAS-2024-006", uidn: "UIDN006-5678-ABCD-EF12" }
      ],
      
      normalApps: [
        { id: 1, name: "Kouamé Jean", phone: "+225 07 00 00 00 01", prestation: "CNI - Renouvellement", status: "En cours", supervisorStatus: "Validé", label: "CNI-2024-001", uidn: "UIDN001-1234-5678-90AB" },
        { id: 2, name: "Achi Danielle", phone: "+225 07 00 00 00 02", prestation: "Extrait - Naissance", status: "Soumis", supervisorStatus: "En attente", label: "EXT-2024-002", uidn: "UIDN002-5678-ABCD-EF12" },
        { id: 3, name: "Diallo Mamadou", phone: "+225 07 00 00 00 03", prestation: "Passeport - Première", status: "En cours", supervisorStatus: "Validé", label: "PAS-2024-003", uidn: "UIDN003-ABCD-1234-5678" },
        { id: 4, name: "Traoré Fatou", phone: "+225 07 00 00 00 04", prestation: "Carte Consulaire - Renouvellement", status: "Soumis", supervisorStatus: "En attente", label: "CAR-2024-004", uidn: "UIDN004-EF12-3456-789A" },
        { id: 5, name: "Konan Paul", phone: "+225 07 00 00 00 05", prestation: "CNI - Première", status: "En cours", supervisorStatus: "Validé", label: "CNI-2024-005", uidn: "UIDN005-1234-5678-90AB" },
        { id: 6, name: "Yao Martine", phone: "+225 07 00 00 00 06", prestation: "Passeport - Renouvellement", status: "Soumis", supervisorStatus: "En attente", label: "PAS-2024-006", uidn: "UIDN006-5678-ABCD-EF12" }
      ]
    }
  },

  computed: {
    paginatedAccelerate() {
      const start = (this.acceleratePage - 1) * this.itemsPerPage
      return this.accelerateApps.slice(start, start + this.itemsPerPage)
    },
    accelerateTotalPages() {
      return Math.ceil(this.accelerateApps.length / this.itemsPerPage)
    },
    paginatedNormal() {
      const start = (this.normalPage - 1) * this.itemsPerPage
      return this.normalApps.slice(start, start + this.itemsPerPage)
    },
    normalTotalPages() {
      return Math.ceil(this.normalApps.length / this.itemsPerPage)
    }
  },

  methods: {
    getStatusClass(status) {
      const classes = {
        'En cours': 'bg-orange-100 text-orange-600',
        'Soumis': 'bg-blue-100 text-blue-600',
        'Validé': 'bg-green-100 text-green-600',
        'En attente': 'bg-yellow-100 text-yellow-600'
      }
      return classes[status] || 'bg-gray-100 text-gray-600'
    },
    getSupervisorStatusClass(status) {
      const classes = {
        'Validé': 'bg-green-100 text-green-600',
        'En attente': 'bg-yellow-100 text-yellow-600'
      }
      return classes[status] || 'bg-gray-100 text-gray-600'
    }
  },

  watch: {
    acceleratePage(newVal) {
      if (newVal < 1) this.acceleratePage = 1
      if (newVal > this.accelerateTotalPages) this.acceleratePage = this.accelerateTotalPages
    },
    normalPage(newVal) {
      if (newVal < 1) this.normalPage = 1
      if (newVal > this.normalTotalPages) this.normalPage = this.normalTotalPages
    }
  }
}
</script>

<style scoped>
/* Personnalisation scrollbar avec Tailwind */
@layer utilities {
  .overflow-x-auto {
    -webkit-overflow-scrolling: touch;
  }
}

/* Animation pour le titre */
@keyframes gradient-x {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}
.animate-gradient-x {
  animation: gradient-x 3s ease infinite;
  background-size: 200% auto;
}

/* Personnalisation scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: #f89b00;
  border-radius: 10px;
}
::-webkit-scrollbar-thumb:hover {
  background: #e08a00;
}
</style>