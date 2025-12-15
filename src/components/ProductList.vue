<template>
  <div>
    <div v-if="isLoading">....Loading</div>
    <ul v-else class="product-list">
      <li v-for="product in products" :key="product.id" class="product-card">
        <div class="info">
          <strong>{{ product.name }}</strong>
          <span class="price">{{ product.price }} TL</span>
          <span class="stock" :class="{ critical: product.stock < 3 }">
            (Stok: {{ product.stock }})
          </span>
        </div>

        <button :disabled="product.stock === 0" @click="addToCart(product)" class="add-btn">
          {{ product.stock === 0 ? 'Tükendi' : 'Sepete Ekle' }}
        </button>
      </li>
    </ul>
  </div>
</template>

<script lang="ts" setup>
import { useShop } from '@/composables/useShop'
import { onMounted } from 'vue'

const { fetchAllProducts, isLoading, products, addToCart } = useShop()

onMounted(async () => {
  fetchAllProducts()
})
</script>

<style scoped>
.product-list {
  list-style: none;
  padding: 0;
}
.product-card {
  border: 1px solid #ddd;
  padding: 10px;
  margin-bottom: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-radius: 6px;
}
.info {
  display: flex;
  gap: 10px;
  align-items: center;
}
.price {
  color: #2ecc71;
  font-weight: bold;
}
.stock {
  font-size: 0.8rem;
  color: #666;
}
.stock.critical {
  color: red;
  font-weight: bold;
}
.add-btn {
  background: #3498db;
  color: white;
  border: none;
  padding: 5px 15px;
  cursor: pointer;
  border-radius: 4px;
}
.add-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}
</style>
