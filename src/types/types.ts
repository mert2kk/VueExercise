export interface Product {
  id: number
  name: string
  price: number
  category: 'electronics' | 'accessory' | 'monitor'
  stock: number
}

export interface Cart extends Product {
  quantity: number
}
