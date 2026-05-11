'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Package, ShoppingBag, IndianRupee, TrendingUp } from 'lucide-react'

export default function AdminDashboard() {
  const [stats, setStats] = useState({ products: 0, orders: 0, revenue: 0, pending: 0 })

  useEffect(() => {
    async function fetchStats() {
      const [{ count: products }, { data: orders }] = await Promise.all([
        supabase.from('products').select('*', { count: 'exact', head: true }),
        supabase.from('orders').select('total, payment_status, order_status'),
      ])
      const paid = orders?.filter((o) => o.payment_status === 'paid') || []
      const revenue = paid.reduce((s, o) => s + o.total, 0)
      const pending = orders?.filter((o) => o.order_status === 'placed').length || 0
      setStats({ products: products || 0, orders: orders?.length || 0, revenue, pending })
    }
    fetchStats()
  }, [])

  const cards = [
    { icon: Package, label: 'Total Products', value: stats.products, color: 'bg-blue-500' },
    { icon: ShoppingBag, label: 'Total Orders', value: stats.orders, color: 'bg-amber-600' },
    { icon: IndianRupee, label: 'Total Revenue', value: `₹${stats.revenue.toLocaleString()}`, color: 'bg-green-600' },
    { icon: TrendingUp, label: 'Pending Orders', value: stats.pending, color: 'bg-orange-500' },
  ]

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-8">Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center mb-4`}>
              <Icon size={22} className="text-white" />
            </div>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
            <p className="text-gray-500 text-sm mt-1">{label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
