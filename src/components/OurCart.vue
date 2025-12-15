<template>
  <div>
    <div v-if="cart.length === 0">Sepetiniz Bos</div>
    <ul v-else>
      <li v-for="product in cart" :key="product.id">
        <div class="info">
          <strong>{{ product.name }}</strong>
          <span class="price">
            {{ product.price }} x {{ product.quantity }} =
            {{ product.price * product.quantity }} TL</span
          >
        </div>
      </li>
      {{
        cartTotal
      }}
    </ul>
  </div>
</template>

<script lang="ts" setup>
import { useShop } from '@/composables/useShop'
const { cart, cartTotal } = useShop()
</script>

<style></style>
