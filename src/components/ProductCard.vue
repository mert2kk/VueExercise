<template>
  <div class="card">
    <div class="card-header">
      <h3>{{ product.name }}</h3>
      <span class="badge" :class="product.category">{{ product.category }}</span>
    </div>

    <div class="card-body">
      <p class="price">{{ product.price }} TL</p>
      <p v-if="product.stock < 3" class="critical-stock">Son {{ product.stock }} ürün!</p>
    </div>

    <div class="card-footer">
      <slot name="actions">
        <button :disabled="product.stock === 0" @click="emitAddToCart(product.id)" class="add-btn">
          {{ product.stock === 0 ? 'Tükendi' : 'Sepete Ekle' }}
        </button>
      </slot>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { Product } from '@/types/types'

const { product } = defineProps<{
  product: Product
}>()

const emit = defineEmits<{
  addToCart: [id: number]
}>()

const emitAddToCart = (productId: number) => {
  emit('addToCart', productId)
}
</script>

<style scoped>
.card {
  border: 1px solid #ddd;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
}
.badge {
  font-size: 0.8rem;
  padding: 2px 5px;
  background: #eee;
  border-radius: 4px;
}
.critical-stock {
  color: red;
  font-size: 0.8rem;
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
