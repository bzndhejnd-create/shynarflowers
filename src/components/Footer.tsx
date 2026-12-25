import React from 'react';
import {
  SEMEY_BRANCHES,
  SHYNAR_INSTAGRAM,
  SHYNAR_INSTAGRAM_HANDLE,
  SHYNAR_PHONE,
  SHYNAR_PHONE_RAW,
} from '../data/catalogData';
import { usePreferences } from '../context/PreferencesContext';

export const Footer: React.FC = () => {
  const { lang, t } = usePreferences();

  return (
    <footer className="bg-[#1C1415] text-white/80 pt-14 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="space-y-4">
            <a href="#hero" className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-[#9B1115] overflow-hidden border border-[#F2C98A]/30 shrink-0">
                <img
                  src="/images/shynar-logo.png"
                  alt="SHYNAR FLOWERS"
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="font-editorial text-lg font-bold tracking-wider uppercase text-[#F2C98A]">
                SHYNAR FLOWERS
              </span>
            </a>
            <p className="text-xs text-white/65 leading-relaxed">
              {t(
                'Сеть круглосуточных цветочных салонов в г. Семей. Свежие розы, авторские букеты, комбо с бенто-тортами и бережная доставка 24/7.',
                'Семей қаласындағы тәулік бойы жұмыс істейтін гүл салондары желісі. Жас раушандар, авторлық букеттер мен 24/7 жеткізу.'
              )}
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">
              {t('Разделы', 'Бөлімдер')}
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="#catalog" className="hover:text-[#F2C98A] transition-colors">
                  {t('Каталог букетов', 'Букеттер каталогы')}
                </a>
              </li>
              <li>
                <a href="#promo" className="hover:text-[#F2C98A] transition-colors">
                  {t('Акции и комбо-наборы', 'Науқандар мен комбо')}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#F2C98A] transition-colors">
                  {t('Фотоотчёт и сервис', 'Фотоесеп және сервис')}
                </a>
              </li>
              <li>
                <a href="#contacts" className="hover:text-[#F2C98A] transition-colors">
                  {t('Салоны на карте', 'Картадағы салондар')}
                </a>
              </li>
            </ul>
          </div>

          {/* Addresses */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">
              {t('3 салона в Семее (24/7)', 'Семейдегі 3 салон (24/7)')}
            </h4>
            <ul className="space-y-2 text-xs text-white/70">
              {SEMEY_BRANCHES.map((branch) => (
                <li key={branch.id}>
                  {lang === 'kz' ? branch.addressKz : branch.address}
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">
              {t('Связь и соцсети', 'Байланыс')}
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a
                  href={`tel:${SHYNAR_PHONE_RAW}`}
                  className="hover:text-[#F2C98A] transition-colors"
                >
                  {SHYNAR_PHONE}
                </a>
              </li>
              <li>
                <a
                  href={SHYNAR_INSTAGRAM}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#F2C98A] transition-colors"
                >
                  {SHYNAR_INSTAGRAM_HANDLE}
                </a>
              </li>
              <li className="text-xs text-[#F2C98A]/80 font-semibold">
                {t('Работаем круглосуточно без выходных', 'Демалыссыз тәулік бойы 24/7')}
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/45">
          <p>
            © {new Date().getFullYear()} SHYNAR FLOWERS • {t('г. Семей', 'Семей қ.')}
          </p>
          <p>
            {t(
              'Свежие цветы • Фото букета перед доставкой',
              'Балғын гүлдер • Жеткізер алдында букет фотосы'
            )}
          </p>
        </div>
      </div>
    </footer>
  );
};
