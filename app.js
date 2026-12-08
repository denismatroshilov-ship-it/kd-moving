(() => {
  "use strict";

  const ASSET_BASE = new URL(".", (document.currentScript && document.currentScript.src) || location.href).href;
  const WA_BASE = "https://wa.me/972503200716";
  const FRAME_COUNT = 180;
  const SERVICE_IMGS = [
    ASSET_BASE + "assets/card-delivery.webp",
    ASSET_BASE + "assets/card-access.webp",
    ASSET_BASE + "assets/card-boxes.webp",
    ASSET_BASE + "assets/hero-poster.webp",
  ];
  const QUALITY_IMGS = [
    ASSET_BASE + "assets/hero-poster.webp",
    ASSET_BASE + "assets/card-route.webp",
    ASSET_BASE + "assets/card-delivery.webp",
  ];

  const MAP_POINTS = [
    { id: "tirat", x: 168, y: 312, dx: 0, dy: 24 },
    { id: "haifa", x: 224, y: 234, dx: -14, dy: -16 },
    { id: "nesher", x: 312, y: 288, dx: 12, dy: 24 },
    { id: "kyam", x: 368, y: 158, dx: -14, dy: -16 },
    { id: "kmotzkin", x: 422, y: 184, dx: 18, dy: -14 },
    { id: "kbialik", x: 448, y: 218, dx: 30, dy: 16 },
    { id: "kata", x: 492, y: 268, dx: 10, dy: 24 },
    { id: "akko", x: 410, y: 66, dx: 18, dy: -8 },
  ];

  const COPY = {
    ru: {
      pageTitle: "Переезды в Хайфе и Крайот | K&D Moving",
      pageDesc: "Квартирные переезды и бережная перевозка упакованных коробок, мебели и техники в Хайфе и Крайот.",
      title: "Переезды в Хайфе и Крайот",
      hero: "Аккуратно перевезём упакованные коробки, мебель и технику. Заранее обсудим список вещей, этажи, лифт и подъезд на обоих адресах.",
      preloaderLabel: "Загрузка сцены 2K",
      scrollHint: "Листайте вниз",
      skip: "Перейти к содержанию",
      services: "Услуги",
      areas: "Районы",
      faq: "Вопросы",
      inquiry: "Обсудить переезд",
      whatsapp: "Написать в WhatsApp",
      film: "Смотреть переезд",
      play2k: "Фильм 2K",
      pause2k: "Пауза",
      soundLabel: "Звук",
      soundPlaying: "Звук вкл.",
      soundFailed: "Звук не загрузился. Попробуйте ещё раз.",
      trustItems: [
        "Хайфа, Крайот, Нешер, Тират-Кармель, Акко",
        "Русский · עברית · English",
        "Финальная цена заранее — без доплат",
        "Бережная перевозка коробок, мебели и техники",
      ],
      ariaNav: "Основная навигация",
      ariaLang: "Выбор языка",
      ariaPrev: "Предыдущая карточка",
      ariaNext: "Следующая карточка",
      ariaMap: "Интерактивная карта Хайфы и Крайот",
      ariaTrust: "Преимущества K&D Moving",
      ariaMobileBar: "Быстрая связь",
      ariaBoxMinus: "Уменьшить на 5 коробок",
      ariaBoxPlus: "Увеличить на 5 коробок",
      serviceEyebrow: "Направления перевозки",
      serviceTitle: "Вещи, которые мы перевозим",
      serviceIntro: "Специализируемся на самой перевозке: аккуратно загружаем готовые вещи, фиксируем в кузове и расставляем в новой квартире.",
      servicesList: [
        { num: "01", title: "Квартирный переезд", body: "Погрузим готовые упакованные коробки, мебель и технику, бережно довезём и расставим всё по комнатам." },
        { num: "02", title: "Мебель и бытовая техника", body: "Перевезём холодильник, стиральную и сушильную машины, духовку, диван или шкаф. Для точной оценки пригодятся фото и проходы." },
        { num: "03", title: "Коробки и малые перевозки", body: "Нужно перевезти несколько коробок или пару крупных вещей? Согласуем удобную подачу без лишней суеты." },
        { num: "04", title: "Упаковка до переезда — по запросу", body: "Мы не проклеиваем и не собираем вещи сами. Если нужна подготовка квартиры, организуем отдельную команду помощников по отдельному согласованию." },
      ],
      serviceAction: "Выбрать это направление",
      standardEyebrow: "Стандарт работы",
      standard: "Аккуратно от подъезда до новой комнаты",
      standardIntro: "Чётко согласуем условия до приезда машины, чтобы переезд прошёл спокойно и предсказуемо.",
      points: [
        { title: "Уточняем доступ заранее", body: "Проверяем этажи, размер лифта, ступеньки и место остановки фургона на обоих адресах." },
        { title: "Бережно фиксируем груз", body: "Учитываем вес, габариты и хрупкость каждой вещи при погрузке и креплении в кузове." },
        { title: "Ставим точно на место", body: "На новом адресе выгружаем вещи и аккуратно ставим их в нужную комнату по вашему указанию." },
      ],
      coverageEyebrow: "Интерактивная карта побережья",
      coverage: "Хайфа, Крайот и ближайшие города",
      coverageIntro: "Выберите на карте точку «Откуда» и «Куда» — города сразу подставятся в заявку. Для другого города укажите маршрут вручную.",
      mapFrom: "Откуда",
      mapTo: "Куда",
      mapSwap: "Поменять местами",
      mapReset: "Сбросить",
      mapCities: { haifa: "Хайфа", tirat: "Тират-Кармель", nesher: "Нешер", kyam: "Кирьят-Ям", kmotzkin: "Кирьят-Моцкин", kbialik: "Кирьят-Бялик", kata: "Кирьят-Ата", akko: "Акко" },
      requestEyebrow: "Без скрытых доплат",
      requestIntro: "Отметьте, что нужно перевезти, и отправьте список. Мы не обещаем «примерные» цены с калькулятора — точную стоимость согласуем после проверки списка, этажей и фото.",
      noCalcNote: "Цена согласуется лично после проверки списка и доступа по адресам — так вы заранее знаете финальные условия.",
      itemsLabel: "Крупные предметы",
      items: ["Холодильник", "Стиральная машина", "Сушилка", "Духовка", "Диван", "Шкаф / кровать", "Хрупкие вещи"],
      boxesLabel: "Примерно коробок",
      accessLabel: "Доступ и подъём",
      accessOptions: ["Есть лифт", "Без лифта", "Может понадобиться маноф"],
      packingOption: "Нужна отдельная бригада для упаковки квартиры до переезда (обсуждается и оплачивается отдельно)",
      formFrom: "Откуда",
      formTo: "Куда",
      formFromFloor: "Этаж (откуда)",
      formToFloor: "Этаж (куда)",
      formFloorHint: "например: 3",
      formArea: "Город или район",
      formName: "Имя",
      formPhone: "Телефон",
      formDate: "Желаемая дата",
      formOptional: "по желанию",
      formDetails: "Дополнительные детали",
      formDetailHint: "Напишите улицу, размер лифта, узкие проходы или особенности вещей.",
      openDraft: "Отправить в WhatsApp",
      copySummary: "Скопировать список",
      copied: "Список скопирован. Можно вставить его в WhatsApp или SMS.",
      invalid: "Проверьте имя, телефон и адреса отправки и доставки.",
      photos: "Фото крупных вещей и проходов удобно прислать сразу в WhatsApp.",
      greeting: "Здравствуйте! Хочу обсудить перевозку с K&D Moving.",
      includePhotos: "Могу прислать фото вещей и проходов.",
      sBoxes: "Коробок",
      sItems: "Крупные вещи",
      sAccess: "Доступ",
      sPacking: "Упаковка",
      sPackingYes: "Нужна отдельная бригада до переезда",
      sFloor: "этаж",
      questions: [
        { q: "Почему на сайте нет калькулятора с ценой?", a: "В переезде цену определяют реальные условия: точный список вещей, этажи, размер лифта, проходы и подъезд к дому. Вместо неточной цифры с сайта мы быстро проверяем детали и фото и согласуем честную финальную стоимость заранее." },
        { q: "Входит ли упаковка и сборка квартиры в перевозку?", a: "Нет. Мы приезжаем за вещами, уже готовыми к погрузке. Если нужна помощь с упаковкой квартиры в коробки до переезда, мы можем организовать отдельную команду помощников — условия и стоимость упаковки обсуждаются отдельно." },
        { q: "Можно перевезти только холодильник, стиральную машину или диван?", a: "Да, делаем и малые перевозки отдельных предметов. Пришлите в WhatsApp фото, примерные габариты и информацию об этажах и лифтах." },
        { q: "Что важно рассказать про подъезд к дому?", a: "Сообщите, насколько близко может остановиться фургон, есть ли ступеньки перед входом и поместятся ли крупные вещи в лифт." },
      ],
    },
    he: {
      pageTitle: "הובלות דירה בחיפה ובקריות | K&D Moving",
      pageDesc: "הובלות דירה והובלה זהירה של ארגזים ארוזים, רהיטים ומכשירי חשמל בחיפה ובקריות.",
      title: "הובלות דירה בחיפה ובקריות",
      hero: "מובילים בזהירות ארגזים ארוזים, רהיטים ומכשירי חשמל. מתאמים מראש את רשימת הפריטים, הקומות, המעליות והגישה בשתי הכתובות.",
      preloaderLabel: "טוען סצנה ב-2K",
      scrollHint: "גללו למטה",
      skip: "דילוג לתוכן",
      services: "שירותים",
      areas: "אזורי שירות",
      faq: "שאלות נפוצות",
      inquiry: "תיאום הובלה",
      whatsapp: "כתבו לנו בוואטסאפ",
      film: "צפו במהלך ההובלה",
      play2k: "סרטון 2K",
      pause2k: "השהה",
      soundLabel: "צליל",
      soundPlaying: "צליל פעיל",
      soundFailed: "הצליל לא נטען. נסו שוב.",
      trustItems: [
        "חיפה, הקריות, נשר, טירת כרמל ועכו",
        "עברית · Русский · English",
        "מחיר סגור מראש — בלי הפתעות בשטח",
        "הובלה זהירה של ארגזים, רהיטים וחשמל",
      ],
      ariaNav: "ניווט ראשי",
      ariaLang: "בחירת שפה",
      ariaPrev: "כרטיס קודם",
      ariaNext: "כרטיס הבא",
      ariaMap: "מפת אזור השירות של חיפה והקריות",
      ariaTrust: "יתרונות K&D Moving",
      ariaMobileBar: "קשר מהיר",
      ariaBoxMinus: "הפחתת 5 ארגזים",
      ariaBoxPlus: "הוספת 5 ארגזים",
      serviceEyebrow: "תחומי הובלה",
      serviceTitle: "מה אנחנו מובילים",
      serviceIntro: "מתמחים בהובלה עצמה: מעמיסים פריטים מוכנים בזהירות, מקבעים במשאית ומניחים במקום המבוקש בבית החדש.",
      servicesList: [
        { num: "01", title: "הובלת דירה", body: "מעמיסים ארגזים ארוזים, רהיטים ומכשירי חשמל, מובילים בבטחה ופורקים בחדרים שתבחרו." },
        { num: "02", title: "רהיטים ומכשירי חשמל", body: "מובילים מקרר, מכונת כביסה, מייבש, תנור, ספה או ארון. תמונות ומידות עוזרות לנו להיערך במדויק." },
        { num: "03", title: "ארגזים והובלות קטנות", body: "צריכים להעביר כמה ארגזים או פריט גדול בודד? נתאם הגעה נוחה ומדויקת בלי סיבוכים." },
        { num: "04", title: "אריזה לפני המעבר — לפי בקשה", body: "איננו מבצעים אריזה והכנה של תכולת הדירה בעצמנו. במידת הצורך ניתן לתאם צוות נפרד לאריזה לפני ההובלה בתשלום ותיאום נפרד." },
      ],
      serviceAction: "בחירה בשירות זה",
      standardEyebrow: "סטנדרט עבודה",
      standard: "טיפול זהיר מהכניסה ועד לחדר החדש",
      standardIntro: "מתאמים מראש את כל פרטי הגישה והמטען כדי שיום המעבר יעבור בשקט ובסדר.",
      points: [
        { title: "בודקים את הגישה מראש", body: "מבררים קומות, גודל מעלית, מדרגות ומרחק עצירה של המשאית בשתי הכתובות." },
        { title: "מקבעים את המטען בזהירות", body: "מתחשבים במשקל, במידות ובפריטים שבירים בזמן ההעמסה והסידור במשאית." },
        { title: "מניחים בדיוק היכן שתבקשו", body: "בכתובת החדשה פורקים את החפצים וממקמים אותם בחדרים לפי ההנחיות שלכם." },
      ],
      coverageEyebrow: "מפת אזור השירות",
      coverage: "חיפה, הקריות והסביבה",
      coverageIntro: "בחרו על המפה מאיפה ולאן עוברים — הערים יוזנו אוטומטית בטופס. ליעד אחר ניתן להקליד ידנית.",
      mapFrom: "מאיפה",
      mapTo: "לאן",
      mapSwap: "החלפת כיוון",
      mapReset: "איפוס",
      mapCities: { haifa: "חיפה", tirat: "טירת כרמל", nesher: "נשר", kyam: "קריית ים", kmotzkin: "קריית מוצקין", kbialik: "קריית ביאליק", kata: "קריית אתא", akko: "עכו" },
      requestEyebrow: "בלי הפתעות במחיר",
      requestIntro: "סמנו מה צריך להוביל ושלחו לנו את הפרטים. אין באתר מחשבון אוטומטי — את המחיר הסופי מתאמים לאחר בדיקת הרשימה, הקומות והתמונות.",
      noCalcNote: "המחיר נקבע אישית אחרי בדיקת הרשימה ותנאי הגישה, כדי שתקבלו הצעה ברורה מראש.",
      itemsLabel: "פריטים גדולים",
      items: ["מקרר", "מכונת כביסה", "מייבש", "תנור", "ספה", "ארון / מיטה", "פריטים שבירים"],
      boxesLabel: "מספר ארגזים משוער",
      accessLabel: "גישה והרמה",
      accessOptions: ["יש מעלית", "ללא מעלית", "ייתכן צורך במנוף"],
      packingOption: "דרוש צוות אריזה נפרד לפני המעבר (בתיאום ובתמחור נפרד)",
      formFrom: "מאיפה",
      formTo: "לאן",
      formFromFloor: "קומה (מוצא)",
      formToFloor: "קומה (יעד)",
      formFloorHint: "לדוגמה: 3",
      formArea: "עיר או שכונה",
      formName: "שם",
      formPhone: "טלפון",
      formDate: "תאריך רצוי",
      formOptional: "לא חובה",
      formDetails: "פרטים נוספים",
      formDetailHint: "ציינו רחוב, גודל מעלית, מעברים צרים או הערות חשובות.",
      openDraft: "שליחה בוואטסאפ",
      copySummary: "העתקת הרשימה",
      copied: "הרשימה הועתקה. אפשר להדביק אותה בוואטסאפ או בהודעה.",
      invalid: "בדקו את השם, הטלפון וכתובות המוצא והיעד.",
      photos: "אפשר לצרף תמונות של הפריטים והמעברים ישר בשיחת הוואטסאפ.",
      greeting: "שלום, אני רוצה לברר לגבי הובלה עם K&D Moving.",
      includePhotos: "אפשר לשלוח תמונות של הפריטים ושל פתחי המעבר.",
      sBoxes: "ארגזים",
      sItems: "פריטים גדולים",
      sAccess: "גישה",
      sPacking: "אריזה",
      sPackingYes: "צוות אריזה נפרד לפני ההובלה",
      sFloor: "קומה",
      questions: [
        { q: "למה אין באתר מחשבון מחירים?", a: "מחיר הובלה תלוי בתנאים האמיתיים בשטח: רשימת פריטים, קומות, גודל מעלית וגישה למשאית. במקום הערכה לא מדויקת, אנו בודקים את הפרטים והתמונות ומתאמים מחיר הוגן וסופי מראש." },
        { q: "האם אריזה כלולה בהובלה?", a: "לא. אנו מגיעים לאסוף חפצים שכבר מוכנים להעמסה. לפי בקשה ניתן לארגן צוות נפרד לסיוע באריזה לפני יום המעבר, בתיאום ובתשלום נפרד." },
        { q: "אפשר להוביל רק מקרר, מכונת כביסה או ספה?", a: "כן, אנו מבצעים גם הובלות קטנות של פריטים בודדים. שלחו בוואטסאפ תמונה, מידות משוערות וקומות בשתי הכתובות." },
        { q: "מה חשוב לספר על הגישה לבניין?", a: "ספרו כמה קרוב המשאית יכולה לעצור, אם יש מדרגות בכניסה והאם הפריטים הגדולים נכנסים למעלית." },
      ],
    },
    en: {
      pageTitle: "Moving in Haifa and the Krayot | K&D Moving",
      pageDesc: "Apartment moves and careful transport for pre-packed boxes, furniture, and appliances across Haifa and the Krayot.",
      title: "Moving in Haifa and the Krayot",
      hero: "Careful transport for pre-packed boxes, furniture, and appliances. We review your inventory, floors, lifts, and access at both addresses ahead of moving day.",
      preloaderLabel: "Loading 2K scene",
      scrollHint: "Scroll to explore",
      skip: "Skip to content",
      services: "Services",
      areas: "Areas",
      faq: "FAQ",
      inquiry: "Discuss your move",
      whatsapp: "Message on WhatsApp",
      film: "Watch how we move",
      play2k: "2K Film",
      pause2k: "Pause",
      soundLabel: "Sound",
      soundPlaying: "Sound on",
      soundFailed: "Audio couldn’t load. Please try again.",
      trustItems: [
        "Haifa, Krayot, Nesher, Tirat Carmel & Akko",
        "English · עברית · Русский",
        "Final quote upfront — zero surprises",
        "Careful transport for boxes, furniture & appliances",
      ],
      ariaNav: "Main navigation",
      ariaLang: "Choose language",
      ariaPrev: "Previous card",
      ariaNext: "Next card",
      ariaMap: "Interactive service map of Haifa and the Krayot",
      ariaTrust: "Why K&D Moving",
      ariaMobileBar: "Quick contact",
      ariaBoxMinus: "Decrease boxes by 5",
      ariaBoxPlus: "Increase boxes by 5",
      serviceEyebrow: "Transport services",
      serviceTitle: "What we move",
      serviceIntro: "We focus on the transport itself: careful loading of ready items, secure stowage in the truck, and placement in your new home.",
      servicesList: [
        { num: "01", title: "Apartment moves", body: "We load your pre-packed boxes, furniture, and appliances, transport them safely, and place everything in the right rooms." },
        { num: "02", title: "Furniture and appliances", body: "Fridges, washing machines, dryers, ovens, sofas, and wardrobes. Photos and hallway details help us prepare accurately." },
        { num: "03", title: "Boxes and small loads", body: "Moving just a few boxes or one heavy appliance? Tell us the count and addresses for a straightforward transport slot." },
        { num: "04", title: "Pre-move packing — on request", body: "We do not include home packing or taping in the move itself. If you need help packing boxes beforehand, we can arrange a separate packing crew by separate agreement." },
      ],
      serviceAction: "Select this service",
      standardEyebrow: "Our standard",
      standard: "Care from curb to living room",
      standardIntro: "Clear access and inventory details before moving day keep everything calm and predictable.",
      points: [
        { title: "Verify access beforehand", body: "We check floors, lift dimensions, steps, and truck parking distance at both addresses." },
        { title: "Secure every load", body: "We account for weight, dimensions, and fragile items when loading and strapping inside the van." },
        { title: "Place items where you ask", body: "At the destination, we unload and set each box and piece of furniture right where you want it." },
      ],
      coverageEyebrow: "Interactive bay map",
      coverage: "Haifa, the Krayot, and nearby towns",
      coverageIntro: "Tap a pickup and destination city on the map to pre-fill your route. Moving elsewhere? Type any city below.",
      mapFrom: "From",
      mapTo: "To",
      mapSwap: "Swap",
      mapReset: "Reset",
      mapCities: { haifa: "Haifa", tirat: "Tirat Carmel", nesher: "Nesher", kyam: "Kiryat Yam", kmotzkin: "Kiryat Motzkin", kbialik: "Kiryat Bialik", kata: "Kiryat Ata", akko: "Akko" },
      requestEyebrow: "Clear terms upfront",
      requestIntro: "Select what needs moving and send your details. We don’t show rough automated estimates — we agree on a fair final price once we check your inventory, floors, and photos.",
      noCalcNote: "Final pricing is confirmed personally after checking your list and access — no moving-day surprises.",
      itemsLabel: "Large items",
      items: ["Fridge", "Washing machine", "Dryer", "Oven", "Sofa", "Wardrobe / bed", "Fragile items"],
      boxesLabel: "Approx. boxes",
      accessLabel: "Access & lift",
      accessOptions: ["Lift available", "Stairs only", "External crane (Manof) may be needed"],
      packingOption: "Need a separate crew to pack the apartment before moving day (quoted separately)",
      formFrom: "Moving from",
      formTo: "Moving to",
      formFromFloor: "Floor (pickup)",
      formToFloor: "Floor (dropoff)",
      formFloorHint: "e.g. 3",
      formArea: "City or neighbourhood",
      formName: "Name",
      formPhone: "Phone number",
      formDate: "Preferred date",
      formOptional: "optional",
      formDetails: "Extra details",
      formDetailHint: "Mention street, lift size, narrow hallways, or anything special.",
      openDraft: "Open in WhatsApp",
      copySummary: "Copy summary",
      copied: "Summary copied. Paste it into WhatsApp or SMS.",
      invalid: "Check your name, phone number, pickup, and destination.",
      photos: "You can attach photos of large items and entrances directly in WhatsApp.",
      greeting: "Hi, I’d like to discuss a move with K&D Moving.",
      includePhotos: "I can share photos of the items and access points.",
      sBoxes: "Boxes",
      sItems: "Large items",
      sAccess: "Access",
      sPacking: "Packing",
      sPackingYes: "Separate pre-move packing crew requested",
      sFloor: "floor",
      questions: [
        { q: "Why is there no automated price calculator?", a: "Real moving costs depend on exact items, floors, lift size, stairs, and truck parking. Instead of a misleading guess, we quickly review your list and photos and confirm a clear final price beforehand." },
        { q: "Is apartment packing included?", a: "No. We collect boxes and items that are ready to load. If you need help packing beforehand, we can arrange a separate helper crew — scheduled and priced separately." },
        { q: "Can you move just a fridge, washer, or sofa?", a: "Yes, we handle single-item and small moves as well. Send a WhatsApp photo, approximate size, and floor/lift details." },
        { q: "What should I mention about building access?", a: "Let us know how close the truck can park, whether there are exterior steps, and whether large pieces fit in the lift." },
      ],
    },
  };

  function captureAttribution() {
    const params = new URLSearchParams(location.search);
    const src = params.get("utm_source") || (params.get("fbclid") ? "meta" : params.get("gclid") ? "google" : "");
    const camp = params.get("utm_campaign") || "";
    const tag = [src, camp].filter(Boolean).join("/");
    if (tag) {
      try { sessionStorage.setItem("kd_utm_ref", tag.slice(0, 64)); } catch {}
      return tag.slice(0, 64);
    }
    try { return sessionStorage.getItem("kd_utm_ref") || ""; } catch { return ""; }
  }
  const UTM_REF = captureAttribution();

  function getInitialLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "ru" || q === "he" || q === "en") return q;
    try {
      const saved = localStorage.getItem("kd_lang");
      if (saved === "ru" || saved === "he" || saved === "en") return saved;
    } catch {}
    const nav = (navigator.language || "").toLowerCase();
    if (nav.startsWith("he") || nav.startsWith("iw")) return "he";
    if (nav.startsWith("en")) return "en";
    return "ru";
  }

  const state = {
    lang: getInitialLang(),
    serviceIdx: 0,
    qualityIdx: 0,
    fromId: "haifa",
    toId: "kmotzkin",
    items: new Set(),
    boxes: 12,
    accessIdx: 0,
  };

  const root = document.getElementById("top");
  const fromInput = document.getElementById("kd-from-input");
  const toInput = document.getElementById("kd-to-input");
  const fromFloorInput = document.getElementById("kd-from-floor");
  const toFloorInput = document.getElementById("kd-to-floor");
  const nameInput = document.getElementById("kd-name-input");
  const phoneInput = document.getElementById("kd-phone-input");
  const dateInput = document.getElementById("kd-date-input");
  const detailsInput = document.getElementById("kd-details-input");
  const packingCheck = document.getElementById("kd-packing-check");
  const feedbackEl = document.getElementById("kd-feedback");
  const boxValEl = document.getElementById("kd-box-val");

  function renderAll() {
    const c = COPY[state.lang];
    const rtl = state.lang === "he";
    document.documentElement.lang = state.lang;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
    root.setAttribute("dir", rtl ? "rtl" : "ltr");
    document.title = c.pageTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", c.pageDesc);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (c[key]) el.textContent = c[key];
    });
    document.querySelectorAll(".kd-client-languages button").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.lang === state.lang ? "true" : "false");
    });

    // Fully localize ARIA labels across RU / HE / EN
    document.getElementById("kd-main-nav").setAttribute("aria-label", c.ariaNav);
    document.getElementById("kd-lang-group").setAttribute("aria-label", c.ariaLang);
    document.getElementById("kd-rail-prev").setAttribute("aria-label", c.ariaPrev);
    document.getElementById("kd-rail-next").setAttribute("aria-label", c.ariaNext);
    document.getElementById("kd-map-svg").setAttribute("aria-label", c.ariaMap);
    document.getElementById("kd-trust-strip").setAttribute("aria-label", c.ariaTrust);
    document.getElementById("kd-mobile-bar").setAttribute("aria-label", c.ariaMobileBar);
    document.getElementById("kd-box-minus").setAttribute("aria-label", c.ariaBoxMinus);
    document.getElementById("kd-box-plus").setAttribute("aria-label", c.ariaBoxPlus);

    fromInput.placeholder = c.formArea;
    toInput.placeholder = c.formArea;
    fromFloorInput.placeholder = c.formFloorHint;
    toFloorInput.placeholder = c.formFloorHint;
    detailsInput.placeholder = c.formDetailHint;
    if (state.fromId) fromInput.value = c.mapCities[state.fromId];
    if (state.toId) toInput.value = c.mapCities[state.toId];

    const quickText = UTM_REF ? `${c.greeting}\n[ref: ${UTM_REF}]` : c.greeting;
    const quickUrl = WA_BASE + "?text=" + encodeURIComponent(quickText);
    document.getElementById("kd-quick-wa").href = quickUrl;
    document.getElementById("kd-mobile-wa").href = quickUrl;

    document.getElementById("kd-rail-prev").firstElementChild.textContent = rtl ? "→" : "←";
    document.getElementById("kd-rail-next").firstElementChild.textContent = rtl ? "←" : "→";

    // Trust strip
    const trustGrid = document.getElementById("kd-trust-grid");
    trustGrid.innerHTML = "";
    c.trustItems.forEach((txt) => {
      const el = document.createElement("div");
      el.className = "kd-trust-item";
      el.innerHTML = `<span class="kd-trust-dot" aria-hidden="true"></span><span>${txt}</span>`;
      trustGrid.appendChild(el);
    });

    // Services rail
    const rail = document.getElementById("kd-services-rail");
    rail.innerHTML = "";
    c.servicesList.forEach((item, idx) => {
      const card = document.createElement("article");
      card.className = "kd-editorial-card";
      card.innerHTML =
        `<div class="kd-card-media"><span class="kd-card-num" dir="ltr">${item.num}</span>` +
        `<img src="${SERVICE_IMGS[idx]}" alt="" width="1920" height="1080" loading="eager" decoding="async"></div>` +
        `<div class="kd-card-body"><h3>${item.title}</h3><p>${item.body}</p>` +
        `<a class="kd-card-link" href="#request" data-pick-service="${idx}">${c.serviceAction}<span aria-hidden="true">↗</span></a></div>`;
      rail.appendChild(card);
    });
    rail.querySelectorAll("[data-pick-service]").forEach((a) => {
      a.addEventListener("click", () => {
        const idx = Number(a.getAttribute("data-pick-service"));
        state.serviceIdx = Math.min(2, idx);
        if (idx === 3) packingCheck.checked = true;
        renderServicePills();
      });
    });

    // Standard choices
    const choices = document.getElementById("kd-standard-choices");
    choices.innerHTML = "";
    c.points.forEach((pt, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "kd-choice";
      b.setAttribute("aria-pressed", idx === state.qualityIdx ? "true" : "false");
      b.innerHTML = `<span class="kd-choice-idx" dir="ltr">0${idx + 1}</span><span>${pt.title}</span>`;
      b.addEventListener("click", () => {
        state.qualityIdx = idx;
        renderQuality();
      });
      choices.appendChild(b);
    });
    renderQuality();
    renderMap();
    renderServicePills();
    renderItemChips();
    renderAccessPills();
    renderFaq();
    updateAudioLabel();
    updatePlayLabel();
  }

  function renderQuality() {
    const c = COPY[state.lang];
    document.querySelectorAll("#kd-standard-choices .kd-choice").forEach((b, i) => {
      b.setAttribute("aria-pressed", i === state.qualityIdx ? "true" : "false");
    });
    document.getElementById("kd-standard-img").src = QUALITY_IMGS[state.qualityIdx];
    document.getElementById("kd-standard-caption").textContent = c.points[state.qualityIdx].body;
  }

  function renderMap() {
    const c = COPY[state.lang];
    const ns = "http://www.w3.org/2000/svg";
    const routeG = document.getElementById("kd-map-route");
    const nodesG = document.getElementById("kd-map-nodes");
    routeG.innerHTML = "";
    nodesG.innerHTML = "";

    const fromPt = MAP_POINTS.find((p) => p.id === state.fromId);
    const toPt = MAP_POINTS.find((p) => p.id === state.toId);
    if (fromPt && toPt && fromPt.id !== toPt.id) {
      const mx = (fromPt.x + toPt.x) / 2;
      const my = (fromPt.y + toPt.y) / 2;
      const dx = toPt.x - fromPt.x;
      const dy = toPt.y - fromPt.y;
      const dist = Math.hypot(dx, dy) || 1;
      const bend = Math.min(52, dist * 0.28);
      const cx = mx - (dy / dist) * bend * 0.35;
      const cy = my + (dx / dist) * bend * 0.35 - 14;
      const d = `M ${fromPt.x} ${fromPt.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${toPt.x} ${toPt.y}`;
      const p1 = document.createElementNS(ns, "path");
      p1.setAttribute("d", d);
      p1.setAttribute("class", "kd-map-route-glow");
      p1.setAttribute("stroke", "url(#kd-route-grad)");
      p1.setAttribute("filter", "url(#kd-neon-glow)");
      const p2 = document.createElementNS(ns, "path");
      p2.setAttribute("d", d);
      p2.setAttribute("class", "kd-map-route-line");
      p2.setAttribute("stroke", "url(#kd-route-grad)");
      routeG.append(p1, p2);
    }

    MAP_POINTS.forEach((pt) => {
      const isFrom = state.fromId === pt.id;
      const isTo = state.toId === pt.id;
      const g = document.createElementNS(ns, "g");
      g.setAttribute("class", `kd-map-node ${isFrom ? "is-from" : ""} ${isTo ? "is-to" : ""}`);
      g.setAttribute("role", "button");
      g.setAttribute("tabindex", "0");
      g.setAttribute("aria-label", c.mapCities[pt.id]);
      if (isFrom || isTo) {
        const pulse = document.createElementNS(ns, "circle");
        pulse.setAttribute("cx", pt.x);
        pulse.setAttribute("cy", pt.y);
        pulse.setAttribute("r", "17");
        pulse.setAttribute("class", "kd-map-pulse");
        g.appendChild(pulse);
      }
      const dot = document.createElementNS(ns, "circle");
      dot.setAttribute("cx", pt.x);
      dot.setAttribute("cy", pt.y);
      dot.setAttribute("r", isFrom || isTo ? "7.5" : "5.5");
      dot.setAttribute("class", "kd-map-dot");
      const label = document.createElementNS(ns, "text");
      label.setAttribute("x", pt.x + pt.dx);
      label.setAttribute("y", pt.y + pt.dy);
      label.setAttribute("text-anchor", "middle");
      label.setAttribute("class", "kd-map-label");
      label.textContent = c.mapCities[pt.id];
      g.append(dot, label);
      g.addEventListener("click", () => selectCity(pt.id));
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectCity(pt.id); }
      });
      nodesG.appendChild(g);
    });

    document.getElementById("kd-from-readout").textContent = state.fromId ? c.mapCities[state.fromId] : "—";
    document.getElementById("kd-to-readout").textContent = state.toId ? c.mapCities[state.toId] : "—";
    document.getElementById("kd-map-swap").disabled = !state.fromId && !state.toId;
    document.getElementById("kd-map-reset").disabled = !state.fromId && !state.toId;

    const pills = document.getElementById("kd-map-pills");
    pills.innerHTML = "";
    MAP_POINTS.forEach((pt) => {
      const b = document.createElement("button");
      b.type = "button";
      const isFrom = state.fromId === pt.id;
      const isTo = state.toId === pt.id;
      b.className = `kd-map-pill ${isFrom ? "is-from" : ""} ${isTo ? "is-to" : ""}`;
      b.setAttribute("aria-pressed", isFrom || isTo ? "true" : "false");
      b.textContent = c.mapCities[pt.id];
      b.addEventListener("click", () => selectCity(pt.id));
      pills.appendChild(b);
    });
  }

  function selectCity(id) {
    const c = COPY[state.lang];
    if (!state.fromId || (state.fromId && state.toId)) {
      state.fromId = id;
      state.toId = null;
      fromInput.value = c.mapCities[id];
      toInput.value = "";
    } else if (id === state.fromId) {
      state.fromId = null;
      fromInput.value = "";
    } else {
      state.toId = id;
      toInput.value = c.mapCities[id];
    }
    renderMap();
  }

  function renderServicePills() {
    const c = COPY[state.lang];
    const wrap = document.getElementById("kd-service-pills");
    wrap.innerHTML = "";
    c.servicesList.slice(0, 3).forEach((s, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "kd-chip";
      b.setAttribute("aria-pressed", state.serviceIdx === idx ? "true" : "false");
      b.textContent = s.title;
      b.addEventListener("click", () => { state.serviceIdx = idx; renderServicePills(); });
      wrap.appendChild(b);
    });
  }

  function renderItemChips() {
    const c = COPY[state.lang];
    const wrap = document.getElementById("kd-item-chips");
    wrap.innerHTML = "";
    c.items.forEach((label, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "kd-chip";
      b.setAttribute("aria-pressed", state.items.has(idx) ? "true" : "false");
      b.textContent = label;
      b.addEventListener("click", () => {
        if (state.items.has(idx)) state.items.delete(idx); else state.items.add(idx);
        renderItemChips();
      });
      wrap.appendChild(b);
    });
  }

  function renderAccessPills() {
    const c = COPY[state.lang];
    const wrap = document.getElementById("kd-access-pills");
    wrap.innerHTML = "";
    c.accessOptions.forEach((opt, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "kd-chip";
      b.setAttribute("aria-pressed", state.accessIdx === idx ? "true" : "false");
      b.textContent = opt;
      b.addEventListener("click", () => { state.accessIdx = idx; renderAccessPills(); });
      wrap.appendChild(b);
    });
  }

  function renderFaq() {
    const c = COPY[state.lang];
    const list = document.getElementById("kd-faq-list");
    list.innerHTML = "";
    c.questions.forEach(({ q, a }) => {
      const d = document.createElement("details");
      d.className = "kd-question";
      d.innerHTML = `<summary>${q}</summary><p>${a}</p>`;
      list.appendChild(d);
    });
  }

  function buildMessage() {
    const c = COPY[state.lang];
    const svc = c.servicesList[state.serviceIdx]?.title || "";
    const pickedItems = [...state.items].map((i) => c.items[i]).filter(Boolean);
    const fromVal = fromInput.value.trim() + (fromFloorInput.value.trim() ? `, ${c.sFloor} ${fromFloorInput.value.trim()}` : "");
    const toVal = toInput.value.trim() + (toFloorInput.value.trim() ? `, ${c.sFloor} ${toFloorInput.value.trim()}` : "");
    const lines = [c.greeting];
    const pairs = [
      [c.services, svc],
      [c.formName, nameInput.value.trim()],
      [c.formPhone, phoneInput.value.trim()],
      [c.formFrom, fromVal],
      [c.formTo, toVal],
      [c.formDate, dateInput.value.trim()],
      [c.sBoxes, state.boxes > 0 ? String(state.boxes) : ""],
      [c.sItems, pickedItems.join(", ")],
      [c.sAccess, c.accessOptions[state.accessIdx] || ""],
      [c.sPacking, packingCheck.checked ? c.sPackingYes : ""],
      [c.formDetails, detailsInput.value.trim()],
    ];
    pairs.forEach(([k, v]) => { if (v) lines.push(`${k}: ${v}`); });
    lines.push(c.includePhotos);
    if (UTM_REF) lines.push(`[ref: ${UTM_REF}]`);
    return lines.join("\n");
  }

  // Event wiring
  document.querySelectorAll(".kd-client-languages button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.lang;
      if (next === state.lang) return;
      state.lang = next;
      try { localStorage.setItem("kd_lang", next); } catch {}
      const url = new URL(location.href);
      url.searchParams.set("lang", next);
      history.replaceState(null, "", url);
      renderAll();
    });
  });

  document.getElementById("kd-rail-prev").addEventListener("click", () => {
    const rail = document.getElementById("kd-services-rail");
    const f = state.lang === "he" ? 1 : -1;
    rail.scrollBy({ left: f * Math.max(300, Math.round(rail.clientWidth * 0.72)), behavior: "smooth" });
  });
  document.getElementById("kd-rail-next").addEventListener("click", () => {
    const rail = document.getElementById("kd-services-rail");
    const f = state.lang === "he" ? -1 : 1;
    rail.scrollBy({ left: f * Math.max(300, Math.round(rail.clientWidth * 0.72)), behavior: "smooth" });
  });

  document.getElementById("kd-map-swap").addEventListener("click", () => {
    const c = COPY[state.lang];
    const tmp = state.fromId;
    state.fromId = state.toId;
    state.toId = tmp;
    fromInput.value = state.fromId ? c.mapCities[state.fromId] : toInput.value;
    toInput.value = state.toId ? c.mapCities[state.toId] : "";
    renderMap();
  });
  document.getElementById("kd-map-reset").addEventListener("click", () => {
    state.fromId = null;
    state.toId = null;
    fromInput.value = "";
    toInput.value = "";
    renderMap();
  });
  fromInput.addEventListener("input", () => { state.fromId = null; renderMap(); });
  toInput.addEventListener("input", () => { state.toId = null; renderMap(); });

  document.getElementById("kd-box-minus").addEventListener("click", () => {
    state.boxes = Math.max(0, state.boxes - 5);
    boxValEl.textContent = String(state.boxes);
  });
  document.getElementById("kd-box-plus").addEventListener("click", () => {
    state.boxes = Math.min(120, state.boxes + 5);
    boxValEl.textContent = String(state.boxes);
  });

  document.getElementById("kd-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const c = COPY[state.lang];
    if (nameInput.value.trim().length < 2 || phoneInput.value.replace(/\D/g, "").length < 7 || !fromInput.value.trim() || !toInput.value.trim()) {
      feedbackEl.textContent = c.invalid;
      feedbackEl.hidden = false;
      return;
    }
    feedbackEl.hidden = true;
    const url = WA_BASE + "?text=" + encodeURIComponent(buildMessage());
    window.open(url, "_blank", "noopener,noreferrer");
  });

  document.getElementById("kd-copy-btn").addEventListener("click", async () => {
    const c = COPY[state.lang];
    try {
      await navigator.clipboard.writeText(buildMessage());
      feedbackEl.textContent = c.copied;
      feedbackEl.hidden = false;
    } catch {
      feedbackEl.textContent = buildMessage();
      feedbackEl.hidden = false;
    }
  });

  // Vice-Coast Audio with smooth fade
  const audioEl = document.getElementById("kd-audio");
  const audioBtn = document.getElementById("kd-audio-btn");
  const audioLabel = document.getElementById("kd-audio-label");
  const audioErr = document.getElementById("kd-audio-err");
  let fadeTimer = 0;

  function updateAudioLabel() {
    const c = COPY[state.lang];
    const on = !audioEl.paused;
    audioBtn.setAttribute("aria-pressed", on ? "true" : "false");
    audioLabel.textContent = on ? c.soundPlaying : c.soundLabel;
  }
  audioEl.addEventListener("play", updateAudioLabel);
  audioEl.addEventListener("pause", updateAudioLabel);

  audioBtn.addEventListener("click", async () => {
    audioErr.hidden = true;
    clearInterval(fadeTimer);
    if (!audioEl.paused) {
      fadeTimer = setInterval(() => {
        if (audioEl.volume <= 0.06) {
          clearInterval(fadeTimer);
          audioEl.pause();
          audioEl.volume = 0.56;
        } else {
          audioEl.volume = Math.max(0, audioEl.volume - 0.08);
        }
      }, 28);
      return;
    }
    audioEl.volume = 0.04;
    try {
      await audioEl.play();
      fadeTimer = setInterval(() => {
        if (audioEl.volume >= 0.53) {
          audioEl.volume = 0.56;
          clearInterval(fadeTimer);
        } else {
          audioEl.volume = Math.min(0.56, audioEl.volume + 0.06);
        }
      }, 36);
    } catch {
      audioErr.textContent = COPY[state.lang].soundFailed;
      audioErr.hidden = false;
    }
  });

  // Native 2K 24fps Continuous Video Playback toggle (synced seamlessly with 2K Canvas Scroll)
  const videoEl = document.getElementById("kd-video");
  const playBtn = document.getElementById("kd-play-btn");
  const playIcon = document.getElementById("kd-play-icon");
  const playLabel = document.getElementById("kd-play-label");
  let videoPlaying = false;

  function updatePlayLabel() {
    const c = COPY[state.lang];
    playBtn.setAttribute("aria-pressed", videoPlaying ? "true" : "false");
    playIcon.textContent = videoPlaying ? "❚❚" : "▶";
    playLabel.textContent = videoPlaying ? c.pause2k : c.play2k;
  }

  function stop2kVideo() {
    if (!videoPlaying) return;
    videoPlaying = false;
    videoEl.pause();
    videoEl.classList.remove("is-playing");
    updatePlayLabel();
  }

  async function toggle2kVideo() {
    if (videoPlaying) {
      stop2kVideo();
      return;
    }
    try {
      if (videoEl.readyState >= 1 && isFinite(videoEl.duration)) {
        videoEl.currentTime = Math.min(videoEl.duration - 0.05, Math.max(0, currentP * videoEl.duration));
      }
      await videoEl.play();
      videoPlaying = true;
      videoEl.classList.add("is-playing");
      updatePlayLabel();
    } catch {
      stop2kVideo();
    }
  }

  playBtn.addEventListener("click", toggle2kVideo);
  document.getElementById("kd-scroll-film").addEventListener("click", (e) => {
    e.preventDefault();
    const sec = document.getElementById("cinema");
    if (!videoPlaying) {
      window.scrollTo({ top: sec.offsetTop, behavior: "smooth" });
      toggle2kVideo();
    } else {
      window.scrollTo({ top: sec.offsetTop + Math.round((sec.offsetHeight - window.innerHeight) * 0.25), behavior: "smooth" });
    }
  });

  // Stop 2K video & return to 2K canvas scrub immediately when user manually scrolls
  addEventListener("wheel", () => { if (videoPlaying) stop2kVideo(); }, { passive: true });
  addEventListener("touchmove", () => { if (videoPlaying) stop2kVideo(); }, { passive: true });

  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) {
      clearInterval(fadeTimer);
      audioEl.pause();
      stop2kVideo();
    }
  }).observe(document.getElementById("cinema"));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearInterval(fadeTimer);
      audioEl.pause();
      stop2kVideo();
    }
  });

  // True 2K (2560x1440) / Full HD (1920x1080) 60 FPS Canvas Scroll Engine
  const cinema = document.getElementById("cinema");
  const canvas = document.getElementById("kd-canvas");
  const ctx = canvas.getContext("2d", { alpha: false });
  const heroCopy = document.getElementById("kd-hero-copy");
  const beam = document.getElementById("kd-progress-beam");
  const dots = [...document.querySelectorAll("#kd-progress-dots i")];
  const cue = document.getElementById("kd-scroll-cue");
  const preloader = document.getElementById("kd-preloader");
  const preloadFill = document.getElementById("kd-preload-fill");
  const preloadPct = document.getElementById("kd-preload-pct");
  const revealSec = document.getElementById("services");

  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = () => matchMedia("(max-width: 820px)").matches || matchMedia("(hover: none) and (pointer: coarse)").matches;
  let mobileMode = isMobile();

  const imgs = new Array(FRAME_COUNT + 1).fill(null);
  const loaded = new Array(FRAME_COUNT + 1).fill(false);
  const requested = new Array(FRAME_COUNT + 1).fill(false);
  let targetP = 0, currentP = 0, lastFrame = -1, lastW = 0, lastH = 0;

  // Instant crisp frame 1 + 12 spread keyframes for fast start
  const initialBatch = [1, 2, 3, 4, 5, 16, 32, 48, 64, 88, 112, 144, FRAME_COUNT];
  let initCount = 0;
  let loaderClosed = false;

  function closeLoader() {
    if (loaderClosed) return;
    loaderClosed = true;
    preloadFill.style.width = "100%";
    preloadPct.textContent = "100%";
    preloader.classList.add("is-done");
    setTimeout(() => { preloader.hidden = true; }, 320);
  }

  function frameSrc(idx) {
    const p = String(Math.max(1, Math.min(FRAME_COUNT, idx))).padStart(4, "0");
    return ASSET_BASE + (mobileMode ? "frames-hd/frame_" : "frames-2k/frame_") + p + ".webp";
  }

  function drawCover(img, p) {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, mobileMode ? 2 : 2.5);
    const maxW = mobileMode ? 1920 : 2560;
    const maxH = mobileMode ? 1680 : 1440;
    let cw = Math.max(1, Math.round(rect.width * dpr));
    let ch = Math.max(1, Math.round(rect.height * dpr));
    if (cw > maxW || ch > maxH) {
      const cap = Math.min(maxW / cw, maxH / ch);
      cw = Math.max(1, Math.round(cw * cap));
      ch = Math.max(1, Math.round(ch * cap));
    }
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    const iw = img.naturalWidth || maxW;
    const ih = img.naturalHeight || maxH;
    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const introW = Math.max(0, 1 - p / 0.18);
    const fx = mobileMode ? 0.47 : 0.5;
    const fy = mobileMode ? 0.04 + (1 - introW) * 0.4 : 0.02 + (1 - introW) * 0.46;
    ctx.drawImage(img, (cw - dw) * fx, (ch - dh) * fy, dw, dh);
    lastW = cw;
    lastH = ch;
  }

  function nearestLoaded(idx) {
    if (loaded[idx]) return idx;
    for (let d = 1; d < FRAME_COUNT; d++) {
      if (idx - d >= 1 && loaded[idx - d]) return idx - d;
      if (idx + d <= FRAME_COUNT && loaded[idx + d]) return idx + d;
    }
    return -1;
  }

  function loadFrame(idx, isInit) {
    if (idx < 1 || idx > FRAME_COUNT || requested[idx]) return;
    requested[idx] = true;
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.decoding = "async";
    im.onload = () => {
      imgs[idx] = im;
      loaded[idx] = true;
      if (isInit) {
        initCount++;
        const pct = Math.min(100, Math.round((initCount / initialBatch.length) * 100));
        preloadFill.style.width = Math.max(16, pct) + "%";
        preloadPct.textContent = pct + "%";
        if (initCount >= Math.min(7, initialBatch.length)) closeLoader();
      }
      if (idx === 1 && lastFrame < 0) { drawCover(im, 0); lastFrame = 1; }
    };
    im.onerror = () => {
      if (isInit) { initCount++; if (initCount >= Math.min(7, initialBatch.length)) closeLoader(); }
    };
    im.src = frameSrc(idx);
  }

  initialBatch.forEach((i) => loadFrame(i, true));
  setTimeout(closeLoader, 950);

  let bgIdx = 1;
  function pumpBg() {
    if (reduceMotion) return;
    const center = Math.max(1, Math.min(FRAME_COUNT, Math.round(currentP * (FRAME_COUNT - 1)) + 1));
    let q = 0;
    for (let off = 0; off <= 14 && q < 6; off++) {
      for (const cand of [center + off, center - off]) {
        if (cand >= 1 && cand <= FRAME_COUNT && !requested[cand]) { loadFrame(cand, false); q++; }
      }
    }
    while (bgIdx <= FRAME_COUNT && q < 6) {
      if (!requested[bgIdx]) { loadFrame(bgIdx, false); q++; }
      bgIdx++;
    }
    if (bgIdx <= FRAME_COUNT) setTimeout(pumpBg, 110);
  }
  if (!reduceMotion) setTimeout(pumpBg, 240);

  const stickyEl = cinema.querySelector(".kd-cinema-sticky");
  function tick() {
    const rect = cinema.getBoundingClientRect();
    const stickyH = stickyEl ? stickyEl.offsetHeight : innerHeight;
    const stickyTop = stickyEl ? (parseFloat(getComputedStyle(stickyEl).top) || 0) : 0;
    const scrollable = Math.max(1, cinema.offsetHeight - stickyH);
    targetP = Math.max(0, Math.min(1, (stickyTop - rect.top) / scrollable));
    if (reduceMotion) {
      currentP = 0;
    } else if (videoPlaying && videoEl.duration > 0) {
      currentP = Math.max(0, Math.min(1, videoEl.currentTime / videoEl.duration));
    } else {
      currentP += (targetP - currentP) * 0.16;
      if (Math.abs(targetP - currentP) < 0.0004) currentP = targetP;
    }

    beam.style.transform = `scaleY(${Math.max(0.02, currentP)})`;
    dots.forEach((d) => {
      const at = parseFloat(d.dataset.at || "0");
      d.classList.toggle("is-lit", currentP >= at);
    });

    const ha = reduceMotion ? 1 : videoPlaying ? 0 : Math.max(0, Math.min(1, 1 - (currentP - 0.04) / 0.11));
    heroCopy.style.opacity = String(ha);
    heroCopy.style.transform = `translate3d(0, ${(1 - ha) * -18}px, 0)`;
    heroCopy.style.pointerEvents = ha > 0.15 ? "auto" : "none";
    cue.style.opacity = String(reduceMotion || videoPlaying ? 0 : Math.max(0, 1 - currentP / 0.05));

    if (!reduceMotion) {
      const rRect = revealSec.getBoundingClientRect();
      const rp = Math.max(0, Math.min(1, (innerHeight - rRect.top) / (innerHeight * 0.65)));
      revealSec.style.setProperty("--kd-reveal", rp.toFixed(3));
    }

    if (!videoPlaying) {
      const want = reduceMotion ? 1 : Math.max(1, Math.min(FRAME_COUNT, Math.round(currentP * (FRAME_COUNT - 1)) + 1));
      const near = nearestLoaded(want);
      const cr = canvas.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, mobileMode ? 2 : 2.5);
      const maxW = mobileMode ? 1920 : 2560;
      const maxH = mobileMode ? 1080 : 1440;
      let cw = Math.max(1, Math.round(cr.width * dpr));
      let ch = Math.max(1, Math.round(cr.height * dpr));
      if (cw > maxW || ch > maxH) {
        const cap = Math.min(maxW / cw, maxH / ch);
        cw = Math.max(1, Math.round(cw * cap));
        ch = Math.max(1, Math.round(ch * cap));
      }
      const resized = cw !== lastW || ch !== lastH;
      if (near > 0 && imgs[near] && (near !== lastFrame || resized)) {
        drawCover(imgs[near], currentP);
        lastFrame = near;
      }
    }
    requestAnimationFrame(tick);
  }

  addEventListener("resize", () => {
    const nextMobile = isMobile();
    if (nextMobile !== mobileMode) {
      mobileMode = nextMobile;
      imgs.fill(null);
      loaded.fill(false);
      requested.fill(false);
      bgIdx = 1;
      lastFrame = -1;
      initialBatch.forEach((i) => loadFrame(i, false));
      if (!reduceMotion) setTimeout(pumpBg, 150);
    }
    lastW = 0;
    lastH = 0;
  }, { passive: true });

  renderAll();
  requestAnimationFrame(tick);
})();
