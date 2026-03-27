<template>
  <div class="min-h-screen bg-gray-50 font-sans">
    <div class="container mx-auto px-4 py-6">
      <!-- Bouton Retour -->
      <router-link 
        to="/cotedivoire/utilisateur/documents-civils" 
        class="inline-flex items-center gap-2 text-[#f89b00] hover:text-[#e68c00] mb-5 transition-all duration-300 hover:-translate-x-1"
      >
        <i class='bx bx-arrow-back'></i> 
        Retour aux sous-services
      </router-link>

      <!-- Container principal -->
      <div class="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-6 md:p-8">
        
        <!-- En-tête du formulaire -->
        <div class="text-center mb-8 border-b-2 border-[#f89b00] pb-5">
          <h1 class="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            Demande d'Extrait d'Acte de Naissance
          </h1>
          <p class="text-gray-600 text-base">
            Remplissez toutes les informations pour obtenir l'extrait de naissance
          </p>
        </div>

        <!-- Navigation par étapes -->
        <div class="relative flex justify-between items-center mb-8">
          <!-- Ligne de progression -->
          <div class="absolute top-6 left-12 right-12 h-0.5 bg-gray-200 z-0"></div>
          
          <!-- Étapes -->
          <div 
            v-for="(step, index) in steps" 
            :key="index"
            @click="goToStep(index + 1)"
            class="relative z-10 flex flex-col items-center cursor-pointer group"
            :class="{ 'opacity-50 cursor-not-allowed': index + 1 > currentStep }"
          >
            <div 
              class="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold mb-2 transition-all duration-300 border-4 border-white shadow-md"
              :class="{
                'bg-[#f89b00] scale-110': index + 1 === currentStep,
                'bg-green-500': index + 1 < currentStep,
                'bg-gray-300': index + 1 > currentStep
              }"
            >
              <i :class="[step.icon, 'text-xl']"></i>
            </div>
            <span class="text-xs text-center text-gray-600 font-medium max-w-80">
              {{ step.label }}
            </span>
          </div>
        </div>

        <!-- Contenu des étapes -->
        <div class="transition-all duration-500 ease-in-out">
          <!-- ÉTAPE 1: INFORMATIONS -->
          <div v-show="currentStep === 1" class="step-content">
            <h3 class="text-xl font-semibold text-gray-800 mb-5 pb-3 border-b-2 border-[#f89b00] flex items-center gap-2">
              <i class='bx bxs-info-circle text-[#f89b00] text-2xl'></i>
              Informations
            </h3>
            
            <!-- ENFANT -->
            <div class="bg-gray-50 p-6 rounded-xl mb-6 border-l-4 border-[#f89b00]">
              <h4 class="text-lg font-semibold text-gray-700 mb-4">Enfant</h4>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block font-medium text-gray-700 mb-2 required-field">
                    Nom Complet
                  </label>
                  <input 
                    type="text" 
                    v-model="formData.enfant.nomComplet"
                    placeholder="Nom et prénoms"
                    class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                    required
                  >
                </div>
                
                <div>
                  <label class="block font-medium text-gray-700 mb-2 required-field">
                    Date de Naissance
                  </label>
                  <input 
                    type="date" 
                    v-model="formData.enfant.dateNaissance"
                    class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                    required
                  >
                </div>
              </div>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <label class="block font-medium text-gray-700 mb-2 required-field">
                    Heure de naissance
                  </label>
                  <input 
                    type="time" 
                    v-model="formData.enfant.heureNaissance"
                    class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                    required
                  >
                </div>
                
                <div>
                  <label class="block font-medium text-gray-700 mb-2 required-field">
                    Sexe
                  </label>
                  <div class="flex gap-6 items-center h-full pt-2">
                    <label class="flex items-center gap-2">
                      <input 
                        type="radio" 
                        value="Masculin" 
                        v-model="formData.enfant.sexe"
                        class="w-4 h-4 text-[#f89b00]"
                      >
                      <span>Masculin</span>
                    </label>
                    <label class="flex items-center gap-2">
                      <input 
                        type="radio" 
                        value="Feminin" 
                        v-model="formData.enfant.sexe"
                        class="w-4 h-4 text-[#f89b00]"
                      >
                      <span>Feminin</span>
                    </label>
                  </div>
                </div>
              </div>

              <!-- Lieu de Naissance -->
              <div class="mt-6 pt-4 border-t border-gray-200">
                <h5 class="font-medium text-gray-700 mb-3">Lieu de Naissance</h5>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label class="block font-medium text-gray-700 mb-2">
                      Nom de l'hopital (pas obligatoire)
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.enfant.lieuNaissance.hopital"
                      placeholder="Nom de l'établissement"
                      class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                    >
                  </div>
                  
                  <div>
                    <label class="block font-medium text-gray-700 mb-2 required-field">
                      Address
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.enfant.lieuNaissance.adresse"
                      placeholder="Numéro et rue"
                      class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                      required
                    >
                  </div>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                  <div>
                    <label class="block font-medium text-gray-700 mb-2 required-field">
                      City
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.enfant.lieuNaissance.ville"
                      placeholder="Ville"
                      class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                      required
                    >
                  </div>
                  
                  <div>
                    <label class="block font-medium text-gray-700 mb-2 required-field">
                      State
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.enfant.lieuNaissance.etat"
                      placeholder="État"
                      class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                      required
                    >
                  </div>
                  
                  <div>
                    <label class="block font-medium text-gray-700 mb-2 required-field">
                      ZipCode
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.enfant.lieuNaissance.codePostal"
                      placeholder="Code postal"
                      class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                      required
                    >
                  </div>
                </div>
              </div>
            </div>

            <!-- PERE -->
            <div class="bg-gray-50 p-6 rounded-xl mb-6 border-l-4 border-[#f89b00]">
              <h4 class="text-lg font-semibold text-gray-700 mb-4">Pere (Information a la naissance)</h4>
              
              <!-- Life Status -->
              <div class="mb-4">
                <label class="block font-medium text-gray-700 mb-2 required-field">
                  Life Status
                </label>
                <div class="flex flex-wrap gap-4">
                  <label class="flex items-center gap-2">
                    <input 
                      type="radio" 
                      value="Vivant" 
                      v-model="formData.pere.statut"
                      class="w-4 h-4 text-[#f89b00]"
                    >
                    <span>Vivant</span>
                  </label>
                  <label class="flex items-center gap-2">
                    <input 
                      type="radio" 
                      value="Decede" 
                      v-model="formData.pere.statut"
                      class="w-4 h-4 text-[#f89b00]"
                    >
                    <span>Decede</span>
                  </label>
                  <label class="flex items-center gap-2">
                    <input 
                      type="radio" 
                      value="Inconnu" 
                      v-model="formData.pere.statut"
                      class="w-4 h-4 text-[#f89b00]"
                    >
                    <span>Inconnu</span>
                  </label>
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block font-medium text-gray-700 mb-2 required-field">
                    Nom complet
                  </label>
                  <input 
                    type="text" 
                    v-model="formData.pere.nomComplet"
                    placeholder="Nom et prénoms"
                    class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                    required
                  >
                </div>
                
                <div>
                  <label class="block font-medium text-gray-700 mb-2 required-field">
                    Date de Naissance
                  </label>
                  <input 
                    type="date" 
                    v-model="formData.pere.dateNaissance"
                    class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                    required
                  >
                </div>
              </div>

              <div class="mt-4">
                <label class="block font-medium text-gray-700 mb-2 required-field">
                  Lieu de Naissance - Pays
                </label>
                <input 
                  type="text" 
                  v-model="formData.pere.lieuNaissance"
                  placeholder="Pays de naissance"
                  class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                  required
                >
              </div>

              <div class="mt-4">
                <label class="block font-medium text-gray-700 mb-2 required-field">
                  Profession Actuelle
                </label>
                <input 
                  type="text" 
                  v-model="formData.pere.profession"
                  placeholder="Profession"
                  class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                  required
                >
              </div>

              <!-- Address Père -->
              <div class="mt-4">
                <h5 class="font-medium text-gray-700 mb-2">Address</h5>
                <div class="grid grid-cols-1 gap-4">
                  <div>
                    <label class="block font-medium text-gray-700 mb-2 required-field">
                      Adresse
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.pere.adresse.rue"
                      placeholder="Numéro et rue"
                      class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                      required
                    >
                  </div>
                  
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label class="block font-medium text-gray-700 mb-2 required-field">
                        Ville
                      </label>
                      <input 
                        type="text" 
                        v-model="formData.pere.adresse.ville"
                        placeholder="Ville"
                        class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                        required
                      >
                    </div>
                    
                    <div>
                      <label class="block font-medium text-gray-700 mb-2 required-field">
                        Etat
                      </label>
                      <input 
                        type="text" 
                        v-model="formData.pere.adresse.etat"
                        placeholder="État"
                        class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                        required
                      >
                    </div>
                    
                    <div>
                      <label class="block font-medium text-gray-700 mb-2 required-field">
                        Code Postal
                      </label>
                      <input 
                        type="text" 
                        v-model="formData.pere.adresse.codePostal"
                        placeholder="Code postal"
                        class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                        required
                      >
                    </div>
                  </div>
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <label class="block font-medium text-gray-700 mb-2 required-field">
                    Telephone
                  </label>
                  <input 
                    type="tel" 
                    v-model="formData.pere.telephone"
                    placeholder="Numéro de téléphone"
                    class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                    required
                  >
                </div>
                
                <div>
                  <label class="block font-medium text-gray-700 mb-2 required-field">
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    v-model="formData.pere.email"
                    placeholder="Adresse Email"
                    class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                    required
                  >
                </div>
              </div>
            </div>

            <!-- MERE -->
            <div class="bg-gray-50 p-6 rounded-xl mb-6 border-l-4 border-[#f89b00]">
              <h4 class="text-lg font-semibold text-gray-700 mb-4">Mother (Information at time of birth)</h4>
              
              <!-- Life Status -->
              <div class="mb-4">
                <label class="block font-medium text-gray-700 mb-2 required-field">
                  Life Status
                </label>
                <div class="flex flex-wrap gap-4">
                  <label class="flex items-center gap-2">
                    <input 
                      type="radio" 
                      value="Vivant" 
                      v-model="formData.mere.statut"
                      class="w-4 h-4 text-[#f89b00]"
                    >
                    <span>Vivant</span>
                  </label>
                  <label class="flex items-center gap-2">
                    <input 
                      type="radio" 
                      value="Decede" 
                      v-model="formData.mere.statut"
                      class="w-4 h-4 text-[#f89b00]"
                    >
                    <span>Decede</span>
                  </label>
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block font-medium text-gray-700 mb-2 required-field">
                    Nom complet
                  </label>
                  <input 
                    type="text" 
                    v-model="formData.mere.nomComplet"
                    placeholder="Nom et prénoms"
                    class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                    required
                  >
                </div>
                
                <div>
                  <label class="block font-medium text-gray-700 mb-2 required-field">
                    Date de Naissance
                  </label>
                  <input 
                    type="date" 
                    v-model="formData.mere.dateNaissance"
                    class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                    required
                  >
                </div>
              </div>

              <div class="mt-4">
                <label class="block font-medium text-gray-700 mb-2 required-field">
                  Lieu de Naissance - Pays
                </label>
                <input 
                  type="text" 
                  v-model="formData.mere.lieuNaissance"
                  placeholder="Pays de naissance"
                  class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                  required
                >
              </div>

              <div class="mt-4">
                <label class="block font-medium text-gray-700 mb-2 required-field">
                  Profession Actuelle
                </label>
                <input 
                  type="text" 
                  v-model="formData.mere.profession"
                  placeholder="Profession"
                  class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                  required
                >
              </div>

              <!-- Address Mère -->
              <div class="mt-4">
                <h5 class="font-medium text-gray-700 mb-2">Address</h5>
                <div class="grid grid-cols-1 gap-4">
                  <div>
                    <label class="block font-medium text-gray-700 mb-2 required-field">
                      Adresse
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.mere.adresse.rue"
                      placeholder="Numéro et rue"
                      class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                      required
                    >
                  </div>
                  
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label class="block font-medium text-gray-700 mb-2 required-field">
                        Ville
                      </label>
                      <input 
                        type="text" 
                        v-model="formData.mere.adresse.ville"
                        placeholder="Ville"
                        class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                        required
                      >
                    </div>
                    
                    <div>
                      <label class="block font-medium text-gray-700 mb-2 required-field">
                        Etat
                      </label>
                      <input 
                        type="text" 
                        v-model="formData.mere.adresse.etat"
                        placeholder="État"
                        class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                        required
                      >
                    </div>
                    
                    <div>
                      <label class="block font-medium text-gray-700 mb-2 required-field">
                        Code Postal
                      </label>
                      <input 
                        type="text" 
                        v-model="formData.mere.adresse.codePostal"
                        placeholder="Code postal"
                        class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                        required
                      >
                    </div>
                  </div>
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <label class="block font-medium text-gray-700 mb-2 required-field">
                    Telephone
                  </label>
                  <input 
                    type="tel" 
                    v-model="formData.mere.telephone"
                    placeholder="Numéro de téléphone"
                    class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                    required
                  >
                </div>
                
                <div>
                  <label class="block font-medium text-gray-700 mb-2 required-field">
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    v-model="formData.mere.email"
                    placeholder="Adresse Email"
                    class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                    required
                  >
                </div>
              </div>
            </div>
          </div>

          <!-- ÉTAPE 2: DOCUMENTS -->
          <div v-show="currentStep === 2" class="step-content">
            <h3 class="text-xl font-semibold text-gray-800 mb-5 pb-3 border-b-2 border-[#f89b00] flex items-center gap-2">
              <i class='bx bxs-file-doc text-[#f89b00] text-2xl'></i>
              Documents
            </h3>
            
            <div class="bg-gray-50 p-6 rounded-xl mb-6 border-l-4 border-[#f89b00]">
              <p class="text-gray-600 mb-4">Veuillez télécharger les documents suivants :</p>
              
              <div class="space-y-4">
                <div>
                  <label class="block font-medium text-gray-700 mb-2 required-field">
                    Copie integrale de l'extrait de naissance americain
                  </label>
                  <input 
                    type="file" 
                    @change="handleFileUpload($event, 'copieIntegrale')"
                    accept=".pdf,.jpg,.jpeg,.png"
                    class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-[#f89b00] file:text-white hover:file:bg-[#e68c00]"
                    required
                  >
                </div>

                <div>
                  <label class="block font-medium text-gray-700 mb-2 required-field">
                    Traduction en francais de l'acte de naissance americain par un cabinet assermenté
                  </label>
                  <input 
                    type="file" 
                    @change="handleFileUpload($event, 'traduction')"
                    accept=".pdf,.jpg,.jpeg,.png"
                    class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-[#f89b00] file:text-white hover:file:bg-[#e68c00]"
                    required
                  >
                </div>

                <div>
                  <label class="block font-medium text-gray-700 mb-2 required-field">
                    Preuve de nationalité de l'un des parents (CNI ou Certificat de Nationalité)
                  </label>
                  <input 
                    type="file" 
                    @change="handleFileUpload($event, 'preuveNationalite')"
                    accept=".pdf,.jpg,.jpeg,.png"
                    class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-[#f89b00] file:text-white hover:file:bg-[#e68c00]"
                    required
                  >
                </div>

                <div>
                  <label class="block font-medium text-gray-700 mb-2 required-field">
                    Copie des pieces d'identités des deux parents (CNI, Passeport ou attestation administrative d'identité)
                  </label>
                  <input 
                    type="file" 
                    @change="handleFileUpload($event, 'piecesIdentiteParents')"
                    accept=".pdf,.jpg,.jpeg,.png"
                    multiple
                    class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-[#f89b00] file:text-white hover:file:bg-[#e68c00]"
                    required
                  >
                </div>

                <div>
                  <label class="block font-medium text-gray-700 mb-2">
                    Carte consulaire pour les residents
                  </label>
                  <input 
                    type="file" 
                    @change="handleFileUpload($event, 'carteConsulaire')"
                    accept=".pdf,.jpg,.jpeg,.png"
                    class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-[#f89b00] file:text-white hover:file:bg-[#e68c00]"
                  >
                </div>

                <div>
                  <label class="block font-medium text-gray-700 mb-2 required-field">
                    reçu de paiement
                  </label>
                  <input 
                    type="file" 
                    @change="handleFileUpload($event, 'recuPaiement')"
                    accept=".pdf,.jpg,.jpeg,.png"
                    class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-[#f89b00] file:text-white hover:file:bg-[#e68c00]"
                    required
                  >
                </div>
              </div>
            </div>
          </div>

          <!-- ÉTAPE 3: RAPIDITE -->
          <div v-show="currentStep === 3" class="step-content">
            <h3 class="text-xl font-semibold text-gray-800 mb-5 pb-3 border-b-2 border-[#f89b00] flex items-center gap-2">
              <i class='bx bxs-time text-[#f89b00] text-2xl'></i>
              Rapidite
            </h3>
            
            <div class="bg-gray-50 p-6 rounded-xl mb-6 border-l-4 border-[#f89b00]">
              <div class="space-y-4">
                <label class="flex items-center gap-3 p-4 border rounded-lg hover:border-[#f89b00] transition-all cursor-pointer">
                  <input 
                    type="radio" 
                    value="normal" 
                    v-model="formData.rapidite"
                    class="w-4 h-4 text-[#f89b00]"
                  >
                  <div>
                    <span class="font-medium">Normal</span>
                    <p class="text-sm text-gray-500">Minimum 7 jours pour acceptance</p>
                  </div>
                </label>
              </div>
            </div>
          </div>

          <!-- ÉTAPE 4: LIVRAISON -->
          <div v-show="currentStep === 4" class="step-content">
            <h3 class="text-xl font-semibold text-gray-800 mb-5 pb-3 border-b-2 border-[#f89b00] flex items-center gap-2">
              <i class='bx bxs-truck text-[#f89b00] text-2xl'></i>
              Livraison
            </h3>
            
            <div class="bg-gray-50 p-6 rounded-xl mb-6 border-l-4 border-[#f89b00]">
              <!-- Mode de livraison -->
              <div class="mb-6">
                <label class="block font-medium text-gray-700 mb-3 required-field">
                  Mode de livraison
                </label>
                <div class="flex flex-wrap gap-6">
                  <label class="flex items-center gap-2">
                    <input 
                      type="radio" 
                      value="Retrait" 
                      v-model="formData.modeLivraison"
                      class="w-4 h-4 text-[#f89b00]"
                    >
                    <span>Retrait</span>
                  </label>
                  <label class="flex items-center gap-2">
                    <input 
                      type="radio" 
                      value="Livraison" 
                      v-model="formData.modeLivraison"
                      class="w-4 h-4 text-[#f89b00]"
                    >
                    <span>Livraison</span>
                  </label>
                </div>
              </div>

              <!-- Adresse de livraison -->
              <div v-if="formData.modeLivraison === 'Livraison'">
                <h4 class="text-lg font-semibold text-gray-700 mb-4">Address / Adresse</h4>
                <div class="grid grid-cols-1 gap-4">
                  <div>
                    <label class="block font-medium text-gray-700 mb-2 required-field">
                      Adresse
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.livraison.adresse"
                      placeholder="Numéro et rue"
                      class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                      required
                    >
                  </div>
                  
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label class="block font-medium text-gray-700 mb-2 required-field">
                        Ville
                      </label>
                      <input 
                        type="text" 
                        v-model="formData.livraison.ville"
                        placeholder="Ville"
                        class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                        required
                      >
                    </div>
                    
                    <div>
                      <label class="block font-medium text-gray-700 mb-2 required-field">
                        Etat
                      </label>
                      <input 
                        type="text" 
                        v-model="formData.livraison.etat"
                        placeholder="État"
                        class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                        required
                      >
                    </div>
                    
                    <div>
                      <label class="block font-medium text-gray-700 mb-2 required-field">
                        Code Postal
                      </label>
                      <input 
                        type="text" 
                        v-model="formData.livraison.codePostal"
                        placeholder="Code postal"
                        class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                        required
                      >
                    </div>
                  </div>

                  <div>
                    <label class="block font-medium text-gray-700 mb-2 required-field">
                      Email / Courrier électronique
                    </label>
                    <input 
                      type="email" 
                      v-model="formData.livraison.email"
                      placeholder="Adresse email pour les notifications"
                      class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                      required
                    >
                  </div>
                </div>
              </div>

              <div v-if="formData.modeLivraison === 'Retrait'" class="p-4 bg-blue-50 rounded-lg">
                <p class="text-blue-700">
                  <i class='bx bx-info-circle mr-2'></i>
                  Vous serez notifié par email lorsque votre document sera disponible pour retrait.
                </p>
              </div>
            </div>
          </div>

          <!-- ÉTAPE 5: PAIEMENT -->
          <div v-show="currentStep === 5" class="step-content">
            <h3 class="text-xl font-semibold text-gray-800 mb-5 pb-3 border-b-2 border-[#f89b00] flex items-center gap-2">
              <i class='bx bxs-credit-card text-[#f89b00] text-2xl'></i>
              Paiement
            </h3>
            
            <div class="bg-gray-50 p-6 rounded-xl mb-6 border-l-4 border-[#f89b00]">
              <h4 class="text-lg font-semibold text-gray-700 mb-4">Récapitulatif des frais</h4>
              
              <div class="bg-white rounded-xl shadow-sm overflow-hidden">
                <div class="p-4 space-y-3">
                  <div class="flex justify-between py-2 border-b border-gray-100">
                    <span class="text-gray-600">Frais de Service</span>
                    <span class="font-medium">{{ formatPrice(formData.paiement.fraisService) }}</span>
                  </div>
                  <div class="flex justify-between py-2 border-b border-gray-100">
                    <span class="text-gray-600">Frais de Plateforme</span>
                    <span class="font-medium">{{ formatPrice(formData.paiement.fraisPlateforme) }}</span>
                  </div>
                  <div class="flex justify-between py-2 border-b border-gray-100">
                    <span class="text-gray-600">Frais de Livraison</span>
                    <span class="font-medium">{{ formatPrice(formData.paiement.fraisLivraison) }}</span>
                  </div>
                  <div class="flex justify-between py-2 font-bold text-lg">
                    <span>Total</span>
                    <span class="text-[#f89b00]">{{ formatPrice(totalPaiement) }}</span>
                  </div>
                </div>
              </div>

              <div class="mt-6">
                <label class="block font-medium text-gray-700 mb-3">Mode de paiement</label>
                <select 
                  v-model="formData.paiement.mode"
                  class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all"
                  required
                >
                  <option value="">Sélectionnez un mode de paiement</option>
                  <option value="carte">Carte bancaire</option>
                  <option value="mobile">Paiement mobile</option>
                  <option value="virement">Virement bancaire</option>
                </select>
              </div>

              <!-- Confirmation -->
              <div class="mt-6 pt-4 border-t border-gray-200">
                <div class="flex items-start gap-3">
                  <input 
                    type="checkbox" 
                    id="confirmation" 
                    v-model="formData.confirmation"
                    class="mt-1 w-4 h-4 text-[#f89b00]"
                  >
                  <label for="confirmation" class="text-gray-700 text-sm">
                    Je certifie que toutes les informations fournies sont exactes et complètes
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Navigation -->
        <div class="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
          <button 
            @click="prevStep"
            :disabled="currentStep === 1"
            class="px-6 py-3 bg-gray-500 text-white rounded-lg font-medium hover:bg-gray-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <i class='bx bx-arrow-back'></i> Précédent
          </button>
          
          <div class="text-gray-600 text-sm">
            Étape {{ currentStep }} sur {{ totalSteps }}
          </div>
          
          <button 
            @click="nextStep"
            class="px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all"
            :class="{
              'bg-[#f89b00] hover:bg-[#e68c00] text-white': currentStep < totalSteps,
              'bg-green-500 hover:bg-green-600 text-white': currentStep === totalSteps
            }"
          >
            <span>{{ currentStep === totalSteps ? 'Soumettre' : 'Suivant' }}</span>
            <i :class="currentStep === totalSteps ? 'bx bx-check-circle' : 'bx bx-arrow-forward'"></i>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BirthCertificateRequest',
  data() {
    return {
      currentStep: 1,
      totalSteps: 5,
      steps: [
        { icon: 'bx bxs-info-circle', label: 'Informations' },
        { icon: 'bx bxs-file-doc', label: 'Documents' },
        { icon: 'bx bxs-time', label: 'Rapidite' },
        { icon: 'bx bxs-truck', label: 'Livraison' },
        { icon: 'bx bxs-credit-card', label: 'Paiement' }
      ],
      formData: {
        enfant: {
          nomComplet: '',
          dateNaissance: '',
          heureNaissance: '',
          sexe: '',
          lieuNaissance: {
            hopital: '',
            adresse: '',
            ville: '',
            etat: '',
            codePostal: ''
          }
        },
        pere: {
          statut: '',
          nomComplet: '',
          dateNaissance: '',
          lieuNaissance: '',
          profession: '',
          adresse: {
            rue: '',
            ville: '',
            etat: '',
            codePostal: ''
          },
          telephone: '',
          email: ''
        },
        mere: {
          statut: '',
          nomComplet: '',
          dateNaissance: '',
          lieuNaissance: '',
          profession: '',
          adresse: {
            rue: '',
            ville: '',
            etat: '',
            codePostal: ''
          },
          telephone: '',
          email: ''
        },
        documents: {
          copieIntegrale: null,
          traduction: null,
          preuveNationalite: null,
          piecesIdentiteParents: null,
          carteConsulaire: null,
          recuPaiement: null
        },
        rapidite: 'normal',
        modeLivraison: 'Retrait',
        livraison: {
          adresse: '',
          ville: '',
          etat: '',
          codePostal: '',
          email: ''
        },
        paiement: {
          fraisService: 25000,
          fraisPlateforme: 5000,
          fraisLivraison: 3000,
          mode: ''
        },
        confirmation: false
      }
    }
  },
  computed: {
    totalPaiement() {
      return this.formData.paiement.fraisService + 
             this.formData.paiement.fraisPlateforme + 
             this.formData.paiement.fraisLivraison
    }
  },
  methods: {
    goToStep(step) {
      if (step <= this.currentStep) {
        this.currentStep = step
      }
    },
    
    prevStep() {
      if (this.currentStep > 1) {
        this.currentStep--
      }
    },
    
    nextStep() {
      if (this.validateStep(this.currentStep)) {
        if (this.currentStep < this.totalSteps) {
          this.currentStep++
        } else {
          this.submitForm()
        }
      }
    },
    
    handleFileUpload(event, field) {
      this.formData.documents[field] = event.target.files[0]
    },
    
    formatPrice(price) {
      return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'XOF',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }).format(price)
    },
    
    validateStep(step) {
      // Logique de validation simplifiée
      return true
    },
    
    submitForm() {
      if (this.formData.confirmation) {
        console.log('Formulaire soumis:', this.formData)
        alert('Demande soumise avec succès !')
        this.$router.push('/confirmation')
      } else {
        alert('Veuillez cocher la case de confirmation avant de soumettre.')
      }
    }
  }
}
</script>

<style scoped>
.required-field::after {
  content: " *";
  color: #dc2626;
}

.step-content {
  animation: fadeIn 0.5s ease;
}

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

input[type="file"]::file-selector-button {
  background-color: #f89b00;
  color: white;
  border: none;
  padding: 8px 16px;
  margin-right: 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

input[type="file"]::file-selector-button:hover {
  background-color: #e68c00;
}
</style>