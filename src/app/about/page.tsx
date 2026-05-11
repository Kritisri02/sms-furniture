'use client'
import { useLang } from '@/lib/langContext'
import { CheckCircle, Award, Users } from 'lucide-react'

const BRANDS = ['Sleepwell', 'Nilkamal', 'Supreme', 'Godrej', 'Triveni', 'Smartwood', 'Raggee']

export default function AboutPage() {
  const { t } = useLang()
  return (
    <div className="max-w-5xl mx-auto px-4 py-14">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-3">{t('about.title')}</h1>
        <p className="text-amber-700 font-medium">{t('about.established')}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-10 mb-14">
        <div>
          <p className="text-gray-600 leading-relaxed mb-6">{t('about.desc')}</p>
          <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100">
            <div className="flex items-center gap-4 mb-3">
              <div className="w-14 h-14 bg-amber-800 rounded-full flex items-center justify-center text-white font-bold text-xl">S</div>
              <div>
                <p className="font-bold text-gray-800">{t('about.owner')}</p>
                <p className="text-amber-700 text-sm">{t('about.owner_title')}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-6">
          <div className="flex items-center gap-3 mb-4">
            <Award className="text-amber-700" size={24} />
            <h2 className="font-bold text-gray-800">{t('about.vision_title')}</h2>
          </div>
          <p className="text-gray-600 leading-relaxed italic">"{t('about.vision')}"</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-14">
        {[
          { icon: Award, value: '20+', label: 'Years of Trust' },
          { icon: Users, value: '10,000+', label: 'Happy Customers' },
          { icon: CheckCircle, value: '7', label: 'Brand Partners' },
        ].map(({ icon: Icon, value, label }) => (
          <div key={label} className="bg-amber-800 text-white rounded-2xl p-6 text-center">
            <Icon className="mx-auto mb-2" size={28} />
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-amber-200 text-sm">{label}</p>
          </div>
        ))}
      </div>

      {/* Brands */}
      <div className="text-center">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Our Brand Partners</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {BRANDS.map((b) => (
            <span key={b} className="bg-amber-50 border border-amber-200 text-amber-800 px-5 py-2 rounded-full font-semibold">{b}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
