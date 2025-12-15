<template>
  <div class="app-container">
    <header class="navbar">
      <div class="logo">MyTechStore</div>
      <nav>
        <RouterLink to="/">Ana Sayfa</RouterLink>
        <RouterLink to="/cart" class="cart-link">
          Sepetim
          <span v-if="cart.length > 0" class="badge">{{ totalProducts }}</span>
        </RouterLink>
      </nav>
    </header>

    <main class="content">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { useShop } from '@/composables/useShop'
import { computed } from 'vue'
import { RouterLink, RouterView } from 'vue-router'

const { cart } = useShop()
const totalProducts = computed(() => {
  return cart.value.reduce((total, product) => {
    return (total = total + product.quantity)
  }, 0)
})
</script>

<style>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #2c3e50;
  color: white;
}
.logo {
  font-size: 1.5rem;
  font-weight: bold;
}
nav a {
  color: white;
  text-decoration: none;
  margin-left: 20px;
  font-weight: 500;
}
nav a.router-link-active {
  color: #3498db;
  border-bottom: 2px solid #3498db;
}

.cart-link {
  position: relative;
}
.badge {
  position: absolute;
  top: -8px;
  right: -12px;
  background: red;
  color: white;
  border-radius: 50%;
  padding: 2px 6px;
  font-size: 0.7rem;
}
</style>
