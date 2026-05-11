'use client'
import { createContext, useContext, useState, ReactNode } from 'react'
import type { Language } from '@/types'
import en from '../../messages/en.json'
import hi from '../../messages/hi.json'

const messages = { en, hi }

interface LangContextType {
  lang: Language
  setLang: (l: Language) => void
  t: (key: string) => string
}

const LangContext = createContext<LangContextType>({} as LangContextType)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('en')

  const t = (key: string): string => {
    const keys = key.split('.')
    let val: unknown = messages[lang]
    for (const k of keys) {
      if (typeof val === 'object' && val !== null) {
        val = (val as Record<string, unknown>)[k]
      } else return key
    }
    return typeof val === 'string' ? val : key
  }

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
