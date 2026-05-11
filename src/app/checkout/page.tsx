'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useCartStore } from '@/store/cartStore'
import { useLang } from '@/lib/langContext'
import { supabase } from '@/lib/supabase'
import toast from 'react-hot-toast'
import Image from 'next/image'

const schema = z.object({
  name: z.string().min(2, 'Name required'),
  email: z.string().email('Valid email required'),
  phone: z.string().min(10, 'Valid phone required'),
  address: z.string().min(10, 'Full address required'),
  emi: z.boolean().optional(),
})
type FormData = z.infer<typeof schema>

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void }
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') { resolve(false); return }
    if (window.Razorpay) { resolve(true); return }
    const script = window.document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    window.document.body.appendChild(script)
  })
}

export default function CheckoutPage() {
  const { t, lang } = useLang()
  const router = useRouter()
  const { items, total, clearCart } = useCartStore()
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { emi: false },
  })

  const emiSelected = watch('emi')
  const orderTotal = total()

  const onSubmit = async (data: FormData) => {
    if (items.length === 0) { toast.error('Cart is empty'); return }
    setLoading(true)
    try {
      const res = await fetch('/api/razorpay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: orderTotal }),
      })
      const { orderId } = await res.json()

      const loaded = await loadRazorpayScript()
      if (!loaded) { toast.error('Failed to load payment gateway'); setLoading(false); return }

      const rzp = new window.Razorpay({
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderTotal * 100,
        currency: 'INR',
        name: 'S.M.S Furniture',
        description: 'Furniture Order',
        order_id: orderId,
        prefill: { name: data.name, email: data.email, contact: data.phone },
        theme: { color: '#92400e' },
        handler: async (response: { razorpay_payment_id: string }) => {
          const { data: order } = await supabase.from('orders').insert({
            user_name: data.name,
            user_email: data.email,
            user_phone: data.phone,
            user_address: data.address,
            items: items,
            total: orderTotal,
            payment_id: response.razorpay_payment_id,
            payment_status: 'paid',
            order_status: 'placed',
            emi_selected: data.emi || false,
          }).select().single()
          clearCart()
          toast.success('Order placed successfully!')
          router.push(`/orders/${order?.id}`)
        },
      })
      rzp.open()
    } catch {
      toast.error('Payment failed. Please try again.')
    }
    setLoading(false)
  }

  if (items.length === 0) {
    router.push('/cart')
    return null
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-800 mb-8">{t('checkout.title')}</h1>
      <div className="grid md:grid-cols-2 gap-8">
        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          {[
            { name: 'name', label: t('checkout.name'), type: 'text' },
            { name: 'email', label: t('checkout.email'), type: 'email' },
            { name: 'phone', label: t('checkout.phone'), type: 'tel' },
          ].map(({ name, label, type }) => (
            <div key={name}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
              <input type={type} {...register(name as keyof FormData)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm" />
              {errors[name as keyof FormData] && (
                <p className="text-red-500 text-xs mt-1">{errors[name as keyof FormData]?.message}</p>
              )}
            </div>
          ))}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t('checkout.address')}</label>
            <textarea rows={3} {...register('address')}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm resize-none" />
            {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
          </div>

          {orderTotal >= 5000 && (
            <label className="flex items-start gap-3 bg-green-50 border border-green-200 rounded-lg p-3 cursor-pointer">
              <input type="checkbox" {...register('emi')} className="mt-0.5" />
              <div>
                <p className="text-sm font-medium text-green-800">{t('checkout.emi_option')}</p>
                <p className="text-xs text-green-600 mt-0.5">{t('checkout.emi_note')}</p>
              </div>
            </label>
          )}

          <button type="submit" disabled={loading}
            className="bg-amber-800 hover:bg-amber-700 text-white py-3 rounded-xl font-semibold transition disabled:opacity-60 mt-2">
            {loading ? t('common.loading') : `${t('checkout.pay_now')} — ₹${orderTotal.toLocaleString()}`}
          </button>
        </form>

        {/* Order Summary */}
        <div className="bg-white rounded-xl shadow-sm border border-amber-100 p-6 h-fit">
          <h2 className="font-bold text-gray-800 mb-4">{t('checkout.order_summary')}</h2>
          <div className="flex flex-col gap-3 mb-4">
            {items.map(({ product, quantity }) => {
              const name = lang === 'hi' ? product.name_hi : product.name_en
              const image = product.images?.[0] || 'https://placehold.co/60x60/fef3c7/92400e?text=Item'
              return (
                <div key={product.id} className="flex gap-3 items-center">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0">
                    <Image src={image} alt={name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 text-sm">
                    <p className="font-medium text-gray-800 line-clamp-1">{name}</p>
                    <p className="text-gray-500">x{quantity}</p>
                  </div>
                  <p className="font-semibold text-gray-800">₹{(product.price * quantity).toLocaleString()}</p>
                </div>
              )
            })}
          </div>
          <div className="border-t pt-3 flex justify-between font-bold text-gray-800">
            <span>{t('cart.total')}</span>
            <span>₹{orderTotal.toLocaleString()}</span>
          </div>
          {emiSelected && <p className="text-xs text-green-600 mt-2">✅ EMI option selected</p>}
        </div>
      </div>
    </div>
  )
}
