<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 to-orange-50 p-4 lg:p-8">
    <div class="max-w-[1600px] mx-auto bg-white rounded-[30px] shadow-[0_20px_60px_-15px_rgba(255,152,0,0.3)] p-6 lg:p-8">
      
      <!-- Bouton de retour -->
      <div class="mb-6">
        <router-link to="/cotedivoire/operateur/liste-civil" 
                     class="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group">
          <i class="bx bx-arrow-back text-xl group-hover:-translate-x-1 transition-transform"></i>
          <span class="font-medium">Retour</span>
        </router-link>
      </div>
      
      <!-- Header Section -->
      <div class="bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl p-8 mb-8 border-l-8 border-orange-500">
        <div class="text-center">
          <h1 class="text-3xl lg:text-4xl font-black mb-3 text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600">
            <i class="bx bx-clipboard mr-2"></i>Formulaire de Transcription de Mariage
          </h1>
          <p class="text-gray-600">Remplissez le formulaire à gauche et cliquez sur "Vérifier" pour charger les données API</p>
        </div>
      </div>
      
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- ============================================= -->
        <!-- PARTIE GAUCHE : FORMULAIRE UTILISATEUR -->
        <!-- ============================================= -->
        <div class="space-y-6">
          <!-- En-tête formulaire -->
          <div class="bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl p-4 text-white">
            <h4 class="text-xl font-bold flex items-center gap-2">
              <i class="bx bx-pencil"></i>
              Formulaire à Remplir
            </h4>
            <p class="text-orange-100 text-sm mt-1">Saisissez les informations demandées</p>
          </div>
          
          <!-- Service Information -->
          <div class="bg-orange-50/50 rounded-xl p-6 border border-orange-200">
            <h3 class="text-xl font-bold text-orange-600 mb-4 flex items-center gap-2">
              <i class="bx bx-cog"></i>
              Informations du Service
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Prestations de service :</label>
                <select v-model="formData.serviceType" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200">
                  <option value="">Sélectionnez...</option>
                  <option value="Civil Documents">Civil Documents</option>
                  <option value="Legal Documents">Legal Documents</option>
                  <option value="Administrative Documents">Administrative Documents</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Plus de services :</label>
                <select v-model="formData.additionalService" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200">
                  <option value="">Sélectionnez...</option>
                  <option value="Marriage Transcript">Marriage Transcript</option>
                  <option value="Birth Certificate">Birth Certificate</option>
                  <option value="Death Certificate">Death Certificate</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Régime Matrimonial :</label>
                <select v-model="formData.maritalRegime" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200">
                  <option value="">Sélectionnez...</option>
                  <option value="Joint Goods">Joint Goods</option>
                  <option value="Separate Goods">Separate Goods</option>
                  <option value="Community Property">Community Property</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1">Rapidité :</label>
                <select v-model="formData.expeditionSpeed" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200">
                  <option value="Normal">Normal</option>
                  <option value="Expedite">Expedite</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1">Livraison :</label>
                <select v-model="formData.deliveryType" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200">
                  <option value="Pickup">Pickup</option>
                  <option value="Delivery">Delivery</option>
                </select>
              </div>
            </div>
          </div>
          
          <!-- Époux(se) 1 -->
          <div class="bg-orange-50/50 rounded-xl p-6 border border-orange-200">
            <h4 class="text-lg font-bold text-amber-700 mb-4 flex items-center gap-2">
              <i class="bx bx-user"></i>
              Époux(se) 1
            </h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Prénom(s) :</label>
                <input type="text" v-model="formData.spouse1.firstName" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: Abraham">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Nom :</label>
                <input type="text" v-model="formData.spouse1.lastName" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: Diabi">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Date de Naissance :</label>
                <input type="date" v-model="formData.spouse1.birthDate" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Pays de Naissance :</label>
                <select v-model="formData.spouse1.birthCountry" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500">
                  <option value="">Sélectionnez...</option>
                  <option value="CI">Côte d'Ivoire (CI)</option>
                  <option value="FR">France (FR)</option>
                  <option value="US">États-Unis (US)</option>
                  <option value="MR">Mauritanie (MR)</option>
                  <option value="SN">Sénégal (SN)</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">État/Région :</label>
                <input type="text" v-model="formData.spouse1.state" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: AB">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Profession :</label>
                <input type="text" v-model="formData.spouse1.profession" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: Business owner">
              </div>
              <div class="md:col-span-2">
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Adresse :</label>
                <input type="text" v-model="formData.spouse1.address" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: 01 BP v 240">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Ville :</label>
                <input type="text" v-model="formData.spouse1.city" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: Abidjan">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Code Postal :</label>
                <input type="text" v-model="formData.spouse1.zipCode" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: 01">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Téléphone :</label>
                <input type="tel" v-model="formData.spouse1.phone" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: 469-494-9389">
              </div>
              <div class="md:col-span-2">
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">E-mail :</label>
                <input type="email" v-model="formData.spouse1.email" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: abrah25@hotmail.com">
              </div>
            </div>
            
            <!-- Filiation Époux 1 -->
            <h5 class="text-md font-semibold text-gray-600 mt-4 mb-3 flex items-center gap-2">
              <i class="bx bx-group"></i>
              Filiation
            </h5>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Nom du Père :</label>
                <input type="text" v-model="formData.spouse1.fatherName" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: Karamokoba Diabi">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Nom de la Mère :</label>
                <input type="text" v-model="formData.spouse1.motherName" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: Binta Soumouny">
              </div>
            </div>
          </div>
          
          <!-- Époux(se) 2 -->
          <div class="bg-orange-50/50 rounded-xl p-6 border border-orange-200">
            <h4 class="text-lg font-bold text-amber-700 mb-4 flex items-center gap-2">
              <i class="bx bx-user"></i>
              Époux(se) 2
            </h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Prénom(s) :</label>
                <input type="text" v-model="formData.spouse2.firstName" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: Maimouna">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Nom :</label>
                <input type="text" v-model="formData.spouse2.lastName" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: Sow">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Date de Naissance :</label>
                <input type="date" v-model="formData.spouse2.birthDate" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Pays de Naissance :</label>
                <select v-model="formData.spouse2.birthCountry" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500">
                  <option value="">Sélectionnez...</option>
                  <option value="CI">Côte d'Ivoire (CI)</option>
                  <option value="FR">France (FR)</option>
                  <option value="US">États-Unis (US)</option>
                  <option value="MR">Mauritanie (MR)</option>
                  <option value="SN">Sénégal (SN)</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">État/Région :</label>
                <input type="text" v-model="formData.spouse2.state" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: 06">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Profession :</label>
                <input type="text" v-model="formData.spouse2.profession" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: Nurse">
              </div>
              <div class="md:col-span-2">
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Adresse :</label>
                <input type="text" v-model="formData.spouse2.address" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: 424">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Ville :</label>
                <input type="text" v-model="formData.spouse2.city" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: Rosso">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Code Postal :</label>
                <input type="text" v-model="formData.spouse2.zipCode" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: 320">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Téléphone :</label>
                <input type="tel" v-model="formData.spouse2.phone" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: 4695546744">
              </div>
              <div class="md:col-span-2">
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">E-mail :</label>
                <input type="email" v-model="formData.spouse2.email" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: mamaisow@yahoo.com">
              </div>
            </div>
            
            <!-- Filiation Époux 2 -->
            <h5 class="text-md font-semibold text-gray-600 mt-4 mb-3 flex items-center gap-2">
              <i class="bx bx-group"></i>
              Filiation
            </h5>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Nom du Père :</label>
                <input type="text" v-model="formData.spouse2.fatherName" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: Moustapha Sow">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Nom de la Mère :</label>
                <input type="text" v-model="formData.spouse2.motherName" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: Thille Sy">
              </div>
            </div>
          </div>
          
          <!-- Lieu de Mariage -->
          <div class="bg-orange-50/50 rounded-xl p-6 border border-orange-200">
            <h3 class="text-xl font-bold text-orange-600 mb-4 flex items-center gap-2">
              <i class="bx bx-map"></i>
              Lieu de Mariage
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="md:col-span-2">
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Adresse :</label>
                <input type="text" v-model="formData.marriage.address" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: 841 west Irving Boulevard">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Ville :</label>
                <input type="text" v-model="formData.marriage.city" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: Irving">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Pays :</label>
                <select v-model="formData.marriage.country" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500">
                  <option value="">Sélectionnez...</option>
                  <option value="US">États-Unis (US)</option>
                  <option value="FR">France (FR)</option>
                  <option value="CI">Côte d'Ivoire (CI)</option>
                  <option value="CA">Canada (CA)</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">État :</label>
                <input type="text" v-model="formData.marriage.state" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: TX">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Code Postal :</label>
                <input type="text" v-model="formData.marriage.zipCode" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: 75060">
              </div>
            </div>
          </div>
          
          <!-- Adresse de Livraison -->
          <div class="bg-orange-50/50 rounded-xl p-6 border border-orange-200">
            <h3 class="text-xl font-bold text-orange-600 mb-4 flex items-center gap-2">
              <i class="bx bx-package"></i>
              Adresse de Livraison
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="md:col-span-2">
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Adresse (rue) :</label>
                <input type="text" v-model="formData.delivery.address" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: 4202 28th st#1">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Ville :</label>
                <input type="text" v-model="formData.delivery.city" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: Mount Rainier">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Pays :</label>
                <select v-model="formData.delivery.country" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500">
                  <option value="">Sélectionnez...</option>
                  <option value="US">États-Unis (US)</option>
                  <option value="FR">France (FR)</option>
                  <option value="CI">Côte d'Ivoire (CI)</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">État :</label>
                <input type="text" v-model="formData.delivery.state" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: MD">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Code Postal :</label>
                <input type="text" v-model="formData.delivery.zipCode" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: 20712">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">E-mail de livraison :</label>
                <input type="email" v-model="formData.delivery.email" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: diabifamily360@gmail.com">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1 required-field">Téléphone de livraison :</label>
                <input type="tel" v-model="formData.delivery.phone" class="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-orange-500" placeholder="Ex: 469-554-6744">
              </div>
            </div>
          </div>
          
          <!-- Documents Section -->
          <div class="bg-orange-50/50 rounded-xl p-6 border border-orange-200">
            <h3 class="text-xl font-bold text-orange-600 mb-4 flex items-center gap-2">
              <i class="bx bx-folder"></i>
              Documents
            </h3>
            <div class="space-y-3">
              <div v-for="(doc, index) in documents" :key="index" class="flex items-center gap-3 p-2">
                <input type="checkbox" :id="'doc'+index" v-model="doc.checked" class="w-5 h-5 text-orange-500 rounded">
                <label :for="'doc'+index" class="text-sm text-gray-700">{{ doc.label }}</label>
              </div>
              
              <div class="mt-4">
                <label class="block text-sm font-semibold text-gray-700 mb-2">Téléchargement du reçu :</label>
                <input type="file" @change="handleFileUpload" accept=".pdf,.jpg,.png" class="w-full px-4 py-2 rounded-xl border-2 border-gray-200 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100">
                <p class="text-xs text-gray-500 mt-1">Formats acceptés : PDF, JPG, PNG</p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- ============================================= -->
        <!-- PARTIE DROITE : VÉRIFICATION DONNÉES API -->
        <!-- ============================================= -->
        <div class="space-y-6">
          <!-- En-tête vérification -->
          <div class="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl p-4 text-white">
            <h4 class="text-xl font-bold flex items-center gap-2">
              <i class="bx bx-data"></i>
              Vérification des Données
            </h4>
            <p class="text-blue-100 text-sm mt-1">Cliquez sur le bouton pour charger et comparer avec l'API</p>
          </div>
          
          <!-- Section de chargement (affichée par défaut) -->
          <div v-if="!apiDataLoaded && !loading" class="bg-orange-50 rounded-2xl p-8 text-center border-2 border-dashed border-orange-300">
            <div class="text-6xl text-orange-400 mb-4">
              <i class="bx bx-data"></i>
            </div>
            <h4 class="text-2xl font-bold text-orange-500 mb-3">Données API non chargées</h4>
            <p class="text-gray-600 mb-6">Cliquez sur le bouton ci-dessous pour charger les données depuis l'API et comparer avec le formulaire</p>
            
            <button @click="loadAndVerifyApiData" class="w-full px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <i class="bx bx-cloud-download mr-2"></i>
              Charger et Vérifier les Données API
            </button>
          </div>
          
          <!-- Section de chargement en cours -->
          <div v-if="loading" class="bg-orange-50 rounded-2xl p-8 text-center border-2 border-dashed border-orange-300">
            <div class="w-16 h-16 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin mx-auto mb-4"></div>
            <h4 class="text-2xl font-bold text-orange-500 mb-3">Chargement des données API...</h4>
            <p class="text-gray-600">Veuillez patienter pendant que nous récupérons les données</p>
          </div>
          
          <!-- Sections API (affichées après chargement) -->
          <div v-if="apiDataLoaded">
            <!-- Service Information API -->
            <div class="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
              <h3 class="text-xl font-bold text-blue-600 mb-4 flex items-center gap-2">
                <i class="bx bx-cog"></i>
                Informations du Service (API)
              </h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Prestations de service :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.serviceType, formData.serviceType)">
                    {{ apiData.serviceType }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Plus de services :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.additionalService, formData.additionalService)">
                    {{ apiData.additionalService }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Régime Matrimonial :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.maritalRegime, formData.maritalRegime)">
                    {{ apiData.maritalRegime }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Rapidité :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.expeditionSpeed, formData.expeditionSpeed)">
                    {{ apiData.expeditionSpeed }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Livraison :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.deliveryType, formData.deliveryType)">
                    {{ apiData.deliveryType }}
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Époux(se) 1 API -->
            <div class="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
              <h4 class="text-lg font-bold text-blue-600 mb-4 flex items-center gap-2">
                <i class="bx bx-user"></i>
                Époux(se) 1 (API)
              </h4>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Prénom(s) :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse1.firstName, formData.spouse1.firstName)">
                    {{ apiData.spouse1.firstName }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Nom :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse1.lastName, formData.spouse1.lastName)">
                    {{ apiData.spouse1.lastName }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Date de Naissance :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse1.birthDate, formData.spouse1.birthDate)">
                    {{ apiData.spouse1.birthDate }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Pays de Naissance :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse1.birthCountry, formData.spouse1.birthCountry)">
                    {{ apiData.spouse1.birthCountry }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">État/Région :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse1.state, formData.spouse1.state)">
                    {{ apiData.spouse1.state }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Profession :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse1.profession, formData.spouse1.profession)">
                    {{ apiData.spouse1.profession }}
                  </div>
                </div>
                <div class="md:col-span-2">
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Adresse :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse1.address, formData.spouse1.address)">
                    {{ apiData.spouse1.address }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Ville :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse1.city, formData.spouse1.city)">
                    {{ apiData.spouse1.city }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Code Postal :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse1.zipCode, formData.spouse1.zipCode)">
                    {{ apiData.spouse1.zipCode }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Téléphone :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse1.phone, formData.spouse1.phone)">
                    {{ apiData.spouse1.phone }}
                  </div>
                </div>
                <div class="md:col-span-2">
                  <label class="block text-sm font-semibold text-gray-600 mb-1">E-mail :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse1.email, formData.spouse1.email)">
                    {{ apiData.spouse1.email }}
                  </div>
                </div>
              </div>
              
              <!-- Filiation Époux 1 API -->
              <h5 class="text-md font-semibold text-gray-600 mt-4 mb-3">Filiation (API)</h5>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Nom du Père :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse1.fatherName, formData.spouse1.fatherName)">
                    {{ apiData.spouse1.fatherName }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Nom de la Mère :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse1.motherName, formData.spouse1.motherName)">
                    {{ apiData.spouse1.motherName }}
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Époux(se) 2 API -->
            <div class="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
              <h4 class="text-lg font-bold text-blue-600 mb-4 flex items-center gap-2">
                <i class="bx bx-user"></i>
                Époux(se) 2 (API)
              </h4>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Prénom(s) :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse2.firstName, formData.spouse2.firstName)">
                    {{ apiData.spouse2.firstName }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Nom :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse2.lastName, formData.spouse2.lastName)">
                    {{ apiData.spouse2.lastName }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Date de Naissance :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse2.birthDate, formData.spouse2.birthDate)">
                    {{ apiData.spouse2.birthDate }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Pays de Naissance :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse2.birthCountry, formData.spouse2.birthCountry)">
                    {{ apiData.spouse2.birthCountry }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">État/Région :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse2.state, formData.spouse2.state)">
                    {{ apiData.spouse2.state }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Profession :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse2.profession, formData.spouse2.profession)">
                    {{ apiData.spouse2.profession }}
                  </div>
                </div>
                <div class="md:col-span-2">
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Adresse :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse2.address, formData.spouse2.address)">
                    {{ apiData.spouse2.address }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Ville :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse2.city, formData.spouse2.city)">
                    {{ apiData.spouse2.city }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Code Postal :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse2.zipCode, formData.spouse2.zipCode)">
                    {{ apiData.spouse2.zipCode }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Téléphone :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse2.phone, formData.spouse2.phone)">
                    {{ apiData.spouse2.phone }}
                  </div>
                </div>
                <div class="md:col-span-2">
                  <label class="block text-sm font-semibold text-gray-600 mb-1">E-mail :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse2.email, formData.spouse2.email)">
                    {{ apiData.spouse2.email }}
                  </div>
                </div>
              </div>
              
              <!-- Filiation Époux 2 API -->
              <h5 class="text-md font-semibold text-gray-600 mt-4 mb-3">Filiation (API)</h5>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Nom du Père :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse2.fatherName, formData.spouse2.fatherName)">
                    {{ apiData.spouse2.fatherName }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Nom de la Mère :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.spouse2.motherName, formData.spouse2.motherName)">
                    {{ apiData.spouse2.motherName }}
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Lieu de Mariage API -->
            <div class="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
              <h3 class="text-xl font-bold text-blue-600 mb-4 flex items-center gap-2">
                <i class="bx bx-map"></i>
                Lieu de Mariage (API)
              </h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="md:col-span-2">
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Adresse :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.marriage.address, formData.marriage.address)">
                    {{ apiData.marriage.address }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Ville :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.marriage.city, formData.marriage.city)">
                    {{ apiData.marriage.city }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Pays :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.marriage.country, formData.marriage.country)">
                    {{ apiData.marriage.country }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">État :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.marriage.state, formData.marriage.state)">
                    {{ apiData.marriage.state }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Code Postal :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.marriage.zipCode, formData.marriage.zipCode)">
                    {{ apiData.marriage.zipCode }}
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Adresse de Livraison API -->
            <div class="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
              <h3 class="text-xl font-bold text-blue-600 mb-4 flex items-center gap-2">
                <i class="bx bx-package"></i>
                Adresse de Livraison (API)
              </h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="md:col-span-2">
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Adresse (rue) :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.delivery.address, formData.delivery.address)">
                    {{ apiData.delivery.address }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Ville :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.delivery.city, formData.delivery.city)">
                    {{ apiData.delivery.city }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Pays :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.delivery.country, formData.delivery.country)">
                    {{ apiData.delivery.country }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">État :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.delivery.state, formData.delivery.state)">
                    {{ apiData.delivery.state }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Code Postal :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.delivery.zipCode, formData.delivery.zipCode)">
                    {{ apiData.delivery.zipCode }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">E-mail de livraison :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.delivery.email, formData.delivery.email)">
                    {{ apiData.delivery.email }}
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-600 mb-1">Téléphone de livraison :</label>
                  <div class="api-data-field" :class="getComparisonClass(apiData.delivery.phone, formData.delivery.phone)">
                    {{ apiData.delivery.phone }}
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Documents API -->
            <div class="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
              <h3 class="text-xl font-bold text-blue-600 mb-4 flex items-center gap-2">
                <i class="bx bx-folder"></i>
                Documents (API)
              </h3>
              <div class="api-data-field">
                {{ apiData.documents }}
              </div>
            </div>
            
            <!-- Boutons d'action -->
            <div class="flex flex-col sm:flex-row gap-4 mt-6">
              <button @click="approveForm" class="flex-1 px-6 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all hover:scale-105">
                <i class="bx bx-check-circle mr-2"></i>
                Approuver
              </button>
              <button @click="refuseForm" class="flex-1 px-6 py-4 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all hover:scale-105">
                <i class="bx bx-x-circle mr-2"></i>
                Refuser
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, reactive, onMounted } from 'vue'

export default {
  name: 'FormulaireMariage',
  
  setup() {
    const loading = ref(false)
    const apiDataLoaded = ref(false)
    
    // Données du formulaire avec valeurs par défaut comme dans le HTML original
    const formData = reactive({
      serviceType: 'Civil Documents',
      additionalService: 'Marriage Transcript',
      maritalRegime: 'Joint Goods',
      expeditionSpeed: 'Expedite',
      deliveryType: 'Delivery',
      
      spouse1: {
        firstName: 'Abraham',
        lastName: 'Diabi',
        birthDate: '1985-03-15',
        birthCountry: 'CI',
        state: 'AB',
        profession: 'Business owner',
        address: '01 BP v 240',
        city: 'Abidjan',
        zipCode: '01',
        phone: '469-494-9389',
        email: 'abrah25@hotmail.com',
        fatherName: 'Karamokoba Diabi',
        motherName: 'Binta Soumouny'
      },
      
      spouse2: {
        firstName: 'Maimouna',
        lastName: 'Sow',
        birthDate: '1988-07-22',
        birthCountry: 'MR',
        state: '06',
        profession: 'Nurse',
        address: '424',
        city: 'Rosso',
        zipCode: '320',
        phone: '4695546744',
        email: 'mamaisow@yahoo.com',
        fatherName: 'Moustapha Sow',
        motherName: 'Thille Sy'
      },
      
      marriage: {
        address: '841 west Irving Boulevard',
        city: 'Irving',
        country: 'US',
        state: 'TX',
        zipCode: '75060'
      },
      
      delivery: {
        address: '4202 28th st#1',
        city: 'Mount Rainier',
        country: 'US',
        state: 'MD',
        zipCode: '20712',
        email: 'diabifamily360@gmail.com',
        phone: '469-554-6744'
      }
    })
    
    // Liste des documents
    const documents = ref([
      { label: 'Photocopie du Certificat de Mariage américain + traduction française certifiée', checked: false },
      { label: 'Copie de la demande de Transcription du Certificat de Mariage', checked: false },
      { label: "Preuve de nationalité d'un conjoint (CNI ou Certificat de Nationalité)", checked: false },
      { label: 'Copie des Pièces d\'identité des conjoints (CNI, Passeport ou attestation)', checked: false },
      { label: 'Carte consulaire pour les résidents (si applicable)', checked: false }
    ])
    
    // Données API simulées (identiques aux valeurs du formulaire pour correspondre)
    const apiData = ref({
      serviceType: 'Civil Documents',
      additionalService: 'Marriage Transcript',
      maritalRegime: 'Joint Goods',
      expeditionSpeed: 'Expedite',
      deliveryType: 'Delivery',
      
      spouse1: {
        firstName: 'Abraham',
        lastName: 'Diabi',
        birthDate: '1985-03-15',
        birthCountry: 'CI',
        state: 'AB',
        profession: 'Business owner',
        address: '01 BP v 240',
        city: 'Abidjan',
        zipCode: '01',
        phone: '469-494-9389',
        email: 'abrah25@hotmail.com',
        fatherName: 'Karamokoba Diabi',
        motherName: 'Binta Soumouny'
      },
      
      spouse2: {
        firstName: 'Maimouna',
        lastName: 'Sow',
        birthDate: '1988-07-22',
        birthCountry: 'MR',
        state: '06',
        profession: 'Nurse',
        address: '424',
        city: 'Rosso',
        zipCode: '320',
        phone: '4695546744',
        email: 'mamaisow@yahoo.com',
        fatherName: 'Moustapha Sow',
        motherName: 'Thille Sy'
      },
      
      marriage: {
        address: '841 west Irving Boulevard',
        city: 'Irving',
        country: 'US',
        state: 'TX',
        zipCode: '75060'
      },
      
      delivery: {
        address: '4202 28th st#1',
        city: 'Mount Rainier',
        country: 'US',
        state: 'MD',
        zipCode: '20712',
        email: 'diabifamily360@gmail.com',
        phone: '469-554-6744'
      },
      
      documents: 'Certificat mariage, Transcription, Preuve nationalité, Pièces identité'
    })
    
    // Charger et vérifier les données API
    const loadAndVerifyApiData = () => {
      // Vérifier les champs obligatoires
      const requiredFields = document.querySelectorAll('.required-field')
      let isValid = true
      
      requiredFields.forEach(field => {
        const input = field.nextElementSibling
        if (input && input.tagName === 'INPUT' && !input.value) {
          input.classList.add('border-red-500', 'bg-red-50')
          isValid = false
        } else if (input && input.tagName === 'SELECT' && !input.value) {
          input.classList.add('border-red-500', 'bg-red-50')
          isValid = false
        }
      })
      
      if (!isValid) {
        alert('⚠️ Veuillez remplir tous les champs obligatoires avant de vérifier')
        return
      }
      
      loading.value = true
      
      // Simuler un délai de chargement API
      setTimeout(() => {
        loading.value = false
        apiDataLoaded.value = true
        alert('✅ Données API chargées avec succès !\n\nLes informations ont été comparées avec le formulaire.')
      }, 2000)
    }
    
    // Comparer les données
    const getComparisonClass = (apiValue, formValue) => {
      if (!apiValue || !formValue) return ''
      return apiValue.toString() === formValue.toString() 
        ? 'border-green-500 bg-green-50' 
        : 'border-orange-500 bg-orange-50'
    }
    
    // Approuver le formulaire
    const approveForm = () => {
      if (confirm('Êtes-vous sûr de vouloir approuver ce formulaire ?')) {
        alert('✅ Formulaire approuvé avec succès !\n\nLe dossier a été validé et transmis au traitement.')
      }
    }
    
    // Refuser le formulaire
    const refuseForm = () => {
      const reason = prompt('Veuillez indiquer la raison du refus :')
      
      if (reason) {
        if (confirm(`Refuser ce formulaire avec la raison : "${reason}" ?`)) {
          alert(`❌ Formulaire refusé.\n\nRaison : ${reason}\n\nLe demandeur sera notifié.`)
        }
      }
    }
    
    // Gérer l'upload de fichier
    const handleFileUpload = (event) => {
      const file = event.target.files[0]
      if (file) {
        console.log('Fichier sélectionné:', file.name)
      }
    }
    
    return {
      loading,
      apiDataLoaded,
      formData,
      documents,
      apiData,
      loadAndVerifyApiData,
      getComparisonClass,
      approveForm,
      refuseForm,
      handleFileUpload
    }
  }
}
</script>

<style scoped>


/* Animation */
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.animate-spin {
  animation: spin 1s linear infinite;
}
</style>