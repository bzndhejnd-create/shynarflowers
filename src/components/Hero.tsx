import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Sparkles, Camera, MessageCircle } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { SHYNAR_PHONE_RAW } from '../data/catalogData';

export const Hero: React.FC = () => {
  const { t } = usePreferences();

  const customBouquetWaLink = `https://wa.me/${SHYNAR_PHONE_RAW.replace(
    /\D/g,
    ''
  )}?text=${encodeURIComponent(
    'Здравствуйте, SHYNAR FLOWERS! Хочу заказать индивидуальный букет в г. Семей:'
  )}`;

  return (
    <section
      id="hero"
      className="pt-4 sm:pt-6 pb-8 bg-[#FAF7F5] dark:bg-[#120C0D] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-[#5C080B] text-white min-h-[500px] sm:min-h-[560px] flex items-center shadow-xl border border-white/10">
          {/* Background Bouquet Photo */}
          <img
            src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=85"
            alt="SHYNAR FLOWERS Семей"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#4A0609]/95 via-[#7A0C10]/82 to-[#4A0609]/35" />

          <div className="relative z-10 w-full p-7 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-8 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-wider text-[#F2C98A]">
                <Sparkles className="w-3.5 h-3.5" />
                {t(
                  'Свежие поставки • Доставка 24/7 по г. Семей',
                  'Жаңа гүлдер • Семей бойынша 24/7 жеткізу'
                )}
              </div>

              <h1 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.03] tracking-tight">
                SHYNAR FLOWERS —
                <br />
                <span className="text-[#F2C98A] italic">
                  {t('чувства в каждом лепестке', 'әр гүлдегі шынайы сезім')}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-white/90 max-w-xl font-normal leading-relaxed">
                {t(
                  'Выбирайте свежие розы, авторские композиции, комбо с бенто-тортами и шары онлайн за 1 минуту — отправим фото готового букета в WhatsApp перед выездом курьера.',
                  'Жас раушандарды, авторлық букеттерді, бенто-торт қосылған комбо мен шарларды 1 минутта онлайн таңдаңыз — курьер шығар алдында дайын букет фотосын WhatsApp-қа жібереміз.'
                )}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href="#catalog"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#F2C98A] text-[#1C1415] px-7 py-4 rounded-xl text-sm font-extrabold hover:bg-[#e8bc74] transition-colors shadow-lg"
                >
                  {t('Выбрать букет', 'Букет таңдау')}
                  <ArrowRight className="w-4 h-4" />
                </motion.a>

                <a
                  href={customBouquetWaLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm font-bold text-white bg-white/12 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#F2C98A]" />
                  {t('Индивидуальный букет в WhatsApp', 'Жеке букетке WhatsApp арқылы тапсырыс')}
                </a>
              </div>
            </motion.div>

            {/* Right Quick Info Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3"
            >
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4">
                <div className="flex items-center gap-2 text-[#F2C98A] text-xs font-bold uppercase tracking-wider">
                  <Clock className="w-4 h-4" />
                  {t('Работаем 24/7', 'Тәулік бойы 24/7')}
                </div>
                <p className="text-lg font-extrabold mt-1">
                  {t('3 салона в г. Семей', 'Семейде 3 салон')}
                </p>
                <p className="text-xs text-white/75 mt-0.5 flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5 text-[#F2C98A]" />
                  {t('Фотоотчёт букета до отправки', 'Жіберер алдында фотоесеп')}
                </p>
              </div>

              <div className="bg-[#F2C98A] text-[#1C1415] rounded-2xl p-4 shadow-lg">
                <span className="text-[11px] font-extrabold uppercase tracking-wider bg-[#9B1115] text-white px-2.5 py-0.5 rounded-full">
                  {t('Хит в Семее', 'Семейдегі хит')}
                </span>
                <p className="text-lg font-extrabold mt-2 leading-tight">
                  {t(
                    'Розы от 480 ₸ • Комбо от 10 900 ₸',
                    'Раушан 480 ₸-ден • Комбо 10 900 ₸-ден'
                  )}
                </p>
                <p className="text-xs font-semibold text-[#1C1415]/80 mt-0.5">
                  {t(
                    'Бесплатная открытка к каждому заказу + скидка 5% на самовывоз',
                    'Әр букетке тегін ашықхат + өзі алып кетуге 5% жеңілдік'
                  )}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
