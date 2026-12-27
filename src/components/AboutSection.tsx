import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Truck, Sparkles } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';

export const AboutSection: React.FC = () => {
  const { t } = usePreferences();

  const brandCards = [
    {
      icon: Sparkles,
      tag: t('Прямые поставки', 'Тікелей жеткізілім'),
      title: t('Свежие цветы в холодильниках 24/7', 'Тоңазытқыштағы балғын гүлдер 24/7'),
      description: t(
        'Регулярные поставки голландских, эквадорских и кенийских роз, пионов и гортензий. К каждому букету прилагаем подкормку для долгой свежести.',
        'Голландия, Эквадор және Кения раушандарының, пиондар мен гортензиялардың тұрақты жеткізілімі.'
      ),
      image: '/images/bouquets/studio-11-crimson-roses.jpg',
    },
    {
      icon: Camera,
      tag: t('Гарантия качества', 'Сапа кепілдігі'),
      title: t('Фото готового букета в WhatsApp', 'Дайын букет фотосы WhatsApp-қа'),
      description: t(
        'Перед передачей курьеру флорист отправляет вам живое фото собранного букета и подписанной открытки — вы точно знаете, как выглядит ваш подарок.',
        'Курьерге берер алдында флорист жиналған букет пен жазылған ашықхаттың нақты фотосын WhatsApp-қа жібереді.'
      ),
      image: '/images/bouquets/studio-combo-bento-red.jpg',
    },
    {
      icon: Truck,
      tag: t('3 салона в Семее', 'Семейдегі 3 салон'),
      title: t('Круглосуточная доставка и Kaspi Red', 'Тәулік бойы жеткізу және Kaspi Red'),
      description: t(
        'Принимаем Kaspi QR и рассрочку Kaspi Red. Доставим сюрпризом по номеру телефона получателя в любую точку Семея 24/7.',
        'Kaspi QR және Kaspi Red бөліп төлеу бар. Алушының телефон нөмірі арқылы Семей бойынша 24/7 тосынсый жеткіземіз.'
      ),
      image: '/images/bouquets/studio-hydrangea-duo.jpg',
    },
  ];

  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-white dark:bg-[#191012] border-y border-[#1C1415]/6 dark:border-white/8 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9B1115] dark:text-[#F2C98A]">
              {t('Сервис и забота', 'Қызмет пен қамқорлық')}
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-[#1C1415] dark:text-white mt-1">
              {t('Почему выбирают SHYNAR FLOWERS', 'Неліктен SHYNAR FLOWERS таңдайды')}
            </h2>
          </div>
          <p className="text-sm text-[#1C1415]/65 dark:text-white/65 max-w-md">
            {t(
              'Помогаем поздравлять любимых в Семее круглосуточно — даже если вы находитесь в другом городе или другой стране.',
              'Басқа қалада болсаңыз да, Семейдегі жақындарыңызды тәулік бойы қуантуға көмектесеміз.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {brandCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group rounded-3xl overflow-hidden bg-[#FAF7F5] dark:bg-[#1D1315] border border-[#1C1415]/8 dark:border-white/10 flex flex-col transition-colors"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-[#9B1115]/90 backdrop-blur-md text-[#F2C98A] text-xs font-bold px-3 py-1 rounded-full">
                    <Icon className="w-3.5 h-3.5" />
                    {card.tag}
                  </span>
                </div>
                <div className="p-6 space-y-2 flex-1">
                  <h3 className="text-xl font-extrabold text-[#1C1415] dark:text-white">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#1C1415]/70 dark:text-white/70 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
