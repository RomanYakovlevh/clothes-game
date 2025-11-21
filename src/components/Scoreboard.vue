<template>
  <div class="scoreboard">
    <h2 class="scoreboard-title">Purchase History</h2>

    <table class="scoreboard-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Swag Score</th>
          <th>Total Cost (€)</th>
          <th>Swag per €</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(entry, index) in store.scoreboard" :key="index">
          <td>{{ index + 1 }}</td>
          <td>{{ entry.swag_score }}</td>
          <td>{{ entry.total_cost }}</td>
          <td>{{ Math.round(100 * entry.swag_score / entry.total_cost) / 100}}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { useStore } from '@/stores/useStore.js'
const store = useStore()
</script>

<style>
.scoreboard {
  background: white;
  padding: 16px;
  border-radius: 8px;
  box-shadow: 0px 2px 6px rgba(0, 0, 0, 0.1);
  margin-top: 20px;
}

.scoreboard-title {
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 12px;
}

.scoreboard-table {
  width: 100%;
  border-collapse: collapse;
}

.scoreboard-table th,
.scoreboard-table td {
  border: 1px solid #ccc;
  padding: 8px;
  text-align: center;
}

.scoreboard-table th {
  background: #f4f4f4;
  font-weight: bold;
}

.scoreboard-table tr:nth-child(even) {
  background: #fafafa;
}
</style>
