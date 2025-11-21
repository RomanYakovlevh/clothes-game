<template>
  <div class="swag-box">
    <span class="swag-text">Swag Score: {{ store.swagScore }}</span>
    <span class="swag-text"> | Total Cost: {{ store.totalCost }} €</span>
  </div>
</template>

<script setup lang="ts">
import { useStore } from '@/stores/useStore.js'
const store = useStore()
</script>

<style>
.swag-box {
  background: white;
  padding: 16px;
  border-radius: 8px;
  box-shadow: 0px 2px 6px rgba(0,0,0,0.1);
  display: inline-block;
  margin-bottom: 20px; /* optional space below */
}

.swag-text {
  font-size: 20px;
  font-weight: 700;
}
</style>
