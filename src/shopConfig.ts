export type MenuCategoryId =
  | 'all'
  | 'popular'
  | 'coffee-tea'
  | 'signature'
  | 'seasonal'
  | 'breakfast'
  | 'dessert';

export type MenuItemCategory = Exclude<MenuCategoryId, 'all' | 'popular'>;
export type LegalDocId = 'privacy' | 'offer' | 'consent';

export interface VolumeOption {
  id: string;
  label: string;
  amountLabel: string;
  multiplier: number;
  priceDelta: number;
  isDefault?: boolean;
}

export interface ModifierOption {
  id: string;
  label: string;
  priceDelta: number;
  kcalDelta: number;
  proteinDelta?: number;
  fatDelta?: number;
  carbsDelta?: number;
}

export interface NutritionPer100g {
  kcal: number;
  protein: number;
  fat: number;
  carbs: number;
}

export interface CartItem {
  key: string;
  itemId: string;
  name: string;
  volumeLabel: string;
  milkLabel?: string;
  syrupLabel?: string;
  unitPrice: number;
  qty: number;
}

export interface MenuItem {
  id: string;
  category: MenuItemCategory;
  name: string;
  volume: string;
  /** Короткое описание в 1 строку для воздушной карточки в общем меню */
  shortDescription: string;
  /** Полное описание для детального окна товара */
  description: string;
  /** Подробный состав для блока «Состав» в модалке товара */
  ingredients: string;
  price: number;
  isDrink: boolean;
  /** Отображает плашку «Часто берут» и попадает во вкладку «Популярное» */
  isPopular?: boolean;
  /** Время подачи (например, для завтраков: «Подаём с 08:00 до 12:00») */
  servingHours?: string;
  /** Опциональная ссылка на реальное фото товара (например: '/images/cappuccino.jpg'). Если пусто — стеклянная заглушка с логотипом. */
  photoUrl?: string;
  photoAlt?: string;
  /** Опциональная ссылка на 3D-модель (.glb) для детальной карточки товара. */
  modelUrl?: string;
  /** Короткий вкусовой профиль / акцентный тег */
  flavorProfile?: string;
  /** Пищевая ценность на 100 г продукта (отображается по клику/наведению на «?») */
  nutritionPer100g: NutritionPer100g;
  /** Индивидуальные варианты объёма или порции */
  volumes?: VolumeOption[];
  /** Показывать ли выбор молока (по умолчанию true для напитков) */
  allowMilk?: boolean;
  /** Показывать ли выбор сиропа (по умолчанию true для напитков) */
  allowSyrup?: boolean;
}

export interface GalleryItem {
  id: string;
  index: string;
  title: string;
  caption: string;
  meta: string[];
  /** Опциональная ссылка на реальное фото пространства. Если пусто — карточка рендерится в стиле dark glassmorphism. */
  photoUrl?: string;
  alt?: string;
}

export interface FactItem {
  value: string;
  label: string;
  detail: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  date: string;
  rating: number;
  text: string;
}

export interface LegalDocument {
  id: LegalDocId;
  title: string;
  updatedAt: string;
  sections: { heading: string; text: string }[];
}

export interface ShopConfig {
  brand: {
    name: string;
    monogram: string;
    footerWordmark: string;
    descriptor: string;
    foundedYear: number;
    heroKicker: string;
    heroHeadline: string;
    heroSubtitle: string;
    heroFacts: string[];
  };
  rating: {
    value: string;
    source: string;
    reviewsCount: string;
  };
  location: {
    city: string;
    streetAddress: string;
    landmark: string;
    metro: string[];
    hours: string;
    hoursShort: string;
    hoursNote: string;
    openHour: number;
    closeHour: number;
    breakfastStartHour: number;
    breakfastEndHour: number;
    timezone: string;
    yandexMapsUrl: string;
    yandexRouteUrl: string;
    coordinatesLabel: string;
    coords: [number, number]; // [lng, lat]
  };
  contacts: {
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    telegramUrl: string;
    telegramLabel: string;
    whatsappUrl: string;
    whatsappLabel: string;
  };
  navigation: { label: string; href: string }[];
  categories: { id: MenuCategoryId; label: string }[];
  modifiers: {
    drinkVolumes: VolumeOption[];
    milkOptions: ModifierOption[];
    syrupOptions: ModifierOption[];
  };
  menu: MenuItem[];
  about: {
    title: string;
    lead: string;
    story: string;
    facts: FactItem[];
  };
  interior: GalleryItem[];
  reviews: ReviewItem[];
  promoAndApp: {
    badgeText: string;
    title: string;
    description: string;
    promoCode: string;
    discountPercent: number;
    perks: { title: string; detail: string }[];
    appTitle: string;
    appDescription: string;
    appStoreUrl: string;
    ruStoreUrl: string;
  };
  booking: {
    availableTimes: string[];
    readyOptions: string[];
    maxGuests: number;
  };
  legal: {
    entityName: string;
    inn: string;
    ogrnip: string;
    legalAddress: string;
    copyrightYear: number;
    documents: Record<LegalDocId, LegalDocument>;
  };
}

/**
 * Единый объект конфигурации кофейни.
 * Чтобы адаптировать сайт под другое заведение, достаточно изменить значения здесь.
 */
export const SHOP_CONFIG: ShopConfig = {
  brand: {
    name: 'НОТА',
    monogram: 'N',
    footerWordmark: 'NOTA COFFEE',
    descriptor: 'Городская specialty-кофейня',
    foundedYear: 2021,
    heroKicker: 'МОСКВА · ПОКРОВКА, 17 · РЕЙТИНГ 5.0',
    heroHeadline: 'Кофе, в котором хочется задержаться',
    heroSubtitle:
      'Свежая обжарка каждую неделю, авторские напитки без лишней сладости и тихий зал в старинном доме в центре Москвы.',
    heroFacts: [
      'Ежедневно, 08:00–22:00',
      'Зерно specialty 85+',
      'Предзаказ навынос за 10 минут',
    ],
  },

  rating: {
    value: '5.0',
    source: 'Яндекс Картах',
    reviewsCount: '640+ отзывов',
  },

  location: {
    city: 'Москва',
    streetAddress: 'ул. Покровка, 17, стр. 1',
    landmark: 'вход со стороны улицы, 4 минуты от бульвара',
    metro: ['Чистые пруды', 'Китай-город', 'Курская'],
    hours: 'Ежедневно, 08:00 — 22:00',
    hoursShort: 'Ежедневно, 08:00–22:00',
    hoursNote: 'Выпечка к открытию, завтраки с 08:00 до 12:00',
    openHour: 8,
    closeHour: 22,
    breakfastStartHour: 8,
    breakfastEndHour: 12,
    timezone: 'Europe/Moscow',
    yandexMapsUrl: 'https://yandex.ru/maps/?text=Москва,+улица+Покровка,+17с1',
    yandexRouteUrl: 'https://yandex.ru/maps/?rtext=~55.7582,37.6438&rtt=mt',
    coordinatesLabel: '55.7582° N, 37.6438° E',
    coords: [37.6438, 55.7582], // [lng, lat]
  },

  contacts: {
    phoneDisplay: '+7 (495) 000-17-24',
    phoneHref: 'tel:+74950001724',
    email: 'hello@nota-coffee.ru',
    telegramUrl: 'https://t.me/nota_coffee_msk',
    telegramLabel: '@nota_coffee_msk',
    whatsappUrl: 'https://wa.me/74950001724',
    whatsappLabel: 'WhatsApp',
  },

  navigation: [
    { label: 'Меню', href: '#menu' },
    { label: 'О нас', href: '#about' },
    { label: 'Отзывы', href: '#reviews' },
    { label: 'Контакты', href: '#contacts' },
  ],

  categories: [
    { id: 'all', label: 'Все' },
    { id: 'popular', label: 'Популярное' },
    { id: 'coffee-tea', label: 'Кофе и чай' },
    { id: 'signature', label: 'Авторские' },
    { id: 'seasonal', label: 'Сезонное' },
    { id: 'breakfast', label: 'Завтраки' },
    { id: 'dessert', label: 'Десерты' },
  ],

  modifiers: {
    drinkVolumes: [
      { id: '200', label: '200 мл', amountLabel: '200 мл', multiplier: 0.8, priceDelta: -40 },
      {
        id: '300',
        label: '300 мл',
        amountLabel: '300 мл',
        multiplier: 1,
        priceDelta: 0,
        isDefault: true,
      },
      { id: '400', label: '400 мл', amountLabel: '400 мл', multiplier: 1.33, priceDelta: 60 },
    ],
    milkOptions: [
      { id: 'regular', label: 'Обычное', priceDelta: 0, kcalDelta: 0 },
      { id: 'oat', label: 'Овсяное', priceDelta: 70, kcalDelta: -4 },
      { id: 'almond', label: 'Миндальное', priceDelta: 90, kcalDelta: -16 },
      { id: 'lactose-free', label: 'Безлактозное', priceDelta: 50, kcalDelta: -2 },
    ],
    syrupOptions: [
      { id: 'none', label: 'Без сиропа', priceDelta: 0, kcalDelta: 0 },
      { id: 'vanilla', label: 'Ваниль', priceDelta: 50, kcalDelta: 16 },
      { id: 'caramel', label: 'Карамель', priceDelta: 50, kcalDelta: 17 },
      { id: 'maple', label: 'Кленовый', priceDelta: 60, kcalDelta: 17 },
      { id: 'hazelnut', label: 'Лесной орех', priceDelta: 50, kcalDelta: 18 },
    ],
  },

  menu: [
    // --- Кофе и чай ---
    {
      id: 'cappuccino',
      category: 'coffee-tea',
      name: 'Капучино на зерне недели',
      volume: '300 мл',
      shortDescription: 'Мытая Эфиопия, ноты шоколада и фундука.',
      description:
        'Двойной эспрессо мытой Эфиопии с шелковистой глянцевой пеной. В чашке — чистые ноты молочного шоколада, обжаренного фундука и печёной груши.',
      ingredients: 'Вода фильтрованная, кофе зерновой specialty (100% арабика Эфиопия), молоко цельное пастеризованное 3,2%.',
      price: 340,
      isDrink: true,
      isPopular: true,
      flavorProfile: 'Шоколад и фундук',
      photoUrl: '/images/cappuccino.jpg',
      modelUrl: '',
      nutritionPer100g: { kcal: 53, protein: 2.5, fat: 2.6, carbs: 4.6 },
    },
    {
      id: 'v60-filter',
      category: 'coffee-tea',
      name: 'Воронка V60 · Кения Кириньяга',
      volume: '300 мл',
      shortDescription: 'Фильтр-кофе с букетом смородины и бергамота.',
      description:
        'Чистый и звонкий фильтр-кофе ручного заваривания. Яркий ягодный букет чёрной смородины, гибискуса и тонкого бергамота.',
      ingredients: 'Вода фильтрованная, кофе зерновой светлой обжарки (100% арабика Кения Кириньяга).',
      price: 380,
      isDrink: true,
      isPopular: true,
      allowMilk: false,
      allowSyrup: false,
      flavorProfile: 'Смородина и бергамот',
      photoUrl: '/images/v60.jpg',
      modelUrl: '',
      nutritionPer100g: { kcal: 3, protein: 0.1, fat: 0.0, carbs: 0.5 },
    },
    {
      id: 'flat-white',
      category: 'coffee-tea',
      name: 'Флэт уайт',
      volume: '200 мл',
      shortDescription: 'Двойной ристретто и плотное бархатное молоко.',
      description:
        'Двойной ристретто и тонкий слой глянцевого молока для насыщенного, сбалансированного вкуса с длительным карамельным послевкусием.',
      ingredients: 'Кофе зерновой (100% арабика, двойной ристретто), молоко цельное пастеризованное 3,2%, вода фильтрованная.',
      price: 330,
      isDrink: true,
      flavorProfile: 'Плотное тело',
      photoUrl: '/images/flat-white.jpg',
      modelUrl: '',
      nutritionPer100g: { kcal: 59, protein: 2.9, fat: 3.0, carbs: 4.8 },
      volumes: [
        { id: '200', label: '200 мл', amountLabel: '200 мл', multiplier: 1, priceDelta: 0, isDefault: true },
        { id: '300', label: '300 мл', amountLabel: '300 мл', multiplier: 1.4, priceDelta: 50 },
        { id: '400', label: '400 мл', amountLabel: '400 мл', multiplier: 1.8, priceDelta: 100 },
      ],
    },
    {
      id: 'uji-matcha-latte',
      category: 'coffee-tea',
      name: 'Матча-латте Удзи',
      volume: '300 мл',
      shortDescription: 'Церемониальный японский чай с нежной сливочностью.',
      description:
        'Взбитая бамбуковым венчиком матча первого сбора из региона Удзи в сочетании с мягким молоком. Деликатная травянистая сладость без горечи.',
      ingredients: 'Японский зелёный чай матча церемониального сорта, вода фильтрованная, молоко цельное пастеризованное 3,2%.',
      price: 410,
      isDrink: true,
      flavorProfile: 'Японский чай',
      photoUrl: '/images/matcha.jpg',
      modelUrl: '',
      nutritionPer100g: { kcal: 56, protein: 3.1, fat: 2.5, carbs: 5.2 },
    },

    // --- Авторские ---
    {
      id: 'signature-raf',
      category: 'signature',
      name: 'Цитрусовый раф с кардамоном',
      volume: '300 мл',
      shortDescription: 'Сливки, красный апельсин и зелёный кардамон.',
      description:
        'Взбитые сливки с цедрой красного апельсина, свежедроблёным зелёным кардамоном и лёгкой сладостью тростникового сахара.',
      ingredients: 'Сливки 11%, эспрессо specialty, цедра красного апельсина, зелёный кардамон молотый, тростниковый сахар.',
      price: 420,
      isDrink: true,
      isPopular: true,
      flavorProfile: 'Красный апельсин',
      photoUrl: '/images/citrus-raf.jpg',
      modelUrl: '',
      nutritionPer100g: { kcal: 81, protein: 1.6, fat: 4.8, carbs: 7.5 },
    },
    {
      id: 'maple-latte',
      category: 'signature',
      name: 'Кленово-солёный латте',
      volume: '300 мл',
      shortDescription: 'Кленовый сироп, щепотка морской соли и эспрессо.',
      description:
        'Натуральный канадский кленовый сироп, щепотка морской соли и мягкий эспрессо на фермерском молоке — тёплый баланс сладкого и солёного.',
      ingredients: 'Молоко цельное 3,2%, эспрессо specialty, натуральный кленовый сироп (сорт Amber), хлопья морской соли.',
      price: 430,
      isDrink: true,
      flavorProfile: 'Солёная карамель',
      photoUrl: '/images/maple-latte.jpg',
      modelUrl: '',
      nutritionPer100g: { kcal: 68, protein: 2.4, fat: 2.6, carbs: 8.8 },
    },
    {
      id: 'espresso-tonic-sage',
      category: 'signature',
      name: 'Эспрессо-тоник с шалфеем',
      volume: '300 мл',
      shortDescription: 'Крафтовый тоник, двойной шот и свежий шалфей.',
      description:
        'Охлаждённый крафтовый тоник, двойной шот Бразилии натуральной обработки, свежий лист шалфея и грейпфрутовая корка.',
      ingredients: 'Крафтовый тоник с хинином, двойной эспрессо (100% арабика Бразилия), лёд пищевой, свежий шалфей, цедра грейпфрута.',
      price: 410,
      isDrink: true,
      allowMilk: false,
      flavorProfile: 'Цитрус и шалфей',
      photoUrl: '/images/espresso-tonic.jpg',
      modelUrl: '',
      nutritionPer100g: { kcal: 32, protein: 0.2, fat: 0.0, carbs: 7.7 },
    },

    // --- Сезонное ---
    {
      id: 'spiced-pear-bumble',
      category: 'seasonal',
      name: 'Тёплый бамбл с печёной грушей',
      volume: '300 мл',
      shortDescription: 'Пюре груши, апельсиновый фреш и пряный эспрессо.',
      description:
        'Сезонное сочетание согревающего апельсинового сока, натурального пюре запечённой груши с тимьяном и яркого двойного эспрессо.',
      ingredients: 'Сок апельсиновый прямого отжима, пюре печёной груши, эспрессо specialty, веточка тимьяна, щепотка корицы.',
      price: 460,
      isDrink: true,
      isPopular: true,
      allowMilk: false,
      flavorProfile: 'Лимитированный выпуск',
      photoUrl: '/images/warm-bumble.jpg',
      modelUrl: '',
      nutritionPer100g: { kcal: 48, protein: 0.5, fat: 0.1, carbs: 11.4 },
    },
    {
      id: 'rosemary-sea-buckthorn-tea',
      category: 'seasonal',
      name: 'Чай облепиха, мёд и розмарин',
      volume: '350 мл',
      shortDescription: 'Протёртая облепиха, цветочный мёд и хвоя розмарина.',
      description:
        'Горячий витаминный напиток на основе цельных ягод северной облепихи, башкирского мёда, свежего имбиря и веточки розмарина.',
      ingredients: 'Вода фильтрованная, ягода облепихи, мёд цветочный натуральный, корень имбиря, розмарин свежий, апельсин.',
      price: 390,
      isDrink: true,
      allowMilk: false,
      allowSyrup: false,
      flavorProfile: 'Согревающий сбор',
      photoUrl: '/images/sea-buckthorn-tea.jpg',
      modelUrl: '',
      nutritionPer100g: { kcal: 44, protein: 0.3, fat: 0.8, carbs: 8.9 },
    },

    // --- Завтраки ---
    {
      id: 'avocado-tartine',
      category: 'breakfast',
      name: 'Тартин с авокадо и яйцом пашот',
      volume: '240 г',
      shortDescription: 'Хлеб на закваске, спелый авокадо и зелёное масло.',
      description:
        'Ремесленный хлеб на закваске, спелый авокадо хасс, яйцо пашот, зелёное масло и микрозелень. Готовим из-под ножа каждое утро.',
      ingredients: 'Хлеб тартин на пшеничной закваске, авокадо хасс, яйцо куриное пашот, масло оливковое с петрушкой, творожный сыр, кунжут, соль морская.',
      price: 590,
      isDrink: false,
      isPopular: true,
      servingHours: 'Подаём с 08:00 до 12:00',
      flavorProfile: 'Спелый авокадо хасс',
      photoUrl: '/images/avocado-tartine.jpg',
      modelUrl: '',
      nutritionPer100g: { kcal: 172, protein: 6.1, fat: 11.2, carbs: 11.8 },
      volumes: [
        { id: 'std', label: '1 порция', amountLabel: '240 г', multiplier: 1, priceDelta: 0, isDefault: true },
        { id: 'lg', label: 'Двойная подача', amountLabel: '360 г', multiplier: 1.5, priceDelta: 220 },
      ],
    },
    {
      id: 'farm-syrniki',
      category: 'breakfast',
      name: 'Сырники из фермерского творога',
      volume: '210 г',
      shortDescription: 'Нежный творог, сметанный крем и сезонная ягода.',
      description:
        'Румяные сырники почти без муки из рассыпчатого фермерского творога 9%. Подаём со взбитой сметаной и ягодным соусом собственного приготовления.',
      ingredients: 'Творог фермерский 9%, желток яичный, мука рисовая, сахар тростниковый, экстракт ванили, сметана 25%, голубика, мята.',
      price: 490,
      isDrink: false,
      servingHours: 'Подаём с 08:00 до 12:00',
      flavorProfile: 'Фермерский творог',
      photoUrl: '/images/syrniki.jpg',
      modelUrl: '',
      nutritionPer100g: { kcal: 214, protein: 11.8, fat: 10.4, carbs: 18.2 },
      volumes: [
        { id: 'std', label: '3 шт.', amountLabel: '210 г', multiplier: 1, priceDelta: 0, isDefault: true },
        { id: 'lg', label: '5 шт.', amountLabel: '350 г', multiplier: 1.66, priceDelta: 240 },
      ],
    },

    // --- Десерты ---
    {
      id: 'almond-croissant',
      category: 'dessert',
      name: 'Круассан на сливочном масле',
      volume: '95 г',
      shortDescription: 'Слоёное тесто 48-часовой ферментации из печи.',
      description:
        'Хрустящая золотистая корочка и пористый мякиш на сливочном масле 82,5%. Выпекаем малыми партиями каждое утро с 07:30.',
      ingredients: 'Мука пшеничная высший сорт, масло сливочное 82,5%, молоко цельное, закваска, сахар, дрожжи прессованные, соль морская, яйцо куриное.',
      price: 260,
      isDrink: false,
      flavorProfile: 'Из печи с 07:30',
      photoUrl: '/images/croissant.jpg',
      modelUrl: '',
      nutritionPer100g: { kcal: 366, protein: 7.3, fat: 20.4, carbs: 38.1 },
      volumes: [
        { id: '1x', label: '1 шт.', amountLabel: '95 г', multiplier: 1, priceDelta: 0, isDefault: true },
        { id: '2x', label: '2 шт.', amountLabel: '190 г', multiplier: 2, priceDelta: 220 },
      ],
    },
    {
      id: 'basque-cheesecake',
      category: 'dessert',
      name: 'Баскский чизкейк с ванилью',
      volume: '140 г',
      shortDescription: 'Кремовая середина и карамелизованная корочка.',
      description:
        'Выпекается при высокой температуре для выразительной карамельной корочки и нежной, почти муссовой середины с натуральной ванилью.',
      ingredients: 'Сыр творожный сливочный 65%, сливки 33%, яйцо куриное, сахарная пудра, крахмал кукурузный, стручок мадагаскарской ванили.',
      price: 440,
      isDrink: false,
      isPopular: true,
      flavorProfile: 'Мадагаскарская ваниль',
      photoUrl: '/images/basque-cheesecake.jpg',
      modelUrl: '',
      nutritionPer100g: { kcal: 276, protein: 5.6, fat: 18.9, carbs: 20.6 },
      volumes: [
        { id: '1x', label: '1 кусочек', amountLabel: '140 г', multiplier: 1, priceDelta: 0, isDefault: true },
        { id: '2x', label: '2 кусочка', amountLabel: '280 г', multiplier: 2, priceDelta: 390 },
      ],
    },
  ],

  about: {
    title: 'Место, собранное из тишины, света и хорошего зерна',
    lead: 'Мы открыли «НОТУ» в историческом доме на Покровке, чтобы вернуть утреннему кофе спокойный ритм большого города.',
    story:
      'Работаем напрямую с микролотами Эфиопии, Кении и Колумбии, обжариваем небольшие партии каждую среду и тщательно настраиваем рецепты под мягкую воду. В зале — высокие арочные окна, столы из дымчатого дуба, живые ветви и спокойная музыка, которая не мешает разговору или работе.',
    facts: [
      {
        value: '85+',
        label: 'Оценка зерна SCA',
        detail: 'Отбираем только сезонные микролоты specialty-уровня.',
      },
      {
        value: '1 раз',
        label: 'В неделю свежая обжарка',
        detail: 'Каждую среду обновляем эспрессо-смесь и фильтр-меню.',
      },
      {
        value: '5.0',
        label: 'Рейтинг на Яндекс Картах',
        detail: 'По оценкам более 640 постоянных гостей района.',
      },
      {
        value: '07:30',
        label: 'Своя выпечка каждое утро',
        detail: 'Слоёные круассаны, тартины и десерты прямо из печи.',
      },
    ],
  },

  interior: [
    {
      id: 'main-hall',
      index: '01',
      title: 'Основной зал',
      caption: 'Спокойный свет, удобные посадочные места, Wi-Fi и розетки у столов.',
      meta: ['Wi-Fi', 'Розетки у столов', 'Арочные окна'],
      photoUrl: '/images/hall.jpg',
      alt: 'Главный зал кофейни НОТА',
    },
    {
      id: 'brew-bar',
      index: '02',
      title: 'Брю-бар',
      caption: 'Альтернативное заваривание вручную (V60, аэропресс, батч-брю).',
      meta: ['V60', 'Аэропресс', 'Батч-брю'],
      photoUrl: '/images/brew-bar.jpg',
      alt: 'Брю-бар кофейни НОТА',
    },
    {
      id: 'takeaway-preorder',
      index: '03',
      title: 'Навынос и предзаказ',
      caption: 'Готовим напиток к вашему приходу за 10 минут без очереди.',
      meta: ['Готовность 10 мин', 'Без очереди', 'Онлайн-оплата'],
      photoUrl: '/images/takeaway.jpg',
      alt: 'Выдача заказов навынос в кофейне НОТА',
    },
  ],

  reviews: [
    {
      id: 'anna-k',
      author: 'Анна К.',
      date: '14 декабря 2026',
      rating: 5,
      text: 'Лучший фильтр в районе. Спокойная музыка, много света и очень аккуратная подача. Захожу сюда каждое утро перед работой.',
    },
    {
      id: 'dmitry-s',
      author: 'Дмитрий С.',
      date: '9 декабря 2026',
      rating: 5,
      text: 'Наконец-то место, где не пережаривают зерно и делают нормальный флэт уайт. Круассан утром реально хрустящий.',
    },
    {
      id: 'maria-v',
      author: 'Мария В.',
      date: '3 декабря 2026',
      rating: 5,
      text: 'Удобно брать навынос: предзаказ работает без лишней суеты, к приходу стакан уже ждёт на стойке.',
    },
  ],

  promoAndApp: {
    badgeText: 'Первый визит и программа лояльности',
    title: 'Скидка 15% на первый заказ',
    description:
      'Скопируйте промокод и назовите его бариста на кассе или примените прямо в окне предзаказа навынос.',
    promoCode: 'NOTA15',
    discountPercent: 15,
    perks: [
      {
        title: 'Кешбэк 7% баллами',
        detail: 'Накапливайте с каждого напитка и оплачивайте до половины следующего заказа.',
      },
      {
        title: 'Растительное молоко без доплат',
        detail: 'По будням с 08:00 до 11:00 для участников клуба.',
      },
      {
        title: 'Предзаказ без очереди',
        detail: 'Забирайте готовый кофе у стойки в выбранное время.',
      },
    ],
    appTitle: 'Карта гостя в приложении',
    appDescription:
      'Следите за балансом баллов, оформляйте предзаказ за пару касаний и получайте приглашения на закрытые каппинги. Доступно на iOS и Android.',
    appStoreUrl: 'https://apps.apple.com/',
    ruStoreUrl: 'https://www.rustore.ru/',
  },

  booking: {
    availableTimes: [
      '09:00',
      '10:30',
      '12:00',
      '13:30',
      '15:00',
      '16:30',
      '18:00',
      '19:30',
      '20:30',
    ],
    readyOptions: ['через 10 мин', 'через 15 мин', 'через 25 мин', 'через 40 мин'],
    maxGuests: 6,
  },

  legal: {
    entityName: 'ИП Смирнов А. В.',
    inn: '770100000000',
    ogrnip: '321774600000000',
    legalAddress: '101000, г. Москва, ул. Покровка, д. 17, стр. 1',
    copyrightYear: 2026,
    documents: {
      privacy: {
        id: 'privacy',
        title: 'Политика конфиденциальности (152-ФЗ)',
        updatedAt: 'Редакция от 01.01.2026',
        sections: [
          {
            heading: '1. Общие положения',
            text: 'Настоящая Политика определяет порядок обработки и защиты персональных данных пользователей сайта кофейни «НОТА» в соответствии с Федеральным законом № 152-ФЗ «О персональных данных».',
          },
          {
            heading: '2. Состав обрабатываемых данных',
            text: 'При оформлении бронирования столика или предзаказа оператор запрашивает только необходимый минимум данных: имя, контактный номер телефона, выбранную дату/время и комментарий к заказу.',
          },
          {
            heading: '3. Цели обработки и хранение',
            text: 'Данные используются исключительно для подтверждения брони, приготовления предзаказа и обратной связи по вашему обращению. Мы не передаём контакты третьим лицам в рекламных целях.',
          },
          {
            heading: '4. Права пользователя',
            text: 'Вы вправе в любой момент запросить уточнение, блокирование или удаление своих данных, направив обращение на электронную почту hello@nota-coffee.ru.',
          },
        ],
      },
      offer: {
        id: 'offer',
        title: 'Пользовательское соглашение / Оферта',
        updatedAt: 'Редакция от 01.01.2026',
        sections: [
          {
            heading: '1. Предмет соглашения',
            text: 'Сайт предоставляет информацию об ассортименте, ценах, адресе и режиме работы кофейни «НОТА», а также позволяет оставить заявку на бронирование столика или предзаказ навынос.',
          },
          {
            heading: '2. Цены и оплата',
            text: 'Актуальные цены указаны в рублях РФ. Оплата предзаказа производится онлайн через защищённый шлюз или при получении напитков и выпечки у стойки бара.',
          },
          {
            heading: '3. Бронирование и отмена',
            text: 'Бронь столика удерживается в течение 15 минут после выбранного времени. Если планы изменились, предупредите нас по телефону или в Telegram.',
          },
          {
            heading: '4. Реквизиты оператора',
            text: 'ИП Смирнов А. В. · ИНН 770100000000 · ОГРНИП 321774600000000 · г. Москва, ул. Покровка, д. 17, стр. 1.',
          },
        ],
      },
      consent: {
        id: 'consent',
        title: 'Согласие на обработку персональных данных',
        updatedAt: 'Редакция от 01.01.2026',
        sections: [
          {
            heading: '1. Подтверждение согласия',
            text: 'Проставляя отметку в форме бронирования столика или предзаказа, пользователь свободно, своей волей и в своём интересе даёт согласие ИП Смирнов А. В. (ИНН 770100000000) на обработку персональных данных.',
          },
          {
            heading: '2. Перечень действий с данными',
            text: 'Сбор, запись, систематизация, хранение, уточнение, использование для связи по брони или заказу, а также уничтожение данных после достижения целей обработки.',
          },
          {
            heading: '3. Срок действия и отзыв',
            text: 'Согласие действует до момента отзыва, который может быть направлен в свободной форме на адрес hello@nota-coffee.ru.',
          },
        ],
      },
    },
  },
};

export function getItemVolumes(item: MenuItem): VolumeOption[] {
  return item.volumes && item.volumes.length > 0 ? item.volumes : SHOP_CONFIG.modifiers.drinkVolumes;
}

export function getDefaultVolume(item: MenuItem): VolumeOption {
  const volumes = getItemVolumes(item);
  return volumes.find((v) => v.isDefault) ?? volumes[0];
}

export function canChooseMilk(item: MenuItem): boolean {
  return item.isDrink && item.allowMilk !== false;
}

export function canChooseSyrup(item: MenuItem): boolean {
  return item.isDrink && item.allowSyrup !== false;
}

export function computeCartItemKey(
  itemId: string,
  volumeId: string,
  milkId?: string,
  syrupId?: string
): string {
  return [itemId, volumeId, milkId || '-', syrupId || '-'].join('::');
}

export function createDefaultCartItem(item: MenuItem): CartItem {
  const volume = getDefaultVolume(item);
  const useMilk = canChooseMilk(item);
  const useSyrup = canChooseSyrup(item);
  const defaultMilk = useMilk ? SHOP_CONFIG.modifiers.milkOptions[0] : undefined;
  const defaultSyrup = useSyrup ? SHOP_CONFIG.modifiers.syrupOptions[0] : undefined;

  return {
    key: computeCartItemKey(item.id, volume.id, defaultMilk?.id, defaultSyrup?.id),
    itemId: item.id,
    name: item.name,
    volumeLabel: volume.label,
    milkLabel: defaultMilk && defaultMilk.id !== 'regular' ? defaultMilk.label : undefined,
    syrupLabel: defaultSyrup && defaultSyrup.id !== 'none' ? defaultSyrup.label : undefined,
    unitPrice: item.price + volume.priceDelta,
    qty: 1,
  };
}
