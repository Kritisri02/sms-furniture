'use client'
import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import ProductCard from '@/components/ui/ProductCard'
import { useLang } from '@/lib/langContext'
import type { Product } from '@/types'
import { SlidersHorizontal } from 'lucide-react'

const CATEGORIES = [
  { slug: 'all', en: 'All', hi: 'सभी' },
  { slug: 'bedroom', en: 'Bedroom', hi: 'बेडरूम' },
  { slug: 'living-room', en: 'Living Room', hi: 'लिविंग रूम' },
  { slug: 'dining', en: 'Dining', hi: 'डाइनिंग' },
  { slug: 'office', en: 'Office', hi: 'ऑफिस' },
  { slug: 'mattress', en: 'Mattress', hi: 'गद्दे' },
  { slug: 'modular', en: 'Modular', hi: 'मॉड्यूलर' },
]

const BRANDS = ['All', 'Sleepwell', 'Nilkamal', 'Supreme', 'Godrej', 'Triveni', 'Smartwood', 'Raggee']

function ProductsContent() {
  const { t, lang } = useLang()
  const searchParams = useSearchParams()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState(searchParams.get('category') || 'all')
  const [brand, setBrand] = useState(searchParams.get('brand') || 'All')
  const [sort, setSort] = useState('default')

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true)
      let query = supabase.from('products').select('*')
      if (category !== 'all') query = query.eq('category', category)
      if (brand !== 'All') query = query.eq('brand', brand)
      if (sort === 'price_low') query = query.order('price', { ascending: true })
      else if (sort === 'price_high') query = query.order('price', { ascending: false })
      else query = query.order('created_at', { ascending: false })
      const { data } = await query
      setProducts(data || [])
      setLoading(false)
    }
    fetchProducts()
  }, [category, brand, sort])

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">{t('products.title')}</h1>

      <div className="bg-white rounded-xl shadow-sm border border-amber-100 p-4 mb-8">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2 text-amber-800 font-medium">
            <SlidersHorizontal size={18} />
            <span>{t('products.filter')}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button key={cat.slug} onClick={() => setCategory(cat.slug)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition ${category === cat.slug ? 'bg-amber-800 text-white' : 'bg-amber-50 text-amber-800 hover:bg-amber-100'}`}>
                {lang === 'hi' ? cat.hi : cat.en}
              </button>
            ))}
          </div>
          <select value={brand} onChange={(e) => setBrand(e.target.value)}
            className="ml-auto border border-amber-200 rounded-lg px-3 py-1.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400">
            {BRANDS.map((b) => <option key={b}>{b}</option>)}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)}
            className="border border-amber-200 rounded-lg px-3 py-1.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400">
            <option value="default">{t('products.sort')}</option>
            <option value="price_low">{t('products.price_low')}</option>
            <option value="price_high">{t('products.price_high')}</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-gray-500">{t('common.loading')}</div>
      ) : products.length === 0 ? (
        <div className="text-center py-20 text-gray-500">No products found.</div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  )
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="text-center py-20">Loading...</div>}>
      <ProductsContent />
    </Suspense>
  )
}
