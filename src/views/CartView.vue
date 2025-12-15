<template>
  <div class="cart-page">
    <h2>Sepetim</h2>
    <OurCart />

    <div class="actions" v-if="cartTotal > 0">
      <button class="checkout-btn">Ödemeyi Tamamla ({{ cartTotal }} TL)</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import OurCart from '@/components/OurCart.vue'
import { useShop } from '@/composables/useShop'

const { cartTotal } = useShop()
</script>

<style scoped>
.checkout-btn {
  background-color: #27ae60;
  color: white;
  padding: 15px 30px;
  border: none;
  border-radius: 5px;
  font-size: 1.2rem;
  cursor: pointer;
  margin-top: 20px;
}
</style>
