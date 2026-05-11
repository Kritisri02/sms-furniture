export type Language = 'en' | 'hi'

export interface Product {
  id: string
  name_en: string
  name_hi: string
  description_en: string
  description_hi: string
  price: number
  original_price?: number
  category: string
  brand: string
  images: string[]
  stock: number
  emi_available: boolean
  featured: boolean
  created_at: string
}

export interface Category {
  id: string
  name_en: string
  name_hi: string
  slug: string
  image: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Order {
  id: string
  user_name: string
  user_email: string
  user_phone: string
  user_address: string
  items: CartItem[]
  total: number
  payment_id?: string
  payment_status: 'pending' | 'paid' | 'failed'
  order_status: 'placed' | 'processing' | 'delivered' | 'cancelled'
  emi_selected: boolean
  created_at: string
}

export interface Brand {
  name: string
  logo: string
}
