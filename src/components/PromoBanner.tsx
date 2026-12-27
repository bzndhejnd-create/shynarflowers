import React from 'react';
import { motion } from 'framer-motion';
import { Gift, ArrowRight, Sparkles } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';

interface PromoBannerProps {
  onSelectCombos: () => void;
  onSelectRoses: () => void;
}

export const PromoBanner: React.FC<PromoBannerProps> = ({
  onSelectCombos,
  onSelectRoses,
}) => {
  const { t } = usePreferences();

  return (
    <section
      id="promo"
      className="pb-8 bg-[#FAF7F5] dark:bg-[#120C0D] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Combo Bouquet + Bento Cake Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-[#9B1115] text-white rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-sm"
          >
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#F2C98A]">
                <Gift className="w-3.5 h-3.5" />
                {t('Любимая акция гостей', 'Қонақтардың сүйікті науқаны')}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                {t(
                  'Комбо: с Raffaello 8 300 ₸ • с Бенто-тортом 10 300 ₸',
                  'Комбо: Raffaello-мен 8 300 ₸ • Бенто-тортпен 10 300 ₸'
                )}
              </h2>
              <p className="text-sm font-medium text-white/80">
                {t(
                  'Также в наличии комбо с Дубайским шоколадом и клубникой (12 300 ₸) • Оплата Kaspi QR и Kaspi Red.',
                  'Дубай шоколады және құлпынай қосылған комбо (12 300 ₸) • Kaspi QR және Kaspi Red бар.'
                )}
              </p>
            </div>

            <a
              href="#catalog"
              onClick={onSelectCombos}
              className="shrink-0 inline-flex items-center justify-center gap-2 bg-[#F2C98A] text-[#1C1415] px-5 py-3.5 rounded-xl text-sm font-extrabold hover:bg-[#e8bc74] transition-colors"
            >
              {t('Смотреть комбо', 'Комбоны көру')}
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Roses Promo + -5% Pickup Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="lg:col-span-5 bg-white dark:bg-[#1D1315] rounded-2xl p-6 sm:p-7 border border-[#1C1415]/8 dark:border-white/10 flex items-center justify-between gap-4 shadow-sm transition-colors"
          >
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9B1115] dark:text-[#F2C98A]">
                <Sparkles className="w-3.5 h-3.5" />
                {t('Свежая поставка 24/7', 'Жаңа гүлдер 24/7')}
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#1C1415] dark:text-white">
                {t('Свежие розы от 480 ₸/шт', 'Жас раушандар 480 ₸/дана')}
              </h3>
              <p className="text-xs sm:text-sm text-[#1C1415]/65 dark:text-white/65">
                {t(
                  '15, 25, 51 и 101 роза. При самовывозе из салона — скидка 5% в корзине.',
                  '15, 25, 51 және 101 раушан. Салоннан алып кетсеңіз — себетте 5% жеңілдік.'
                )}
              </p>
            </div>
            <a
              href="#catalog"
              onClick={onSelectRoses}
              className="hidden sm:flex w-16 h-16 rounded-2xl bg-[#9B1115]/10 dark:bg-[#F2C98A]/12 items-center justify-center shrink-0 hover:scale-105 transition-transform"
            >
              <span className="text-sm font-extrabold text-[#9B1115] dark:text-[#F2C98A]">
                480₸
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
