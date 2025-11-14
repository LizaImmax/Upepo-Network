'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { Locale } from '@/lib/translations';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { locale, setLocale, t } = useLanguage();

  const languages = [
    { code: 'en' as Locale, name: 'English', flag: '🇬🇧' },
    { code: 'fr' as Locale, name: 'Français', flag: '🇫🇷' },
    { code: 'sw' as Locale, name: 'Kiswahili', flag: '🇰🇪' },
  ];

  return (
    <nav className="fixed w-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-3xl">🌍</span>
            <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
              Upepo Network
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 transition-colors">
              {t.nav.home}
            </Link>
            <Link href="/about" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 transition-colors">
              {t.nav.about}
            </Link>
            <Link href="/community" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 transition-colors">
              {t.nav.community}
            </Link>
            <Link href="/mentors" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 transition-colors">
              {t.nav.mentors}
            </Link>
            <Link href="/blog" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 transition-colors">
              {t.nav.blog}
            </Link>
            <Link href="/events" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 transition-colors">
              {t.nav.events}
            </Link>
            <Link href="/contact" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 transition-colors">
              {t.nav.contact}
            </Link>
            
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center space-x-1 text-gray-700 dark:text-gray-300 hover:text-primary-600 transition-colors"
              >
                <span>{languages.find(l => l.code === locale)?.flag}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {isLangOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-800 rounded-lg shadow-xl py-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLocale(lang.code);
                        setIsLangOpen(false);
                      }}
                      className={`w-full px-4 py-2 text-left flex items-center space-x-2 hover:bg-gray-100 dark:hover:bg-gray-700 ${
                        locale === lang.code ? 'text-primary-600 font-semibold' : 'text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link href="/contact" className="btn-primary">
              {t.nav.joinUs}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 dark:text-gray-300"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 animate-slide-down">
            <div className="flex flex-col space-y-4">
              <Link href="/" className="text-gray-700 dark:text-gray-300 hover:text-primary-600">
                {t.nav.home}
              </Link>
              <Link href="/about" className="text-gray-700 dark:text-gray-300 hover:text-primary-600">
                {t.nav.about}
              </Link>
              <Link href="/community" className="text-gray-700 dark:text-gray-300 hover:text-primary-600">
                {t.nav.community}
              </Link>
              <Link href="/mentors" className="text-gray-700 dark:text-gray-300 hover:text-primary-600">
                {t.nav.mentors}
              </Link>
              <Link href="/blog" className="text-gray-700 dark:text-gray-300 hover:text-primary-600">
                {t.nav.blog}
              </Link>
              <Link href="/events" className="text-gray-700 dark:text-gray-300 hover:text-primary-600">
                {t.nav.events}
              </Link>
              <Link href="/contact" className="text-gray-700 dark:text-gray-300 hover:text-primary-600">
                {t.nav.contact}
              </Link>
              
              {/* Language Selector Mobile */}
              <div className="flex space-x-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setLocale(lang.code)}
                    className={`flex items-center space-x-1 ${
                      locale === lang.code ? 'text-primary-600 font-semibold' : 'text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <span>{lang.flag}</span>
                    <span className="text-sm">{lang.name}</span>
                  </button>
                ))}
              </div>
              
              <Link href="/contact" className="btn-primary text-center">
                {t.nav.joinUs}
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
