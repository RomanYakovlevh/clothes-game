<template>
  <div class="cart">
    <h2 class="cart-title">Cart</h2>

    <div
      v-for="item in store.cart"
      :key="item.id"
      class="cart-item"
    >
      <span>{{ item.name }}</span>
      <button
        @click="store.removeFromCart(item)"
        class="remove-btn"
      >
        x
      </button>
    </div>

    <button
      class="complete-btn"
      @click="store.addScore()"
    >
      Check out!
    </button>
  </div>
</template>

<script setup lang="ts">
import { useStore } from '@/stores/useStore.js'
const store = useStore()
</script>

<style>
.cart {
  background: white;
  padding: 16px;
  border-radius: 8px;
  box-shadow: 0px 2px 6px rgba(0,0,0,0.1);
  height: fit-content;
  width: 250px; /* optional, helps structure layout */
}

.cart-title {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 12px;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  align-items: center;
}

.remove-btn {
  background: none;
  border: none;
  color: #c0392b;
  font-size: 16px;
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 4px;
}

.complete-btn {
  width: 100%;
  margin-top: 12px;
  padding: 10px;
  background: #2ecc71;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
}

.complete-btn:hover {
  background: #27ae60;
}


.remove-btn:hover {
  background: rgba(192, 57, 43, 0.1);
}
</style>
