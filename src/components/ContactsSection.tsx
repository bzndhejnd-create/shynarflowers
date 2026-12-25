import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Instagram, Navigation, ChevronRight } from 'lucide-react';
import {
  BranchInfo,
  SEMEY_BRANCHES,
  SHYNAR_INSTAGRAM,
  SHYNAR_INSTAGRAM_HANDLE,
  SHYNAR_PHONE,
  SHYNAR_PHONE_RAW,
} from '../data/catalogData';
import { usePreferences } from '../context/PreferencesContext';

export const ContactsSection: React.FC = () => {
  const { lang, t } = usePreferences();
  const [selectedBranch, setSelectedBranch] = useState<BranchInfo>(SEMEY_BRANCHES[0]);

  const googleMapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    selectedBranch.mapQuery
  )}&hl=${lang === 'kz' ? 'kk' : 'ru'}&z=16&output=embed`;

  const googleMapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    selectedBranch.mapQuery
  )}`;

  const branchAddr =
    lang === 'kz' ? selectedBranch.addressKz : selectedBranch.address;

  return (
    <section
      id="contacts"
      className="py-16 sm:py-24 bg-[#FAF7F5] dark:bg-[#120C0D] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9B1115] dark:text-[#F2C98A]">
              {t('Наши салоны • г. Семей', 'Біздің салондар • Семей қ.')}
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-[#1C1415] dark:text-white mt-1">
              {t('3 салона цветов — работаем 24/7', '3 гүл салоны — тәулік бойы 24/7')}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:${SHYNAR_PHONE_RAW}`}
              className="inline-flex items-center gap-2 bg-white dark:bg-[#1D1315] px-4 py-2.5 rounded-xl border border-[#1C1415]/10 dark:border-white/10 text-sm font-bold text-[#1C1415] dark:text-white hover:border-[#9B1115] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#9B1115] dark:text-[#F2C98A]" />
              {SHYNAR_PHONE}
            </a>
            <a
              href={SHYNAR_INSTAGRAM}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-white dark:bg-[#1D1315] px-4 py-2.5 rounded-xl border border-[#1C1415]/10 dark:border-white/10 text-sm font-bold text-[#1C1415] dark:text-white hover:border-[#9B1115] transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#9B1115] dark:text-[#F2C98A]" />
              {SHYNAR_INSTAGRAM_HANDLE}
            </a>
          </div>
        </div>

        {/* Split Map Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: List of all 3 Semey Branches */}
          <div className="lg:col-span-5 bg-white dark:bg-[#1D1315] rounded-3xl p-4 sm:p-5 border border-[#1C1415]/8 dark:border-white/10 shadow-sm flex flex-col justify-between gap-4 transition-colors">
            <div className="space-y-2.5">
              {SEMEY_BRANCHES.map((branch) => {
                const isActive = selectedBranch.id === branch.id;
                const displayAddr =
                  lang === 'kz' ? branch.addressKz : branch.address;
                const landmark =
                  lang === 'kz' ? branch.landmarkKz : branch.landmark;
                const hours = lang === 'kz' ? branch.hoursKz : branch.hours;
                return (
                  <button
                    key={branch.id}
                    onClick={() => setSelectedBranch(branch)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                      isActive
                        ? 'bg-[#9B1115] text-white border-[#9B1115] shadow-sm'
                        : 'bg-[#FAF7F5] dark:bg-[#120C0D] text-[#1C1415] dark:text-white border-transparent hover:border-[#9B1115]/30'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <MapPin
                        className={`w-4 h-4 mt-1 shrink-0 ${
                          isActive
                            ? 'text-[#F2C98A]'
                            : 'text-[#9B1115] dark:text-[#F2C98A]'
                        }`}
                      />
                      <div>
                        <p className="text-sm font-extrabold">{displayAddr}</p>
                        <p
                          className={`text-xs mt-0.5 ${
                            isActive
                              ? 'text-white/85'
                              : 'text-[#1C1415]/65 dark:text-white/60'
                          }`}
                        >
                          {landmark}
                        </p>
                        <p
                          className={`text-xs flex items-center gap-1 mt-1 font-semibold ${
                            isActive
                              ? 'text-[#F2C98A]'
                              : 'text-[#9B1115] dark:text-[#F2C98A]'
                          }`}
                        >
                          <Clock className="w-3 h-3" />
                          {hours}
                        </p>
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 ${
                        isActive
                          ? 'text-[#F2C98A]'
                          : 'text-[#1C1415]/30 dark:text-white/30'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <motion.a
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              href={googleMapsDirectionsUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3.5 px-5 rounded-xl bg-[#1C1415] dark:bg-[#F2C98A] text-white dark:text-[#1C1415] text-sm font-extrabold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
            >
              <Navigation className="w-4 h-4 text-[#F2C98A] dark:text-[#1C1415]" />
              {t('Построить маршрут в Google Maps', 'Google Maps бағыты')}
            </motion.a>
          </div>

          {/* Right: Interactive Google Maps Embed */}
          <div className="lg:col-span-7 relative min-h-[380px] sm:min-h-[460px] rounded-3xl overflow-hidden border border-[#1C1415]/10 dark:border-white/10 shadow-sm bg-[#EADFD9]/40">
            <iframe
              key={selectedBranch.id + lang}
              title={`SHYNAR FLOWERS — ${branchAddr}`}
              src={googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="w-full h-full min-h-[380px] sm:min-h-[460px] border-0"
            />

            <div className="pointer-events-none absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 dark:bg-[#1D1315]/95 backdrop-blur-md px-4 py-3 rounded-2xl border border-[#1C1415]/10 dark:border-white/10 shadow-lg flex items-center gap-3">
              <img
                src="/images/shynar-logo.png"
                alt="SHYNAR FLOWERS"
                className="w-10 h-10 rounded-xl object-cover bg-[#9B1115] shrink-0"
              />
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#9B1115] dark:text-[#F2C98A]">
                  {t('SHYNAR FLOWERS • 24/7 Семей', 'SHYNAR FLOWERS • 24/7 Семей қ.')}
                </p>
                <p className="text-sm font-bold text-[#1C1415] dark:text-white">
                  {branchAddr}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
