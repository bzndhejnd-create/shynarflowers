import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Plus,
  Minus,
  Search,
  Gift,
  Check,
  Sparkles,
  PartyPopper,
  Cake,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from 'lucide-react';
import {
  CATALOG_ADDONS,
  CATALOG_CATEGORIES,
  CATALOG_ITEMS,
  CATEGORY_KZ_MAP,
  formatPrice,
} from '../data/catalogData';
import {
  BouquetAddon,
  BouquetItem,
  BouquetVariant,
  CatalogCategory,
} from '../types/catalog';
import { buildCartKey, useCart } from '../context/CartContext';
import { usePreferences } from '../context/PreferencesContext';

interface CatalogSectionProps {
  activeCategory: CatalogCategory | 'Все';
  onCategoryChange: (category: CatalogCategory | 'Все') => void;
}

type BudgetFilter = 'all' | 'under15' | '15to30' | 'vip30';

interface LightboxState {
  title: string;
  slides: string[];
  index: number;
}

const AddonIcon: React.FC<{ id: BouquetAddon['id'] }> = ({ id }) => {
  if (id === 'topper') return <Sparkles className="w-5 h-5" />;
  if (id === 'balloons') return <PartyPopper className="w-5 h-5" />;
  if (id === 'bento') return <Cake className="w-5 h-5" />;
  return <Gift className="w-5 h-5" />;
};

const buildUniqueSlides = (
  primary: string,
  variantGallery?: string[],
  itemGallery?: string[]
): string[] => {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const src of [
    primary,
    ...(variantGallery ?? []),
    ...(itemGallery ?? []),
  ]) {
    if (src && !seen.has(src)) {
      seen.add(src);
      out.push(src);
    }
  }
  return out;
};

const BouquetCard: React.FC<{
  item: BouquetItem;
  onOpenLightbox: (state: LightboxState) => void;
}> = ({ item, onOpenLightbox }) => {
  const { addToCart, updateQuantity, getItemQuantity } = useCart();
  const { lang, t } = usePreferences();
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedAddonIds, setSelectedAddonIds] = useState<BouquetAddon['id'][]>([]);
  const [slideIdx, setSlideIdx] = useState(0);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);

  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef<number>(0);

  const activeVariant: BouquetVariant | undefined = item.variants?.[selectedVariantIdx];
  const selectedAddons = CATALOG_ADDONS.filter((a) => selectedAddonIds.includes(a.id));
  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);

  const basePrice = activeVariant?.price ?? item.price;
  const displayPrice = basePrice + addonsTotal;
  const canonicalSize = activeVariant?.label ?? item.sizeLabel;
  const primaryImage = activeVariant?.image ?? item.image;

  const slides = buildUniqueSlides(
    primaryImage,
    activeVariant?.gallery,
    item.gallery
  );

  useEffect(() => {
    setSlideIdx(0);
  }, [selectedVariantIdx]);

  const safeSlideIdx = slideIdx < slides.length ? slideIdx : 0;
  const currentSlideImage = slides[safeSlideIdx] || primaryImage;

  const goPrevSlide = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (slides.length <= 1) return;
    setSlideDir(-1);
    setSlideIdx((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNextSlide = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (slides.length <= 1) return;
    setSlideDir(1);
    setSlideIdx((prev) => (prev + 1) % slides.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchDeltaX.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null) return;
    const dx = touchDeltaX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 36 && slides.length > 1) {
      if (dx < 0) {
        goNextSlide();
      } else {
        goPrevSlide();
      }
    }
  };

  const displaySize =
    lang === 'kz'
      ? activeVariant?.labelKz || activeVariant?.label || item.sizeLabel
      : canonicalSize;

  const qty = getItemQuantity(item.id, canonicalSize, selectedAddons);
  const cartKey = buildCartKey(item.id, canonicalSize, selectedAddons);

  const toggleAddon = (id: BouquetAddon['id']) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const title = lang === 'kz' ? item.nameKz : item.name;
  const desc = lang === 'kz' ? item.descriptionKz : item.description;
  const badgeText = lang === 'kz' ? item.badgeKz || item.badge : item.badge;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="group bg-white dark:bg-[#1D1315] rounded-2xl overflow-hidden border border-[#1C1415]/8 dark:border-white/10 hover:border-[#9B1115]/45 dark:hover:border-[#F2C98A]/45 hover:shadow-lg transition-all flex flex-col"
    >
      {/* Swipeable Multi-Photo Carousel */}
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onClick={() => {
          if (Math.abs(touchDeltaX.current) < 10) {
            onOpenLightbox({
              title,
              slides,
              index: safeSlideIdx,
            });
          }
        }}
        className="relative aspect-[4/5] overflow-hidden bg-[#FAF7F5] dark:bg-[#120C0D] select-none cursor-zoom-in"
      >
        <AnimatePresence initial={false} custom={slideDir} mode="popLayout">
          <motion.img
            key={currentSlideImage}
            src={currentSlideImage}
            alt={`${title} — фото ${safeSlideIdx + 1}`}
            loading="lazy"
            custom={slideDir}
            initial={{ opacity: 0.25, x: slideDir * 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -slideDir * 36 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
          />
        </AnimatePresence>

        {/* Top-Left Promo Badge */}
        {badgeText && (
          <span
            className={`absolute top-3 left-3 z-10 text-[11px] font-extrabold px-2.5 py-1 rounded-lg shadow-sm ${
              badgeText.includes('Акция') ||
              badgeText.includes('Науқан') ||
              badgeText.includes('Хит')
                ? 'bg-[#F2C98A] text-[#1C1415]'
                : 'bg-[#9B1115] text-white'
            }`}
          >
            {badgeText}
          </span>
        )}

        {/* Top-Right Photo Counter & Zoom Pill */}
        {slides.length > 1 && (
          <div className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-[11px] font-bold">
            <span>
              {safeSlideIdx + 1}/{slides.length}
            </span>
            <Expand className="w-3 h-3 opacity-80" />
          </div>
        )}

        {/* Prev / Next Arrows */}
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrevSlide}
              aria-label={t('Предыдущее фото', 'Алдыңғы фото')}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/45 hover:bg-[#9B1115] text-white backdrop-blur-sm flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-all cursor-pointer shadow-md"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNextSlide}
              aria-label={t('Следующее фото', 'Келесі фото')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/45 hover:bg-[#9B1115] text-white backdrop-blur-sm flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-all cursor-pointer shadow-md"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Bottom Pagination Dots */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md"
            >
              {slides.map((src, idx) => {
                const activeDot = idx === safeSlideIdx;
                return (
                  <button
                    key={src}
                    type="button"
                    aria-label={`Фото ${idx + 1}`}
                    onClick={() => {
                      setSlideDir(idx > safeSlideIdx ? 1 : -1);
                      setSlideIdx(idx);
                    }}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      activeDot
                        ? 'w-5 bg-[#F2C98A]'
                        : 'w-1.5 bg-white/60 hover:bg-white'
                    }`}
                  />
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
        <div className="space-y-3">
          <div>
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3 className="text-base sm:text-lg font-extrabold text-[#1C1415] dark:text-white leading-snug">
                {title}
              </h3>
              {displaySize && !item.variants && (
                <span className="text-xs font-semibold text-[#1C1415]/45 dark:text-white/45 shrink-0 pt-0.5">
                  {displaySize}
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-[#1C1415]/65 dark:text-white/65 leading-relaxed line-clamp-2">
              {desc}
            </p>
          </div>

          {/* Stem Count / Bouquet Size Selector */}
          {item.variants && item.variants.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {item.variants.map((variant, idx) => {
                const isSelected = idx === selectedVariantIdx;
                const vLabel =
                  lang === 'kz' && variant.labelKz ? variant.labelKz : variant.label;
                return (
                  <button
                    key={variant.label}
                    type="button"
                    onClick={() => setSelectedVariantIdx(idx)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#9B1115] dark:bg-[#F2C98A] text-white dark:text-[#1C1415]'
                        : 'bg-[#FAF7F5] dark:bg-white/8 text-[#1C1415]/70 dark:text-white/70 hover:bg-[#9B1115]/10'
                    }`}
                  >
                    {vLabel}
                  </button>
                );
              })}
            </div>
          )}

          {/* 1-Click Gift Add-ons */}
          {item.allowAddons !== false && (
            <div className="pt-0.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#1C1415]/45 dark:text-white/45 mb-1.5">
                + {t('Дополнить подарок', 'Сыйлықты толықтыру')}
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {CATALOG_ADDONS.map((addon) => {
                  const active = selectedAddonIds.includes(addon.id);
                  const addonLabel =
                    lang === 'kz' ? addon.shortNameKz : addon.shortName;
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`px-2 py-1.5 rounded-lg border text-[11px] font-bold flex items-center justify-between gap-1 transition-all cursor-pointer ${
                        active
                          ? 'bg-[#9B1115]/10 dark:bg-[#F2C98A]/18 border-[#9B1115] dark:border-[#F2C98A] text-[#9B1115] dark:text-[#F2C98A]'
                          : 'bg-[#FAF7F5] dark:bg-white/5 border-transparent text-[#1C1415]/70 dark:text-white/70 hover:border-[#9B1115]/30'
                      }`}
                    >
                      <span className="truncate flex items-center gap-1">
                        {active && <Check className="w-3 h-3 shrink-0" />}
                        {addonLabel}
                      </span>
                      <span className="shrink-0 opacity-85">+{addon.price}₸</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Price + Cart Stepper */}
        <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#1C1415]/6 dark:border-white/8">
          <div>
            <span className="text-lg font-extrabold text-[#1C1415] dark:text-white">
              {formatPrice(displayPrice)}
            </span>
            {addonsTotal > 0 && (
              <span className="block text-[10px] font-bold text-[#9B1115] dark:text-[#F2C98A]">
                {t('с подарками', 'қосымшамен')} (+{formatPrice(addonsTotal)})
              </span>
            )}
          </div>

          {qty === 0 ? (
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() =>
                addToCart(
                  { ...item, image: primaryImage },
                  activeVariant,
                  selectedAddons
                )
              }
              className="px-4 py-2.5 rounded-xl bg-[#9B1115] text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 hover:bg-[#7A0C10] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4 text-[#F2C98A]" />
              {t('Заказать', 'Себетке')}
            </motion.button>
          ) : (
            <div className="inline-flex items-center gap-2 bg-[#9B1115] text-white rounded-xl p-1">
              <button
                onClick={() => updateQuantity(cartKey, qty - 1)}
                aria-label="Уменьшить количество"
                className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white/15 transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs font-extrabold min-w-[18px] text-center">
                {qty}
              </span>
              <button
                onClick={() => updateQuantity(cartKey, qty + 1)}
                aria-label="Увеличить количество"
                className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white/15 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  activeCategory,
  onCategoryChange,
}) => {
  const { lang, t } = usePreferences();
  const [searchQuery, setSearchQuery] = useState('');
  const [budget, setBudget] = useState<BudgetFilter>('all');
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const lbTouchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index + 1) % prev.slides.length }
            : null
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.slides.length) % prev.slides.length,
              }
            : null
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const filteredItems = CATALOG_ITEMS.filter((item) => {
    const matchesCategory =
      activeCategory === 'Все' || item.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      q === '' ||
      item.name.toLowerCase().includes(q) ||
      item.nameKz.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.descriptionKz.toLowerCase().includes(q);

    const minItemPrice = item.variants?.[0]?.price ?? item.price;
    const matchesBudget =
      budget === 'all' ||
      (budget === 'under15' && minItemPrice <= 15000) ||
      (budget === '15to30' && minItemPrice > 15000 && minItemPrice <= 30000) ||
      (budget === 'vip30' && minItemPrice > 30000);

    return matchesCategory && matchesSearch && matchesBudget;
  });

  const categoriesWithAll: (CatalogCategory | 'Все')[] = [
    'Все',
    ...CATALOG_CATEGORIES,
  ];

  const budgetOptions: { value: BudgetFilter; label: string }[] = [
    { value: 'all', label: t('Любой бюджет', 'Кез келген баға') },
    { value: 'under15', label: t('До 15 000 ₸', '15 000 ₸ дейін') },
    { value: '15to30', label: '15 000 – 30 000 ₸' },
    { value: 'vip30', label: 'VIP 30 000+ ₸' },
  ];

  return (
    <section
      id="catalog"
      className="py-10 sm:py-14 bg-[#FAF7F5] dark:bg-[#120C0D] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header + Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9B1115] dark:text-[#F2C98A]">
              {t('Онлайн-витрина • Свежие цветы 24/7', 'Онлайн-витрина • Жас гүлдер 24/7')}
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-[#1C1415] dark:text-white mt-1">
              {t('Каталог букетов Shynar Flowers', 'Shynar Flowers букеттер каталогы')}
            </h2>
          </div>

          <div className="relative w-full md:w-76">
            <Search className="w-4 h-4 text-[#1C1415]/40 dark:text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t(
                'Найти розы, гортензии, бенто-торт...',
                'Раушан, гортензия, бенто-торт іздеу...'
              )}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#1D1315] border border-[#1C1415]/10 dark:border-white/10 text-sm text-[#1C1415] dark:text-white placeholder:text-[#1C1415]/40 dark:placeholder:text-white/40 focus:outline-none focus:border-[#9B1115] dark:focus:border-[#F2C98A]"
            />
          </div>
        </div>

        {/* Quick Budget Filter */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {budgetOptions.map((opt) => {
            const active = budget === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setBudget(opt.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#9B1115]/15 dark:bg-[#F2C98A]/20 text-[#9B1115] dark:text-[#F2C98A] border border-[#9B1115]/40 dark:border-[#F2C98A]/40'
                    : 'bg-white/70 dark:bg-[#1D1315]/70 text-[#1C1415]/65 dark:text-white/65 border border-[#1C1415]/8 dark:border-white/8 hover:border-[#9B1115]/30'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Sticky Category Strip */}
        <div className="sticky top-16 sm:top-20 z-30 bg-[#FAF7F5]/95 dark:bg-[#120C0D]/95 backdrop-blur-md py-3 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 border-b border-[#1C1415]/6 dark:border-white/8 transition-colors">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {categoriesWithAll.map((category) => {
              const isActive = activeCategory === category;
              const catLabel = lang === 'kz' ? CATEGORY_KZ_MAP[category] : category;
              return (
                <button
                  key={category}
                  onClick={() => onCategoryChange(category)}
                  className={`shrink-0 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#9B1115] dark:bg-[#F2C98A] text-white dark:text-[#1C1415] shadow-sm'
                      : 'bg-white dark:bg-[#1D1315] text-[#1C1415]/75 dark:text-white/75 border border-[#1C1415]/8 dark:border-white/10 hover:border-[#9B1115]'
                  }`}
                >
                  {catLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gift Add-ons Showcase Strip */}
        <div className="mb-8 rounded-3xl bg-[#F5ECEA] dark:bg-[#1D1315] border border-[#9B1115]/12 dark:border-white/10 p-5 sm:p-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <Gift className="w-5 h-5 text-[#9B1115] dark:text-[#F2C98A]" />
              <h3 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-[#9B1115] dark:text-[#F2C98A]">
                {t(
                  'Приятные дополнения к любому букету в 1 клик',
                  'Кез келген букетке 1 батырмамен қосымша сыйлықтар'
                )}
              </h3>
            </div>
            <span className="text-xs font-bold text-[#1C1415]/65 dark:text-white/65">
              {t(
                '💌 Фирменная открытка с вашим текстом — бесплатно!',
                '💌 Тілек жазылған фирмалық ашықхат — тегін!'
              )}
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {CATALOG_ADDONS.map((addon) => (
              <div
                key={addon.id}
                className="flex items-center gap-3 bg-white/85 dark:bg-[#120C0D]/75 rounded-2xl p-3.5 border border-[#1C1415]/6 dark:border-white/8"
              >
                <div className="w-10 h-10 rounded-xl bg-[#9B1115]/10 dark:bg-[#F2C98A]/15 text-[#9B1115] dark:text-[#F2C98A] flex items-center justify-center shrink-0">
                  <AddonIcon id={addon.id} />
                </div>
                <div className="leading-snug">
                  <p className="text-xs sm:text-sm font-bold text-[#1C1415] dark:text-white">
                    {lang === 'kz' ? addon.nameKz : addon.name}
                  </p>
                  <p className="text-sm font-extrabold text-[#9B1115] dark:text-[#F2C98A] mt-0.5">
                    +{formatPrice(addon.price)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bouquet Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-white dark:bg-[#1D1315] rounded-2xl p-12 text-center border border-[#1C1415]/8 dark:border-white/10">
            <p className="text-lg font-bold text-[#1C1415] dark:text-white">
              {t('Букеты по фильтру не найдены', 'Сүзгі бойынша букет табылмады')}
            </p>
            <p className="text-sm text-[#1C1415]/60 dark:text-white/60 mt-1">
              {t(
                'Сбросьте фильтр бюджета или выберите категорию «Все».',
                'Баға сүзгісін тазалаңыз немесе «Барлығы» санатын таңдаңыз.'
              )}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredItems.map((item) => (
              <BouquetCard
                key={item.id}
                item={item}
                onOpenLightbox={setLightbox}
              />
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Swipeable Photo Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            onTouchStart={(e) => {
              lbTouchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (lbTouchStartX.current === null) return;
              const dx = e.changedTouches[0].clientX - lbTouchStartX.current;
              lbTouchStartX.current = null;
              if (Math.abs(dx) > 40 && lightbox.slides.length > 1) {
                setLightbox((prev) =>
                  prev
                    ? {
                        ...prev,
                        index:
                          dx < 0
                            ? (prev.index + 1) % prev.slides.length
                            : (prev.index - 1 + prev.slides.length) %
                              prev.slides.length,
                      }
                    : null
                );
              }
            }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4 select-none"
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl flex items-center justify-between text-white mb-3 px-1"
            >
              <div>
                <p className="text-sm sm:text-base font-extrabold leading-tight">
                  {lightbox.title}
                </p>
                <p className="text-xs text-white/65">
                  {t('Фото', 'Фото')} {lightbox.index + 1} / {lightbox.slides.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Закрыть"
                className="p-2 rounded-xl bg-white/12 hover:bg-white/25 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Center Image + Arrows */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg max-h-[75vh] flex items-center justify-center"
            >
              <img
                key={lightbox.slides[lightbox.index]}
                src={lightbox.slides[lightbox.index]}
                alt={lightbox.title}
                className="max-h-[74vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
              />

              {lightbox.slides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                (prev.index - 1 + prev.slides.length) %
                                prev.slides.length,
                            }
                          : null
                      )
                    }
                    aria-label="Предыдущее фото"
                    className="absolute left-2 sm:-left-14 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-[#9B1115] text-white flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index + 1) % prev.slides.length,
                            }
                          : null
                      )
                    }
                    aria-label="Следующее фото"
                    className="absolute right-2 sm:-right-14 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-[#9B1115] text-white flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            {lightbox.slides.length > 1 && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-2 mt-4 overflow-x-auto max-w-full px-2 py-1"
              >
                {lightbox.slides.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() =>
                      setLightbox((prev) => (prev ? { ...prev, index: idx } : null))
                    }
                    className={`w-13 h-15 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                      idx === lightbox.index
                        ? 'border-[#F2C98A] scale-105'
                        : 'border-transparent opacity-55 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={src}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
