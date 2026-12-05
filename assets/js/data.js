window.BOGEMIA_DATA = {
  heroSlides: [
    {
      title: "Стабільна гаряча вода щодня",
      subtitle: "Європейські електричні та комбіновані бойлери Dražice і Ferroli зі складів у Львові, Києві та Дніпрі.",
      cta: "Переглянути бойлери",
      href: "#flagship-series",
      image: "./assets/img/hero-showroom.webp",
      imageSm: "./assets/img/hero-showroom-sm.webp"
    },
    {
      title: "Ультраплоскі бойлери для ніші та шафи",
      subtitle: "Серія Ferroli Titano Twin глибиною від 24,8 см із двома баками Blue Forever та керуванням по Wi-Fi.",
      cta: "Переглянути Ferroli Titano Twin",
      href: "./ferroli-titano-twin.html",
      image: "./assets/img/ferroli-twin.webp",
      imageSm: "./assets/img/ferroli-twin-sm.webp"
    },
    {
      title: "Рішення інженерних систем з гарячою водою",
      subtitle: "Чеські водонагрівачі Dražice із сухим керамічним ТЕНом у сталевій гільзі без контакту з водою.",
      cta: "Переглянути серії Dražice",
      href: "#flagship-series",
      image: "./assets/img/drazice-one.webp",
      imageSm: "./assets/img/drazice-one-sm.webp"
    },
    {
      title: "Немає можливості опалювати газом?",
      subtitle: "Піролізні та пелетні твердопаливні котли ATMOS (Чехія) і ATTACK (Словаччина) з ККД до 92%.",
      cta: "Переглянути котли",
      href: "#categories",
      image: "./assets/img/atmos-boiler.webp",
      imageSm: "./assets/img/atmos-boiler-sm.webp"
    },
    {
      title: "Ефективніше використання тепла в системі",
      subtitle: "Акумулюючі буферні баки Dražice 300–2000 л для економії палива до 35% та роботи за нічним тарифом.",
      cta: "Переглянути баки",
      href: "#categories",
      image: "./assets/img/drazice-okce.webp",
      imageSm: "./assets/img/drazice-okce-sm.webp"
    },
    {
      title: "Офіційний сервіс та оригінальні ТЕНи",
      subtitle: "Власна сервісна служба ТМ «Богемія» та постійний склад запчастин для обслуговування навіть через роки.",
      cta: "Гарантія та сервіс",
      href: "./service.html",
      image: "./assets/img/hero-showroom.webp",
      imageSm: "./assets/img/hero-showroom-sm.webp"
    }
  ],

  flagshipSeries: [
    {
      id: "ferroli-twin",
      brand: "Ferroli · Італія",
      name: "Ferroli Titano Twin",
      distinction: "Ультраплоский двобаковий корпус глибиною від 24,8 см для монтажу в нішу або меблеву шафу з Wi-Fi керуванням.",
      volumesText: "30 · 50 · 80 · 100 л",
      priceFrom: 9996,
      image: "./assets/img/ferroli-twin.webp",
      imageSm: "./assets/img/ferroli-twin-sm.webp",
      url: "./ferroli-titano-twin.html",
      ctaLabel: "Переглянути серію"
    },
    {
      id: "drazice-one",
      brand: "Dražice · Чехія",
      name: "Dražice OKHE ONE",
      distinction: "Плоский чеський бойлер глибиною 30 см із сухим керамічним ТЕНом у сталевій гільзі без контакту з водою.",
      volumesText: "30 · 50 · 80 · 100 · 120 л",
      priceFrom: 19850,
      image: "./assets/img/drazice-one.webp",
      imageSm: "./assets/img/drazice-one-sm.webp",
      url: "#preview-drazice-one",
      isPreviewSeries: true,
      ctaLabel: "Прев'ю серії"
    },
    {
      id: "drazice-okce",
      brand: "Dražice · Чехія",
      name: "Dražice OKCE 50–200",
      distinction: "Класична лінійка з сухим керамічним ТЕНом 2,2 кВт, теплоізоляцією 42 мм та 5-річною гарантією на бак.",
      volumesText: "50 · 80 · 100 · 125 · 160 · 200 л",
      priceFrom: 15606,
      image: "./assets/img/drazice-okce.webp",
      imageSm: "./assets/img/drazice-okce-sm.webp",
      url: "#preview-drazice-okce",
      isPreviewSeries: true,
      ctaLabel: "Прев'ю серії"
    }
  ],

  // All 10 native bogemia.ua homepage category cards preserved & upgraded
  nativeCategories: [
    {
      id: "boilery-drazice",
      name: "Бойлери Drazice",
      brand: "DRAŽICE",
      span2: true,
      image: "./assets/img/drazice-one.webp",
      href: "#preview-cat",
      isPreview: true,
      pills: [
        "Бойлери електричні",
        "Бойлери комбіновані",
        "Бойлери непрямого нагріву",
        "Бойлери для теплових насосів",
        "Бойлери для сонячних систем",
        "Електричні ТЕНи",
        "Запчастини"
      ]
    },
    {
      id: "boylery-ferroli",
      name: "Бойлери Ferroli",
      brand: "FERROLI",
      span2: true,
      image: "./assets/img/ferroli-twin.webp",
      href: "./ferroli-titano-twin.html",
      isPreview: false,
      pills: [
        "Серія Ferroli Titano Twin (30–100 л)",
        "Бойлери електричні",
        "Бойлери комбіновані"
      ]
    },
    {
      id: "kotly-atmos",
      name: "Котли твердопаливні ATMOS",
      brand: "ATMOS",
      span2: true,
      image: "./assets/img/atmos-boiler.webp",
      href: "#preview-cat",
      isPreview: true,
      pills: [
        "Піролізні котли",
        "Комбіновані котли",
        "Пелетні котли",
        "Додаткове обладнання",
        "Запчастини"
      ]
    },
    {
      id: "kotly-attack",
      name: "Котли твердопаливні ATTACK",
      brand: "ATTACK",
      span2: false,
      image: "./assets/img/atmos-boiler-sm.webp",
      href: "#preview-cat",
      isPreview: true,
      pills: [
        "Піролізні котли",
        "Класичні котли",
        "Комбіновані котли",
        "Запчастини"
      ]
    },
    {
      id: "kotly-hazovi",
      name: "Котли чавунні газові",
      brand: "ATTACK",
      span2: false,
      image: "./assets/img/hero-showroom-sm.webp",
      href: "#preview-cat",
      isPreview: true,
      pills: [
        "Котли з електророзпалом",
        "Котли з п'єзорозпалом",
        "Додаткове обладнання"
      ]
    },
    {
      id: "kotly-ferroli-kond",
      name: "Котли конденсаційні турбовані FERROLI",
      brand: "FERROLI",
      span2: true,
      image: "./assets/img/hero-showroom.webp",
      href: "#preview-cat",
      isPreview: true,
      pills: [
        "Котли однофункційні з підключенням до бойлера",
        "Котли двофункційні"
      ]
    },
    {
      id: "akum-baky",
      name: "Акумулюючі баки",
      brand: "DRAŽICE",
      span2: true,
      image: "./assets/img/drazice-okce.webp",
      href: "#preview-cat",
      isPreview: true,
      pills: [
        "Без внутрішнього резервуару",
        "З внутрішнім резервуаром",
        "Додаткове обладнання"
      ]
    },
    {
      id: "radiatory-ferroli",
      name: "Радіатори алюмінієві FERROLI",
      brand: "FERROLI",
      span2: true,
      compact: true,
      image: "./assets/img/ferroli-twin-sm.webp",
      href: "#preview-cat",
      isPreview: true,
      pills: ["Ferroli Proteo HP 600"]
    },
    {
      id: "electric-tens",
      name: "Електричні ТЕНи",
      brand: "DRAŽICE",
      span2: false,
      compact: true,
      image: "./assets/img/drazice-one-sm.webp",
      href: "./service.html#service-request",
      isPreview: false,
      pills: ["Сухі керамічні ТPK / R"]
    },
    {
      id: "zapchastyny",
      name: "Запчастини для товарів",
      brand: "СЕРВІС",
      span2: false,
      compact: true,
      image: "./assets/img/drazice-okce-sm.webp",
      href: "./service.html#service-request",
      isPreview: false,
      pills: ["Підбір за серійним номером"]
    }
  ],

  manufacturers: [
    {
      id: "drazice",
      name: "Dražice",
      country: "Чехія",
      status: "Офіційний імпортер з 1998 року",
      desc: "«DRAŽICE» — найбільший у Чехії завод водонагрівачів та акумулюючих баків (з 1956 р.). Запатентована система сухого керамічного ТЕНа в сталевій гільзі.",
      lines: "OKCE · OKHE ONE · OKC NTR · NAD"
    },
    {
      id: "ferroli",
      name: "Ferroli",
      country: "Італія",
      status: "Прямий імпорт та сервісна підтримка",
      desc: "Один зі світових лідерів опалювальної та водонагрівальної техніки з 1955 року. Ультраплоскі двобакові бойлери Titano Twin та котли.",
      lines: "Titano Twin EWH · BlueHelix · LEB",
      featuredHref: "./ferroli-titano-twin.html"
    },
    {
      id: "atmos",
      name: "Atmos",
      country: "Чехія",
      status: "Офіційний постачальник котельного обладнання",
      desc: "«ATMOS» — сімейна чеська фірма, заснована у 1935 році. Європейський еталон піролізних та пелетних твердопаливних котлів із ККД до 92%.",
      lines: "DC S · DC GS · D PX"
    },
    {
      id: "attack",
      name: "Attack",
      country: "Словаччина",
      status: "Прямі заводські поставки",
      desc: "Компанія «ATTACK s.r.o.» — провідний словацький виробник сталевих піролізних котлів (котлова сталь 6 мм) та чавунних газових систем.",
      lines: "DP Profi · SLX · FD"
    },
    {
      id: "moratop",
      name: "Mora-Top",
      country: "Чехія",
      status: "Офіційний дистриб'ютор в Україні",
      desc: "Чеська інженерна школа з 1825 року. Настінні малошумні електричні котли з плавною модуляцією потужності та ротацією ТЕНів.",
      lines: "Electra Comfort · Electra Light"
    }
  ],

  benefits: [
    {
      title: "Безкоштовна інженерна консультація",
      desc: "Підберемо оптимальну модель за об'ємом, розмірами ніші та параметрами електромережі чи котельні."
    },
    {
      title: "Зручні способи оплати",
      desc: "Карткою онлайн (Apple Pay / Google Pay), Оплата частинами (Monobank, ПриватБанк, Абанк), безготівковий рахунок із ПДВ."
    },
    {
      title: "Три склади: Львів, Київ, Дніпро",
      desc: "Відвантаження по Україні у найкоротші терміни або безкоштовний самовивіз із регіональних складів."
    },
    {
      title: "Чесна гарантія до 5 років",
      desc: "Чітко фіксуємо строки гарантії окремо на внутрішній бак і на електричну частину в картці товару та паспорті."
    },
    {
      title: "100% офіційне походження",
      desc: "Увесь асортимент сертифікований та постачається напряму із заводів Чехії, Італії та Словаччини."
    },
    {
      title: "Безкоштовне зберігання на складі",
      desc: "Безкоштовно зберігаємо ваше придбане обладнання на нашому складі до 1 місяця під графік ремонту."
    },
    {
      title: "Індивідуальні заводські замовлення",
      desc: "Організуємо пряму поставку специфічних промислових позицій та буферних ємностей з асортименту заводу."
    },
    {
      title: "Власний сервіс і запчастини",
      desc: "Власний сервісний відділ «Богемії» приймає звернення та підбирає оригінальні ТЕНи, аноди й плати за моделлю."
    }
  ],

  blogPosts: [
    {
      tag: "Бойлери FERROLI",
      date: "14/11/2025",
      title: "Як вибрати плоский бойлер у нішу санвузла: реальна глибина 24,8 см, кріплення та сервісний доступ",
      excerpt: "Розбираємо монтажні відступи, різницю між номінальним літражем і виходом води 40 °C (V40) та вимоги до редуктора тиску.",
      modelLabel: "До моделі Ferroli Titano Twin →",
      modelHref: "./ferroli-titano-twin.html?sku=FT-TWIN-50"
    },
    {
      tag: "Бойлери DRAŽICE",
      date: "05/11/2025",
      title: "Сухий керамічний ТЕН проти зануреного мідного: що відбувається всередині бака на жорсткій воді",
      excerpt: "Чому сталева гільза Dražice усуває гальванічну корозію і дозволяє обслуговувати бойлер без зливу води з системи.",
      links: [
        { label: "Dražice OKHE ONE →", href: "#preview-drazice-one", previewSeries: "Dražice OKHE ONE" },
        { label: "Dražice OKCE 50–200 →", href: "#preview-drazice-okce", previewSeries: "Dražice OKCE 50–200" }
      ]
    },
    {
      tag: "Котли ATMOS та баки",
      date: "28/10/2025",
      title: "Оптимізація котельні: як акумулюючий бак Dražice економить до 35% палива твердопаливного котла",
      excerpt: "Перевірена схема безпечної обв'язки піролізного котла з буферною ємністю та захистом зворотної лінії від конденсату.",
      modelLabel: "Консультація інженера B2B →",
      modelHref: "#installers"
    }
  ],

  ferroliProduct: {
    brand: "Ferroli",
    country: "Італія",
    seriesName: "Ferroli Titano Twin",
    mainDistinction: "Ультраплоский двобаковий корпус глибиною від 24,8 см для монтажу в нішу або шафу — швидкий нагрів першого душу, стабільна температура та керування по Wi-Fi.",
    warrantySummary: "Баки (Blue Forever) — 5 років гарантії виробника; електрична частина та Wi-Fi модуль — 2 роки офіційної гарантії ТМ «Богемія».",
    variants: [
      {
        sku: "FT-TWIN-30",
        volLabel: "30 л",
        fullName: "Електричний бойлер Ferroli Titano Twin 30 EWH",
        price: 9996,
        stockStatus: "В наявності (Львів, Київ, Дніпро)",
        dispatchText: "Відправка сьогодні–завтра",
        nominalVol: "30 л",
        v40: "52 л теплої води (40 °C)",
        dims: "569 × 490 × 248 мм",
        depthMm: "248 мм",
        power: "1 800 Вт (230 В / 50 Гц)",
        heatTimeFirst: "26 хв (перший бак)",
        weightEmpty: "17,5 кг",
        weightFull: "47,5 кг",
        mounting: "Універсальний (вертикально або горизонтально)",
        recommendedFor: "1 особа, студія, гостьовий санвузол або кабінет"
      },
      {
        sku: "FT-TWIN-50",
        volLabel: "50 л",
        fullName: "Електричний бойлер Ferroli Titano Twin 50 EWH",
        price: 12240,
        stockStatus: "В наявності (Львів, Київ, Дніпро)",
        dispatchText: "Відправка сьогодні–завтра",
        nominalVol: "50 л",
        v40: "86 л теплої води (40 °C)",
        dims: "819 × 490 × 248 мм",
        depthMm: "248 мм",
        power: "1 800 Вт (230 В / 50 Гц)",
        heatTimeFirst: "35 хв (перший бак)",
        weightEmpty: "23,0 кг",
        weightFull: "73,0 кг",
        mounting: "Універсальний (вертикально або горизонтально)",
        recommendedFor: "1–2 особи, квартира з душовою та кухнею",
        default: true
      },
      {
        sku: "FT-TWIN-80",
        volLabel: "80 л",
        fullName: "Електричний бойлер Ferroli Titano Twin 80 EWH",
        price: 15198,
        stockStatus: "В наявності (Львів, Київ, Дніпро)",
        dispatchText: "Відправка сьогодні–завтра",
        nominalVol: "80 л",
        v40: "125 л теплої води (40 °C)",
        dims: "1050 × 540 × 288 мм",
        depthMm: "288 мм",
        power: "1 800 Вт (230 В / 50 Гц)",
        heatTimeFirst: "48 хв (перший бак)",
        weightEmpty: "30,5 кг",
        weightFull: "110,5 кг",
        mounting: "Універсальний (вертикально або горизонтально)",
        recommendedFor: "Сім'я 2–3 особи, повноцінний душ + кухня"
      },
      {
        sku: "FT-TWIN-100",
        volLabel: "100 л",
        fullName: "Електричний бойлер Ferroli Titano Twin 100 EWH",
        price: 16626,
        stockStatus: "В наявності (Львів, Київ, Дніпро)",
        dispatchText: "Відправка сьогодні–завтра",
        nominalVol: "90 л (серія 100 EWH)",
        v40: "145 л теплої води (40 °C)",
        dims: "1209 × 540 × 288 мм",
        depthMm: "288 мм",
        power: "1 800 Вт (230 В / 50 Гц)",
        heatTimeFirst: "54 хв (перший бак)",
        weightEmpty: "34,0 кг",
        weightFull: "124,0 кг",
        mounting: "Універсальний (вертикально або горизонтально)",
        recommendedFor: "Сім'я 3–4 особи, ванна кімната + кухня"
      }
    ]
  },

  searchItems: [
    { sku: "FT-TWIN-30", name: "Ferroli Titano Twin 30 EWH (30 л)", price: 9996, img: "./assets/img/ferroli-twin-sm.webp", url: "./ferroli-titano-twin.html?sku=FT-TWIN-30" },
    { sku: "FT-TWIN-50", name: "Ferroli Titano Twin 50 EWH (50 л)", price: 12240, img: "./assets/img/ferroli-twin-sm.webp", url: "./ferroli-titano-twin.html?sku=FT-TWIN-50" },
    { sku: "FT-TWIN-80", name: "Ferroli Titano Twin 80 EWH (80 л)", price: 15198, img: "./assets/img/ferroli-twin-sm.webp", url: "./ferroli-titano-twin.html?sku=FT-TWIN-80" },
    { sku: "FT-TWIN-100", name: "Ferroli Titano Twin 100 EWH (100 л)", price: 16626, img: "./assets/img/ferroli-twin-sm.webp", url: "./ferroli-titano-twin.html?sku=FT-TWIN-100" },
    { sku: "DR-ONE-80", name: "Dražice OKHE ONE 80 (сухий ТЕН, 30 см)", price: 22400, img: "./assets/img/drazice-one-sm.webp", url: "./index.html#flagship-series" },
    { sku: "DR-OKCE-100", name: "Dražice OKCE 100 (сухий керамічний ТЕН)", price: 17490, img: "./assets/img/drazice-okce-sm.webp", url: "./index.html#flagship-series" },
    { sku: "AT-DC25S", name: "Піролізний котел Atmos DC 25 S (25 кВт)", price: 96800, img: "./assets/img/atmos-boiler-sm.webp", url: "./index.html#categories" }
  ]
};
