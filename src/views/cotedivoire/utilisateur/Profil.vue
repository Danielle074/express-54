<template>
  <div class="p-6 lg:p-8 max-w-7xl mx-auto">
    
    <!-- En-tête de la page -->
    <div class="mb-8">
      <h1 class="text-3xl lg:text-4xl font-black mb-3 text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
        <i class="bx bx-user-circle mr-2"></i>
        Mon Profil
      </h1>
      <p class="text-gray-600">Gérez vos informations personnelles et les paramètres de votre compte</p>
    </div>

    <!-- Cartes de statistiques rapides -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      <div class="bg-white rounded-xl p-4 shadow-md border-l-4 border-orange-500">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
            <i class="bx bx-file text-orange-500 text-xl"></i>
          </div>
          <div>
            <p class="text-sm text-gray-500">Dossiers traités</p>
            <p class="text-xl font-bold text-gray-800">1,248</p>
          </div>
        </div>
      </div>
      
      <div class="bg-white rounded-xl p-4 shadow-md border-l-4 border-green-500">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
            <i class="bx bx-check-circle text-green-500 text-xl"></i>
          </div>
          <div>
            <p class="text-sm text-gray-500">Approuvés</p>
            <p class="text-xl font-bold text-gray-800">1,156</p>
          </div>
        </div>
      </div>
      
      <div class="bg-white rounded-xl p-4 shadow-md border-l-4 border-yellow-500">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
            <i class="bx bx-time text-yellow-500 text-xl"></i>
          </div>
          <div>
            <p class="text-sm text-gray-500">En attente</p>
            <p class="text-xl font-bold text-gray-800">92</p>
          </div>
        </div>
      </div>
      
      <div class="bg-white rounded-xl p-4 shadow-md border-l-4 border-purple-500">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
            <i class="bx bx-time-five text-purple-500 text-xl"></i>
          </div>
          <div>
            <p class="text-sm text-gray-500">Ancienneté</p>
            <p class="text-xl font-bold text-gray-800">2 ans</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Onglets : Profil et Modification -->
    <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-6">
      <div class="flex border-b border-gray-200">
        <button 
          @click="activeTab = 'view'"
          class="flex-1 px-6 py-4 font-semibold text-center transition-all duration-300"
          :class="activeTab === 'view' ? 'text-orange-500 border-b-2 border-orange-500' : 'text-gray-500 hover:text-gray-700'"
        >
          <i class="bx bx-show mr-2"></i>
          Voir le profil
        </button>
        <button 
          @click="activeTab = 'edit'"
          class="flex-1 px-6 py-4 font-semibold text-center transition-all duration-300"
          :class="activeTab === 'edit' ? 'text-orange-500 border-b-2 border-orange-500' : 'text-gray-500 hover:text-gray-700'"
        >
          <i class="bx bx-edit mr-2"></i>
          Modifier le profil
        </button>
      </div>
    </div>

    <!-- SECTION VOIR LE PROFIL -->
    <div v-if="activeTab === 'view'" class="animate-fadeIn">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Carte de profil - Colonne de gauche -->
        <div class="lg:col-span-1">
          <div class="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div class="relative inline-block">
              <div class="w-32 h-32 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 p-1">
                <div class="w-full h-full rounded-full bg-white overflow-hidden flex items-center justify-center">
                  <img 
                    v-if="profile.avatar" 
                    :src="profile.avatar" 
                    alt="Avatar"
                    class="w-full h-full object-cover"
                  >
                  <i v-else class="bx bxs-user-circle text-7xl text-orange-500"></i>
                </div>
              </div>
              <button 
                @click="activeTab = 'edit'"
                class="absolute bottom-0 right-0 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white hover:bg-orange-600 transition-colors shadow-lg"
              >
                <i class="bx bx-camera text-sm"></i>
              </button>
            </div>
            
            <h2 class="text-2xl font-bold text-gray-800 mt-4">{{ profile.nom }} {{ profile.prenom }}</h2>
            <p class="text-orange-500 font-medium">{{ profile.poste }}</p>
            
            <div class="flex justify-center gap-4 mt-4">
              <span class="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-xs font-semibold">{{ profile.bureau }}</span>
              <span class="px-3 py-1 bg-green-100 text-green-600 rounded-full text-xs font-semibold">{{ profile.statut }}</span>
            </div>
            
            <div class="border-t border-gray-200 mt-6 pt-6">
              <div class="flex items-center justify-between mb-3">
                <span class="text-gray-500"><i class="bx bx-envelope mr-2"></i>Email</span>
                <span class="font-medium text-gray-800">{{ profile.email }}</span>
              </div>
              <div class="flex items-center justify-between mb-3">
                <span class="text-gray-500"><i class="bx bx-phone mr-2"></i>Téléphone</span>
                <span class="font-medium text-gray-800">{{ profile.telephone }}</span>
              </div>
              <div class="flex items-center justify-between mb-3">
                <span class="text-gray-500"><i class="bx bx-map mr-2"></i>Bureau</span>
                <span class="font-medium text-gray-800">{{ profile.bureau }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-gray-500"><i class="bx bx-calendar mr-2"></i>Membre depuis</span>
                <span class="font-medium text-gray-800">{{ profile.membreDepuis }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Informations détaillées - Colonne de droite -->
        <div class="lg:col-span-2 space-y-6">
          
          <!-- Biographie -->
          <div class="bg-white rounded-2xl shadow-lg p-6">
            <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <i class="bx bx-info-circle text-orange-500"></i>
              À propos
            </h3>
            <p class="text-gray-600 leading-relaxed">
              {{ profile.bio || "Aucune biographie renseignée." }}
            </p>
          </div>

          <!-- Informations personnelles -->
          <div class="bg-white rounded-2xl shadow-lg p-6">
            <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <i class="bx bx-user text-orange-500"></i>
              Informations personnelles
            </h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p class="text-sm text-gray-500 mb-1">Nom complet</p>
                <p class="font-medium text-gray-800">{{ profile.nom }} {{ profile.prenom }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500 mb-1">Date de naissance</p>
                <p class="font-medium text-gray-800">{{ profile.dateNaissance || 'Non renseignée' }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500 mb-1">Lieu de naissance</p>
                <p class="font-medium text-gray-800">{{ profile.lieuNaissance || 'Non renseigné' }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500 mb-1">Nationalité</p>
                <p class="font-medium text-gray-800">{{ profile.nationalite || 'Non renseignée' }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500 mb-1">Adresse</p>
                <p class="font-medium text-gray-800">{{ profile.adresse || 'Non renseignée' }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500 mb-1">Code postal</p>
                <p class="font-medium text-gray-800">{{ profile.codePostal || 'Non renseigné' }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500 mb-1">Ville</p>
                <p class="font-medium text-gray-800">{{ profile.ville || 'Non renseignée' }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500 mb-1">Pays</p>
                <p class="font-medium text-gray-800">{{ profile.pays || 'Non renseigné' }}</p>
              </div>
            </div>
          </div>

          <!-- Informations professionnelles -->
          <div class="bg-white rounded-2xl shadow-lg p-6">
            <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <i class="bx bx-briefcase text-orange-500"></i>
              Informations professionnelles
            </h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p class="text-sm text-gray-500 mb-1">Matricule</p>
                <p class="font-medium text-gray-800">{{ profile.matricule || 'Non renseigné' }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500 mb-1">Poste</p>
                <p class="font-medium text-gray-800">{{ profile.poste }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500 mb-1">Département</p>
                <p class="font-medium text-gray-800">{{ profile.departement || 'Non renseigné' }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500 mb-1">Bureau</p>
                <p class="font-medium text-gray-800">{{ profile.bureau }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500 mb-1">Superviseur</p>
                <p class="font-medium text-gray-800">{{ profile.superviseur || 'Non renseigné' }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500 mb-1">Date d'embauche</p>
                <p class="font-medium text-gray-800">{{ profile.dateEmbauche || 'Non renseignée' }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- SECTION MODIFIER LE PROFIL -->
    <div v-if="activeTab === 'edit'" class="animate-fadeIn">
      <form @submit.prevent="saveProfile" class="bg-white rounded-2xl shadow-lg p-8">
        
        <!-- Avatar -->
        <div class="flex flex-col items-center mb-8">
          <div class="relative inline-block">
            <div class="w-32 h-32 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 p-1">
              <div class="w-full h-full rounded-full bg-white overflow-hidden flex items-center justify-center">
                <img 
                  v-if="editForm.avatar" 
                  :src="editForm.avatar" 
                  alt="Avatar"
                  class="w-full h-full object-cover"
                >
                <i v-else class="bx bxs-user-circle text-7xl text-orange-500"></i>
              </div>
            </div>
            <label for="avatar-upload" class="absolute bottom-0 right-0 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white hover:bg-orange-600 transition-colors shadow-lg cursor-pointer">
              <i class="bx bx-camera text-sm"></i>
            </label>
            <input 
              type="file" 
              id="avatar-upload" 
              class="hidden" 
              accept="image/*"
              @change="handleAvatarUpload"
            >
          </div>
          <p class="text-sm text-gray-500 mt-2">Cliquez sur l'icône pour changer votre photo</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <!-- Identité -->
          <div class="md:col-span-2">
            <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <i class="bx bx-user-circle text-orange-500"></i>
              Identité
            </h3>
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2 required-field">Nom</label>
            <input 
              type="text" 
              v-model="editForm.nom"
              class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              required
            >
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2 required-field">Prénom(s)</label>
            <input 
              type="text" 
              v-model="editForm.prenom"
              class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              required
            >
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Date de naissance</label>
            <input 
              type="date" 
              v-model="editForm.dateNaissance"
              class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
            >
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Lieu de naissance</label>
            <input 
              type="text" 
              v-model="editForm.lieuNaissance"
              class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              placeholder="Ex: Abidjan"
            >
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Nationalité</label>
            <select 
              v-model="editForm.nationalite"
              class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
            >
              <option value="">Sélectionnez...</option>
              <option value="Ivoirienne">Ivoirienne</option>
              <option value="Française">Française</option>
              <option value="Canadienne">Canadienne</option>
              <option value="Autre">Autre</option>
            </select>
          </div>

          <!-- Contact -->
          <div class="md:col-span-2 mt-4">
            <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <i class="bx bx-envelope text-orange-500"></i>
              Contact
            </h3>
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2 required-field">Email</label>
            <input 
              type="email" 
              v-model="editForm.email"
              class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              required
            >
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2 required-field">Téléphone</label>
            <input 
              type="tel" 
              v-model="editForm.telephone"
              class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              required
            >
          </div>

          <div class="md:col-span-2">
            <label class="block text-sm font-semibold text-gray-700 mb-2">Adresse</label>
            <input 
              type="text" 
              v-model="editForm.adresse"
              class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              placeholder="Ex: 01 BP 1234"
            >
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Ville</label>
            <input 
              type="text" 
              v-model="editForm.ville"
              class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              placeholder="Ex: Abidjan"
            >
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Code postal</label>
            <input 
              type="text" 
              v-model="editForm.codePostal"
              class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              placeholder="Ex: 01"
            >
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Pays</label>
            <select 
              v-model="editForm.pays"
              class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
            >
              <option value="">Sélectionnez...</option>
              <option value="Côte d'Ivoire">Côte d'Ivoire</option>
              <option value="France">France</option>
              <option value="Canada">Canada</option>
              <option value="États-Unis">États-Unis</option>
            </select>
          </div>

          <!-- Professionnel -->
          <div class="md:col-span-2 mt-4">
            <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <i class="bx bx-briefcase text-orange-500"></i>
              Informations professionnelles
            </h3>
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Matricule</label>
            <input 
              type="text" 
              v-model="editForm.matricule"
              class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              placeholder="Ex: ONECI-2024-001"
              readonly
            >
            <p class="text-xs text-gray-500 mt-1">Non modifiable</p>
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2 required-field">Poste</label>
            <input 
              type="text" 
              v-model="editForm.poste"
              class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              required
            >
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Département</label>
            <input 
              type="text" 
              v-model="editForm.departement"
              class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
            >
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2 required-field">Bureau</label>
            <select 
              v-model="editForm.bureau"
              class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              required
            >
              <option value="">Sélectionnez...</option>
              <option value="Paris Centre">Paris Centre</option>
              <option value="Washington">Washington</option>
              <option value="Bruxelles">Bruxelles</option>
              <option value="Abidjan Plateau">Abidjan Plateau</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Superviseur</label>
            <input 
              type="text" 
              v-model="editForm.superviseur"
              class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
            >
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Date d'embauche</label>
            <input 
              type="date" 
              v-model="editForm.dateEmbauche"
              class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
            >
          </div>

          <!-- Biographie -->
          <div class="md:col-span-2 mt-4">
            <label class="block text-sm font-semibold text-gray-700 mb-2">Biographie</label>
            <textarea 
              v-model="editForm.bio"
              rows="4"
              class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              placeholder="Parlez un peu de vous..."
            ></textarea>
          </div>

          <!-- Changement de mot de passe -->
          <div class="md:col-span-2 mt-6 pt-6 border-t border-gray-200">
            <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <i class="bx bx-lock text-orange-500"></i>
              Changer le mot de passe
            </h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Mot de passe actuel</label>
                <input 
                  type="password" 
                  v-model="passwordForm.current"
                  class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
                >
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Nouveau mot de passe</label>
                <input 
                  type="password" 
                  v-model="passwordForm.new"
                  class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
                >
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Confirmer le mot de passe</label>
                <input 
                  type="password" 
                  v-model="passwordForm.confirm"
                  class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
                >
              </div>
              <div class="flex items-end">
                <button 
                  type="button"
                  @click="changePassword"
                  class="px-6 py-3 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-all font-semibold"
                >
                  Mettre à jour le mot de passe
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Boutons d'action -->
        <div class="flex justify-end gap-4 mt-8 pt-6 border-t border-gray-200">
          <button 
            type="button"
            @click="cancelEdit"
            class="px-8 py-3 border-2 border-gray-300 text-gray-600 rounded-xl hover:bg-gray-50 transition-all font-semibold"
          >
            Annuler
          </button>
          <button 
            type="submit"
            class="px-8 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl hover:shadow-lg transition-all font-semibold"
          >
            <i class="bx bx-save mr-2"></i>
            Enregistrer les modifications
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { ref, reactive } from 'vue'

export default {
  name: 'ProfilView',
  
  setup() {
    const activeTab = ref('view')
    
    // Données du profil
    const profile = reactive({
      avatar: '',
      nom: 'Kouamé',
      prenom: 'Jean',
      email: 'jean.kouame@oneci.ci',
      telephone: '+225 07 00 00 00 01',
      poste: 'Superviseur Principal',
      bureau: 'Paris Centre',
      statut: 'Actif',
      membreDepuis: '15 Janvier 2024',
      matricule: 'ONECI-2024-001',
      dateNaissance: '1985-03-15',
      lieuNaissance: 'Abidjan',
      nationalite: 'Ivoirienne',
      adresse: '01 BP 1234',
      codePostal: '01',
      ville: 'Abidjan',
      pays: "Côte d'Ivoire",
      departement: 'Services Consulaires',
      superviseur: 'M. Diallo Mamadou',
      dateEmbauche: '2024-01-15',
      bio: 'Professionnel expérimenté dans le domaine des services consulaires avec plus de 5 ans d\'expérience. Passionné par l\'innovation et l\'amélioration continue des processus.'
    })

    // Formulaire d'édition (copie du profil)
    const editForm = reactive({ ...profile })

    // Formulaire de changement de mot de passe
    const passwordForm = reactive({
      current: '',
      new: '',
      confirm: ''
    })

    // Gérer l'upload d'avatar
    const handleAvatarUpload = (event) => {
      const file = event.target.files[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (e) => {
          editForm.avatar = e.target.result
        }
        reader.readAsDataURL(file)
      }
    }

    // Sauvegarder les modifications
    const saveProfile = () => {
      // Mettre à jour le profil avec les valeurs du formulaire
      Object.assign(profile, editForm)
      
      // Afficher un message de succès
      alert('✅ Profil mis à jour avec succès !')
      
      // Revenir à la vue
      activeTab.value = 'view'
    }

    // Annuler les modifications
    const cancelEdit = () => {
      if (confirm('Voulez-vous annuler les modifications ?')) {
        // Réinitialiser le formulaire avec les valeurs actuelles du profil
        Object.assign(editForm, profile)
        activeTab.value = 'view'
      }
    }

    // Changer le mot de passe
    const changePassword = () => {
      if (!passwordForm.current || !passwordForm.new || !passwordForm.confirm) {
        alert('Veuillez remplir tous les champs')
        return
      }

      if (passwordForm.new !== passwordForm.confirm) {
        alert('Les mots de passe ne correspondent pas')
        return
      }

      if (passwordForm.new.length < 6) {
        alert('Le mot de passe doit contenir au moins 6 caractères')
        return
      }

      alert('✅ Mot de passe changé avec succès !')
      
      // Réinitialiser le formulaire
      passwordForm.current = ''
      passwordForm.new = ''
      passwordForm.confirm = ''
    }

    return {
      activeTab,
      profile,
      editForm,
      passwordForm,
      handleAvatarUpload,
      saveProfile,
      cancelEdit,
      changePassword
    }
  }
}
</script>

<style scoped>
/* Animation pour les transitions d'onglets */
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
  animation: fadeIn 0.3s ease-out;
}


</style>