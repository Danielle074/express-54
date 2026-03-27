<template>
  <div class="p-6 lg:p-8">
    
    <!-- BANNIÈRE SPECTACULAIRE -->
    <div class="relative h-[250px] rounded-[35px] mb-8 overflow-hidden group shadow-2xl"
         :style="{ backgroundImage: `url(${bannerImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }">
      <div class="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/20 group-hover:scale-105 transition-transform duration-700"></div>
      <div class="absolute inset-0 bg-gradient-to-t from-orange-500/30 via-transparent to-transparent"></div>
      
      <!-- Vague décorative -->
      <div class="absolute bottom-0 left-0 right-0">
        <svg class="w-full h-16 text-white/30" preserveAspectRatio="none" viewBox="0 0 1440 74">
          <path fill="currentColor" d="M0,64L80,58.7C160,53,320,43,480,48C640,53,800,75,960,74.7C1120,75,1280,53,1360,42.7L1440,32L1440,74L1360,74C1280,74,1120,74,960,74C800,74,640,74,480,74C320,74,160,74,80,74L0,74Z"/>
        </svg>
      </div>
    </div>

    <!-- NAVIGATION SOUS LE HEADER -->
    <div class="bg-white rounded-2xl p-6 shadow-lg border-l-4 border-orange-500 mb-8">
      <div class="flex flex-wrap gap-3">
        <button v-for="tab in tabs" :key="tab.id"
                @click="activeTab = tab.id"
                class="px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2"
                :class="activeTab === tab.id ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'">
          <i :class="tab.icon"></i>
          <span>{{ tab.label }}</span>
        </button>
      </div>
    </div>

    <!-- SECTION 1: VUE D'ENSEMBLE -->
    <div v-show="activeTab === 'overview'" class="animate-fadeIn">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div v-for="(card, index) in overviewCards" :key="index"
             class="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
          <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-amber-500"></div>
          <div class="flex flex-col items-center text-center">
            <div class="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <i :class="[card.icon, 'text-3xl text-orange-500']"></i>
            </div>
            <h3 class="text-lg font-bold text-gray-800 mb-2">{{ card.title }}</h3>
            <p class="text-sm text-gray-600">{{ card.desc }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- SECTION 2: BUREAU -->
    <div v-show="activeTab === 'bureau'" class="animate-fadeIn">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div v-for="(card, index) in bureauCards" :key="index"
             class="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 relative overflow-hidden">
          <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-amber-500"></div>
          <i :class="[card.icon, 'text-3xl text-orange-500 mb-3']"></i>
          <h3 class="text-lg font-bold text-gray-800">{{ card.title }}</h3>
          <p class="text-3xl font-extrabold text-orange-500 my-2">{{ card.value }}</p>
          <p class="text-sm text-gray-500">{{ card.desc }}</p>
        </div>
      </div>

      <!-- Liste Utilisateurs -->
      <div class="bg-white rounded-2xl p-6 shadow-md">
        <h3 class="text-xl font-bold mb-4">Liste des Utilisateurs</h3>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b-2 border-gray-200">
                <th class="px-4 py-3 text-left text-sm font-semibold text-gray-600">Nom & Prénom</th>
                <th class="px-4 py-3 text-left text-sm font-semibold text-gray-600">Bureau</th>
                <th class="px-4 py-3 text-left text-sm font-semibold text-gray-600">Rôle</th>
                <th class="px-4 py-3 text-left text-sm font-semibold text-gray-600">Dossiers traités</th>
                <th class="px-4 py-3 text-left text-sm font-semibold text-gray-600">Statut</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(user, index) in users" :key="index" class="border-b border-gray-100 hover:bg-gray-50">
                <td class="px-4 py-4">
                  <div class="font-medium">{{ user.name }}</div>
                  <div class="text-xs text-gray-500">{{ user.email }}</div>
                </td>
                <td class="px-4 py-4">{{ user.bureau }}</td>
                <td class="px-4 py-4">{{ user.role }}</td>
                <td class="px-4 py-4">{{ user.dossiers }}</td>
                <td class="px-4 py-4">
                  <span :class="user.status === 'Actif' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'"
                        class="px-3 py-1 rounded-full text-xs font-semibold">
                    {{ user.status }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- SECTION 3: TENDANCES -->
    <div v-show="activeTab === 'tendances'" class="animate-fadeIn">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div v-for="(stat, index) in stats" :key="index"
             class="bg-white rounded-2xl p-6 shadow-md text-center">
          <i :class="[stat.icon, 'text-4xl text-orange-500 mb-3']"></i>
          <h3 class="text-lg font-semibold text-gray-600">{{ stat.title }}</h3>
          <p class="text-3xl font-extrabold text-orange-500 my-2">{{ stat.value }}</p>
          <p class="text-sm text-gray-500">{{ stat.desc }}</p>
        </div>
      </div>

      <!-- Graphiques -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Graphique à barres -->
        <div class="bg-white rounded-2xl p-6 shadow-md">
          <h3 class="text-xl font-bold mb-6">Demandes par mois</h3>
          <div class="space-y-4">
            <div v-for="(item, index) in barData" :key="index" class="flex items-center gap-3">
              <span class="w-10 font-semibold text-gray-600">{{ item.month }}</span>
              <div class="flex-1 h-6 bg-gray-200 rounded-full overflow-hidden">
                <div class="h-full bg-orange-500 rounded-full transition-all duration-1000"
                     :style="{ width: item.percentage + '%' }"></div>
              </div>
              <span class="w-16 text-right font-bold text-orange-500">{{ item.value }}</span>
            </div>
          </div>
        </div>

        <!-- Camembert -->
        <div class="bg-white rounded-2xl p-6 shadow-md">
          <h3 class="text-xl font-bold mb-6">Répartition par type</h3>
          <div class="flex items-center justify-center gap-8 flex-wrap">
            <div class="w-[150px] h-[150px] rounded-full"
                 :style="{ background: 'conic-gradient(#f89b00 0% 45%, #ffad33 45% 70%, #ffc966 70% 85%, #ffe0b3 85% 95%, #fff5e6 95% 100%)' }">
            </div>
            <div class="space-y-2">
              <div v-for="(item, index) in pieData" :key="index" class="flex items-center gap-2">
                <span class="w-3 h-3 rounded-full" :style="{ background: item.color }"></span>
                <span class="text-sm text-gray-600">{{ item.label }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- SECTION 4: CARTES -->
    <div v-show="activeTab === 'cartes'" class="animate-fadeIn">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
        <div v-for="(card, index) in cartesCards" :key="index"
             class="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
          <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-amber-500"></div>
          <div class="flex flex-col items-center text-center">
            <div class="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <i :class="[card.icon, 'text-3xl text-orange-500']"></i>
            </div>
            <h3 class="text-lg font-bold text-gray-800 mb-2">{{ card.title }}</h3>
            <p class="text-sm text-gray-600">{{ card.desc }}</p>
          </div>
        </div>
      </div>

      <!-- Tableau des cartes -->
      <div class="bg-white rounded-2xl p-6 shadow-md">
        <h3 class="text-xl font-bold mb-4">Suivi des Cartes en Circulation</h3>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b-2 border-gray-200">
                <th class="px-4 py-3 text-left text-sm font-semibold text-gray-600">Type de Carte</th>
                <th class="px-4 py-3 text-left text-sm font-semibold text-gray-600">Numéro</th>
                <th class="px-4 py-3 text-left text-sm font-semibold text-gray-600">Titulaire</th>
                <th class="px-4 py-3 text-left text-sm font-semibold text-gray-600">Date d'émission</th>
                <th class="px-4 py-3 text-left text-sm font-semibold text-gray-600">Date d'expiration</th>
                <th class="px-4 py-3 text-left text-sm font-semibold text-gray-600">Statut</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(carte, index) in cartesList" :key="index" class="border-b border-gray-100 hover:bg-gray-50">
                <td class="px-4 py-4 font-medium">{{ carte.type }}</td>
                <td class="px-4 py-4">{{ carte.numero }}</td>
                <td class="px-4 py-4">{{ carte.titulaire }}</td>
                <td class="px-4 py-4">{{ carte.emission }}</td>
                <td class="px-4 py-4">{{ carte.expiration }}</td>
                <td class="px-4 py-4">
                  <span :class="carte.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'"
                        class="px-3 py-1 rounded-full text-xs font-semibold">
                    {{ carte.status }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import bannerImage from '@/assets/images/Banniereoneci.png'

export default {
  name: 'HomeView',
  
  setup() {
    const activeTab = ref('overview')

    const tabs = [
      { id: 'overview', label: 'Vue d\'ensemble', icon: 'bx bx-speedometer' },
      { id: 'bureau', label: 'Bureau', icon: 'bx bx-building' },
      { id: 'tendances', label: 'Tendances', icon: 'bx bx-trending-up' },
      { id: 'cartes', label: 'Cartes', icon: 'bx bx-credit-card' }
    ]

    const overviewCards = [
      { icon: 'bi bi-passport', title: 'Visa Service', desc: '1,248 demandes ce mois' },
      { icon: 'bi bi-passport-fill', title: 'Passeport Service', desc: '856 nouveaux passeports' },
      { icon: 'bi bi-credit-card-2-front', title: 'Consulate Card', desc: '432 cartes émises' },
      { icon: 'bi bi-truck', title: 'Delivery Express', desc: '189 livraisons en cours' },
      { icon: 'bi bi-file-earmark-text', title: 'Other Documents', desc: '567 documents divers' },
      { icon: 'bi bi-file-earmark-person', title: 'Civils Documents', desc: '324 actes d\'état civil' },
      { icon: 'bi bi-people-fill', title: 'Utilisateurs actifs', desc: '48 en ligne maintenant' }
    ]

    const bureauCards = [
      { icon: 'bx bx-building', title: 'Bureau Actif', value: '24', desc: 'Agents disponibles' },
      { icon: 'bx bx-trending-up', title: 'Taux d\'approbation', value: '88%', desc: '+2.5% vs mois dernier' },
      { icon: 'bx bx-trophy', title: 'Meilleur Bureau', value: 'Paris', desc: '96.7% satisfaction' }
    ]

    const users = [
      { name: 'Kouamé Jean', email: 'jean.kouame@oneci.ci', bureau: 'Paris Centre', role: 'Superviseur', dossiers: '156', status: 'Actif' },
      { name: 'Achi Danielle', email: 'danielle.achi@oneci.ci', bureau: 'Washington', role: 'Agent', dossiers: '89', status: 'Actif' },
      { name: 'Diallo Mamadou', email: 'mamadou.diallo@oneci.ci', bureau: 'Bruxelles', role: 'Administrateur', dossiers: '234', status: 'Inactif' },
      { name: 'Traoré Fatou', email: 'fatou.traore@oneci.ci', bureau: 'Paris Centre', role: 'Agent', dossiers: '112', status: 'Actif' }
    ]

    const stats = [
      { icon: 'bx bx-check-circle', title: 'Total Approuvé', value: '1,245', desc: 'Ce mois' },
      { icon: 'bx bx-x-circle', title: 'Total Rejeté', value: '78', desc: 'Ce mois' },
      { icon: 'bx bx-time', title: 'Temps Moyen', value: '3.2j', desc: 'De traitement' }
    ]

    const barData = [
      { month: 'Jan', value: '850', percentage: 60 },
      { month: 'Fév', value: '920', percentage: 65 },
      { month: 'Mar', value: '1100', percentage: 78 },
      { month: 'Avr', value: '1245', percentage: 88 },
      { month: 'Mai', value: '1350', percentage: 95 },
      { month: 'Juin', value: '1420', percentage: 100 }
    ]

    const pieData = [
      { label: 'Visa 45%', color: '#f89b00' },
      { label: 'Passeport 25%', color: '#ffad33' },
      { label: 'Carte 15%', color: '#ffc966' },
      { label: 'Documents 10%', color: '#ffe0b3' },
      { label: 'Autres 5%', color: '#fff5e6' }
    ]

    const cartesCards = [
      { icon: 'bi bi-passport', title: 'Visa Service', desc: '156 demandes en cours' },
      { icon: 'bi bi-passport-fill', title: 'Passeport Service', desc: '89 nouveaux passeports' },
      { icon: 'bi bi-credit-card-2-front', title: 'Consulate Card', desc: '342 cartes émises' },
      { icon: 'bi bi-truck', title: 'Delivery Express', desc: '45 livraisons en cours' },
      { icon: 'bi bi-file-earmark-text', title: 'Other Documents', desc: '128 documents divers' },
      { icon: 'bi bi-file-earmark-person', title: 'Civils Documents', desc: '76 actes d\'état civil' },
      { icon: 'bi bi-people-fill', title: 'Utilisateurs actifs', desc: '48 en ligne maintenant' }
    ]

    const cartesList = [
      { type: 'Consulaire', numero: 'CC-2024-001', titulaire: 'Kouamé Jean', emission: '15/01/2024', expiration: '15/01/2029', status: 'Active' },
      { type: 'Diplomatique', numero: 'CD-2024-045', titulaire: 'Achi Danielle', emission: '20/02/2024', expiration: '20/02/2029', status: 'Active' },
      { type: 'Service', numero: 'CS-2024-089', titulaire: 'Diallo Mamadou', emission: '05/03/2024', expiration: '05/03/2029', status: 'Expirée' }
    ]

    return {
      bannerImage,
      activeTab,
      tabs,
      overviewCards,
      bureauCards,
      users,
      stats,
      barData,
      pieData,
      cartesCards,
      cartesList
    }
  }
}
</script>

<style scoped>
/* Animation personnalisée */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeIn {
  animation: fadeIn 0.5s ease-out;
}

/* Personnalisation scrollbar pour les tableaux */
.overflow-x-auto::-webkit-scrollbar {
  height: 6px;
}
.overflow-x-auto::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}
.overflow-x-auto::-webkit-scrollbar-thumb {
  background: #f89b00;
  border-radius: 10px;
}
.overflow-x-auto::-webkit-scrollbar-thumb:hover {
  background: #e08a00;
}
</style>