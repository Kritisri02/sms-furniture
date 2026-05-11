'use client'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { useLang } from '@/lib/langContext'
import type { Product } from '@/types'
import toast from 'react-hot-toast'

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem)
  const { t, lang } = useLang()

  const name = lang === 'hi' ? product.name_hi : product.name_en
  const image = product.images?.[0] || 'https://placehold.co/400x300/f5f0eb/92400e?text=Furniture'

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-md transition overflow-hidden group">
      <Link href={`/products/${product.id}`}>
        <div className="relative h-52 overflow-hidden">
          <Image src={image} alt={name} fill className="object-cover group-hover:scale-105 transition duration-300" />
          {product.emi_available && (
            <span className="absolute top-2 left-2 bg-green-600 text-white text-xs px-2 py-0.5 rounded">
              {t('products.emi')}
            </span>
          )}
          {product.original_price && (
            <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded">
              {Math.round(((product.original_price - product.price) / product.original_price) * 100)}% OFF
            </span>
          )}
        </div>
      </Link>
      <div className="p-4">
        <p className="text-xs text-amber-700 font-medium mb-1">{product.brand}</p>
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-gray-800 text-sm line-clamp-2 hover:text-amber-800">{name}</h3>
        </Link>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-amber-800 font-bold">₹{product.price.toLocaleString()}</span>
          {product.original_price && (
            <span className="text-gray-400 text-xs line-through">₹{product.original_price.toLocaleString()}</span>
          )}
        </div>
        <div className="flex gap-2 mt-3">
          <button
            onClick={() => { addItem(product); toast.success('Added to cart!') }}
            disabled={product.stock === 0}
            className="flex-1 flex items-center justify-center gap-1 bg-amber-800 hover:bg-amber-700 text-white text-sm py-2 rounded-lg transition disabled:opacity-50"
          >
            <ShoppingCart size={14} />
            {t('products.add_cart')}
          </button>
        </div>
      </div>
    </div>
  )
}
