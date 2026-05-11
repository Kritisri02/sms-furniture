'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Order } from '@/types'
import toast from 'react-hot-toast'

const ORDER_STATUSES = ['placed', 'processing', 'delivered', 'cancelled']
const PAYMENT_STATUSES = ['pending', 'paid', 'failed']

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  const fetchOrders = async () => {
    const { data } = await supabase.from('orders').select('*').order('created_at', { ascending: false })
    setOrders(data || [])
    setLoading(false)
  }

  useEffect(() => { fetchOrders() }, [])

  const updateStatus = async (id: string, field: 'order_status' | 'payment_status', value: string) => {
    const { error } = await supabase.from('orders').update({ [field]: value }).eq('id', id)
    if (error) { toast.error('Update failed'); return }
    toast.success('Status updated!')
    fetchOrders()
  }

  const statusColor: Record<string, string> = {
    placed: 'bg-blue-100 text-blue-700',
    processing: 'bg-yellow-100 text-yellow-700',
    delivered: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-600',
    paid: 'bg-green-100 text-green-700',
    pending: 'bg-yellow-100 text-yellow-700',
    failed: 'bg-red-100 text-red-600',
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Orders</h1>
      {loading ? <p className="text-gray-500">Loading...</p> : (
        <div className="flex flex-col gap-4">
          {orders.length === 0 && <p className="text-gray-500 text-center py-10">No orders yet.</p>}
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <p className="font-bold text-gray-800">#{order.id.slice(0, 8).toUpperCase()}</p>
                  <p className="text-sm text-gray-500">{new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-amber-800 text-lg">₹{order.total.toLocaleString()}</p>
                  {order.emi_selected && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">EMI</span>}
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm mb-4">
                <div><p className="text-gray-500 text-xs">Customer</p><p className="font-medium">{order.user_name}</p></div>
                <div><p className="text-gray-500 text-xs">Phone</p><p className="font-medium">{order.user_phone}</p></div>
                <div><p className="text-gray-500 text-xs">Email</p><p className="font-medium truncate">{order.user_email}</p></div>
                <div><p className="text-gray-500 text-xs">Items</p><p className="font-medium">{Array.isArray(order.items) ? order.items.length : 0} item(s)</p></div>
              </div>

              <div className="flex flex-wrap gap-3 items-center">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">Order:</span>
                  <select value={order.order_status}
                    onChange={(e) => updateStatus(order.id, 'order_status', e.target.value)}
                    className={`text-xs font-medium px-2 py-1 rounded border-0 focus:outline-none focus:ring-1 focus:ring-amber-400 ${statusColor[order.order_status]}`}>
                    {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">Payment:</span>
                  <select value={order.payment_status}
                    onChange={(e) => updateStatus(order.id, 'payment_status', e.target.value)}
                    className={`text-xs font-medium px-2 py-1 rounded border-0 focus:outline-none focus:ring-1 focus:ring-amber-400 ${statusColor[order.payment_status]}`}>
                    {PAYMENT_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                {order.payment_id && <p className="text-xs text-gray-400">Payment ID: {order.payment_id}</p>}
              </div>

              <div className="mt-3 text-xs text-gray-500 bg-gray-50 rounded-lg p-2">
                📍 {order.user_address}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
