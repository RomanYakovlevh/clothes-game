<template>
  <div class="container">
    <h1>Clothing Store</h1>

    <SwagScore/>

    <div class="layout">
      <Scoreboard class="scoreboard"/>
      <CatalogView/>
      <div><Cart/><RulesCard class="rules-box"/></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import CatalogView from './components/CatalogView.vue'
import Cart from './components/CartView.vue'
import SwagScore from './components/SwagScore.vue'
import Scoreboard from './components/Scoreboard.vue'
import RulesCard from '@/components/RulesCard.vue'
</script>

<style>
.container {
  padding: 20px;
  margin: 0 auto;
}
.scoreboard {
  width: 260px; /* adjust as needed */
}
.rules-box {
  margin-top: 20px;

}
.layout {
  display: flex;
  gap: 20px;
  margin-top: 20px;
}
</style>
