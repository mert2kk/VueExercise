import { checkStock, getProducts } from '@/api/shopService'
import type { Cart, Product } from '@/types/types'
import { computed, ref } from 'vue'

const products = ref<Product[]>([])
const cart = ref<Cart[]>([])
const isLoading = ref<boolean>(false)

export const useShop = () => {
  const cartTotal = computed(() => {
    return cart.value.reduce((total, item) => {
      return total + item.price * item.quantity
    }, 0)
  })

  const fetchAllProducts = async () => {
    try {
      isLoading.value = true
      const data = await getProducts()
      products.value = data
    } catch (error) {
      alert(error)
    } finally {
      isLoading.value = false
    }
  }

  const addToCart = async (product: Product) => {
    try {
      const inStock = await checkStock(product.id, 1)
      const inCart = cart.value.find((p) => p.id === product.id)
      if (inStock) {
        if (inCart) {
          inCart.quantity++
        } else if (!inCart) {
          cart.value.push({ ...product, quantity: 1 })
        }
      }
    } catch (error) {
      alert(error)
    }
  }

  return { products, isLoading, cartTotal, addToCart, fetchAllProducts, cart }
}
