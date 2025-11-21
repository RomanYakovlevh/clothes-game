<template>
  <div class="cart">
    <h2 class="cart-title">Rules</h2>

    <div class="cart-item">
      <span><b class="bolder-text">🎨 Match colors!</b> One or three primary colors is alright for an outfit, but two colors gives the best score.</span>
    </div>
    <div class="cart-item">
      <span><b class="bolder-text">😎 Match style!</b> The more items in your outfit belong to the same style - the more points for swag score you get.</span>
    </div>
    <div class="cart-item">
      <span><b class="bolder-text">🧠 More doesn't mean better!</b> Having just 7 clothing pieces gives the best score.</span>
    </div>
  </div>
</template>

<script setup lang="ts">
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

.bolder-text {
  font-weight: bold;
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
