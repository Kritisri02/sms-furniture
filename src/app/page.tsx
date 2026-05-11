'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useLang } from '@/lib/langContext'
import { CheckCircle, Wrench, Paintbrush, Truck, Settings, CreditCard, Package } from 'lucide-react'

const CATEGORIES = [
  { slug: 'bedroom', image: 'https://placehold.co/400x300/fef3c7/92400e?text=Bedroom', en: 'Bedroom Furniture', hi: 'बेडरूम फर्नीचर' },
  { slug: 'living-room', image: 'https://placehold.co/400x300/fef3c7/92400e?text=Living+Room', en: 'Living Room', hi: 'लिविंग रूम' },
  { slug: 'dining', image: 'https://placehold.co/400x300/fef3c7/92400e?text=Dining', en: 'Dining Furniture', hi: 'डाइनिंग फर्नीचर' },
  { slug: 'office', image: 'https://placehold.co/400x300/fef3c7/92400e?text=Office', en: 'Office Furniture', hi: 'ऑफिस फर्नीचर' },
  { slug: 'mattress', image: 'https://placehold.co/400x300/fef3c7/92400e?text=Mattress', en: 'Sleepwell Mattresses', hi: 'स्लीपवेल गद्दे' },
  { slug: 'modular', image: 'https://placehold.co/400x300/fef3c7/92400e?text=Modular', en: 'Modular Furniture', hi: 'मॉड्यूलर फर्नीचर' },
]

const BRANDS = ['Sleepwell', 'Nilkamal', 'Supreme', 'Godrej', 'Triveni', 'Smartwood', 'Raggee']

const WHY_US = [
  'Trusted Since 2005', 'Authorized Dealer of Leading Brands', 'Genuine & Premium Quality',
  'Affordable Pricing', 'Customized Solutions', 'Bulk Office Supply',
  'Fast Delivery & Installation', 'Professional Repair & Maintenance', 'Excellent Customer Support',
]

const SERVICES = [
  { icon: Wrench, key: 'repair' }, { icon: Paintbrush, key: 'polish' },
  { icon: Settings, key: 'custom' }, { icon: Truck, key: 'delivery' },
  { icon: Package, key: 'install' }, { icon: CreditCard, key: 'emi' },
]

export default function HomePage() {
  const { t, lang } = useLang()

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-amber-800 to-amber-950 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-amber-300 text-sm font-medium mb-2">Authorized Sleepwell Showroom • Est. 2005</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('home.hero_title')}</h1>
          <p className="text-amber-200 text-lg mb-8">{t('home.hero_subtitle')}</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/products" className="bg-white text-amber-800 font-semibold px-8 py-3 rounded-full hover:bg-amber-50 transition">
              {t('home.hero_cta')}
            </Link>
            <a href="tel:9336720337" className="border border-white text-white font-semibold px-8 py-3 rounded-full hover:bg-white/10 transition">
              {t('home.hero_contact')}
            </a>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">{t('home.categories_title')}</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <Link key={cat.slug} href={`/products?category=${cat.slug}`} className="group text-center">
              <div className="relative h-28 rounded-xl overflow-hidden mb-2 shadow">
                <Image src={cat.image} alt={cat.en} fill className="object-cover group-hover:scale-105 transition duration-300" />
              </div>
              <p className="text-sm font-medium text-gray-700 group-hover:text-amber-800">
                {lang === 'hi' ? cat.hi : cat.en}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Brands */}
      <section className="bg-amber-50 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">{t('home.brands_title')}</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {BRANDS.map((brand) => (
              <Link key={brand} href={`/products?brand=${brand}`}
                className="bg-white border border-amber-200 hover:border-amber-500 hover:shadow px-6 py-3 rounded-full text-amber-800 font-semibold transition">
                {brand}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">{t('home.why_title')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {WHY_US.map((item) => (
            <div key={item} className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm border border-amber-100">
              <CheckCircle className="text-amber-700 shrink-0" size={20} />
              <span className="text-gray-700 text-sm font-medium">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="bg-amber-800 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center">{t('home.services_title')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {SERVICES.map(({ icon: Icon, key }) => (
              <div key={key} className="bg-amber-700/50 rounded-xl p-4 text-center hover:bg-amber-700 transition">
                <Icon className="mx-auto mb-2" size={28} />
                <p className="text-sm font-medium">{t(`services.${key}`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-amber-100 to-amber-200 py-12 px-4 text-center">
        <h2 className="text-2xl font-bold text-amber-900 mb-2">Visit Our Showroom in Kanpur</h2>
        <p className="text-amber-800 mb-6">1-2/46, Keshavpuram, Kalyanpur, Cylinder Chauraha, Kanpur</p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a href="tel:9336720337" className="bg-amber-800 text-white px-6 py-3 rounded-full font-semibold hover:bg-amber-700 transition">
            📞 Call: 9336720337
          </a>
          <a href="https://wa.me/919336203168" target="_blank" className="bg-green-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-500 transition">
            💬 WhatsApp Us
          </a>
        </div>
      </section>
    </div>
  )
}
