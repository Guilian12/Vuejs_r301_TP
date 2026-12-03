import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

import ShopService from '@/services/shop.service'

export const useShopStore = defineStore('shop', () => {

  const viruses = ref([])
  const selected = ref([])
  const shopUser = ref(null)

  async function shopLogin(data) {
    console.log('login');
    let response = await ShopService.shopLogin(data)
    if (response.error === 0) {
      shopUser.value = response.data
    }
    else {
      console.log(response.data)
    }
  }

  async function getAllViruses() {
    console.log('récupération des viruses');
    let response = await ShopService.getAllViruses()
    if (response.error === 0) {
      viruses.value = response.data
    }
    else {
      console.log(response.data)
    }
  }

  const panier = ref([])

  const totalPanier = computed(() =>
      panier.value.reduce((total, ligne) =>
          total + ligne.virus.price * ligne.quantite, 0)
  )

  function ajouterAuPanier(virus) {
    const ligne = panier.value.find(l => l.virus._id === virus._id)

    if (ligne) {
      if (ligne.quantite < virus.stock) ligne.quantite++
    } else if (virus.stock > 0) {
      panier.value.push({ virus, quantite: 1 })
    }
  }

  function retirerDuPanier(id) {
    const ligne = panier.value.find(l => l.virus._id === id)
    if (!ligne) return

    if (ligne.quantite > 1) {
      ligne.quantite--
    } else {
      panier.value = panier.value.filter(l => l.virus._id !== id)
    }
  }

  return {
    viruses, selected, shopUser, shopLogin, getAllViruses,
    panier, totalPanier, ajouterAuPanier, retirerDuPanier
  }
})
