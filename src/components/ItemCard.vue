<template>
  <div class="card">
    <img
      :src="item.image"
      alt="item.name"
      class="item-image"
    />
    <h2 class="item-title">{{ item.name }}</h2>
    <p class="item-meta">{{ item.styles.join(', ') }}</p>
    <p class="item-cost">{{ item.price }} €</p>
    <div v-if='store.cart.filter((value, index) => value.id === item.id).length === 0'>
      <p v-if='computeSwagScoreDelta(item)>=0' class="item-swag-score">+{{ computeSwagScoreDelta(item) }}</p>
      <p v-if='computeSwagScoreDelta(item)<0' class="item-swag-score-red">{{ computeSwagScoreDelta(item) }}</p>
      <button class="add-btn" @click="$emit('add', item)">Add to Cart</button>
    </div>
  </div>
</template>


<script setup lang="ts">
defineProps({ item: Object })
import { useStore, swagScoreF } from '@/stores/useStore.js'
const store = useStore()
function computeSwagScoreDelta(item) {
  const storeCart = addItemToCartTemprarily(item)
  return swagScoreF(storeCart) - store.swagScore
}

function addItemToCartTemprarily(item) {
  const storeCartCopy = new Array(...store.cart)
  storeCartCopy.push(item)
  //console.log(storeCartCopy)
  return storeCartCopy
}
</script>


<style>
.card {
  background: white;
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}


.item-image {
  width: 150px;
  height: 150px;
  object-fit: cover;
  border-radius: 6px;
  margin-bottom: 10px;
}


.item-title {
  font-weight: bold;
  margin-bottom: 6px;
}


.item-meta {
  font-size: 0.85rem;
  color: #666;
  margin-bottom: 12px;
}

.item-cost {
  font-size: 1.2rem;
  color: #005;
  margin-bottom: 3px;
}

.item-swag-score {
  font-size: 1.2rem;
  color: #0a0f;
  margin-bottom: 12px;
}

.item-swag-score-red {
  font-size: 1.2rem;
  color: #f00;
  margin-bottom: 12px;
}


.add-btn {
  background: #2d6cdf;
  color: white;
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  width: 100%;
}


.add-btn:hover {
  background: #1f4dad;
}
</style>