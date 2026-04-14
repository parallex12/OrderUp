"use client"

import React, { createContext, useContext, useEffect, useState } from "react"
import { translations } from "./translations"

type Lang = "en" | "ar"

type I18nContextType = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: string) => string
}

const I18nContext = createContext<I18nContextType | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("ar")

  useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr"

    document.documentElement.lang = lang
    document.documentElement.dir = dir
    document.body.setAttribute("dir", dir)
  }, [lang])
  const t = (key: string) => {
    const keys = key.split(".")
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let value: any = translations[lang]

    for (const k of keys) {
      value = value?.[k]
    }

    return value ?? key
  }

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useTranslation() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error("useTranslation must be used inside provider")
  return ctx
}
