<template>
  <div class="catalog-grid">
    <ItemCard
      v-for="item in store.items"
      :key="item.id"
      :item="item"
      @add="store.addToCart(item)"
    />
  </div>
</template>


<script setup lang="ts">
import { useStore } from '@/stores/useStore.js'
import ItemCard from './ItemCard.vue'


const store = useStore()
</script>


<style>
.catalog-grid {
  display: grid;
  grid-template-columns: repeat(3, 200px);  gap: 20px;
  align-items: start;
}
</style>