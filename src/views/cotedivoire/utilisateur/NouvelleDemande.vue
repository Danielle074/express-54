<template>
  <div class="min-h-screen bg-linear-to-br from-gray-50 via-orange-50 to-amber-50">
    <!-- MAIN CONTENT -->
    <main class="p-4 md:p-6 lg:p-8 relative">
      
      <!-- Éléments décoratifs de fond -->
      <div class="fixed inset-0 overflow-hidden pointer-events-none">
        <div class="absolute -top-40 -right-40 w-80 h-80 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <!-- Bouton Retour -->
      <div class="max-w-7xl mx-auto mb-6">
        <router-link 
          to="/cotedivoire/utilisateur/cni" 
          class="inline-flex items-center gap-2 px-5 py-2.5 bg-white/80 backdrop-blur-sm text-[#f89b00] font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-x-2 group border border-white/50"
        >
          <i class='bx bx-arrow-back text-xl group-hover:-translate-x-1 transition-transform'></i>
          <span>Retour aux sous-services</span>
        </router-link>
      </div>

      <!-- Container principal du formulaire -->
      <div class="max-w-7xl mx-auto bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-8 lg:p-10 border border-white/50">
        
        <!-- En-tête du formulaire -->
        <div class="text-center mb-10 pb-6 border-b-2 border-[#f89b00]">
          <h1 class="text-3xl md:text-4xl lg:text-3xl font-black text-transparent bg-clip-text bg-linear-to-r from-[#f89b00] via-[#ffad33] to-[#f89b00] animate-gradient-x mb-3">
            Demande de Carte Nationale d'Identité
          </h1>
          <p class="text-gray-600 text-lg">Remplissez toutes les étapes pour obtenir votre nouvelle carte d'identité nationale</p>
        </div>

        <!-- Navigation par étapes -->
        <div class="relative mb-12">
          <!-- Ligne de progression -->
          <div class="absolute top-8 left-0 w-full h-1 bg-gray-200 rounded-full"></div>
          <div 
            class="absolute top-8 left-0 h-1 bg-linear-to-r from-[#f89b00] to-[#ffad33] rounded-full transition-all duration-500"
            :style="{ width: `${(currentStep / totalSteps) * 100}%` }"
          ></div>

          <!-- Cercles des étapes -->
          <div class="relative flex justify-between">
            <div 
              v-for="(step, index) in steps" 
              :key="index"
              class="flex flex-col items-center cursor-pointer group"
              :class="{ 'pointer-events-none': index + 1 > currentStep }"
              @click="goToStep(index + 1)"
            >
              <div 
                class="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold mb-2 transition-all duration-300 border-4 border-white shadow-lg"
                :class="{
                  'bg-[#f89b00] text-white scale-110': index + 1 === currentStep,
                  'bg-green-500 text-white': index + 1 < currentStep,
                  'bg-gray-200 text-gray-500 group-hover:bg-gray-300': index + 1 > currentStep
                }"
              >
                <i :class="[step.icon, 'text-2xl']"></i>
              </div>
              <span class="text-xs md:text-sm font-medium text-center max-w-20" 
                :class="{
                  'text-[#f89b00]': index + 1 === currentStep,
                  'text-green-600': index + 1 < currentStep,
                  'text-gray-500': index + 1 > currentStep
                }">
                {{ step.label }}
              </span>
            </div>
          </div>
        </div>

        <!-- Contenu des étapes -->
        <div class="mt-8">
          <!-- ÉTAPE 1: INFORMATIONS (avec photo) -->
          <div v-show="currentStep === 1" class="step-content animate-fadeIn">
            <h3 class="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b-2 border-[#f89b00] flex items-center gap-3">
              <i class='bx bx-user text-3xl text-[#f89b00]'></i>
              Informations personnelles
            </h3>
            
            <div class="space-y-6">
              <!-- Photo d'identité (intégrée dans Informations) -->
              <div class="bg-linear-to-br from-gray-50 to-white p-6 rounded-2xl border-l-4 border-[#f89b00] shadow-md">
                <h4 class="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
                  <i class='bx bx-camera text-[#f89b00]'></i>
                  Photo d'identité
                </h4>
                
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div class="md:col-span-1">
                    <div class="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center bg-gray-50">
                      <div v-if="!formData.files.photo" class="py-6">
                        <i class='bx bx-image-add text-5xl text-gray-400'></i>
                        <p class="text-sm text-gray-500 mt-2">Aucune photo sélectionnée</p>
                      </div>
                      <div v-else class="py-2">
                        <i class='bx bx-check-circle text-4xl text-green-500'></i>
                        <p class="text-sm text-gray-700 mt-1 font-medium">{{ formData.files.photo.name }}</p>
                      </div>
                    </div>
                  </div>
                  <div class="md:col-span-2">
                    <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                      Photo d'identité (format passeport)
                    </label>
                    <input 
                      type="file" 
                      @change="handleFileUpload($event, 'photo')"
                      accept=".jpg,.jpeg,.png"
                      class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-orange-50 file:text-[#f89b00] hover:file:bg-orange-100"
                      required
                    >
                    <div class="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <p class="text-xs text-blue-700">
                        <i class='bx bx-info-circle inline mr-1'></i>
                        Format 35x45 mm, fond blanc uni, visage bien visible, yeux ouverts, expression neutre.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Données personnelles -->
              <div class="bg-linear-to-br from-gray-50 to-white p-6 rounded-2xl border-l-4 border-[#f89b00] shadow-md">
                <h4 class="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
                  <i class='bx bx-detail text-[#f89b00]'></i>
                  Données personnelles
                </h4>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                      Prénoms
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.step1.prenoms"
                      class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                      required
                    >
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                      Nom de famille
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.step1.nom"
                      class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                      required
                    >
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                      Sexe
                    </label>
                    <select 
                      v-model="formData.step1.sexe"
                      @change="updateFemmeMarieeStatus"
                      class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                      required
                    >
                      <option value="">Sélectionnez...</option>
                      <option value="M">Masculin</option>
                      <option value="F">Féminin</option>
                    </select>
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                      Date de naissance
                    </label>
                    <input 
                      type="date" 
                      v-model="formData.step1.dateNaissance"
                      class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                      required
                    >
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                      Lieu de naissance
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.step1.lieuNaissance"
                      class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                      required
                    >
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                      Nationalité
                    </label>
                    <select 
                      v-model="formData.step1.nationalite"
                      class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                      required
                    >
                      <option value="">Sélectionnez...</option>
                      <option value="ivoirienne">Ivoirienne</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                      Situation matrimoniale
                    </label>
                    <select 
                      v-model="formData.step1.situationMatrimoniale"
                      @change="updateFemmeMarieeStatus"
                      class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                      required
                    >
                      <option value="">Sélectionnez...</option>
                      <option value="celibataire">Célibataire</option>
                      <option value="marie">Marié(e)</option>
                      <option value="divorce">Divorcé(e)</option>
                      <option value="veuf">Veuf(ve)</option>
                    </select>
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                      Profession
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.step1.profession"
                      class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                      required
                    >
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                      Nom du père
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.step1.nomPere"
                      class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                      required
                    >
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                      Prénoms du père
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.step1.prenomsPere"
                      class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                      required
                    >
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                      Nom de jeune fille de la mère
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.step1.nomJeuneFilleMere"
                      class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                      required
                    >
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                      Prénoms de la mère
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.step1.prenomsMere"
                      class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                      required
                    >
                  </div>
                  
                  <div class="md:col-span-2">
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      N° NNI (si connu)
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.step1.nni"
                      class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                    >
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- ÉTAPE 2: DOCUMENTS -->
          <div v-show="currentStep === 2" class="step-content animate-fadeIn">
            <h3 class="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b-2 border-[#f89b00] flex items-center gap-3">
              <i class='bx bx-file text-3xl text-[#f89b00]'></i>
              Documents
            </h3>
            
            <div class="space-y-6">
              <!-- Questions pour déterminer la situation -->
              <div class="bg-linear-to-br from-gray-50 to-white p-6 rounded-2xl border-l-4 border-[#f89b00] shadow-md">
                <h4 class="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
                  <i class='bx bx-help-circle text-[#f89b00]'></i>
                  Sélectionnez votre situation
                </h4>
                
                <!-- Question 1: Lieu de naissance -->
                <div class="mb-6 p-4 border-2 border-gray-200 rounded-xl hover:border-[#f89b00] transition-colors">
                  <label class="block text-sm font-medium text-gray-700 mb-3 required-field">
                    Où êtes-vous né(e) ?
                  </label>
                  <div class="space-y-2">
                    <label class="flex items-center gap-3 p-3 rounded-lg hover:bg-orange-50 cursor-pointer">
                      <input 
                        type="radio" 
                        v-model="formData.step2.lieuNaissance" 
                        value="cote-ivoire"
                        class="w-4 h-4 text-[#f89b00] focus:ring-[#f89b00]"
                        @change="updateDocuments"
                      >
                      <span>En Côte d'Ivoire</span>
                    </label>
                    <label class="flex items-center gap-3 p-3 rounded-lg hover:bg-orange-50 cursor-pointer">
                      <input 
                        type="radio" 
                        v-model="formData.step2.lieuNaissance" 
                        value="hors-cote-ivoire"
                        class="w-4 h-4 text-[#f89b00] focus:ring-[#f89b00]"
                        @change="updateDocuments"
                      >
                      <span>Hors de la Côte d'Ivoire</span>
                    </label>
                  </div>
                </div>
                
                <!-- Question 2: Statut de nationalité (si né hors Côte d'Ivoire) -->
                <div 
                  v-if="formData.step2.lieuNaissance === 'hors-cote-ivoire'" 
                  class="mb-6 p-4 border-2 border-gray-200 rounded-xl hover:border-[#f89b00] transition-colors animate-fadeIn"
                >
                  <label class="block text-sm font-medium text-gray-700 mb-3 required-field">
                    Quel est votre statut de nationalité ?
                  </label>
                  <div class="space-y-2">
                    <label class="flex items-center gap-3 p-3 rounded-lg hover:bg-orange-50 cursor-pointer">
                      <input 
                        type="radio" 
                        v-model="formData.step2.statutNationalite" 
                        value="ivoirienne"
                        class="w-4 h-4 text-[#f89b00] focus:ring-[#f89b00]"
                        @change="updateDocuments"
                      >
                      <span>Je suis de nationalité ivoirienne de naissance</span>
                    </label>
                    <label class="flex items-center gap-3 p-3 rounded-lg hover:bg-orange-50 cursor-pointer">
                      <input 
                        type="radio" 
                        v-model="formData.step2.statutNationalite" 
                        value="naturalisee"
                        class="w-4 h-4 text-[#f89b00] focus:ring-[#f89b00]"
                        @change="updateDocuments"
                      >
                      <span>Je suis naturalisé(e) ou j'ai acquis la nationalité ivoirienne</span>
                    </label>
                    <label class="flex items-center gap-3 p-3 rounded-lg hover:bg-orange-50 cursor-pointer">
                      <input 
                        type="radio" 
                        v-model="formData.step2.statutNationalite" 
                        value="mariage"
                        class="w-4 h-4 text-[#f89b00] focus:ring-[#f89b00]"
                        @change="updateDocuments"
                      >
                      <span>J'ai acquis la nationalité par mariage</span>
                    </label>
                  </div>
                </div>
                
                <!-- Question 3: Profession réglementée -->
                <div class="p-4 border-2 border-gray-200 rounded-xl hover:border-[#f89b00] transition-colors">
                  <label class="block text-sm font-medium text-gray-700 mb-3">
                    Exercez-vous une profession réglementée ?
                  </label>
                  <p class="text-xs text-gray-500 mb-3 italic">(Avocat, médecin, architecte, comptable, notaire, etc.)</p>
                  <div class="space-y-2">
                    <label class="flex items-center gap-3 p-3 rounded-lg hover:bg-orange-50 cursor-pointer">
                      <input 
                        type="radio" 
                        v-model="formData.step2.professionReglementee" 
                        value="oui"
                        class="w-4 h-4 text-[#f89b00] focus:ring-[#f89b00]"
                        @change="updateDocuments"
                      >
                      <span>Oui</span>
                    </label>
                    <label class="flex items-center gap-3 p-3 rounded-lg hover:bg-orange-50 cursor-pointer">
                      <input 
                        type="radio" 
                        v-model="formData.step2.professionReglementee" 
                        value="non"
                        class="w-4 h-4 text-[#f89b00] focus:ring-[#f89b00]"
                        @change="updateDocuments"
                      >
                      <span>Non</span>
                    </label>
                  </div>
                </div>
              </div>

              <!-- Section des documents requis -->
              <div 
                v-if="showDocumentsSection" 
                class="bg-linear-to-br from-gray-50 to-white p-6 rounded-2xl border-l-4 border-[#f89b00] shadow-md animate-fadeIn"
              >
                <h4 class="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
                  <i class='bx bx-list-ul text-[#f89b00]'></i>
                  {{ documentsTitle }}
                </h4>
                
                <!-- Documents communs -->
                <div class="mb-6">
                  <h5 class="font-medium text-gray-700 mb-3">Documents communs à tous les cas</h5>
                  <div class="bg-white rounded-xl p-4 border border-gray-200">
                    <div class="flex justify-between items-center">
                      <div>
                        <p class="font-medium">Reçu d'enrôlement</p>
                        <p class="text-sm text-gray-500">Document officiel d'enrôlement fourni par l'administration</p>
                      </div>
                      <span class="px-3 py-1 bg-red-100 text-red-600 text-xs font-semibold rounded-full">Requis</span>
                    </div>
                  </div>
                </div>
                
                <!-- Documents spécifiques -->
                <div v-if="documentsSpecifiques.length > 0" class="mb-6">
                  <h5 class="font-medium text-gray-700 mb-3">{{ documentsSpecifiquesTitle }}</h5>
                  <div class="space-y-3">
                    <div 
                      v-for="(doc, index) in documentsSpecifiques" 
                      :key="index"
                      class="bg-white rounded-xl p-4 border border-gray-200"
                    >
                      <div class="flex justify-between items-start">
                        <div>
                          <p class="font-medium">{{ doc.nom }}</p>
                          <p class="text-sm text-gray-500">{{ doc.details }}</p>
                        </div>
                        <span class="px-3 py-1 bg-red-100 text-red-600 text-xs font-semibold rounded-full">Requis</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <!-- Documents pour femme mariée -->
                <div v-if="formData.estFemmeMariee && documentsMariage.length > 0" class="mb-6">
                  <h5 class="font-medium text-gray-700 mb-3">Documents supplémentaires pour femme mariée</h5>
                  <div class="space-y-3">
                    <div 
                      v-for="(doc, index) in documentsMariage" 
                      :key="index"
                      class="bg-white rounded-xl p-4 border border-gray-200 border-l-4 border-l-purple-500"
                    >
                      <div class="flex justify-between items-start">
                        <div>
                          <p class="font-medium">{{ doc.nom }}</p>
                          <p class="text-sm text-gray-500">{{ doc.details }}</p>
                        </div>
                        <span class="px-3 py-1 bg-purple-100 text-purple-600 text-xs font-semibold rounded-full">Conditionnel</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <!-- Documents pour profession réglementée -->
                <div v-if="formData.step2.professionReglementee === 'oui'" class="mb-6">
                  <h5 class="font-medium text-gray-700 mb-3">Documents pour profession réglementée</h5>
                  <div class="bg-white rounded-xl p-4 border border-gray-200">
                    <div class="flex justify-between items-start">
                      <div>
                        <p class="font-medium">Attestation ou carte professionnelle</p>
                        <p class="text-sm text-gray-500">Document attestant de l'exercice d'une profession réglementée</p>
                      </div>
                      <span class="px-3 py-1 bg-red-100 text-red-600 text-xs font-semibold rounded-full">Obligatoire</span>
                    </div>
                  </div>
                </div>
                
                <!-- Section téléchargement -->
                <div class="mt-6">
                  <h5 class="font-medium text-gray-700 mb-4">Téléchargement des documents</h5>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                        {{ acteNaissanceLabel }}
                      </label>
                      <input 
                        type="file" 
                        @change="handleFileUpload($event, 'acteNaissance')"
                        accept=".pdf,.jpg,.jpeg,.png"
                        class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                      >
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        {{ certificatNationaliteLabel }}
                      </label>
                      <input 
                        type="file" 
                        @change="handleFileUpload($event, 'certificatNationalite')"
                        accept=".pdf,.jpg,.jpeg,.png"
                        class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                      >
                    </div>
                    
                    <!-- Champs spéciaux selon le cas -->
                    <div v-if="currentCas === 'c'" class="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                          Décret de naturalisation
                        </label>
                        <input 
                          type="file" 
                          @change="handleFileUpload($event, 'decretNaturalisation')"
                          accept=".pdf,.jpg,.jpeg,.png"
                          class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                        >
                      </div>
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                          Traduction certifiée
                        </label>
                        <input 
                          type="file" 
                          @change="handleFileUpload($event, 'traduction')"
                          accept=".pdf,.jpg,.jpeg,.png"
                          class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                        >
                      </div>
                    </div>
                    
                    <div v-if="currentCas === 'd'" class="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                          CNI du conjoint(e)
                        </label>
                        <input 
                          type="file" 
                          @change="handleFileUpload($event, 'cniConjoint')"
                          accept=".pdf,.jpg,.jpeg,.png"
                          class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                        >
                      </div>
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                          Acte de mariage
                        </label>
                        <input 
                          type="file" 
                          @change="handleFileUpload($event, 'acteMariage')"
                          accept=".pdf,.jpg,.jpeg,.png"
                          class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                        >
                      </div>
                    </div>
                    
                    <!-- Documents pour femme mariée -->
                    <div v-if="formData.estFemmeMariee && !currentCasD" class="md:col-span-2">
                      <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                        Document de mariage
                      </label>
                      <input 
                        type="file" 
                        @change="handleFileUpload($event, 'documentMariage')"
                        accept=".pdf,.jpg,.jpeg,.png"
                        class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                      >
                    </div>
                    
                    <div v-if="formData.estFemmeMariee && currentCasD" class="md:col-span-2">
                      <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                        Document DACP
                      </label>
                      <input 
                        type="file" 
                        @change="handleFileUpload($event, 'dacp')"
                        accept=".pdf,.jpg,.jpeg,.png"
                        class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                      >
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        CNI d'un parent (optionnel)
                      </label>
                      <input 
                        type="file" 
                        @change="handleFileUpload($event, 'cniParent')"
                        accept=".pdf,.jpg,.jpeg,.png"
                        class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                      >
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Justificatif de domicile
                      </label>
                      <input 
                        type="file" 
                        @change="handleFileUpload($event, 'justificatifDomicile')"
                        accept=".pdf,.jpg,.jpeg,.png"
                        class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                      >
                    </div>
                    
                    <div class="md:col-span-2">
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Ancienne CNI (si renouvellement)
                      </label>
                      <input 
                        type="file" 
                        @change="handleFileUpload($event, 'ancienneCNI')"
                        accept=".pdf,.jpg,.jpeg,.png"
                        class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                      >
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- ÉTAPE 3: RAPIDITE -->
          <div v-show="currentStep === 3" class="step-content animate-fadeIn">
            <h3 class="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b-2 border-[#f89b00] flex items-center gap-3">
              <i class='bx bx-time text-3xl text-[#f89b00]'></i>
              Rapidité
            </h3>
            
            <div class="space-y-6">
              <div class="bg-linear-to-br from-gray-50 to-white p-6 rounded-2xl border-l-4 border-[#f89b00] shadow-md">
                <h4 class="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
                  <i class='bx bx-speedometer text-[#f89b00]'></i>
                  Choisissez la rapidité de traitement
                </h4>
                
                <div class="space-y-4">
                  <label class="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-[#f89b00] hover:bg-orange-50 cursor-pointer transition-all">
                    <input 
                      type="radio" 
                      v-model="formData.rapidite" 
                      value="normal"
                      class="w-5 h-5 text-[#f89b00] focus:ring-[#f89b00]"
                    >
                    <div class="flex-1">
                      <div class="flex justify-between items-center">
                        <span class="font-medium text-gray-800">Normal</span>
                        <span class="text-sm font-semibold text-gray-600">Inclus</span>
                      </div>
                      <p class="text-sm text-gray-500">Délai standard de traitement : 15-20 jours ouvrables</p>
                    </div>
                  </label>
                  
                  <label class="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-[#f89b00] hover:bg-orange-50 cursor-pointer transition-all">
                    <input 
                      type="radio" 
                      v-model="formData.rapidite" 
                      value="express"
                      class="w-5 h-5 text-[#f89b00] focus:ring-[#f89b00]"
                    >
                    <div class="flex-1">
                      <div class="flex justify-between items-center">
                        <span class="font-medium text-gray-800">Express</span>
                        <span class="text-sm font-semibold text-[#f89b00]">+ 5 000 FCFA</span>
                      </div>
                      <p class="text-sm text-gray-500">Délai accéléré : 5-7 jours ouvrables</p>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <!-- ÉTAPE 4: LIVRAISON -->
          <div v-show="currentStep === 4" class="step-content animate-fadeIn">
            <h3 class="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b-2 border-[#f89b00] flex items-center gap-3">
              <i class='bx bx-map text-3xl text-[#f89b00]'></i>
              Livraison
            </h3>
            
            <div class="space-y-6">
              <!-- Mode de livraison -->
              <div class="bg-linear-to-br from-gray-50 to-white p-6 rounded-2xl border-l-4 border-[#f89b00] shadow-md">
                <h4 class="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
                  <i class='bx bx-package text-[#f89b00]'></i>
                  Mode de livraison
                </h4>
                
                <div class="space-y-4">
                  <label class="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-[#f89b00] hover:bg-orange-50 cursor-pointer transition-all">
                    <input 
                      type="radio" 
                      v-model="formData.modeLivraison" 
                      value="retrait"
                      class="w-5 h-5 text-[#f89b00] focus:ring-[#f89b00]"
                    >
                    <div class="flex-1">
                      <span class="font-medium text-gray-800">Retrait en agence</span>
                      <p class="text-sm text-gray-500">Gratuit - Récupérez votre CNI dans l'agence ONECI de votre choix</p>
                    </div>
                  </label>
                  
                  <label class="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-[#f89b00] hover:bg-orange-50 cursor-pointer transition-all">
                    <input 
                      type="radio" 
                      v-model="formData.modeLivraison" 
                      value="domicile"
                      class="w-5 h-5 text-[#f89b00] focus:ring-[#f89b00]"
                    >
                    <div class="flex-1">
                      <div class="flex justify-between items-center">
                        <span class="font-medium text-gray-800">Livraison à domicile</span>
                        <span class="text-sm font-semibold text-[#f89b00]">+ 3 000 FCFA</span>
                      </div>
                      <p class="text-sm text-gray-500">Votre CNI est livrée à l'adresse indiquée</p>
                    </div>
                  </label>
                </div>
              </div>

              <!-- Adresse de livraison (si livraison choisie) -->
              <div v-if="formData.modeLivraison === 'domicile'" class="bg-linear-to-br from-gray-50 to-white p-6 rounded-2xl border-l-4 border-[#f89b00] shadow-md animate-fadeIn">
                <h4 class="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
                  <i class='bx bx-home text-[#f89b00]'></i>
                  Adresse de livraison
                </h4>
                
                <div class="grid grid-cols-1 gap-6">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                      Adresse complète
                    </label>
                    <textarea 
                      v-model="formData.livraison.adresse"
                      rows="2"
                      class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                      required
                    ></textarea>
                  </div>
                  
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                        Ville
                      </label>
                      <input 
                        type="text" 
                        v-model="formData.livraison.ville"
                        class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                        required
                      >
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                        Commune
                      </label>
                      <input 
                        type="text" 
                        v-model="formData.livraison.commune"
                        class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                        required
                      >
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                        Code postal
                      </label>
                      <input 
                        type="text" 
                        v-model="formData.livraison.codePostal"
                        class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                        required
                      >
                    </div>
                  </div>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                        Email
                      </label>
                      <input 
                        type="email" 
                        v-model="formData.livraison.email"
                        class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                        required
                      >
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2 required-field">
                        Contact
                      </label>
                      <input 
                        type="tel" 
                        v-model="formData.livraison.contact"
                        class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f89b00] focus:ring-2 focus:ring-[#f89b00]/20 transition-all duration-300"
                        required
                      >
                    </div>
                  </div>
                </div>
              </div>

              <!-- Message pour retrait -->
              <div v-if="formData.modeLivraison === 'retrait'" class="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <p class="text-blue-700 text-sm flex items-start gap-2">
                  <i class='bx bx-info-circle text-lg'></i>
                  <span>Vous serez notifié par email lorsque votre CNI sera disponible. Vous pourrez la retirer dans l'agence ONECI que vous avez choisie.</span>
                </p>
              </div>
            </div>
          </div>

          <!-- ÉTAPE 5: PAIEMENT -->
          <div v-show="currentStep === 5" class="step-content animate-fadeIn">
            <h3 class="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b-2 border-[#f89b00] flex items-center gap-3">
              <i class='bx bx-credit-card text-3xl text-[#f89b00]'></i>
              Paiement
            </h3>
            
            <div class="space-y-6">
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <!-- Récapitulatif des frais -->
                <div class="bg-linear-to-br from-gray-50 to-white p-6 rounded-2xl border-l-4 border-[#f89b00] shadow-md">
                  <h4 class="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    <i class='bx bx-receipt text-[#f89b00]'></i>
                    Récapitulatif des frais
                  </h4>
                  
                  <div class="space-y-3">
                    <div class="flex justify-between py-2 border-b border-gray-200">
                      <span class="text-gray-600">Frais de Service</span>
                      <span class="font-medium">{{ formatPrice(5000) }}</span>
                    </div>
                    <div class="flex justify-between py-2 border-b border-gray-200">
                      <span class="text-gray-600">Frais de Plateforme</span>
                      <span class="font-medium">{{ formatPrice(2000) }}</span>
                    </div>
                    <div class="flex justify-between py-2 border-b border-gray-200">
                      <span class="text-gray-600">Frais de Livraison</span>
                      <span class="font-medium">{{ formatPrice(fraisLivraison) }}</span>
                    </div>
                    <div v-if="formData.rapidite === 'express'" class="flex justify-between py-2 border-b border-gray-200">
                      <span class="text-gray-600">Frais Express</span>
                      <span class="font-medium">{{ formatPrice(5000) }}</span>
                    </div>
                    <div class="flex justify-between py-3 bg-orange-50 rounded-lg px-3 mt-4">
                      <span class="font-bold text-gray-800">Total</span>
                      <span class="font-bold text-2xl text-[#f89b00]">{{ formatPrice(totalPaiement) }}</span>
                    </div>
                  </div>
                  
                  <div class="mt-4 p-4 bg-yellow-50 rounded-xl border border-yellow-200">
                    <p class="text-sm text-yellow-700 flex items-start gap-2">
                      <i class='bx bx-info-circle text-xl shrink-0'></i>
                      <span>Les frais de prise d'empreintes (5 000 FCFA) sont à régler sur place au centre.</span>
                    </p>
                  </div>
                </div>
                
                <!-- Moyen de paiement -->
                <div class="bg-linear-to-br from-gray-50 to-white p-6 rounded-2xl border-l-4 border-[#f89b00] shadow-md">
                  <h4 class="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    <i class='bx bx-credit-card-front text-[#f89b00]'></i>
                    Moyen de paiement
                  </h4>
                  
                  <div class="space-y-4">
                    <label class="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl hover:border-[#f89b00] hover:bg-orange-50 cursor-pointer transition-all">
                      <input 
                        type="radio" 
                        v-model="formData.paiement.mode" 
                        value="carte"
                        class="w-4 h-4 text-[#f89b00] focus:ring-[#f89b00]"
                      >
                      <i class='bx bx-credit-card text-2xl text-gray-600'></i>
                      <span class="font-medium">Carte bancaire</span>
                    </label>
                    
                    <label class="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl hover:border-[#f89b00] hover:bg-orange-50 cursor-pointer transition-all">
                      <input 
                        type="radio" 
                        v-model="formData.paiement.mode" 
                        value="mobile"
                        class="w-4 h-4 text-[#f89b00] focus:ring-[#f89b00]"
                      >
                      <i class='bx bx-phone text-2xl text-gray-600'></i>
                      <span class="font-medium">Paiement mobile</span>
                    </label>
                    
                    <label class="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl hover:border-[#f89b00] hover:bg-orange-50 cursor-pointer transition-all">
                      <input 
                        type="radio" 
                        v-model="formData.paiement.mode" 
                        value="virement"
                        class="w-4 h-4 text-[#f89b00] focus:ring-[#f89b00]"
                      >
                      <i class='bx bx-bank text-2xl text-gray-600'></i>
                      <span class="font-medium">Virement bancaire</span>
                    </label>
                    
                    <!-- Bouton de paiement -->
                    <button 
                      @click="simulatePayment"
                      :disabled="!formData.paiement.mode || paiementEffectue"
                      class="w-full mt-6 px-6 py-4 bg-linear-to-r from-green-500 to-green-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                    >
                      <i class='bx bx-lock-alt'></i>
                      <span>{{ paiementEffectue ? 'Paiement effectué' : `Payer ${formatPrice(totalPaiement)}` }}</span>
                    </button>
                  </div>
                </div>
              </div>
              
              <!-- Section de confirmation -->
              <div 
                v-if="paiementEffectue" 
                class="bg-linear-to-br from-green-50 to-white p-6 rounded-2xl border-l-4 border-green-500 shadow-md animate-fadeIn"
              >
                <h4 class="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
                  <i class='bx bx-check-circle text-green-500'></i>
                  Confirmation
                </h4>
                
                <div class="space-y-6">
                  <div class="p-4 bg-blue-50 rounded-xl border border-blue-200">
                    <h5 class="font-medium text-blue-800 mb-3 flex items-center gap-2">
                      <i class='bx bx-info-circle'></i>
                      Informations importantes
                    </h5>
                    <ul class="text-sm text-blue-700 space-y-2 list-disc pl-5">
                      <li>Vous avez reçu un numéro de suivi par email</li>
                      <li>Vous devrez vous présenter au centre choisi pour la prise d'empreintes digitales</li>
                      <li>Présentez-vous avec les originaux de tous les documents téléchargés</li>
                      <li>Temps de traitement estimé: <strong>15 à 20 jours ouvrables</strong></li>
                    </ul>
                  </div>
                  
                  <div class="space-y-4">
                    <label class="flex items-center gap-3 p-4 bg-white rounded-xl border-2 border-gray-200">
                      <input 
                        type="checkbox" 
                        v-model="formData.confirmation"
                        class="w-5 h-5 text-[#f89b00] rounded focus:ring-[#f89b00]"
                      >
                      <span class="text-sm text-gray-700">
                        Je certifie que les informations fournies sont exactes et complètes
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Navigation -->
        <div class="flex justify-between items-center mt-12 pt-6 border-t border-gray-200">
          <button 
            @click="prevStep"
            :disabled="currentStep === 1"
            class="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <i class='bx bx-arrow-back'></i>
            Précédent
          </button>
          
          <div class="text-sm text-gray-500">
            Étape {{ currentStep }} sur {{ totalSteps }}
          </div>
          
          <button 
            @click="nextStep"
            class="px-6 py-3 bg-linear-to-r from-[#f89b00] to-[#ffad33] hover:from-[#e68c00] hover:to-[#f89b00] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
            :class="{ 'bg-linear-to-r from-green-500 to-green-600': currentStep === totalSteps && paiementEffectue && formData.confirmation }"
          >
            <span>{{ nextButtonText }}</span>
            <i class='bx bx-right-arrow-alt'></i>
          </button>
        </div>
      </div>
    </main>

    <!-- Modal de confirmation -->
    <div 
      v-if="showConfirmationModal" 
      class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      @click="showConfirmationModal = false"
    >
      <div class="bg-white rounded-2xl max-w-sm w-full shadow-xl" @click.stop>
        <div class="bg-linear-to-r from-green-500 to-green-600 text-white p-5 rounded-t-2xl text-center">
          <i class='bx bx-check-circle text-4xl'></i>
          <h3 class="text-lg font-bold mt-1">Paiement confirmé</h3>
        </div>
        
        <div class="p-5 text-center">
          <i class='bx bx-check-circle text-5xl text-green-500 mb-2'></i>
          <h4 class="text-base font-bold text-gray-800 mb-2">Votre paiement a été traité avec succès !</h4>
          <p class="text-xs text-gray-600 mb-4">
            CNI - <strong>{{ formatPrice(totalPaiement) }}</strong>
          </p>
          
          <div class="bg-green-50 border border-green-500 rounded-lg p-2 mb-3">
            <p class="text-xs text-gray-600 mb-0.5">N° de suivi :</p>
            <p class="text-lg font-mono font-bold text-green-600">{{ trackingNumber }}</p>
          </div>
          
          <div class="bg-yellow-50 rounded-lg p-3 text-left border border-yellow-200 mb-4">
            <h5 class="font-medium text-yellow-800 text-xs mb-1 flex items-center gap-1">
              <i class='bx bx-error-circle text-sm'></i>
              Rappel :
            </h5>
            <ul class="text-xs text-yellow-700 space-y-0.5 list-disc pl-4">
              <li>Rendez-vous au centre pour empreintes</li>
              <li>Apportez vos documents originaux</li>
            </ul>
          </div>
          
          <button 
            @click="closeConfirmationModal"
            class="w-full px-4 py-2.5 bg-linear-to-r from-green-500 to-green-600 text-white font-medium text-sm rounded-lg shadow hover:shadow-md transition-all duration-300"
          >
            <i class='bx bx-check mr-1.5 text-sm'></i>
            Continuer
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CNIDemandeView',
  data() {
    return {
      currentStep: 1,
      totalSteps: 5,
      paiementEffectue: false,
      showConfirmationModal: false,
      trackingNumber: '',
      
      steps: [
        { icon: 'bx bx-user', label: 'Informations' },
        { icon: 'bx bx-file', label: 'Documents' },
        { icon: 'bx bx-time', label: 'Rapidité' },
        { icon: 'bx bx-map', label: 'Livraison' },
        { icon: 'bx bx-credit-card', label: 'Paiement' }
      ],
      
      formData: {
        step1: {
          prenoms: '',
          nom: '',
          sexe: '',
          dateNaissance: '',
          lieuNaissance: '',
          nationalite: '',
          situationMatrimoniale: '',
          profession: '',
          nomPere: '',
          prenomsPere: '',
          nomJeuneFilleMere: '',
          prenomsMere: '',
          nni: ''
        },
        step2: {
          lieuNaissance: null,
          statutNationalite: null,
          professionReglementee: 'non'
        },
        rapidite: 'normal',
        modeLivraison: 'retrait',
        livraison: {
          adresse: '',
          ville: '',
          commune: '',
          codePostal: '',
          email: '',
          contact: ''
        },
        paiement: {
          mode: ''
        },
        confirmation: false,
        estFemmeMariee: false,
        files: {}
      },
      
      documentsSpecifiques: [],
      documentsMariage: [],
      currentCas: '',
      currentCasD: false
    }
  },
  
  computed: {
    fraisLivraison() {
      return this.modeLivraison === 'domicile' ? 3000 : 0
    },
    
    totalPaiement() {
      let total = 5000 + 2000 + this.fraisLivraison
      if (this.formData.rapidite === 'express') {
        total += 5000
      }
      return total
    },
    
    showDocumentsSection() {
      if (this.formData.step2.lieuNaissance === 'cote-ivoire') return true
      if (this.formData.step2.lieuNaissance === 'hors-cote-ivoire' && this.formData.step2.statutNationalite) return true
      return false
    },
    
    documentsTitle() {
      if (this.formData.step2.lieuNaissance === 'cote-ivoire') {
        return 'Documents à fournir - Personne née en Côte d\'Ivoire'
      } else if (this.formData.step2.statutNationalite === 'ivoirienne') {
        return 'Documents à fournir - Personne née hors Côte d\'Ivoire'
      } else if (this.formData.step2.statutNationalite === 'naturalisee') {
        return 'Documents à fournir - Personne naturalisée'
      } else if (this.formData.step2.statutNationalite === 'mariage') {
        return 'Documents à fournir - Acquisition par mariage'
      }
      return 'Documents à fournir'
    },
    
    documentsSpecifiquesTitle() {
      if (this.formData.step2.lieuNaissance === 'cote-ivoire') {
        return 'Documents spécifiques'
      } else if (this.formData.step2.statutNationalite === 'ivoirienne') {
        return 'Documents spécifiques'
      } else if (this.formData.step2.statutNationalite === 'naturalisee') {
        return 'Documents spécifiques'
      } else if (this.formData.step2.statutNationalite === 'mariage') {
        return 'Documents spécifiques'
      }
      return 'Documents spécifiques'
    },
    
    acteNaissanceLabel() {
      if (this.formData.step2.lieuNaissance === 'cote-ivoire') {
        return 'Acte de naissance'
      } else {
        return 'Acte de naissance (avec traduction)'
      }
    },
    
    certificatNationaliteLabel() {
      return 'Certificat de nationalité'
    },
    
    nextButtonText() {
      if (this.currentStep === this.totalSteps) {
        if (this.paiementEffectue && this.formData.confirmation) {
          return 'Terminer'
        }
        return 'Suivant'
      }
      return 'Suivant'
    }
  },
  
  watch: {
    'formData.step2.lieuNaissance': 'updateDocuments',
    'formData.step2.statutNationalite': 'updateDocuments'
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
      if (this.currentStep < this.totalSteps) {
        this.currentStep++
      } else {
        if (this.paiementEffectue && this.formData.confirmation) {
          this.submitForm()
        } else {
          alert('Veuillez effectuer le paiement et cocher la case de confirmation.')
        }
      }
    },
    
    updateFemmeMarieeStatus() {
      this.formData.estFemmeMariee = 
        this.formData.step1.sexe === 'F' && 
        this.formData.step1.situationMatrimoniale === 'marie'
    },
    
    updateDocuments() {
      // Réinitialiser
      this.documentsSpecifiques = []
      this.documentsMariage = []
      
      // Déterminer le cas
      if (this.formData.step2.lieuNaissance === 'cote-ivoire') {
        this.currentCas = 'a'
        this.documentsSpecifiques = [
          {
            nom: "Copie intégrale/Extrait d'acte de naissance",
            details: "Portant la mention « en vue de l'établissement de la CNI »"
          },
          {
            nom: "Certificat de nationalité",
            details: "Datant de moins de deux (02) ans"
          }
        ]
      } 
      else if (this.formData.step2.statutNationalite === 'ivoirienne') {
        this.currentCas = 'b'
        this.documentsSpecifiques = [
          {
            nom: "Copie intégrale/Extrait d'acte de naissance",
            details: "Délivré par l'ambassade ou le Ministère des Affaires Etrangères"
          },
          {
            nom: "Certificat de nationalité",
            details: "Document officiel"
          }
        ]
      }
      else if (this.formData.step2.statutNationalite === 'naturalisee') {
        this.currentCas = 'c'
        this.documentsSpecifiques = [
          {
            nom: "Copie intégrale/Extrait d'acte de naissance",
            details: "Avec traduction certifiée si nécessaire"
          },
          {
            nom: "Copie du décret de naturalisation",
            details: "Document officiel de naturalisation"
          },
          {
            nom: "Certificat de nationalité",
            details: "Document officiel"
          }
        ]
      }
      else if (this.formData.step2.statutNationalite === 'mariage') {
        this.currentCas = 'd'
        this.currentCasD = true
        this.documentsSpecifiques = [
          {
            nom: "Copie intégrale/Extrait d'acte de naissance",
            details: "Avec traduction certifiée si nécessaire"
          },
          {
            nom: "Copie de la CNI du conjoint(e) ivoirien(ne)",
            details: "Carte nationale d'identité du conjoint"
          },
          {
            nom: "Certificat de nationalité",
            details: "Document officiel"
          }
        ]
      }
      
      // Documents pour femme mariée
      if (this.formData.estFemmeMariee) {
        if (this.currentCasD) {
          this.documentsMariage = [
            {
              nom: "Copie intégrale/Extrait d'acte de mariage",
              details: "Enregistré à l'état civil Ivoirien"
            },
            {
              nom: "Document DACP",
              details: "Lettre de non-opposition authentifiée"
            }
          ]
        } else {
          this.documentsMariage = [
            {
              nom: "Document de mariage",
              details: "Acte de mariage ou livret de famille"
            }
          ]
        }
      }
    },
    
    handleFileUpload(event, fieldName) {
      const file = event.target.files[0]
      if (file) {
        this.formData.files[fieldName] = file
      }
    },
    
    formatPrice(price) {
      return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'XOF',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }).format(price)
    },
    
    simulatePayment() {
      if (!this.formData.paiement.mode) {
        alert('Veuillez sélectionner un moyen de paiement.')
        return
      }
      
      this.trackingNumber = 'CNI-' + Math.random().toString(36).substring(2, 8).toUpperCase()
      this.showConfirmationModal = true
      this.paiementEffectue = true
    },
    
    closeConfirmationModal() {
      this.showConfirmationModal = false
    },
    
    submitForm() {
      alert(`Demande de Carte Nationale d'Identité soumise avec succès !\n\nVotre numéro de suivi : ${this.trackingNumber}`)
      this.$router.push('/cni')
    }
  }
}
</script>

<style scoped>
/* Animations personnalisées */
@keyframes blob {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -50px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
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
  0%, 100% { background-position: left center; }
  50% { background-position: right center; }
}

.animate-gradient-x {
  animation: gradient-x 3s ease infinite;
  background-size: 200% 200%;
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

.animate-fadeIn {
  animation: fadeIn 0.5s ease forwards;
}

.required-field::after {
  content: " *";
  color: #ef4444;
}

.step-content {
  min-height: 400px;
}

@media (max-width: 768px) {
  .step-circle {
    width: 40px;
    height: 40px;
    font-size: 1.2rem;
  }
}

input[type="file"] {
  cursor: pointer;
}

.hover\:scale-102:hover {
  transform: scale(1.02);
}
</style>