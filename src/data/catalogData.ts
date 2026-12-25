import { BouquetAddon, BouquetItem, CatalogCategory } from '../types/catalog';

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  'Розы и монобукеты',
  'Авторские букеты',
  'В коробках и корзинах',
  'Комбо и акции',
  'Шары и подарки',
];

export const CATEGORY_KZ_MAP: Record<CatalogCategory | 'Все', string> = {
  Все: 'Барлығы',
  'Розы и монобукеты': 'Раушандар мен монобукеттер',
  'Авторские букеты': 'Авторлық букеттер',
  'В коробках и корзинах': 'Қораптағы гүлдер',
  'Комбо и акции': 'Комбо және науқандар',
  'Шары и подарки': 'Шарлар мен сыйлықтар',
};

export const CATALOG_ADDONS: BouquetAddon[] = [
  {
    id: 'topper',
    name: 'Топпер в букет',
    nameKz: 'Букетке топпер',
    shortName: 'Топпер',
    shortNameKz: 'Топпер',
    price: 600,
  },
  {
    id: 'balloons',
    name: 'Гелиевые шары (3 шт)',
    nameKz: 'Гелий шарлары (3 дана)',
    shortName: 'Шары 3 шт',
    shortNameKz: 'Шарлар 3 дана',
    price: 2400,
  },
  {
    id: 'sweets',
    name: 'Конфеты Raffaello',
    nameKz: 'Raffaello кәмпиттері',
    shortName: 'Raffaello',
    shortNameKz: 'Raffaello',
    price: 2500,
  },
  {
    id: 'bento',
    name: 'Бенто-торт к букету',
    nameKz: 'Букетке бенто-торт',
    shortName: 'Бенто-торт',
    shortNameKz: 'Бенто-торт',
    price: 4500,
  },
];

export interface BranchInfo {
  id: string;
  label: string;
  address: string;
  addressKz: string;
  landmark: string;
  landmarkKz: string;
  hours: string;
  hoursKz: string;
  mapQuery: string;
}

export const SEMEY_BRANCHES: BranchInfo[] = [
  {
    id: 'dulatova',
    label: 'М. Дулатова, 139',
    address: 'ул. М. Дулатова, 139',
    addressKz: 'М. Дулатов көш., 139',
    landmark: 'Центр • у Центрального парка',
    landmarkKz: 'Орталық • Орталық саябақ маңы',
    hours: 'Круглосуточно 24/7',
    hoursKz: 'Тәулік бойы 24/7',
    mapQuery: 'Shynar flowers, улица Миржакипа Дулатова 139, Семей, Казахстан',
  },
  {
    id: 'momyshuly',
    label: 'Б. Момышулы, 21/1',
    address: 'ул. Б. Момышулы, 21/1',
    addressKz: 'Б. Момышұлы көш., 21/1',
    landmark: 'Павильоны у Центрального парка',
    landmarkKz: 'Орталық саябақ жанында',
    hours: 'Круглосуточно 24/7',
    hoursKz: 'Тәулік бойы 24/7',
    mapQuery: 'Shynar flowers, улица Бауыржана Момышулы 21/1, Семей, Казахстан',
  },
  {
    id: 'ustkamenogorskaya',
    label: 'Усть-Каменогорская, 6г/1',
    address: 'ул. Усть-Каменогорская, 6г/1',
    addressKz: 'Өскемен көш., 6г/1',
    landmark: 'Восточный посёлок • р-н ТД «Восток»',
    landmarkKz: 'Шығыс кенті • «Восток» СҮ ауданы',
    hours: 'Круглосуточно 24/7',
    hoursKz: 'Тәулік бойы 24/7',
    mapQuery: 'улица Усть-Каменогорская 6г/1, Семей, Казахстан',
  },
];

export const SHYNAR_PHONE = '+7 (708) 915-49-08';
export const SHYNAR_PHONE_RAW = '+77089154908';
export const SHYNAR_INSTAGRAM = 'https://www.instagram.com/shynar_flowers_semey/';
export const SHYNAR_INSTAGRAM_HANDLE = '@shynar_flowers_semey';

export const CATALOG_ITEMS: BouquetItem[] = [
  // РОЗЫ И МОНОБУКЕТЫ
  {
    id: 'kenya-roses-promo',
    name: 'Розы Кения (Акция от 480 ₸)',
    nameKz: 'Кения раушандары (Науқан 480 ₸-ден)',
    description:
      'Свежие аккуратные бутоны в стильной матовой упаковке с атласной лентой. Бесплатная открытка в комплекте.',
    descriptionKz:
      'Сәнді күңгірт қаптамадағы және атлас лентамен безендірілген жас раушандар. Тегін ашықхат қоса беріледі.',
    price: 7200,
    category: 'Розы и монобукеты',
    badge: 'Акция • 480 ₸/шт',
    badgeKz: 'Науқан • 480 ₸/дана',
    allowAddons: true,
    variants: [
      { label: '15 роз', labelKz: '15 раушан', price: 7200 },
      { label: '25 роз', labelKz: '25 раушан', price: 12000 },
      { label: '51 роза', labelKz: '51 раушан', price: 24480 },
      { label: '101 роза', labelKz: '101 раушан', price: 48480 },
    ],
    image:
      'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'dutch-red-freedom',
    name: 'Голландские алые розы Freedom',
    nameKz: 'Голландиялық қызыл Freedom раушандары',
    description:
      'Крупный бархатный бутон премиум-класса (60–70 см) с глубоким бордово-алым оттенком Shynar Flowers.',
    descriptionKz:
      'Қанық алқызыл түсті ірі барқыт қауызды премиум раушандар (60–70 см).',
    price: 13500,
    category: 'Розы и монобукеты',
    badge: 'Бестселлер',
    badgeKz: 'Хит сатылым',
    allowAddons: true,
    variants: [
      { label: '15 роз', labelKz: '15 раушан', price: 13500 },
      { label: '25 роз', labelKz: '25 раушан', price: 22000 },
      { label: '51 роза', labelKz: '51 раушан', price: 43500 },
      { label: '101 роза', labelKz: '101 раушан', price: 85000 },
    ],
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'white-avalanche-roses',
    name: 'Белоснежные розы Avalanche',
    nameKz: 'Аппақ Avalanche раушандары',
    description:
      'Воздушный монобукет из отборных белых роз для самых нежных признаний, свиданий и торжеств.',
    descriptionKz:
      'Ең нәзік сезімдер мен мерекелерге арналған таңдаулы ақ раушандар монобукеті.',
    price: 13500,
    category: 'Розы и монобукеты',
    allowAddons: true,
    variants: [
      { label: '15 роз', labelKz: '15 раушан', price: 13500 },
      { label: '25 роз', labelKz: '25 раушан', price: 22000 },
      { label: '51 роза', labelKz: '51 раушан', price: 43500 },
    ],
    image:
      'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'spray-peony-roses',
    name: 'Кустовые пионовидные розы',
    nameKz: 'Бұталы пион тәрізді раушандар',
    description:
      'Пышное облако нежно-розовых кустовых роз с множеством бутонов на каждой ветке.',
    descriptionKz:
      'Әр бұтағында көптеген қауызы бар нәзік қызғылт бұталы раушандар шоғы.',
    price: 14500,
    category: 'Розы и монобукеты',
    badge: 'Нежность',
    badgeKz: 'Нәзіктік',
    allowAddons: true,
    variants: [
      { label: '9 веток (S)', labelKz: '9 бұтақ (S)', price: 14500 },
      { label: '15 веток (M)', labelKz: '15 бұтақ (M)', price: 22500 },
      { label: '25 веток (L)', labelKz: '25 бұтақ (L)', price: 36000 },
    ],
    image:
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=85',
  },

  // АВТОРСКИЕ БУКЕТЫ
  {
    id: 'author-hydrangea-cloud',
    name: 'Авторский «Облако гортензий и эустомы»',
    nameKz: '«Гортензия мен эустома бұлты» авторлық букеті',
    description:
      'Воздушная гортензия, трепетная эустома и эвкалипт в фирменной дизайнерской упаковке.',
    descriptionKz:
      'Дизайнерлік қаптамадағы үлпілдек гортензия, нәзік эустома және хош иісті эвкалипт.',
    price: 16500,
    category: 'Авторские букеты',
    badge: 'Выбор флориста',
    badgeKz: 'Флорист таңдауы',
    allowAddons: true,
    variants: [
      { label: 'Размер M', labelKz: 'M өлшемі', price: 16500 },
      { label: 'Размер L', labelKz: 'L өлшемі', price: 24000 },
      { label: 'Размер XL', labelKz: 'XL өлшемі', price: 32000 },
    ],
    image:
      'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'author-peony-blush',
    name: 'Букет «Пудровый комплимент»',
    nameKz: '«Опа түстес комплимент» букеті',
    description:
      'Гармония французских роз, кустовых диантусов и веточек фисташки в пастельной гамме.',
    descriptionKz:
      'Француз раушандары, бұталы диантус пен пісте бұтақтарының пастельді үйлесімі.',
    price: 14900,
    category: 'Авторские букеты',
    allowAddons: true,
    variants: [
      { label: 'Размер S', labelKz: 'S өлшемі', price: 14900 },
      { label: 'Размер M', labelKz: 'M өлшемі', price: 20900 },
      { label: 'Размер L', labelKz: 'L өлшемі', price: 28900 },
    ],
    image:
      'https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'author-crimson-velvet',
    name: 'Авторский «Шынар Бархат»',
    nameKz: '«Шынар Барқыт» авторлық букеті',
    description:
      'Фирменная композиция в винно-бордовых и кремовых тонах: эквадорские розы, альстромерия и скиммия.',
    descriptionKz:
      'Қою қызыл-күрең және кілегей реңктегі фирмалық композиция: эквадор раушаны мен альстромерия.',
    price: 18500,
    category: 'Авторские букеты',
    badge: 'Фирменный стиль',
    badgeKz: 'Фирмалық стиль',
    allowAddons: true,
    variants: [
      { label: 'Размер M', labelKz: 'M өлшемі', price: 18500 },
      { label: 'Размер L', labelKz: 'L өлшемі', price: 26500 },
    ],
    image:
      'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'author-chamomile-meadow',
    name: 'Ромашковое настроение (Матрикария)',
    nameKz: 'Түймедақ көңіл-күйі (Матрикария)',
    description:
      'Солнечное и тёплое облако нежных садовых ромашек матрикарии в крафтовом оформлении.',
    descriptionKz:
      'Крафт қаптамадағы нәзік бақша түймедақтарының шуақты шоғы.',
    price: 11500,
    category: 'Авторские букеты',
    allowAddons: true,
    variants: [
      { label: '15 веток', labelKz: '15 бұтақ', price: 11500 },
      { label: '25 веток', labelKz: '25 бұтақ', price: 17500 },
    ],
    image:
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85',
  },

  // В КОРОБКАХ И КОРЗИНАХ
  {
    id: 'hatbox-pastel-luxury',
    name: 'Шляпная коробка «Нежность Семея»',
    nameKz: '«Семей нәзіктігі» шляпа қорабы',
    description:
      'Не требует вазы: цветы питаются от флористической губки и долго сохраняют первозданную свежесть.',
    descriptionKz:
      'Ваза қажет емес: гүлдер арнайы флористикалық губкада ұзақ уақыт балғындығын сақтайды.',
    price: 17500,
    category: 'В коробках и корзинах',
    badge: 'Не нужна ваза',
    badgeKz: 'Ваза қажет емес',
    allowAddons: true,
    variants: [
      { label: 'Коробка M', labelKz: 'M қорабы', price: 17500 },
      { label: 'Коробка L', labelKz: 'L қорабы', price: 24500 },
    ],
    image:
      'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'box-strawberry-chocolate',
    name: 'Бокс «Розы и клубника в шоколаде»',
    nameKz: '«Раушандар мен шоколадтағы құлпынай» боксы',
    description:
      'Роскошная шкатулка-сердце из живых роз и свежей отборной клубники в бельгийском шоколаде.',
    descriptionKz:
      'Тірі раушандар мен бельгиялық шоколадпен көмкерілген жас құлпынайдан жиналған жүрек-қорап.',
    price: 19900,
    category: 'В коробках и корзинах',
    badge: 'Вау-эффект',
    badgeKz: 'Ерекше сыйлық',
    allowAddons: true,
    sizeLabel: 'Box M',
    image:
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'royal-wicker-basket',
    name: 'Плетёная корзина для мамы и юбилея',
    nameKz: 'Анаға және мерейтойға арналған себет',
    description:
      'Торжественная плетёная корзина из роз, кустовых хризантем, эустомы и свежей зелени.',
    descriptionKz:
      'Раушан, хризантема, эустома және жасыл желектен өрілген салтанатты себет.',
    price: 27900,
    category: 'В коробках и корзинах',
    allowAddons: true,
    variants: [
      { label: 'Корзина M', labelKz: 'M себеті', price: 27900 },
      { label: 'Корзина VIP', labelKz: 'VIP себеті', price: 44900 },
    ],
    image:
      'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=900&q=85',
  },

  // КОМБО И АКЦИИ
  {
    id: 'combo-bouquet-bento',
    name: 'Комбо «Букет + Бенто-торт»',
    nameKz: '«Букет + Бенто-торт» комбо-жиынтығы',
    description:
      'Главный хит Shynar Flowers: нежный сборный букет + свежий авторский бенто-торт со свечкой и ложечкой.',
    descriptionKz:
      'Shynar Flowers хиті: нәзік букет + майшам мен қасығы бар жаңа піскен авторлық бенто-торт.',
    price: 10900,
    category: 'Комбо и акции',
    badge: 'Хит акции!',
    badgeKz: 'Науқан хиті!',
    allowAddons: true,
    variants: [
      { label: 'Стандарт', labelKz: 'Стандарт', price: 10900 },
      { label: 'Премиум (25 роз)', labelKz: 'Премиум (25 раушан)', price: 16900 },
    ],
    image:
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'combo-25-raffaello-balloons',
    name: 'Комбо «25 роз + Raffaello + 5 шаров»',
    nameKz: '«25 раушан + Raffaello + 5 шар» комбосы',
    description:
      'Готовый праздник под ключ: букет из 25 свежих роз, коробка конфет Raffaello и фонтан из 5 гелиевых шаров.',
    descriptionKz:
      'Дайын мерекелік жиынтық: 25 раушан букеті, Raffaello кәмпиті және 5 гелий шары.',
    price: 18900,
    category: 'Комбо и акции',
    badge: 'Выгода -15%',
    badgeKz: 'Тиімді -15%',
    allowAddons: false,
    sizeLabel: 'Полный сет',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'combo-101-grand',
    name: 'Гранд-букет «101 роза Люкс»',
    nameKz: '«101 раушан Люкс» гранд-букеті',
    description:
      'Впечатляющий букет из 101 свежей розы с бесплатной VIP-доставкой по г. Семей и открыткой в конверте.',
    descriptionKz:
      'Семей қаласы бойынша тегін VIP-жеткізілімі және конверттегі ашықхаты бар 101 раушан букеті.',
    price: 48480,
    category: 'Комбо и акции',
    badge: 'VIP подарок',
    badgeKz: 'VIP сыйлық',
    allowAddons: true,
    variants: [
      { label: 'Кения 40 см', labelKz: 'Кения 40 см', price: 48480 },
      { label: 'Голландия 60 см', labelKz: 'Голландия 60 см', price: 85000 },
    ],
    image:
      'https://images.unsplash.com/photo-1548094990-c16ca90f1f0d?auto=format&fit=crop&w=900&q=85',
  },

  // ШАРЫ И ПОДАРКИ
  {
    id: 'helium-balloons-fountain',
    name: 'Фонтан из 7 гелиевых шаров',
    nameKz: '7 гелий шарынан тұратын фонтан',
    description:
      'Стойкие хромированные и пастельные шары с обработкой Hi-Float на грузике к вашему букету.',
    descriptionKz:
      'Букетке қосымша Hi-Float өңдеуі бар берік хромдалған және пастельді гелий шарлары.',
    price: 5600,
    category: 'Шары и подарки',
    sizeLabel: '7 шт',
    allowAddons: false,
    image:
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'plush-teddy-bear',
    name: 'Плюшевый мишка Тедди (80 см)',
    nameKz: 'Жұмсақ Тедди қонжығы (80 см)',
    description:
      'Мягкий пушистый медведь с бантом — идеальное дополнение к букету роз для любимой или ребёнка.',
    descriptionKz:
      'Бантигі бар жұмсақ қонжық — раушан букетіне керемет қосымша сыйлық.',
    price: 9500,
    category: 'Шары и подарки',
    sizeLabel: '80 см',
    allowAddons: false,
    image:
      'https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'bento-cake-gift',
    name: 'Авторский Бенто-торт в боксе',
    nameKz: 'Қораптағы авторлық Бенто-торт',
    description:
      'Нежный сливочно-ягодный бенто-торт (450 г) с индивидуальной надписью по вашему желанию.',
    descriptionKz:
      'Сіздің қалауыңыз бойынша жазуы бар нәзік кілегейлі-жидекті бенто-торт (450 г).',
    price: 4900,
    category: 'Шары и подарки',
    sizeLabel: '450 г',
    allowAddons: false,
    image:
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85',
  },
];

export const formatPrice = (price: number): string => {
  return `${price.toLocaleString('ru-RU')} ₸`;
};
