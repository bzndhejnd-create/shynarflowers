import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, MapPin, Sun, Moon } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { usePreferences } from '../context/PreferencesContext';
import { formatPrice } from '../data/catalogData';

export const Navbar: React.FC = () => {
  const { totalItems, totalPrice, openCart } = useCart();
  const { lang, setLang, theme, toggleTheme, t } = usePreferences();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t('Каталог букетов', 'Букеттер каталогы'), href: '#catalog' },
    { label: t('Акции и комбо', 'Науқандар мен комбо'), href: '#promo' },
    { label: t('Преимущества', 'Артықшылықтар'), href: '#about' },
    { label: t('Салоны 24/7 (3)', 'Салондар 24/7 (3)'), href: '#contacts' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#191012]/95 backdrop-blur-md border-b border-[#1C1415]/8 dark:border-white/10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
        {/* Left: Official Shynar Flowers Logo & 24/7 Pill */}
        <a href="#hero" className="flex items-center gap-2.5 shrink-0">
          <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl bg-[#9B1115] overflow-hidden border border-[#9B1115]/30 shadow-xs shrink-0">
            <img
              src="/images/shynar-logo.png"
              alt="SHYNAR FLOWERS"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="leading-tight">
            <span className="block font-editorial text-base sm:text-xl font-bold tracking-wider text-[#1C1415] dark:text-white uppercase">
              SHYNAR FLOWERS
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-[#9B1115] dark:text-[#F2C98A]">
              <MapPin className="w-3 h-3" />
              {t('г. Семей • 3 салона • 24/7', 'Семей қ. • 3 салон • 24/7')}
            </span>
          </div>
        </a>

        {/* Center: Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#1C1415]/75 dark:text-white/75 hover:text-[#9B1115] dark:hover:text-[#F2C98A] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Language RU/KZ + Theme Light/Dark + Cart */}
        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center bg-[#FAF7F5] dark:bg-white/10 p-1 rounded-xl border border-[#1C1415]/8 dark:border-white/10"
          >
            <button
              type="button"
              onClick={() => setLang('ru')}
              className={`px-2.5 py-1 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                lang === 'ru'
                  ? 'bg-[#9B1115] dark:bg-[#F2C98A] text-white dark:text-[#1C1415]'
                  : 'text-[#1C1415]/65 dark:text-white/70 hover:text-[#1C1415] dark:hover:text-white'
              }`}
            >
              RU
            </button>
            <button
              type="button"
              onClick={() => setLang('kz')}
              className={`px-2.5 py-1 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                lang === 'kz'
                  ? 'bg-[#9B1115] dark:bg-[#F2C98A] text-white dark:text-[#1C1415]'
                  : 'text-[#1C1415]/65 dark:text-white/70 hover:text-[#1C1415] dark:hover:text-white'
              }`}
            >
              KZ
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            title={
              theme === 'light'
                ? t('Включить тёмную тему', 'Қараңғы тақырып')
                : t('Включить светлую тему', 'Жарық тақырып')
            }
            aria-label="Переключить тему"
            className="p-2.5 rounded-xl bg-[#FAF7F5] dark:bg-white/10 text-[#1C1415] dark:text-[#F2C98A] border border-[#1C1415]/8 dark:border-white/10 hover:border-[#9B1115] transition-colors cursor-pointer"
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4" />
            ) : (
              <Sun className="w-4 h-4" />
            )}
          </button>

          {/* Cart Button */}
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={openCart}
            aria-label={t('Открыть корзину', 'Себетті ашу')}
            className="flex items-center gap-2 bg-[#9B1115] text-white px-3.5 sm:px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#7A0C10] transition-colors shadow-sm cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#F2C98A]" />
            <span className="hidden sm:inline">
              {totalItems > 0 ? formatPrice(totalPrice) : t('Корзина', 'Себет')}
            </span>
            {totalItems > 0 && (
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#F2C98A] text-[#1C1415] text-xs font-extrabold">
                {totalItems}
              </span>
            )}
          </motion.button>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Меню навигации"
            className="lg:hidden p-2 rounded-xl text-[#1C1415] dark:text-white hover:bg-[#FAF7F5] dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-white dark:bg-[#191012] border-t border-[#1C1415]/8 dark:border-white/10"
          >
            <nav className="flex flex-col px-5 py-4 gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-semibold text-[#1C1415] dark:text-white hover:text-[#9B1115] dark:hover:text-[#F2C98A] py-1.5"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
