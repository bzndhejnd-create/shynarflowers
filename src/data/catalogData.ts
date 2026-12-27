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
      'Свежие розы в стильном оформлении салона Shynar Flowers. Доступны красные, белые и розовые оттенки (от 11 до 101 розы). Листайте фото!',
    descriptionKz:
      'Shynar Flowers фирмалық қаптамасындағы балғын раушандар. Қызыл, ақ және қызғылт түстерде (11-ден 101 раушанға дейін).',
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
        image: '/images/bouquets/roses-promo-11.jpg',
        gallery: [
          '/images/bouquets/ai-crimson-macro.jpg',
          '/images/bouquets/extra-roses-15.jpg',
        ],
      },
      {
        label: '15 роз',
        labelKz: '15 раушан',
        price: 7300,
        image: '/images/bouquets/extra-roses-15.jpg',
        gallery: [
          '/images/bouquets/ai-crimson-macro.jpg',
          '/images/bouquets/roses-promo-11.jpg',
        ],
      },
      {
        label: '25 роз',
        labelKz: '25 раушан',
        price: 12000,
        image: '/images/bouquets/roses-promo-25.jpg',
        gallery: [
          '/images/bouquets/ai-crimson-macro.jpg',
          '/images/bouquets/ai-white-roses-macro.jpg',
        ],
      },
      {
        label: '51 роза',
        labelKz: '51 раушан',
        price: 24480,
        image: '/images/bouquets/extra-roses-51-pink.jpg',
        gallery: [
          '/images/bouquets/roses-promo-51.jpg',
          '/images/bouquets/ai-crimson-macro.jpg',
        ],
      },
      {
        label: '101 роза',
        labelKz: '101 раушан',
        price: 48480,
        image: '/images/bouquets/extra-roses-101-red.jpg',
        gallery: [
          '/images/bouquets/roses-promo-101.jpg',
          '/images/bouquets/ai-crimson-macro.jpg',
        ],
      },
    ],
    image: '/images/bouquets/roses-promo-11.jpg',
    gallery: [
      '/images/bouquets/ai-crimson-macro.jpg',
      '/images/bouquets/extra-roses-15.jpg',
      '/images/bouquets/roses-promo-25.jpg',
    ],
  },
  {
    id: 'dutch-meter-roses',
    name: 'Голландские метровые розы (100 см)',
    nameKz: 'Голландиялық метрлік раушандар (100 см)',
    description:
      'Мега-акция Shynar Flowers: высокие королевские метровые розы с огромным бархатным бутоном (бордовые, белые и микс). Доступно в Kaspi Red.',
    descriptionKz:
      'Shynar Flowers мега-науқаны: ірі барқыт қауызды ұзын метрлік раушандар. Kaspi Red арқылы бөліп төлеу бар.',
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
        image: '/images/bouquets/meter-dutch-15.jpg',
        gallery: [
          '/images/bouquets/extra-meter-white15.jpg',
          '/images/bouquets/ai-crimson-macro.jpg',
        ],
      },
      {
        label: '51 метровая',
        labelKz: '51 метрлік',
        price: 52000,
        image: '/images/bouquets/meter-dutch-51.jpg',
        gallery: [
          '/images/bouquets/extra-meter-mix51.jpg',
          '/images/bouquets/ai-crimson-macro.jpg',
        ],
      },
      {
        label: '101 метровая',
        labelKz: '101 метрлік',
        price: 102000,
        image: '/images/bouquets/meter-dutch-101.jpg',
        gallery: [
          '/images/bouquets/ai-crimson-macro.jpg',
          '/images/bouquets/meter-dutch-51.jpg',
        ],
      },
    ],
    image: '/images/bouquets/meter-dutch-15.jpg',
    gallery: [
      '/images/bouquets/extra-meter-white15.jpg',
      '/images/bouquets/ai-crimson-macro.jpg',
      '/images/bouquets/extra-meter-mix51.jpg',
    ],
  },
  {
    id: 'premium-red-51-151',
    name: 'Премиум монобукет красных роз (51 / 101 / 151)',
    nameKz: 'Қызыл раушандар премиум букеті (51 / 101 / 151)',
    description:
      'Впечатляющий объёмный букет отборных алых роз в белоснежной дизайнерской упаковке с атласными лентами.',
    descriptionKz:
      'Аппақ дизайнерлік қаптамадағы таңдаулы алқызыл раушандардың салтанатты шоғы.',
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
        image: '/images/bouquets/roses-promo-51.jpg',
        gallery: [
          '/images/bouquets/ai-crimson-macro.jpg',
          '/images/bouquets/roses-grand-151.jpg',
        ],
      },
      {
        label: '101 роза',
        labelKz: '101 раушан',
        price: 53000,
        image: '/images/bouquets/roses-promo-101.jpg',
        gallery: [
          '/images/bouquets/ai-crimson-macro.jpg',
          '/images/bouquets/extra-roses-101-red.jpg',
        ],
      },
      {
        label: '151 роза VIP',
        labelKz: '151 раушан VIP',
        price: 78500,
        image: '/images/bouquets/roses-grand-151.jpg',
        gallery: [
          '/images/bouquets/ai-crimson-macro.jpg',
          '/images/bouquets/roses-promo-101.jpg',
        ],
      },
    ],
    image: '/images/bouquets/roses-grand-151.jpg',
    gallery: [
      '/images/bouquets/ai-crimson-macro.jpg',
      '/images/bouquets/roses-promo-101.jpg',
      '/images/bouquets/roses-promo-51.jpg',
    ],
  },
  {
    id: 'white-roses-101',
    name: 'Белоснежный букет «101 белая роза»',
    nameKz: '«101 ақ раушан» аппақ букеті',
    description:
      'Нежнейшее облако из 101 свежей белой розы — безупречный подарок для предложения руки и сердца, свадьбы или юбилея.',
    descriptionKz:
      '101 аппақ раушаннан жиналған нәзік бұлт — үйлену тойы мен ерекше сәттерге арналған сыйлық.',
    price: 53000,
    category: 'Розы и монобукеты',
    sizeLabel: '101 роза',
    allowAddons: true,
    image: '/images/bouquets/white-roses-101.jpg',
    gallery: [
      '/images/bouquets/ai-white-roses-macro.jpg',
      '/images/bouquets/extra-white-roses-2.jpg',
      '/images/bouquets/extra-meter-white15.jpg',
    ],
  },
  {
    id: 'spray-roses-pink',
    name: 'Пышный букет малиновых кустовых роз',
    nameKz: 'Бұталы таңқурай түстес раушандар букеті',
    description:
      'Объёмный монобукет свежих кустовых пионовидных роз с десятками ярких бутонов на веточках.',
    descriptionKz:
      'Әр бұтағында ондаған қауызы бар бұталы раушандардың пион тәрізді шоғы.',
    price: 14000,
    category: 'Розы и монобукеты',
    badge: 'Пышный объём',
    badgeKz: 'Көлемді букет',
    allowAddons: true,
    variants: [
      {
        label: 'Размер M',
        labelKz: 'M өлшемі',
        price: 14000,
        image: '/images/bouquets/extra-spray-roses-2.jpg',
        gallery: [
          '/images/bouquets/ai-spray-peony-macro.jpg',
          '/images/bouquets/spray-roses-pink.jpg',
        ],
      },
      {
        label: 'Размер L',
        labelKz: 'L өлшемі',
        price: 23500,
        image: '/images/bouquets/spray-roses-pink.jpg',
        gallery: [
          '/images/bouquets/ai-spray-peony-macro.jpg',
          '/images/bouquets/extra-spray-vip.jpg',
        ],
      },
      {
        label: 'Гранд VIP',
        labelKz: 'Гранд VIP',
        price: 66200,
        image: '/images/bouquets/extra-spray-vip.jpg',
        gallery: [
          '/images/bouquets/ai-spray-peony-macro.jpg',
          '/images/bouquets/spray-roses-pink.jpg',
        ],
      },
    ],
    image: '/images/bouquets/spray-roses-pink.jpg',
    gallery: [
      '/images/bouquets/ai-spray-peony-macro.jpg',
      '/images/bouquets/extra-spray-roses-2.jpg',
      '/images/bouquets/extra-spray-vip.jpg',
    ],
  },

  // ======================== КОМБО И АКЦИИ ========================
  {
    id: 'combo-bento-red',
    name: 'Комбо «Букет роз + Бенто-торт»',
    nameKz: '«Раушан букеті + Бенто-торт» комбосы',
    description:
      '«Комбо для самой милой»: стильный букет роз + свежий авторский бенто-торт с сердечками и свечкой.',
    descriptionKz:
      'Алқызыл раушан букеті + майшамы бар нәзік бенто-торт жиынтығы.',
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
        image: '/images/bouquets/combo-bento-red.jpg',
        gallery: [
          '/images/bouquets/ai-bento-roses-detail.jpg',
          '/images/bouquets/extra-bento-girl.jpg',
          '/images/bouquets/combo-bento-white.jpg',
        ],
      },
      {
        label: 'С белыми хризантемами',
        labelKz: 'Ақ хризантемамен',
        price: 12400,
        image: '/images/bouquets/combo-bento-white.jpg',
        gallery: [
          '/images/bouquets/ai-bento-roses-detail.jpg',
          '/images/bouquets/combo-bento-red.jpg',
        ],
      },
    ],
    image: '/images/bouquets/combo-bento-red.jpg',
    gallery: [
      '/images/bouquets/ai-bento-roses-detail.jpg',
      '/images/bouquets/extra-bento-girl.jpg',
      '/images/bouquets/combo-bento-white.jpg',
    ],
  },
  {
    id: 'combo-raffaello-ferrero',
    name: 'Комбо «11 роз + Raffaello / Ferrero / Merci»',
    nameKz: '«11 раушан + Raffaello / Ferrero / Merci» комбосы',
    description:
      'Готовый романтический подарок по супер-цене: букет из 11 свежих алых роз + любимые конфеты на выбор.',
    descriptionKz:
      '11 жас қызыл раушан букеті + Raffaello, Ferrero Rocher немесе Merci кәмпиттері.',
    price: 8300,
    category: 'Комбо и акции',
    badge: 'Акция • Kaspi Red',
    badgeKz: 'Науқан • Kaspi Red',
    allowAddons: true,
    variants: [
      {
        label: '+ Raffaello',
        labelKz: '+ Raffaello',
        price: 8300,
        image: '/images/bouquets/combo-raffaello.jpg',
        gallery: [
          '/images/bouquets/ai-crimson-macro.jpg',
          '/images/bouquets/combo-ferrero.jpg',
        ],
      },
      {
        label: '+ Ferrero Rocher',
        labelKz: '+ Ferrero Rocher',
        price: 9300,
        image: '/images/bouquets/combo-ferrero.jpg',
        gallery: [
          '/images/bouquets/ai-crimson-macro.jpg',
          '/images/bouquets/combo-raffaello.jpg',
        ],
      },
      {
        label: '+ Merci',
        labelKz: '+ Merci',
        price: 9300,
        image: '/images/bouquets/extra-merci-choc.jpg',
        gallery: [
          '/images/bouquets/ai-crimson-macro.jpg',
          '/images/bouquets/combo-raffaello.jpg',
        ],
      },
    ],
    image: '/images/bouquets/combo-raffaello.jpg',
    gallery: [
      '/images/bouquets/combo-ferrero.jpg',
      '/images/bouquets/extra-merci-choc.jpg',
      '/images/bouquets/ai-crimson-macro.jpg',
    ],
  },
  {
    id: 'combo-strawberry-choc',
    name: 'Комбо «11 роз + Клубника в шоколаде»',
    nameKz: '«11 раушан + Шоколадтағы құлпынай» комбосы',
    description:
      'Букет из 11 бархатных красных роз + подарочный набор свежей клубники в бельгийском молочном и белом шоколаде.',
    descriptionKz:
      '11 барқыт раушан букеті + бельгиялық шоколадтағы жас құлпынай жиынтығы.',
    price: 12300,
    category: 'Комбо и акции',
    badge: 'Бестселлер',
    badgeKz: 'Хит комбо',
    sizeLabel: '11 роз + бокс',
    allowAddons: true,
    image: '/images/bouquets/combo-strawberry.jpg',
    gallery: [
      '/images/bouquets/ai-choco-strawberry-detail.jpg',
      '/images/bouquets/ai-crimson-macro.jpg',
    ],
  },
  {
    id: 'combo-dubai-chocolate',
    name: 'Комбо «11 роз + Дубайский шоколад»',
    nameKz: '«11 раушан + Дубай шоколады» комбосы',
    description:
      'Трендовый набор: 11 свежих алых роз + подарочный бокс настоящего дубайского шоколада с хрустящей фисташковой начинкой.',
    descriptionKz:
      '11 алқызыл раушан + пісте салмасы бар нағыз Дубай шоколады жиынтығы.',
    price: 12300,
    category: 'Комбо и акции',
    badge: 'Тренд • Kaspi Red',
    badgeKz: 'Тренд • Kaspi Red',
    sizeLabel: '11 роз + шоколад',
    allowAddons: true,
    image: '/images/bouquets/combo-dubai-choc.jpg',
    gallery: [
      '/images/bouquets/extra-dubai-hand.jpg',
      '/images/bouquets/ai-choco-strawberry-detail.jpg',
      '/images/bouquets/ai-crimson-macro.jpg',
    ],
  },
  {
    id: 'combo-11-roses-bear',
    name: 'Комбо «11 роз + Плюшевый мишка Love»',
    nameKz: '«11 раушан + Жұмсақ Love қонжығы» комбосы',
    description:
      'Нежный букет из 11 алых роз в фисташковом фоамиране + белый плюшевый мишка с сердечками.',
    descriptionKz:
      '11 алқызыл раушан букеті + жүрекшесі бар аппақ жұмсақ қонжық.',
    price: 10300,
    category: 'Комбо и акции',
    badge: 'Kaspi Red',
    badgeKz: 'Kaspi Red',
    sizeLabel: '11 роз + мишка',
    allowAddons: true,
    image: '/images/bouquets/combo-bear-11.jpg',
    gallery: [
      '/images/bouquets/ai-bear-lifestyle.jpg',
      '/images/bouquets/ai-crimson-macro.jpg',
    ],
  },

  // ======================== АВТОРСКИЕ БУКЕТЫ ========================
  {
    id: 'author-hydrangea-duo',
    name: 'Нежный дуэт голубой и розовой гортензии',
    nameKz: 'Көгілдір және қызғылт гортензия дуэті',
    description:
      'Воздушный пастельный комплимент из двух крупных шапок свежей гортензии в розовом оформлении.',
    descriptionKz:
      'Қызғылт қаптамадағы екі ірі гортензиядан жиналған нәзік комплимент-букет.',
    price: 9000,
    category: 'Авторские букеты',
    badge: 'Супер-цена',
    badgeKz: 'Тиімді баға',
    sizeLabel: 'Размер S',
    allowAddons: true,
    image: '/images/bouquets/author-hydrangea-duo.jpg',
    gallery: [
      '/images/bouquets/ai-hydrangea-macro.jpg',
      '/images/bouquets/author-hydrangea-vip.jpg',
    ],
  },
  {
    id: 'author-lilac-dream',
    name: 'Букет «Сиреневое облако»',
    nameKz: '«Күлгін бұлт» авторлық букеті',
    description:
      'Нежное сочетание лавандовых хризантем и кремовых французских роз в стильной сиреневой упаковке.',
    descriptionKz:
      'Лаванда түстес хризантемалар мен кілегей раушандардың нәзік үйлесімі.',
    price: 10500,
    category: 'Авторские букеты',
    sizeLabel: 'Размер M',
    allowAddons: true,
    image: '/images/bouquets/author-lilac-10500.jpg',
    gallery: [
      '/images/bouquets/ai-hydrangea-macro.jpg',
      '/images/bouquets/ai-white-roses-macro.jpg',
    ],
  },
  {
    id: 'author-eucalyptus-blush',
    name: 'Авторский букет с эвкалиптом и французской розой',
    nameKz: 'Эвкалипт пен француз раушаны қосылған букет',
    description:
      'Изысканная композиция из вывернутых розовых роз, белоснежных хризантем и ароматного эвкалипта.',
    descriptionKz:
      'Қызғылт француз раушандары, ақ хризантема және хош иісті эвкалипт композициясы.',
    price: 14000,
    category: 'Авторские букеты',
    badge: 'Выбор гостей',
    badgeKz: 'Қонақтар таңдауы',
    sizeLabel: 'Размер M',
    allowAddons: true,
    image: '/images/bouquets/author-eucalyptus.jpg',
    gallery: [
      '/images/bouquets/extra-eucalyptus-2.jpg',
      '/images/bouquets/ai-hydrangea-macro.jpg',
    ],
  },
  {
    id: 'author-blue-sky',
    name: 'Авторский букет «Небесная гортензия»',
    nameKz: '«Аспан гортензиясы» авторлық букеті',
    description:
      'Пышные голубые гортензии, белоснежные хризантемы и нежно-розовые кустовые бутоны.',
    descriptionKz:
      'Үлпілдек көгілдір гортензия, аппақ хризантема және нәзік қызғылт раушандар.',
    price: 16000,
    category: 'Авторские букеты',
    badge: 'Хит рубрики 10–20к',
    badgeKz: '10–20к хиті',
    sizeLabel: 'Размер L',
    allowAddons: true,
    image: '/images/bouquets/author-blue-sky.jpg',
    gallery: [
      '/images/bouquets/extra-blue-sky-2.jpg',
      '/images/bouquets/ai-hydrangea-macro.jpg',
    ],
  },
  {
    id: 'author-pastel-feathers',
    name: 'Букет «Пудровая нежность с перьями»',
    nameKz: '«Қауырсынды опа нәзіктігі» букеті',
    description:
      'Воздушная авторская сборка из белых хризантем, кустовых диантусов и декоративных белоснежных перьев.',
    descriptionKz:
      'Ақ хризантема, бұталы диантус және сәндік ақ қауырсындардан жиналған ерекше букет.',
    price: 17500,
    category: 'Авторские букеты',
    sizeLabel: 'Размер L',
    allowAddons: true,
    image: '/images/bouquets/author-pastel-feathers.jpg',
    gallery: [
      '/images/bouquets/extra-feathers-2.jpg',
      '/images/bouquets/ai-spray-peony-macro.jpg',
    ],
  },
  {
    id: 'author-hydrangea-vip',
    name: 'Гранд-облако из 9 пышных гортензий',
    nameKz: '9 ірі гортензиядан тұратын гранд-букет',
    description:
      'Роскошный объёмный букет из голубых, пудрово-розовых и белоснежных голландских гортензий.',
    descriptionKz:
      'Көгілдір, қызғылт және аппақ голландиялық гортензиялардың сәнді шоғы.',
    price: 46000,
    category: 'Авторские букеты',
    badge: 'VIP объём',
    badgeKz: 'VIP көлем',
    sizeLabel: 'Размер XXL',
    allowAddons: true,
    image: '/images/bouquets/author-hydrangea-vip.jpg',
    gallery: [
      '/images/bouquets/ai-hydrangea-macro.jpg',
      '/images/bouquets/author-hydrangea-duo.jpg',
    ],
  },

  // ======================== В КОРОБКАХ И КОРЗИНАХ ========================
  {
    id: 'basket-51-letter',
    name: 'Корзина из 51 розы с буквой или сердцем',
    nameKz: 'Әріп немесе жүрек бейнеленген 51 раушан себеті',
    description:
      '«Красота без слов»: плетёная белая корзина из 51 алой и белой розы с любой первой буквой имени получателя. Напишите нужную букву в тексте открытки!',
    descriptionKz:
      'Алушы есімінің алғашқы әрпі немесе жүрек бейнеленген 51 қызыл және ақ раушан себеті.',
    price: 31000,
    category: 'В коробках и корзинах',
    badge: 'Именная буква • Kaspi Red',
    badgeKz: 'Есім әрпі • Kaspi Red',
    sizeLabel: '51 роза',
    allowAddons: true,
    image: '/images/bouquets/basket-51-letter.jpg',
    gallery: [
      '/images/bouquets/extra-basket-letter-e.jpg',
      '/images/bouquets/extra-basket-lights.jpg',
      '/images/bouquets/ai-basket-heart-detail.jpg',
    ],
  },
  {
    id: 'box-101-heart',
    name: 'Шляпная коробка «101 роза Сердце / Буква»',
    nameKz: '«101 раушан Жүрек / Әріп» шляпа қорабы',
    description:
      'Огромная премиальная шляпная коробка из 101 розы, выложенная в форме сердца или первой буквы имени любимой.',
    descriptionKz:
      'Жүрек немесе есім әрпі түрінде өрілген 101 раушаннан тұратын үлкен шляпа қорабы.',
    price: 59000,
    category: 'В коробках и корзинах',
    badge: '101 роза • Kaspi Red',
    badgeKz: '101 раушан • Kaspi Red',
    sizeLabel: '101 роза',
    allowAddons: true,
    image: '/images/bouquets/box-101-heart.jpg',
    gallery: [
      '/images/bouquets/extra-box-letter-a.jpg',
      '/images/bouquets/ai-basket-heart-detail.jpg',
      '/images/bouquets/ai-crimson-macro.jpg',
    ],
  },
  {
    id: 'basket-vip-94k',
    name: 'Королевская VIP-коробка Shynar Flowers',
    nameKz: 'Shynar Flowers корольдік VIP-композициясы',
    description:
      'Грандиозная композиция, создающая атмосферу торжества: гортензии всех пастельных оттенков, эквадорские и пионовидные розы.',
    descriptionKz:
      'Гортензиялар мен эквадорлық раушандардан жиналған ең салтанатты VIP-композиция.',
    price: 94000,
    category: 'В коробках и корзинах',
    badge: 'Эксклюзив',
    badgeKz: 'Эксклюзив',
    sizeLabel: 'VIP Grand',
    allowAddons: true,
    image: '/images/bouquets/basket-vip-94k.jpg',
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
      'В наличии в салонах Shynar Flowers огромные мягкие мишки с бантом — идеальный сюрприз в паре с букетом роз.',
    descriptionKz:
      'Shynar Flowers салондарында бар үлкен жұмсақ қонжықтар (1 м, 1.4 м, 2 м).',
    price: 12000,
    category: 'Шары и подарки',
    badge: 'В наличии до 2 м!',
    badgeKz: '2 метрге дейін бар!',
    allowAddons: false,
    variants: [
      {
        label: '1,0 метр',
        labelKz: '1,0 метр',
        price: 12000,
        image: '/images/bouquets/extra-bear-1m.jpg',
        gallery: [
          '/images/bouquets/ai-bear-lifestyle.jpg',
          '/images/bouquets/giant-bear-140.jpg',
        ],
      },
      {
        label: '1,4 метра',
        labelKz: '1,4 метр',
        price: 18500,
        image: '/images/bouquets/giant-bear-140.jpg',
        gallery: [
          '/images/bouquets/ai-bear-lifestyle.jpg',
          '/images/bouquets/extra-bear-2m.jpg',
        ],
      },
      {
        label: '2,0 метра VIP',
        labelKz: '2,0 метр VIP',
        price: 32000,
        image: '/images/bouquets/extra-bear-2m.jpg',
        gallery: [
          '/images/bouquets/ai-bear-lifestyle.jpg',
          '/images/bouquets/giant-bear-140.jpg',
        ],
      },
    ],
    image: '/images/bouquets/giant-bear-140.jpg',
    gallery: [
      '/images/bouquets/ai-bear-lifestyle.jpg',
      '/images/bouquets/extra-bear-1m.jpg',
      '/images/bouquets/extra-bear-2m.jpg',
    ],
  },
];

export const formatPrice = (price: number): string => {
  return `${price.toLocaleString('ru-RU')} ₸`;
};
