'use client'

import { useState, useRef, useEffect } from 'react'
import { Globe } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'
import { Language } from '@/lib/i18n'

export default function LanguageSelector() {
  const { language, setLanguage, availableLanguages } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const currentLang = availableLanguages.find(l => l.code === language)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang)
    setIsOpen(false)
    // Optional: Reload to apply language changes
    // window.location.reload()
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-accent/10 transition-all duration-200 group"
        aria-label="Select language"
      >
        <Globe className="w-4 h-4 text-foreground group-hover:text-accent transition-colors" />
        <span className="text-sm font-light text-foreground group-hover:text-accent transition-colors hidden sm:inline">
          {currentLang?.flag} {currentLang?.name}
        </span>
        <span className="text-sm font-light text-foreground group-hover:text-accent transition-colors sm:hidden">
          {currentLang?.flag}
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          {availableLanguages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              className={`w-full px-4 py-3 text-left flex items-center gap-3 hover:bg-accent/10 transition-colors ${
                language === lang.code ? 'bg-accent/5 text-accent' : 'text-foreground'
              }`}
            >
              <span className="text-xl">{lang.flag}</span>
              <span className="text-sm font-light">{lang.name}</span>
              {language === lang.code && (
                <span className="ml-auto text-accent">✓</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

