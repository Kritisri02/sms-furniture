'use client'
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import { supabase } from '@/lib/supabase'
import { useCartStore } from '@/store/cartStore'
import { useLang } from '@/lib/langContext'
import type { Product } from '@/types'
import { ShoppingCart, Phone, MessageCircle, ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ProductDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const { t, lang } = useLang()
  const addItem = useCartStore((s) => s.addItem)
  const [product, setProduct] = useState<Product | null>(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('products').select('*').eq('id', id).single()
      .then(({ data }) => { setProduct(data); setLoading(false) })
  }, [id])

  if (loading) return <div className="text-center py-20">{t('common.loading')}</div>
  if (!product) return <div className="text-center py-20">Product not found.</div>

  const name = lang === 'hi' ? product.name_hi : product.name_en
  const desc = lang === 'hi' ? product.description_hi : product.description_en
  const images = product.images?.length ? product.images : ['https://placehold.co/600x400/fef3c7/92400e?text=Furniture']

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <button onClick={() => router.back()} className="flex items-center gap-2 text-amber-800 hover:text-amber-600 mb-6">
        <ArrowLeft size={18} /> Back
      </button>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Images */}
        <div>
          <div className="relative h-80 rounded-2xl overflow-hidden mb-3 shadow">
            <Image src={images[selectedImage]} alt={name} fill className="object-cover" />
          </div>
          {images.length > 1 && (
            <div className="flex gap-2">
              {images.map((img, i) => (
                <button key={i} onClick={() => setSelectedImage(i)}
                  className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 ${selectedImage === i ? 'border-amber-700' : 'border-transparent'}`}>
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="text-amber-700 font-medium text-sm mb-1">{product.brand}</p>
          <h1 className="text-2xl font-bold text-gray-800 mb-3">{name}</h1>

          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl font-bold text-amber-800">₹{product.price.toLocaleString()}</span>
            {product.original_price && (
              <>
                <span className="text-gray-400 line-through text-lg">₹{product.original_price.toLocaleString()}</span>
                <span className="bg-red-100 text-red-600 text-sm px-2 py-0.5 rounded font-medium">
                  {Math.round(((product.original_price - product.price) / product.original_price) * 100)}% OFF
                </span>
              </>
            )}
          </div>

          {product.emi_available && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4 text-sm text-green-800">
              ✅ {t('products.emi')} — {t('checkout.emi_note')}
            </div>
          )}

          <div className="mb-4">
            <span className={`text-sm font-medium px-3 py-1 rounded-full ${product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
              {product.stock > 0 ? t('products.in_stock') : t('products.out_stock')}
            </span>
          </div>

          <div className="flex flex-col gap-3 mb-6">
            <button
              onClick={() => { addItem(product); toast.success('Added to cart!') }}
              disabled={product.stock === 0}
              className="flex items-center justify-center gap-2 bg-amber-800 hover:bg-amber-700 text-white py-3 rounded-xl font-semibold transition disabled:opacity-50">
              <ShoppingCart size={18} /> {t('products.add_cart')}
            </button>
            <button
              onClick={() => { addItem(product); router.push('/checkout') }}
              disabled={product.stock === 0}
              className="flex items-center justify-center gap-2 border-2 border-amber-800 text-amber-800 hover:bg-amber-50 py-3 rounded-xl font-semibold transition disabled:opacity-50">
              {t('products.buy_now')}
            </button>
          </div>

          <div className="flex gap-3">
            <a href="tel:9336720337" className="flex items-center gap-2 text-sm text-gray-600 hover:text-amber-800">
              <Phone size={16} /> Call for inquiry
            </a>
            <a href="https://wa.me/919336203168" target="_blank" className="flex items-center gap-2 text-sm text-gray-600 hover:text-green-600">
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>

          <div className="mt-6 border-t pt-4">
            <h3 className="font-semibold text-gray-800 mb-2">{t('products.description')}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
