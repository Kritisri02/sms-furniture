'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Product } from '@/types'
import { Plus, Pencil, Trash2, X, Save } from 'lucide-react'
import toast from 'react-hot-toast'
import Image from 'next/image'

const EMPTY: Partial<Product> = {
  name_en: '', name_hi: '', description_en: '', description_hi: '',
  price: 0, original_price: undefined, category: 'bedroom', brand: 'Sleepwell',
  images: [], stock: 1, emi_available: false, featured: false,
}

const CATEGORIES = ['bedroom', 'living-room', 'dining', 'office', 'mattress', 'modular']
const BRANDS = ['Sleepwell', 'Nilkamal', 'Supreme', 'Godrej', 'Triveni', 'Smartwood', 'Raggee']

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Partial<Product>>(EMPTY)
  const [isEdit, setIsEdit] = useState(false)
  const [uploading, setUploading] = useState(false)

  const fetchProducts = async () => {
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false })
    setProducts(data || [])
    setLoading(false)
  }

  useEffect(() => { fetchProducts() }, [])

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files?.length) return
    setUploading(true)
    const urls: string[] = []
    for (const file of Array.from(files)) {
      const path = `products/${Date.now()}-${file.name}`
      const { error } = await supabase.storage.from('product-images').upload(path, file)
      if (!error) {
        const { data } = supabase.storage.from('product-images').getPublicUrl(path)
        urls.push(data.publicUrl)
      }
    }
    setEditing((prev) => ({ ...prev, images: [...(prev.images || []), ...urls] }))
    setUploading(false)
    toast.success('Images uploaded!')
  }

  const handleSave = async () => {
    if (!editing.name_en || !editing.price) { toast.error('Name and price required'); return }
    if (isEdit && editing.id) {
      const { error } = await supabase.from('products').update(editing).eq('id', editing.id)
      if (error) { toast.error('Update failed'); return }
      toast.success('Product updated!')
    } else {
      const { error } = await supabase.from('products').insert(editing)
      if (error) { toast.error('Save failed'); return }
      toast.success('Product added!')
    }
    setShowForm(false)
    setEditing(EMPTY)
    fetchProducts()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this product?')) return
    await supabase.from('products').delete().eq('id', id)
    toast.success('Deleted!')
    fetchProducts()
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Products</h1>
        <button onClick={() => { setEditing(EMPTY); setIsEdit(false); setShowForm(true) }}
          className="flex items-center gap-2 bg-amber-800 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition text-sm font-medium">
          <Plus size={16} /> Add Product
        </button>
      </div>

      {loading ? <p className="text-gray-500">Loading...</p> : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>{['Image', 'Name', 'Category', 'Brand', 'Price', 'Stock', 'Actions'].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-gray-600 font-medium">{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden">
                      <Image src={p.images?.[0] || 'https://placehold.co/48x48/fef3c7/92400e?text=P'} alt={p.name_en} fill className="object-cover" />
                    </div>
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-800 max-w-xs truncate">{p.name_en}</td>
                  <td className="px-4 py-3 capitalize text-gray-600">{p.category}</td>
                  <td className="px-4 py-3 text-gray-600">{p.brand}</td>
                  <td className="px-4 py-3 font-semibold text-amber-800">₹{p.price.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${p.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                      {p.stock > 0 ? p.stock : 'Out'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => { setEditing(p); setIsEdit(true); setShowForm(true) }}
                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"><Pencil size={15} /></button>
                      <button onClick={() => handleDelete(p.id)}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Product Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-lg text-gray-800">{isEdit ? 'Edit Product' : 'Add Product'}</h2>
              <button onClick={() => setShowForm(false)}><X size={20} /></button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Name (English)', key: 'name_en' },
                { label: 'Name (Hindi)', key: 'name_hi' },
              ].map(({ label, key }) => (
                <div key={key}>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">{label}</label>
                  <input value={(editing as Record<string, unknown>)[key] as string || ''}
                    onChange={(e) => setEditing({ ...editing, [key]: e.target.value })}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
                </div>
              ))}

              <div className="col-span-2">
                <label className="text-xs font-medium text-gray-600 mb-1 block">Description (English)</label>
                <textarea rows={2} value={editing.description_en || ''}
                  onChange={(e) => setEditing({ ...editing, description_en: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none" />
              </div>
              <div className="col-span-2">
                <label className="text-xs font-medium text-gray-600 mb-1 block">Description (Hindi)</label>
                <textarea rows={2} value={editing.description_hi || ''}
                  onChange={(e) => setEditing({ ...editing, description_hi: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none" />
              </div>

              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">Price (₹)</label>
                <input type="number" value={editing.price || ''}
                  onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">Original Price (₹) — optional</label>
                <input type="number" value={editing.original_price || ''}
                  onChange={(e) => setEditing({ ...editing, original_price: Number(e.target.value) || undefined })}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
              </div>

              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">Category</label>
                <select value={editing.category || 'bedroom'} onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400">
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">Brand</label>
                <select value={editing.brand || 'Sleepwell'} onChange={(e) => setEditing({ ...editing, brand: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400">
                  {BRANDS.map((b) => <option key={b}>{b}</option>)}
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">Stock</label>
                <input type="number" value={editing.stock || 0}
                  onChange={(e) => setEditing({ ...editing, stock: Number(e.target.value) })}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
              </div>
              <div className="flex flex-col gap-2 justify-center">
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input type="checkbox" checked={editing.emi_available || false}
                    onChange={(e) => setEditing({ ...editing, emi_available: e.target.checked })} />
                  EMI Available
                </label>
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input type="checkbox" checked={editing.featured || false}
                    onChange={(e) => setEditing({ ...editing, featured: e.target.checked })} />
                  Featured Product
                </label>
              </div>

              <div className="col-span-2">
                <label className="text-xs font-medium text-gray-600 mb-1 block">Product Images</label>
                <input type="file" multiple accept="image/*" onChange={handleImageUpload}
                  className="w-full border rounded-lg px-3 py-2 text-sm" />
                {uploading && <p className="text-xs text-amber-600 mt-1">Uploading...</p>}
                {editing.images && editing.images.length > 0 && (
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {editing.images.map((img, i) => (
                      <div key={i} className="relative w-16 h-16 rounded-lg overflow-hidden">
                        <Image src={img} alt="" fill className="object-cover" />
                        <button onClick={() => setEditing({ ...editing, images: editing.images?.filter((_, j) => j !== i) })}
                          className="absolute top-0 right-0 bg-red-500 text-white rounded-bl text-xs p-0.5">×</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={handleSave}
                className="flex items-center gap-2 bg-amber-800 text-white px-5 py-2.5 rounded-lg hover:bg-amber-700 transition font-medium text-sm">
                <Save size={16} /> Save Product
              </button>
              <button onClick={() => setShowForm(false)}
                className="px-5 py-2.5 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
