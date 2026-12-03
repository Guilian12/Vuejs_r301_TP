<template>
  <NavBar :titles="titles" @menu-clicked="goTo($event)"></NavBar>
  <h1 class="bienvenue">Welcome to Wario World!</h1>
  <router-view></router-view>
</template>

<script setup>
/* ***************************
  IMPORTS
 *************************** */
import NavBar from "@/components/NavBar.vue";
import {onMounted, computed} from "vue";
import {useShopStore} from "@/stores/shop.js";
import { useRouter } from 'vue-router';


/* ***************************
  STATE
 *************************** */
const router = useRouter()
const shopStore = useShopStore()

const titles = computed(() => {
  const menu = [{ text: 'Shop Login', color: 'white'}]

  if (shopStore.shopUser) {
    menu.pop({ text: 'Shop Login', color: 'white' })
    menu.push(
        { text: 'Shop Logout', color: 'white'},
        { text: 'Acheter', color: 'cyan' },
        { text: 'Payer', color: 'green' },
        { text: 'Mes commandes', color: 'yellow' },
        { text: 'Liste des Virus', color: 'orange' },
        { text: 'Compte bancaire', color: 'grey' },
    )
  }
  return menu
})


/* ***************************
  FUNCTIONS
 *************************** */
function goTo(index) {
  if (index === 0) {
    router.push('/shop/login')
  }
  else if (index === 1) {
    router.push('/shop/purchase')
  }
  else if (index === 4) {
    router.push('/shop/items')
  }
  else if (index === 5) {
    router.push('/bank/account')
  }
}

/* ***************************
  HOOKS
 *************************** */
// Dès que l'appli est lancée, on va chercher la liste des virus pour la stocker dans le store
onMounted(() => {
  shopStore.getAllViruses()
})
</script>

<style scoped>
.bienvenue{
  text-align: center;
}
</style>
