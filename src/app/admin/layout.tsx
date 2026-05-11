'use client'
export const dynamic = 'force-dynamic'
import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { LayoutDashboard, Package, ShoppingBag, LogOut } from 'lucide-react'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session && pathname !== '/admin/login') {
        router.push('/admin/login')
      }
      setChecking(false)
    })
  }, [pathname, router])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/admin/login')
  }

  if (checking) return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  if (pathname === '/admin/login') return <>{children}</>

  const navItems = [
    { href: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/admin/products', icon: Package, label: 'Products' },
    { href: '/admin/orders', icon: ShoppingBag, label: 'Orders' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="w-56 bg-amber-900 text-white flex flex-col">
        <div className="p-5 border-b border-amber-800">
          <p className="font-bold text-sm">S.M.S Furniture</p>
          <p className="text-amber-300 text-xs">Admin Panel</p>
        </div>
        <nav className="flex-1 p-4 flex flex-col gap-1">
          {navItems.map(({ href, icon: Icon, label }) => (
            <Link key={href} href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${pathname === href ? 'bg-amber-700 text-white' : 'text-amber-200 hover:bg-amber-800'}`}>
              <Icon size={18} />{label}
            </Link>
          ))}
        </nav>
        <button onClick={handleLogout} className="flex items-center gap-3 px-7 py-4 text-amber-300 hover:text-white text-sm border-t border-amber-800">
          <LogOut size={18} /> Logout
        </button>
      </aside>
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  )
}
