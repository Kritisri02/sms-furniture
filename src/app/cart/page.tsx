'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useCartStore } from '@/store/cartStore'
import { useLang } from '@/lib/langContext'
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'

export default function CartPage() {
  const { items, removeItem, updateQuantity, total } = useCartStore()
  const { t, lang } = useLang()

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <ShoppingBag size={64} className="mx-auto text-amber-300 mb-4" />
        <h2 className="text-xl font-semibold text-gray-700 mb-4">{t('cart.empty')}</h2>
        <Link href="/products" className="bg-amber-800 text-white px-6 py-3 rounded-full font-semibold hover:bg-amber-700 transition">
          {t('cart.continue')}
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-800 mb-8">{t('cart.title')}</h1>

      <div className="flex flex-col gap-4 mb-8">
        {items.map(({ product, quantity }) => {
          const name = lang === 'hi' ? product.name_hi : product.name_en
          const image = product.images?.[0] || 'https://placehold.co/100x100/fef3c7/92400e?text=Item'
          return (
            <div key={product.id} className="bg-white rounded-xl shadow-sm border border-amber-100 p-4 flex gap-4 items-center">
              <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0">
                <Image src={image} alt={name} fill className="object-cover" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-amber-700 font-medium">{product.brand}</p>
                <h3 className="font-semibold text-gray-800 text-sm">{name}</h3>
                <p className="text-amber-800 font-bold mt-1">₹{product.price.toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => updateQuantity(product.id, quantity - 1)} className="w-7 h-7 rounded-full bg-amber-100 hover:bg-amber-200 flex items-center justify-center">
                  <Minus size={14} />
                </button>
                <span className="w-6 text-center font-semibold">{quantity}</span>
                <button onClick={() => updateQuantity(product.id, quantity + 1)} className="w-7 h-7 rounded-full bg-amber-100 hover:bg-amber-200 flex items-center justify-center">
                  <Plus size={14} />
                </button>
              </div>
              <p className="font-bold text-gray-800 w-24 text-right">₹{(product.price * quantity).toLocaleString()}</p>
              <button onClick={() => removeItem(product.id)} className="text-red-400 hover:text-red-600 ml-2">
                <Trash2 size={18} />
              </button>
            </div>
          )
        })}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-amber-100 p-6 max-w-sm ml-auto">
        <div className="flex justify-between text-lg font-bold text-gray-800 mb-4">
          <span>{t('cart.total')}</span>
          <span>₹{total().toLocaleString()}</span>
        </div>
        <Link href="/checkout" className="block w-full bg-amber-800 hover:bg-amber-700 text-white text-center py-3 rounded-xl font-semibold transition">
          {t('cart.checkout')}
        </Link>
        <Link href="/products" className="block w-full text-center text-amber-800 hover:text-amber-600 mt-3 text-sm">
          {t('cart.continue')}
        </Link>
      </div>
    </div>
  )
}
