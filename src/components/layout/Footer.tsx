'use client'
import Link from 'next/link'
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react'
import { useLang } from '@/lib/langContext'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="bg-amber-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold text-lg mb-2">S.M.S Furniture</h3>
          <p className="text-amber-200 text-sm mb-3">{t('common.tagline')}</p>
          <p className="text-sm text-amber-100">{t('about.established')}</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm">
            {[['/', t('nav.home')], ['/products', t('nav.products')], ['/services', t('nav.services')], ['/about', t('nav.about')], ['/contact', t('nav.contact')]].map(([href, label]) => (
              <Link key={href} href={href} className="hover:text-amber-200 transition">{label}</Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-3">{t('contact.title')}</h4>
          <div className="flex flex-col gap-2 text-sm">
            <div className="flex gap-2 items-start"><MapPin size={16} className="mt-0.5 shrink-0" /><span>{t('contact.address_value')}</span></div>
            <a href="tel:9336720337" className="flex gap-2 items-center hover:text-amber-200"><Phone size={16} />9336720337</a>
            <a href="https://wa.me/919336203168" target="_blank" className="flex gap-2 items-center hover:text-amber-200"><MessageCircle size={16} />9336203168</a>
            <a href="mailto:smsfurniture1969@gmail.com" className="flex gap-2 items-center hover:text-amber-200"><Mail size={16} />smsfurniture1969@gmail.com</a>
          </div>
        </div>
      </div>
      <div className="border-t border-amber-800 text-center py-4 text-xs text-amber-300">
        © {new Date().getFullYear()} S.M.S Furniture, Kanpur. All rights reserved.
      </div>
    </footer>
  )
}
