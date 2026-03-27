<template>
  <div class="min-h-screen relative flex items-center justify-center overflow-hidden p-4">

    <!-- Background image FULL + BLUR -->
    <div
      class="absolute inset-0 bg-cover bg-center scale-105 blur-sm"
      :style="{ backgroundImage: `url(${backgroundImage})` }"
    ></div>

    <!-- Overlay sombre neutre -->
    <div class="absolute inset-0 bg-black/40"></div>
    
    <!-- Effet gradient blanc à GAUCHE (nouvel élément ajouté) -->
    <div class="absolute inset-0 bg-linear-to-r from-white/50 via-transparent to-transparent pointer-events-none"></div>

    <!-- Login Card - DISPOSITION AMÉLIORÉE -->
    <div class="relative z-10 w-full max-w-sm">
      <div
        class="backdrop-blur-2xl bg-white/25 border border-white/40 rounded-2xl shadow-2xl p-4"
        style="font-family: 'Futura', 'Trebuchet MS', sans-serif;"
      >

        <!-- Logo - RAPPROCHÉ -->
        <div class="text-center">
          <img
            :src="logoImage"
            alt="ONECH Logo"
            class="w-32 mx-auto mb-2 drop-shadow-xl"
          >
        </div>

        <!-- Form -->
        <form @submit.prevent="handleLogin" class="space-y-3.5">

          <!-- Email -->
          <div>
            <label class="block text-xs font-medium text-white mb-1">
              Adresse email
            </label>
            <div class="relative">
              <i class="bx bx-user absolute left-3 top-1/2 -translate-y-1/2 text-blue-300 text-lg"></i>
              <input
                type="email"
                v-model="email"
                placeholder="utilisateur@institution.gouv"
                required
                class="w-full pl-9 pr-3 py-2.5 rounded-xl text-sm
                       bg-white/20 text-gray-600 placeholder-white/80
                       border border-white/30
                       focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent
                       transition-all duration-300"
                style="font-family: 'Futura', 'Trebuchet MS', sans-serif;"
              >
            </div>
          </div>

          <!-- Password -->
          <div>
            <label class="block text-xs font-medium text-white mb-1">
              Mot de passe
            </label>
            <div class="relative">
              <i class="bx bx-lock-alt absolute left-3 top-1/2 -translate-y-1/2 text-orange-300 text-lg"></i>
              <input
                :type="showPassword ? 'text' : 'password'"
                v-model="password"
                placeholder="••••••••••"
                required
                class="w-full pl-9 pr-9 py-2.5 rounded-xl text-sm
                       bg-white/20 text-white placeholder-white/80
                       border border-white/30
                       focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent
                       transition-all duration-300"
                style="font-family: 'Futura', 'Trebuchet MS', sans-serif;"
              >
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors"
              >
                <i :class="showPassword ? 'bx bx-hide' : 'bx bx-show'" class="text-lg"></i>
              </button>
            </div>
          </div>

          <!-- Forgot Password & Remember Me -->
          <div class="flex items-center justify-between text-xs">
            <label class="flex items-center gap-1.5 text-white/80">
              <input 
                type="checkbox" 
                v-model="rememberMe"
                class="w-3.5 h-3.5 rounded border-white/30 bg-white/20 text-blue-600 focus:ring-blue-500 focus:ring-offset-0"
              >
              <span>Se souvenir de moi</span>
            </label>
            <a
              href="#"
              @click.prevent="forgotPassword"
              class="text-white/80 hover:text-white underline-offset-2 hover:underline"
            >
              Mot de passe oublié&nbsp;?
            </a>
          </div>

          <!-- Login Button - MAINTENANT UN ROUTERLINK -->
          <RouterLink
            to="/cotedivoire/express"
            class="w-full py-2.5 rounded-xl text-base
                   bg-linear-to-r from-blue-600 to-blue-800
                   text-white font-bold tracking-wide
                   hover:from-blue-700 hover:to-blue-900
                   transform hover:scale-[1.02] active:scale-[0.98]
                   transition-all duration-300 shadow-xl
                   relative overflow-hidden group
                   flex items-center justify-center"
            style="font-family: 'Futura', 'Trebuchet MS', sans-serif;"
          >
            <span class="relative z-10">Se connecter</span>
            <span class="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>
          </RouterLink>
        </form>

        <!-- Register Section -->
        <div class="mt-4 pt-3.5 border-t border-white/20">
          <div class="text-center">
            <p class="text-white/80 mb-2 text-xs">
              Vous n'avez pas encore de compte&nbsp;?
            </p>
            <button
              @click="register"
              class="w-full py-2 rounded-xl text-sm
                     bg-white/10 hover:bg-white/20
                     border-2 border-white/30 hover:border-white/50
                     text-white font-semibold
                     transform hover:scale-[1.02] active:scale-[0.98]
                     transition-all duration-300
                     backdrop-blur-sm group relative overflow-hidden"
              style="font-family: 'Futura', 'Trebuchet MS', sans-serif;"
            >
              <span class="relative z-10 flex items-center justify-center gap-1.5">
                <i class="bx bx-user-plus text-lg"></i>
                Créer un compte
              </span>
              <span class="absolute inset-0 bg-white/10 transform -translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
            </button>
            <p class="mt-2 text-[10px] text-white/50">
              En créant un compte, vous acceptez nos 
              <a href="#" @click.prevent="showTerms" class="text-white/70 hover:text-white underline underline-offset-2">conditions d'utilisation</a>
            </p>
          </div>
        </div>

        <!-- Messages -->
        <div
          v-if="errorMessage"
          class="mt-3.5 p-2.5 rounded-xl bg-red-600/30 text-red-100 text-center text-sm border border-red-400/40 backdrop-blur-sm animate-shake"
        >
          <i class="bx bx-error-circle mr-1.5 text-base align-middle"></i>
          {{ errorMessage }}
        </div>

        <div
          v-if="successMessage"
          class="mt-3.5 p-2.5 rounded-xl bg-green-600/30 text-green-100 text-center text-sm border border-green-400/40 backdrop-blur-sm"
        >
          <i class="bx bx-check-circle mr-1.5 text-base align-middle"></i>
          {{ successMessage }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import logoImage from '@/assets/images/logoexpress54.png'
import backgroundImage from '@/assets/images/photobg.jpg'

export default {
  name: 'LoginView',
  data() {
    return {
      email: '',
      password: '',
      showPassword: false,
      rememberMe: false,
      isLoading: false,
      errorMessage: '',
      successMessage: '',
      logoImage,
      backgroundImage
    }
  },
  methods: {
    handleLogin() {
      // Cette méthode peut être supprimée ou conservée pour la logique
      // Le bouton utilise maintenant RouterLink directement
    },

    forgotPassword() {
      console.log('Mot de passe oublié pour:', this.email || 'email non fourni')
      this.successMessage = 'Un email de récupération vous a été envoyé'
    },

    register() {
      console.log('Redirection vers inscription')
      this.successMessage = 'Redirection vers la page d\'inscription...'
      setTimeout(() => {
        // this.$router.push('/register')
      }, 1000)
    },

    socialLogin(provider) {
      console.log(`Connexion avec ${provider}`)
      this.successMessage = `Connexion avec ${provider} en cours...`
    },

    showTerms() {
      console.log('Affichage des conditions')
    },

    validateEmail(email) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return re.test(email)
    }
  }
}
</script>

<style scoped>
/* Style global pour Futura */
* {
  font-family: 'Futura', 'Trebuchet MS', sans-serif;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
  20%, 40%, 60%, 80% { transform: translateX(4px); }
}

.animate-shake {
  animation: shake 0.5s ease;
}

input:-webkit-autofill,
input:-webkit-autofill:hover,
input:-webkit-autofill:focus {
  -webkit-text-fill-color: white;
  -webkit-box-shadow: 0 0 0px 1000px rgba(255, 255, 255, 0.2) inset;
  transition: background-color 5000s ease-in-out 0s;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

input[type="checkbox"] {
  accent-color: #3b82f6;
}
</style>