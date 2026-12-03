<template>
  <div>
    <h1>Acheter</h1>
    <h2>Ajouter un virus</h2>
    <ul>
      <li v-for="virus in shopStore.viruses" :key="virus._id">
        {{ virus.name }} — {{ virus.price }} — stock : {{ virus.stock }}
        <button :disabled="virus.stock === 0" @click="shopStore.ajouterAuPanier(virus)">
          Ajouter
        </button>
      </li>
    </ul>
    <button :disabled="selected.length === 0" @click="ajouterSelectionAuPanier">
      Ajouter la sélection au panier
    </button>

    <h2>Panier</h2>
    <p v-if="shopStore.panier.length === 0">Le panier est vide.</p>
    <ul>
      <li v-for="ligne in shopStore.panier" :key="ligne.virus._id">
        {{ ligne.virus.name }} : {{ ligne.quantite }}
        <button @click="shopStore.retirerDuPanier(ligne.virus._id)">−</button>
        <button :disabled="ligne.quantite >= ligne.virus.stock"
                @click="shopStore.ajouterAuPanier(ligne.virus)">+</button>
      </li>
    </ul>
    <p>Total : {{ shopStore.totalPanier }}</p>
  </div>
</template>

<script setup>
/* ***************************
  IMPORTS
 *************************** */
import {useShopStore} from "@/stores/shop.js";

/* ***************************
  STATE
 *************************** */
const shopStore = useShopStore()

import { storeToRefs } from 'pinia'

const { selected } = storeToRefs(shopStore)

function ajouterSelectionAuPanier() {
  selected.value.forEach(idx => {
    const virus = shopStore.viruses[idx]
    if (virus) shopStore.ajouterAuPanier(virus)
  })
}

</script>
