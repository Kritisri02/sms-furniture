'use client'
import { useLang } from '@/lib/langContext'
import { Wrench, Paintbrush, Settings, Truck, Package, CreditCard } from 'lucide-react'

const SERVICES = [
  { icon: Wrench, key: 'repair', color: 'bg-orange-100 text-orange-700' },
  { icon: Paintbrush, key: 'polish', color: 'bg-blue-100 text-blue-700' },
  { icon: Settings, key: 'custom', color: 'bg-purple-100 text-purple-700' },
  { icon: Truck, key: 'delivery', color: 'bg-green-100 text-green-700' },
  { icon: Package, key: 'install', color: 'bg-amber-100 text-amber-700' },
  { icon: CreditCard, key: 'emi', color: 'bg-teal-100 text-teal-700' },
]

export default function ServicesPage() {
  const { t } = useLang()
  return (
    <div className="max-w-5xl mx-auto px-4 py-14">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-3">{t('services.title')}</h1>
        <p className="text-gray-500">Complete furniture care and support services in Kanpur</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {SERVICES.map(({ icon: Icon, key, color }) => (
          <div key={key} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition">
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${color}`}>
              <Icon size={28} />
            </div>
            <h3 className="font-bold text-gray-800 mb-2">{t(`services.${key}`)}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{t(`services.${key}_desc`)}</p>
          </div>
        ))}
      </div>
      <div className="mt-12 bg-amber-800 text-white rounded-2xl p-8 text-center">
        <h2 className="text-xl font-bold mb-2">Need a Service?</h2>
        <p className="text-amber-200 mb-6">Contact us for furniture repair, polishing, or customization in Kanpur</p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a href="tel:9336720337" className="bg-white text-amber-800 px-6 py-2.5 rounded-full font-semibold hover:bg-amber-50 transition">
            📞 9336720337
          </a>
          <a href="https://wa.me/919336203168" target="_blank" className="bg-green-500 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-green-400 transition">
            💬 WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
