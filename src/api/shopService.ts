import type { Product } from '@/types/types'

const PRODUCTS: Product[] = [
  { id: 1, name: 'MacBook Pro M3', price: 75000, category: 'electronics', stock: 5 },
  { id: 2, name: 'Dell UltraSharp Monitor', price: 12000, category: 'monitor', stock: 2 }, // Stok az!
  { id: 3, name: 'Logitech MX Master 3', price: 3500, category: 'accessory', stock: 50 },
  { id: 4, name: 'Keychron K2 Keyboard', price: 4200, category: 'accessory', stock: 0 }, // Stok yok!
]

export const getProducts = (): Promise<Product[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...PRODUCTS])
    }, 1000)
  })
}

export const checkStock = (id: number, quantity: number) => {
  return new Promise((resolve, reject) => {
    const Product = PRODUCTS.find((p) => p.id === id)

    if (!Product) {
      reject(new Error('Ürün bulunamadı!'))
      return
    }

    if (Product.stock >= quantity) {
      resolve(true)
    } else {
      reject(new Error(`Stok yetersiz! Kalan: ${Product.stock}`))
    }
  })
}
