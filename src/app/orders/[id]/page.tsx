'use client'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { useLang } from '@/lib/langContext'
import type { Order } from '@/types'
import { CheckCircle, Clock, Package, XCircle } from 'lucide-react'

const STATUS_STEPS = ['placed', 'processing', 'delivered']

export default function OrderPage() {
  const { id } = useParams()
  const { t } = useLang()
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('orders').select('*').eq('id', id).single()
      .then(({ data }) => { setOrder(data); setLoading(false) })
  }, [id])

  if (loading) return <div className="text-center py-20">{t('common.loading')}</div>
  if (!order) return <div className="text-center py-20">Order not found.</div>

  const currentStep = STATUS_STEPS.indexOf(order.order_status)
  const isCancelled = order.order_status === 'cancelled'

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">{t('orders.title')}</h1>
      <p className="text-gray-500 text-sm mb-8">Order ID: #{order.id.slice(0, 8).toUpperCase()}</p>

      {/* Status Stepper */}
      {!isCancelled ? (
        <div className="flex items-center mb-10">
          {STATUS_STEPS.map((step, i) => (
            <div key={step} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${i <= currentStep ? 'bg-amber-800 text-white' : 'bg-gray-200 text-gray-400'}`}>
                  {i < currentStep ? <CheckCircle size={20} /> : i === currentStep ? <Clock size={20} /> : <Package size={20} />}
                </div>
                <p className="text-xs mt-1 text-center capitalize font-medium text-gray-600">{t(`orders.${step}`)}</p>
              </div>
              {i < STATUS_STEPS.length - 1 && (
                <div className={`flex-1 h-1 mx-2 rounded ${i < currentStep ? 'bg-amber-800' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-xl p-4 mb-8">
          <XCircle className="text-red-500" size={24} />
          <p className="text-red-700 font-medium">{t('orders.cancelled')}</p>
        </div>
      )}

      {/* Order Details */}
      <div className="bg-white rounded-xl shadow-sm border border-amber-100 p-6 mb-4">
        <h2 className="font-bold text-gray-800 mb-4">Order Details</h2>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div><p className="text-gray-500">Name</p><p className="font-medium">{order.user_name}</p></div>
          <div><p className="text-gray-500">Phone</p><p className="font-medium">{order.user_phone}</p></div>
          <div className="col-span-2"><p className="text-gray-500">Address</p><p className="font-medium">{order.user_address}</p></div>
          <div><p className="text-gray-500">{t('orders.payment')}</p>
            <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${order.payment_status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
              {t(`orders.${order.payment_status}`)}
            </span>
          </div>
          <div><p className="text-gray-500">Total</p><p className="font-bold text-amber-800">₹{order.total.toLocaleString()}</p></div>
          {order.emi_selected && <div className="col-span-2"><span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded">EMI Selected</span></div>}
        </div>
      </div>

      <div className="bg-amber-50 rounded-xl p-4 text-sm text-amber-800">
        For any queries, call us at <a href="tel:9336720337" className="font-bold">9336720337</a> or WhatsApp at <a href="https://wa.me/919336203168" className="font-bold">9336203168</a>
      </div>
    </div>
  )
}
