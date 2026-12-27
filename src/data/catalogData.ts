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
  'В коробках и корзинах': 'Қораптар мен себеттер',
  'Комбо и акции': 'Комбо және науқандар',
  'Шары и подарки': 'Ойыншықтар мен сыйлықтар',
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
    name: 'Raffaello / Ferrero',
    nameKz: 'Raffaello / Ferrero',
    shortName: 'Raffaello',
    shortNameKz: 'Raffaello',
    price: 2800,
  },
  {
    id: 'bento',
    name: 'Бенто-торт к букету',
    nameKz: 'Букетке бенто-торт',
    shortName: 'Бенто-торт',
    shortNameKz: 'Бенто-торт',
    price: 4800,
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
  // ======================== РОЗЫ И МОНОБУКЕТЫ ========================
  {
    id: 'promo-roses-480',
    name: 'Акционные розы Shynar (от 480 ₸/шт)',
    nameKz: 'Shynar науқандық раушандары (480 ₸/дана)',
    description:
      'Свежие бархатные розы в матовой корейской упаковке с атласной лентой. Доступны красные, белые и розовые оттенки (от 11 до 101 розы).',
    descriptionKz:
      'Күңгірт қаптамадағы және атлас лентасы бар балғын раушандар. Қызыл, ақ және қызғылт түстерде (11-ден 101 раушанға дейін).',
    price: 5300,
    category: 'Розы и монобукеты',
    badge: 'Акция • от 480 ₸',
    badgeKz: 'Науқан • 480 ₸-ден',
    allowAddons: true,
    variants: [
      {
        label: '11 роз',
        labelKz: '11 раушан',
        price: 5300,
        image: '/images/bouquets/studio-11-crimson-roses.jpg',
        gallery: [
          '/images/bouquets/ai-crimson-macro.jpg',
          '/images/bouquets/studio-15-dutch-white-roses.jpg',
        ],
      },
      {
        label: '15 роз',
        labelKz: '15 раушан',
        price: 7300,
        image: '/images/bouquets/studio-11-crimson-roses.jpg',
        gallery: [
          '/images/bouquets/ai-crimson-macro.jpg',
          'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=900&q=88',
        ],
      },
      {
        label: '25 роз',
        labelKz: '25 раушан',
        price: 12000,
        image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=900&q=88',
        gallery: [
          '/images/bouquets/studio-11-crimson-roses.jpg',
          '/images/bouquets/ai-crimson-macro.jpg',
        ],
      },
      {
        label: '51 роза',
        labelKz: '51 раушан',
        price: 24480,
        image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=88',
        gallery: [
          '/images/bouquets/ai-crimson-macro.jpg',
          '/images/bouquets/studio-11-crimson-roses.jpg',
        ],
      },
      {
        label: '101 роза',
        labelKz: '101 раушан',
        price: 48480,
        image: 'https://images.unsplash.com/photo-1548094990-c16ca90f1f0d?auto=format&fit=crop&w=900&q=88',
        gallery: [
          '/images/bouquets/ai-crimson-macro.jpg',
          '/images/bouquets/ai-white-roses-macro.jpg',
        ],
      },
    ],
    image: '/images/bouquets/studio-11-crimson-roses.jpg',
    gallery: [
      '/images/bouquets/ai-crimson-macro.jpg',
      '/images/bouquets/studio-15-dutch-white-roses.jpg',
      'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=900&q=88',
    ],
  },
  {
    id: 'dutch-meter-roses',
    name: 'Голландские метровые розы (100 см)',
    nameKz: 'Голландиялық метрлік раушандар (100 см)',
    description:
      'Мега-акция Shynar Flowers: высокие королевские метровые розы с крупным плотным бутоном (белые и бордовые). Доступно в Kaspi Red.',
    descriptionKz:
      'Shynar Flowers мега-науқаны: ірі қауызды ұзын метрлік раушандар. Kaspi Red арқылы бөліп төлеу бар.',
    price: 18500,
    category: 'Розы и монобукеты',
    badge: 'Мега-акция • 1 метр',
    badgeKz: 'Мега-науқан • 1 метр',
    allowAddons: true,
    variants: [
      {
        label: '15 метровых',
        labelKz: '15 метрлік',
        price: 18500,
        image: '/images/bouquets/studio-15-dutch-white-roses.jpg',
        gallery: [
          '/images/bouquets/ai-white-roses-macro.jpg',
          '/images/bouquets/ai-crimson-macro.jpg',
        ],
      },
      {
        label: '51 метровая',
        labelKz: '51 метрлік',
        price: 52000,
        image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=900&q=88',
        gallery: [
          '/images/bouquets/studio-15-dutch-white-roses.jpg',
          '/images/bouquets/ai-crimson-macro.jpg',
        ],
      },
      {
        label: '101 метровая',
        labelKz: '101 метрлік',
        price: 102000,
        image: 'https://images.unsplash.com/photo-1548094990-c16ca90f1f0d?auto=format&fit=crop&w=900&q=88',
        gallery: [
          '/images/bouquets/ai-crimson-macro.jpg',
          '/images/bouquets/studio-15-dutch-white-roses.jpg',
        ],
      },
    ],
    image: '/images/bouquets/studio-15-dutch-white-roses.jpg',
    gallery: [
      '/images/bouquets/ai-white-roses-macro.jpg',
      'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=900&q=88',
      '/images/bouquets/ai-crimson-macro.jpg',
    ],
  },
  {
    id: 'premium-red-51-151',
    name: 'Премиум монобукет алых роз (51 / 101 / 151)',
    nameKz: 'Алқызыл раушандар премиум букеті (51 / 101 / 151)',
    description:
      'Впечатляющий объёмный букет отборных бархатных эквадорских роз в дизайнерской упаковке с бордовой атласной лентой.',
    descriptionKz:
      'Дизайнерлік қаптамадағы таңдаулы барқыт эквадор раушандарының салтанатты шоғы.',
    price: 29000,
    category: 'Розы и монобукеты',
    badge: 'Хит продаж',
    badgeKz: 'Хит сатылым',
    allowAddons: true,
    variants: [
      {
        label: '51 роза',
        labelKz: '51 раушан',
        price: 29000,
        image: '/images/bouquets/ai-crimson-macro.jpg',
        gallery: [
          '/images/bouquets/studio-11-crimson-roses.jpg',
          'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=88',
        ],
      },
      {
        label: '101 роза',
        labelKz: '101 раушан',
        price: 53000,
        image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=88',
        gallery: [
          '/images/bouquets/ai-crimson-macro.jpg',
          'https://images.unsplash.com/photo-1548094990-c16ca90f1f0d?auto=format&fit=crop&w=900&q=88',
        ],
      },
      {
        label: '151 роза VIP',
        labelKz: '151 раушан VIP',
        price: 78500,
        image: 'https://images.unsplash.com/photo-1548094990-c16ca90f1f0d?auto=format&fit=crop&w=900&q=88',
        gallery: [
          '/images/bouquets/ai-crimson-macro.jpg',
          '/images/bouquets/studio-11-crimson-roses.jpg',
        ],
      },
    ],
    image: '/images/bouquets/ai-crimson-macro.jpg',
    gallery: [
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=88',
      '/images/bouquets/studio-11-crimson-roses.jpg',
      'https://images.unsplash.com/photo-1548094990-c16ca90f1f0d?auto=format&fit=crop&w=900&q=88',
    ],
  },
  {
    id: 'white-roses-101',
    name: 'Белоснежный букет «101 белая роза Avalanche»',
    nameKz: '«101 ақ Avalanche раушаны» букеті',
    description:
      'Нежнейшее облако из свежих белых роз — безупречный подарок для предложения руки и сердца, свадьбы или юбилея.',
    descriptionKz:
      'Аппақ раушандардан жиналған нәзік бұлт — үйлену тойы мен ерекше сәттерге арналған сыйлық.',
    price: 53000,
    category: 'Розы и монобукеты',
    sizeLabel: '101 роза',
    allowAddons: true,
    image: '/images/bouquets/ai-white-roses-macro.jpg',
    gallery: [
      '/images/bouquets/studio-15-dutch-white-roses.jpg',
      'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=900&q=88',
    ],
  },
  {
    id: 'spray-roses-pink',
    name: 'Пышный букет малиновых кустовых пионовидных роз',
    nameKz: 'Бұталы пион тәрізді раушандар букеті',
    description:
      'Объёмный монобукет свежих кустовых пионовидных роз с десятками нежных бутонов на веточках.',
    descriptionKz:
      'Әр бұтағында ондаған қауызы бар бұталы пион тәрізді раушандар шоғы.',
    price: 14000,
    category: 'Розы и монобукеты',
    badge: 'Пышный объём',
    badgeKz: 'Көлемді букет',
    allowAddons: true,
    variants: [
      { label: 'Размер M', labelKz: 'M өлшемі', price: 14000 },
      { label: 'Размер L', labelKz: 'L өлшемі', price: 23500 },
      { label: 'Гранд VIP', labelKz: 'Гранд VIP', price: 66200 },
    ],
    image: '/images/bouquets/ai-spray-peony-macro.jpg',
    gallery: [
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=88',
      'https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=900&q=88',
    ],
  },

  // ======================== КОМБО И АКЦИИ ========================
  {
    id: 'combo-bento-red',
    name: 'Комбо «Букет роз + Бенто-торт»',
    nameKz: '«Раушан букеті + Бенто-торт» комбосы',
    description:
      'Стильный букет свежих роз + авторский сливочный бенто-торт с сердечками и золотой свечкой в подарочном боксе.',
    descriptionKz:
      'Алқызыл раушан букеті + майшамы бар нәзік авторлық бенто-торт жиынтығы.',
    price: 10300,
    category: 'Комбо и акции',
    badge: 'Хит • 10 300 ₸',
    badgeKz: 'Хит • 10 300 ₸',
    allowAddons: true,
    variants: [
      {
        label: 'С алыми розами',
        labelKz: 'Қызыл раушанмен',
        price: 10300,
        image: '/images/bouquets/studio-combo-bento-red.jpg',
        gallery: ['/images/bouquets/ai-bento-roses-detail.jpg'],
      },
      {
        label: 'С белыми цветами',
        labelKz: 'Ақ гүлдермен',
        price: 12400,
        image: '/images/bouquets/ai-bento-roses-detail.jpg',
        gallery: ['/images/bouquets/studio-combo-bento-red.jpg'],
      },
    ],
    image: '/images/bouquets/studio-combo-bento-red.jpg',
    gallery: [
      '/images/bouquets/ai-bento-roses-detail.jpg',
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=88',
    ],
  },
  {
    id: 'combo-strawberry-dubai',
    name: 'Комбо «11 роз + Клубника или Дубайский шоколад»',
    nameKz: '«11 раушан + Құлпынай немесе Дубай шоколады» комбосы',
    description:
      'Букет из 11 бархатных алых роз + подарочный бокс свежей клубники в бельгийском шоколаде или дубайского шоколада с фисташкой.',
    descriptionKz:
      '11 барқыт раушан букеті + бельгиялық шоколадтағы құлпынай немесе пістелі Дубай шоколады.',
    price: 12300,
    category: 'Комбо и акции',
    badge: 'Бестселлер • Kaspi Red',
    badgeKz: 'Хит комбо • Kaspi Red',
    allowAddons: true,
    variants: [
      {
        label: '+ Клубника в шоколаде',
        labelKz: '+ Шоколадтағы құлпынай',
        price: 12300,
      },
      {
        label: '+ Дубайский шоколад',
        labelKz: '+ Дубай шоколады',
        price: 12300,
      },
    ],
    image: '/images/bouquets/ai-choco-strawberry-detail.jpg',
    gallery: [
      '/images/bouquets/studio-11-crimson-roses.jpg',
      '/images/bouquets/ai-crimson-macro.jpg',
    ],
  },
  {
    id: 'combo-11-roses-bear',
    name: 'Комбо «11 роз + Плюшевый мишка Love»',
    nameKz: '«11 раушан + Жұмсақ Love қонжығы» комбосы',
    description:
      'Нежный букет из 11 свежих алых роз в матовой упаковке + белый пушистый мишка с бархатным сердцем.',
    descriptionKz:
      '11 алқызыл раушан букеті + жүрекшесі бар аппақ жұмсақ қонжық.',
    price: 10300,
    category: 'Комбо и акции',
    badge: 'Хит • Kaspi Red',
    badgeKz: 'Хит • Kaspi Red',
    sizeLabel: '11 роз + мишка',
    allowAddons: true,
    image: '/images/bouquets/studio-combo-roses-bear.jpg',
    gallery: [
      '/images/bouquets/ai-bear-lifestyle.jpg',
      '/images/bouquets/studio-11-crimson-roses.jpg',
    ],
  },
  {
    id: 'combo-raffaello-ferrero',
    name: 'Комбо «11 роз + Конфеты Raffaello / Ferrero / Merci»',
    nameKz: '«11 раушан + Raffaello / Ferrero / Merci» комбосы',
    description:
      'Готовый романтический подарок по выгодной цене: букет из 11 свежих алых роз + коробка любимых конфет на выбор.',
    descriptionKz:
      '11 жас қызыл раушан букеті + Raffaello, Ferrero Rocher немесе Merci кәмпиттері.',
    price: 8300,
    category: 'Комбо и акции',
    badge: 'Акция • от 8 300 ₸',
    badgeKz: 'Науқан • 8 300 ₸-ден',
    allowAddons: true,
    variants: [
      { label: '+ Raffaello', labelKz: '+ Raffaello', price: 8300 },
      { label: '+ Ferrero Rocher', labelKz: '+ Ferrero Rocher', price: 9300 },
      { label: '+ Merci', labelKz: '+ Merci', price: 9300 },
    ],
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=88',
    gallery: [
      '/images/bouquets/studio-11-crimson-roses.jpg',
      '/images/bouquets/ai-choco-strawberry-detail.jpg',
    ],
  },

  // ======================== АВТОРСКИЕ БУКЕТЫ ========================
  {
    id: 'author-hydrangea-duo',
    name: 'Нежный дуэт голубой и розовой гортензии',
    nameKz: 'Көгілдір және қызғылт гортензия дуэті',
    description:
      'Воздушный пастельный комплимент из двух крупных шапок свежей голландской гортензии в нежно-розовом оформлении.',
    descriptionKz:
      'Қызғылт қаптамадағы екі ірі голландиялық гортензиядан жиналған нәзік комплимент-букет.',
    price: 9000,
    category: 'Авторские букеты',
    badge: 'Супер-цена',
    badgeKz: 'Тиімді баға',
    sizeLabel: 'Размер S',
    allowAddons: true,
    image: '/images/bouquets/studio-hydrangea-duo.jpg',
    gallery: [
      '/images/bouquets/ai-hydrangea-macro.jpg',
      'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=900&q=88',
    ],
  },
  {
    id: 'author-blue-sky',
    name: 'Авторский букет «Небесная гортензия и эвкалипт»',
    nameKz: '«Аспан гортензиясы мен эвкалипт» букеті',
    description:
      'Пышные голубые и пудрово-розовые гортензии в сочетании с ароматными листьями свежего эвкалипта.',
    descriptionKz:
      'Үлпілдек көгілдір және қызғылт гортензиялар мен хош иісті эвкалипт үйлесімі.',
    price: 16000,
    category: 'Авторские букеты',
    badge: 'Хит рубрики 10–20к',
    badgeKz: '10–20к хиті',
    variants: [
      { label: 'Размер M', labelKz: 'M өлшемі', price: 16000 },
      { label: 'Размер L', labelKz: 'L өлшемі', price: 24000 },
      { label: 'Гранд 9 гортензий', labelKz: '9 гортензия VIP', price: 46000 },
    ],
    allowAddons: true,
    image: '/images/bouquets/ai-hydrangea-macro.jpg',
    gallery: [
      '/images/bouquets/studio-hydrangea-duo.jpg',
      'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=900&q=88',
    ],
  },
  {
    id: 'author-eucalyptus-blush',
    name: 'Авторский букет с французской розой и эустомой',
    nameKz: 'Француз раушаны мен эустома қосылған букет',
    description:
      'Изысканная композиция из вывернутых розовых роз, нежной эустомы и ароматной зелени в светлом оформлении.',
    descriptionKz:
      'Қызғылт француз раушандары, нәзік эустома және жасыл желек композициясы.',
    price: 14000,
    category: 'Авторские букеты',
    badge: 'Выбор флориста',
    badgeKz: 'Флорист таңдауы',
    variants: [
      { label: 'Размер M', labelKz: 'M өлшемі', price: 14000 },
      { label: 'Размер L', labelKz: 'L өлшемі', price: 19000 },
    ],
    allowAddons: true,
    image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=900&q=88',
    gallery: [
      '/images/bouquets/ai-spray-peony-macro.jpg',
      '/images/bouquets/studio-hydrangea-duo.jpg',
    ],
  },
  {
    id: 'author-pastel-feathers',
    name: 'Букет «Пудровая нежность»',
    nameKz: '«Опа түстес нәзіктік» букеті',
    description:
      'Воздушная авторская сборка в пастельно-кремовых и пудровых тонах для самых тёплых поздравлений.',
    descriptionKz:
      'Ең жылы құттықтауларға арналған пастельді-кілегей реңктегі авторлық букет.',
    price: 15000,
    category: 'Авторские букеты',
    variants: [
      { label: 'Размер M', labelKz: 'M өлшемі', price: 15000 },
      { label: 'Размер L', labelKz: 'L өлшемі', price: 21000 },
    ],
    allowAddons: true,
    image: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=900&q=88',
    gallery: [
      '/images/bouquets/ai-white-roses-macro.jpg',
      '/images/bouquets/ai-spray-peony-macro.jpg',
    ],
  },

  // ======================== В КОРОБКАХ И КОРЗИНАХ ========================
  {
    id: 'basket-51-letter',
    name: 'Корзина из 51 розы «Сердце / Любая буква»',
    nameKz: '«Жүрек / Есім әрпі» 51 раушан себеті',
    description:
      'Плетёная белая корзина из 51 свежей алой и белоснежной розы в форме сердца или первой буквы имени получателя.',
    descriptionKz:
      'Жүрек немесе алушы есімінің алғашқы әрпі бейнеленген 51 қызыл және ақ раушан себеті.',
    price: 31000,
    category: 'В коробках и корзинах',
    badge: 'Сердце / Буква • Kaspi Red',
    badgeKz: 'Жүрек / Әріп • Kaspi Red',
    sizeLabel: '51 роза',
    allowAddons: true,
    image: '/images/bouquets/ai-basket-heart-detail.jpg',
    gallery: [
      '/images/bouquets/clean-monogram-box-1.jpg',
      '/images/bouquets/clean-monogram-box-2.jpg',
    ],
  },
  {
    id: 'box-101-heart',
    name: 'Именная шляпная коробка (51 / 101 роза)',
    nameKz: 'Есім әрпі жазылған шляпа қорабы (51 / 101 раушан)',
    description:
      'Премиальная шляпная коробка с атласными лентами и любой буквой имени или сердцем из живых белых и бордовых роз.',
    descriptionKz:
      'Ақ және алқызыл тірі раушандардан кез келген есім әрпі өрілген премиум шляпа қорабы.',
    price: 31000,
    category: 'В коробках и корзинах',
    badge: 'Именная • Kaspi Red',
    badgeKz: 'Атаулы • Kaspi Red',
    allowAddons: true,
    variants: [
      {
        label: '51 роза в коробке',
        labelKz: '51 раушан қорапта',
        price: 31000,
        image: '/images/bouquets/clean-monogram-box-1.jpg',
        gallery: [
          '/images/bouquets/clean-monogram-box-2.jpg',
          '/images/bouquets/ai-basket-heart-detail.jpg',
        ],
      },
      {
        label: '101 роза VIP',
        labelKz: '101 раушан VIP',
        price: 59000,
        image: '/images/bouquets/clean-monogram-box-2.jpg',
        gallery: [
          '/images/bouquets/clean-monogram-box-1.jpg',
          '/images/bouquets/ai-basket-heart-detail.jpg',
        ],
      },
    ],
    image: '/images/bouquets/clean-monogram-box-1.jpg',
    gallery: [
      '/images/bouquets/clean-monogram-box-2.jpg',
      '/images/bouquets/ai-basket-heart-detail.jpg',
      '/images/bouquets/ai-crimson-macro.jpg',
    ],
  },
  {
    id: 'basket-vip-94k',
    name: 'Королевская шляпная коробка Shynar VIP',
    nameKz: 'Shynar VIP корольдік гүл қорабы',
    description:
      'Не требует вазы: грандиозная композиция из пастельных гортензий, пионовидных и эквадорских роз на флористической губке.',
    descriptionKz:
      'Ваза қажет емес: гортензиялар мен эквадорлық раушандардан жиналған салтанатты композиция.',
    price: 24500,
    category: 'В коробках и корзинах',
    badge: 'Эксклюзив',
    badgeKz: 'Эксклюзив',
    allowAddons: true,
    variants: [
      { label: 'Коробка L', labelKz: 'L қорабы', price: 24500 },
      { label: 'Коробка VIP Grand', labelKz: 'VIP Grand', price: 94000 },
    ],
    image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=900&q=88',
    gallery: [
      '/images/bouquets/ai-hydrangea-macro.jpg',
      '/images/bouquets/ai-spray-peony-macro.jpg',
    ],
  },

  // ======================== ШАРЫ И ПОДАРКИ ========================
  {
    id: 'giant-plush-bears',
    name: 'Большой плюшевый мишка (от 1 м до 2 м)',
    nameKz: 'Үлкен жұмсақ қонжық (1 м-ден 2 м-ге дейін)',
    description:
      'В наличии в салонах Shynar Flowers мягкие плюшевые мишки с атласным бантом — идеальное дополнение к букету роз.',
    descriptionKz:
      'Shynar Flowers салондарында бар үлкен жұмсақ қонжықтар (1 м, 1.4 м, 2 м).',
    price: 12000,
    category: 'Шары и подарки',
    badge: 'В наличии до 2 м!',
    badgeKz: '2 метрге дейін бар!',
    allowAddons: false,
    variants: [
      { label: '1,0 метр', labelKz: '1,0 метр', price: 12000 },
      { label: '1,4 метра', labelKz: '1,4 метр', price: 18500 },
      { label: '2,0 метра VIP', labelKz: '2,0 метр VIP', price: 32000 },
    ],
    image: '/images/bouquets/ai-bear-lifestyle.jpg',
    gallery: [
      '/images/bouquets/studio-combo-roses-bear.jpg',
      'https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=900&q=88',
    ],
  },
  {
    id: 'helium-balloons-fountain',
    name: 'Фонтан из 7 гелиевых шаров',
    nameKz: '7 гелий шарынан тұратын фонтан',
    description:
      'Стойкие хромированные и пастельные гелиевые шары с обработкой Hi-Float на грузике к вашему букету.',
    descriptionKz:
      'Букетке қосымша Hi-Float өңдеуі бар берік гелий шарлары жиынтығы.',
    price: 5600,
    category: 'Шары и подарки',
    sizeLabel: '7 шаров',
    allowAddons: false,
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=88',
    gallery: ['/images/bouquets/studio-combo-bento-red.jpg'],
  },
];

export const formatPrice = (price: number): string => {
  return `${price.toLocaleString('ru-RU')} ₸`;
};
