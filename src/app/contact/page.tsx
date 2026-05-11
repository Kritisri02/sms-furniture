'use client'
import { useLang } from '@/lib/langContext'
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react'

export default function ContactPage() {
  const { t } = useLang()
  return (
    <div className="max-w-5xl mx-auto px-4 py-14">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-3">{t('contact.title')}</h1>
        <p className="text-gray-500">We are here to help you. Reach out anytime.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-10">
        <div className="flex flex-col gap-4">
          {[
            { icon: MapPin, label: t('contact.address'), value: t('contact.address_value'), href: 'https://maps.google.com/?q=SMS+Furniture+Kanpur' },
            { icon: Phone, label: t('contact.phone'), value: '9336720337', href: 'tel:9336720337' },
            { icon: MessageCircle, label: t('contact.whatsapp'), value: '9336203168', href: 'https://wa.me/919336203168' },
            { icon: Mail, label: t('contact.email'), value: 'smsfurniture1969@gmail.com', href: 'mailto:smsfurniture1969@gmail.com' },
          ].map(({ icon: Icon, label, value, href }) => (
            <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined}
              className="flex gap-4 items-start bg-white rounded-xl shadow-sm border border-amber-100 p-5 hover:border-amber-400 transition group">
              <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-amber-800 group-hover:text-white transition">
                <Icon size={20} className="text-amber-800 group-hover:text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium">{label}</p>
                <p className="text-gray-800 font-semibold text-sm mt-0.5">{value}</p>
              </div>
            </a>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-amber-100 overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3571.0!2d80.2707!3d26.4499!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zS2FseWFucHVyLCBLYW5wdXI!5e0!3m2!1sen!2sin!4v1"
            width="100%" height="300" style={{ border: 0 }} allowFullScreen loading="lazy"
            referrerPolicy="no-referrer-when-downgrade" className="w-full h-72"
          />
          <div className="p-4">
            <p className="text-sm text-gray-600 font-medium">📍 Cylinder Chauraha, Kalyanpur, Kanpur</p>
            <a href="https://maps.google.com/?q=SMS+Furniture+Kanpur" target="_blank"
              className="text-amber-800 text-sm font-semibold hover:underline mt-1 inline-block">
              {t('contact.map')} →
            </a>
          </div>
        </div>
      </div>

      <div className="flex gap-4 justify-center flex-wrap">
        <a href="tel:9336720337" className="bg-amber-800 text-white px-8 py-3 rounded-full font-semibold hover:bg-amber-700 transition">
          📞 {t('contact.call_now')}
        </a>
        <a href="https://wa.me/919336203168" target="_blank" className="bg-green-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-500 transition">
          💬 {t('contact.whatsapp_chat')}
        </a>
      </div>
    </div>
  )
}
