<template>
  <div>
    <div v-if="isLoading">Yükleniyor...</div>

    <ul v-else class="product-grid">
      <li v-for="product in products" :key="product.id">
        <ProductCard :product="product" @add-to-cart="addToCart(product)" />
      </li>
    </ul>
  </div>
</template>

<script lang="ts" setup>
import { useShop } from '@/composables/useShop'
import { onMounted } from 'vue'
import ProductCard from './ProductCard.vue'

const { fetchAllProducts, isLoading, products, addToCart } = useShop()

onMounted(async () => {
  await fetchAllProducts()
})
</script>

<style scoped>
.product-grid {
  list-style: none;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}
</style>
