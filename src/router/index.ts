import { createRouter, createWebHistory } from 'vue-router'

// ================= AUTH =================
import Login from '@/views/Login.vue'

// ================= LAYOUT =================
import DefaultLayoutUserCI from '@/layouts/cotedivoire/utilisateur/DefaultLayoutUserCI.vue'
import DefaultLayoutOperatorCI from '@/layouts/cotedivoire/operateur/DefaultLayoutOperatorCI.vue'
import DefaultLayoutSuperviseurCI from '@/layouts/cotedivoire/superviseur/DefaultLayoutSuperviseurCI.vue'
import DefaultLayoutExpressCI from '@/layouts/cotedivoire/express/DefaultExpress.vue'

// ================= UTILISATEUR – CÔTE D’IVOIRE =================
import HomeCI from '@/views/cotedivoire/utilisateur/Home.vue'
import ServiceCI from '@/views/cotedivoire/utilisateur/Service.vue'
import DocumentsCivilsCI from '@/views/cotedivoire/utilisateur/DocumentsCivils.vue'
import CniCI from '@/views/cotedivoire/utilisateur/Cni.vue'
import NouvelleDemandeCI from '@/views/cotedivoire/utilisateur/NouvelleDemande.vue'
import FormulaireNaissanceCI from '@/views/cotedivoire/utilisateur/FormulaireNaissance.vue'
import VisaService from '@/views/cotedivoire/utilisateur/VisaService.vue'
import ConsulateCardsService from '@/views/cotedivoire/utilisateur/ConsulateCardsService.vue'
import PassportService from '@/views/cotedivoire/utilisateur/PassportService.vue'
import FormulaireMariage from '@/views/cotedivoire/utilisateur/FormulaireMariage.vue'
import FormulaireDeces from '@/views/cotedivoire/utilisateur/FormulaireDeces.vue'
import ProfilUser from '@/views/cotedivoire/utilisateur/Profil.vue'

// ================= OPÉRATEUR – CÔTE D’IVOIRE =================
import HomeOperatorCI from '@/views/cotedivoire/operateur/Home.vue'
import ListeCivil from '@/views/cotedivoire/operateur/ListeCivil.vue'
import Action from '@/views/cotedivoire/operateur/Action.vue'
import Profil from '@/views/cotedivoire/operateur/Profil.vue'

// ================= SUPERVISEUR – CÔTE D’IVOIRE =================
import HomeSuperviseurCI from '@/views/cotedivoire/superviseur/Home.vue'
import ProfilSuperviseurCI from '@/views/cotedivoire/superviseur/Profil.vue'
import Application from '@/views/cotedivoire/superviseur/Application.vue'

// ================= EXPRESS 54 – CÔTE D’IVOIRE =================
import HomeExpressCI from '@/views/cotedivoire/express/Home.vue'

const routes = [
  // ================= LOGIN =================
  {
    path: '/',
    name: 'login',
    component: Login
  },

  // ================= UTILISATEUR =================
  {
    path: '/cotedivoire/utilisateur',
    component: DefaultLayoutUserCI,
    children: [
      { path: '', name: 'ci-home', component: HomeCI },
      { path: 'service', name: 'ci-service', component: ServiceCI },
      { path: 'documents-civils', name: 'ci-documents-civils', component: DocumentsCivilsCI },
      { path: 'cni', name: 'ci-cni', component: CniCI },
      { path: 'nouvelle-demande', name: 'ci-nouvelle-demande', component: NouvelleDemandeCI },
      { path: 'formulaire-naissance', name: 'ci-formulaire-naissance', component: FormulaireNaissanceCI },
      { path: 'visa-service', name: 'ci-visa-service', component: VisaService },
      { path: 'consulate-cards-service', name: 'ci-consulate-cards-service', component: ConsulateCardsService },
      { path: 'passport-service', name: 'ci-passport-service', component: PassportService },
      { path: 'formulaire-mariage', name: 'ci-formulaire-mariage', component: FormulaireMariage },
      { path: 'formulaire-deces', name: 'ci-formulaire-deces', component: FormulaireDeces },
      { path: 'profil', name: 'ci-profil-user', component: ProfilUser }
    ]
  },

  // ================= OPÉRATEUR =================
  {
    path: '/cotedivoire/operateur',
    component: DefaultLayoutOperatorCI,
    children: [
      { path: '', name: 'ci-operator-home', component: HomeOperatorCI },
      { path: 'liste-civil', name: 'ci-liste-civil', component: ListeCivil },
      { path: 'action/:id', name: 'ci-action', component: Action },
      { path: 'profil', name: 'ci-profil', component: Profil }
    ]
  },

  // ================= SUPERVISEUR =================
  {
    path: '/cotedivoire/superviseur',
    component: DefaultLayoutSuperviseurCI,
    children: [
      { path: '', name: 'ci-superviseur-home', component: HomeSuperviseurCI },
      { path: 'profil', name: 'ci-superviseur-profil', component: ProfilSuperviseurCI },
      { path: 'application', name: 'ci-superviseur-application', component: Application }
    ]
  },

  // ================= EXPRESS 54 =================
  {
    path: '/cotedivoire/express',
    component: DefaultLayoutExpressCI,
    children: [
      { path: '', name: 'ci-express54-home', component: HomeExpressCI }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router