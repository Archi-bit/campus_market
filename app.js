/* Campus Market v3 — "Campus Ink & Signal"
 * Interactive Prototype Engine (UI UX Pro Max + Hallmark Ink + Design Taste Worktop)
 * Bilingual EN / RU · All 5 Bishkek Universities · 20 Listings + 15 Student Requests
 */
(() => {
  const UNIVERSITIES = [
    { id: "aiu", short: "AIU", en: "Ala-Too International University", ru: "Международный университет Ала-Тоо", cityEn: "Bishkek · Pilot campus", cityRu: "Бишкек · Пилотный кампус", domains: ["alatoo.edu.kg"] },
    { id: "auca", short: "AUCA", en: "American University of Central Asia", ru: "АУЦА (Американский университет)", cityEn: "Bishkek", cityRu: "Бишкек", domains: ["auca.kg"] },
    { id: "krsu", short: "KRSU", en: "Kyrgyz-Russian Slavic University", ru: "КРСУ им. Б.Н. Ельцина", cityEn: "Bishkek", cityRu: "Бишкек", domains: ["krsu.edu.kg"] },
    { id: "kstu", short: "KSTU", en: "Kyrgyz State Technical University", ru: "КГТУ им. И. Раззакова", cityEn: "Bishkek", cityRu: "Бишкек", domains: ["kstu.kg"] },
    { id: "bsu", short: "BSU", en: "Bishkek State University", ru: "БГУ им. К. Карасаева", cityEn: "Bishkek", cityRu: "Бишкек", domains: ["bsu.kg"] },
  ];

  const CATEGORIES = [
    { id: "textbooks", en: "Textbooks", ru: "Учебники", icon: "i-book", cls: "cat-card--textbooks" },
    { id: "dorm", en: "Dorm essentials", ru: "Для общежития", icon: "i-lamp", cls: "cat-card--dorm" },
    { id: "electronics", en: "Electronics", ru: "Электроника", icon: "i-laptop", cls: "cat-card--electronics" },
    { id: "clothing", en: "Clothing", ru: "Одежда", icon: "i-shirt", cls: "cat-card--clothing" },
    { id: "accessories", en: "Accessories", ru: "Аксессуары", icon: "i-bag", cls: "cat-card--accessories" },
    { id: "other", en: "Other", ru: "Другое", icon: "i-grid", cls: "cat-card--other" },
  ];

  const SAMPLE_PHOTOS = [
    { id: "calc", src: "./assets/calculus-textbook.jpg", labelEn: "Textbook", labelRu: "Учебник" },
    { id: "lamp", src: "./assets/dorm-desk-lamp.jpg", labelEn: "Desk lamp", labelRu: "Лампа" },
    { id: "hoodie", src: "./assets/campus-hoodie.jpg", labelEn: "Hoodie", labelRu: "Худи" },
    { id: "laptop", src: "./assets/student-laptop.jpg", labelEn: "Laptop", labelRu: "Ноутбук" },
    { id: "notes", src: "./assets/physics-notes.jpg", labelEn: "Notes", labelRu: "Конспекты" },
    { id: "earbuds", src: "./assets/wireless-earbuds.jpg", labelEn: "Earbuds", labelRu: "Наушники" },
  ];

  const CONDITIONS = [
    { id: "new", en: "New", ru: "Новое" },
    { id: "like_new", en: "Like new", ru: "Как новое" },
    { id: "great", en: "Great", ru: "Отличное" },
    { id: "good", en: "Good", ru: "Хорошее" },
    { id: "fair", en: "Fair", ru: "Удовлетворительное" },
  ];

  const BOOK_LANGS = [
    { id: "en", en: "English", ru: "Английский" },
    { id: "ru", en: "Russian", ru: "Русский" },
    { id: "kg", en: "Kyrgyz", ru: "Кыргызский" },
    { id: "other", en: "Other", ru: "Другой" },
  ];

  const COPY = {
    en: {
      brandTag: "BISHKEK · 5 CAMPUSES",
      authEdTitle: "Buy, sell & swap inside your university.",
      authEdSub: "Verified student noticeboard for textbooks, dorm gear, laptops, and campus handovers with zero platform fees.",
      promise1: "0% commission — always free for students",
      promise2: "Instant Verified Student badge via university Gmail",
      promise3: "Direct campus chat & verified buyer reviews",
      authFormTitle: "Sign in to Campus Market",
      authFormSub: "Enter your Gmail address or continue with Telegram.",
      gmailLabel: "Gmail address",
      gmailPlaceholder: "student@alatoo.edu.kg or name@gmail.com",
      confirmGmail: "Confirm Gmail",
      gmailHint: "University email (@alatoo.edu.kg, @auca.kg, etc.) confirms your campus automatically.",
      gmailEduDetected: "University email detected — instant Verified Student access for",
      gmailPersonalDetected: "Personal Gmail detected — you will pick your university on the next step.",
      gmailInvalid: "Enter a valid Gmail or university email address.",
      quickTest: "Quick test:",
      or: "or",
      continueTelegram: "Continue with Telegram",
      browseGuest: "Browse as guest",
      freeStudents: "Free · 0% fees",
      selectUniTitle: "Choose your university",
      selectUniSub: "Required for personal Gmail and Telegram sign-ins so your campus feed opens in the right place.",
      searchUni: "Search Bishkek universities…",
      requiredStep: "REQUIRED STEP",
      continueToMarket: "Continue to Campus Market",
      homeKicker: "STUDENT MARKETPLACE · BUY · SELL · SWAP",
      homeHeadline: "Everything students pass along on campus.",
      searchPlaceholder: "Search textbooks, dorm items, laptops, requests…",
      searchBtn: "Search",
      statListings: "Active listings",
      statRequests: "Student requests",
      statCampuses: "Bishkek campuses",
      statFee: "Student fee",
      allUniversities: "All 5",
      allUniversitiesLong: "All Bishkek universities",
      categoriesKicker: "BROWSE BY CATEGORY",
      categories: "Categories",
      freshKicker: "LATEST ON CAMPUS",
      freshAt: "Fresh at",
      requestsKicker: "PEER DEMAND BOARD",
      requestsAt: "Student requests at",
      seeAll: "See all",
      home: "Home",
      catalog: "Catalog",
      sell: "Post",
      chats: "Chats",
      favorites: "Favorites",
      profile: "Profile",
      browseListings: "Marketplace",
      tabListings: "Listings",
      tabRequests: "Requests",
      lookingFor: "WANTED",
      budgetUpTo: "Up to",
      swapOpen: "Open to swap",
      respondRequest: "Offer in chat",
      postRequestBtn: "Post request",
      postModeListing: "Sell / Swap item",
      postModeRequest: "Post a request (Wanted)",
      budgetLabel: "Max budget (KGS, optional)",
      budgetPlaceholder: "e.g. 1500 (empty for Swap)",
      requestTitlePlaceholder: "e.g. Looking for electric kettle for dorm",
      requestDescPlaceholder: "Mention edition, size, or campus pickup spot…",
      publishRequest: "Publish Request",
      filters: "Filters",
      all: "All",
      dealSell: "Sell",
      dealSwap: "Swap",
      dealFree: "Free",
      sortNewest: "Newest first",
      sortLow: "Price: low to high",
      sortHigh: "Price: high to low",
      searchFilters: "Filters",
      reset: "Reset",
      dealType: "Deal type",
      category: "Category",
      priceRange: "Price range (KGS)",
      university: "University",
      condition: "Condition",
      anyCondition: "Any condition",
      bookLanguage: "Textbook language",
      anyLanguage: "Any language",
      clear: "Clear",
      applyFilters: "Show results",
      productDetails: "Listing details",
      back: "Back",
      pickupSpot: "Campus pickup",
      description: "Description",
      verifiedStudent: "Verified Student",
      reviews: "reviews",
      messageSeller: "Message Seller",
      editListing: "Edit Listing",
      saveFav: "Save",
      savedFav: "Saved",
      createListing: "New Post",
      editListingTitle: "Edit Listing",
      photos: "Photos",
      uploadPhoto: "Upload",
      title: "Title",
      titlePlaceholder: "e.g. Calculus Textbook (8th Edition)",
      priceKgs: "Price (KGS)",
      pricePlaceholder: "e.g. 1200",
      pickupPlaceholder: "e.g. AIU Main Building Lobby",
      descPlaceholder: "Describe condition, edition, or what you would swap for…",
      postListing: "Publish Listing",
      saveChanges: "Save Changes",
      titleRequired: "Please enter a title.",
      priceRequired: "Enter a price in KGS for a Sell listing.",
      allThreads: "All",
      buying: "Buying",
      selling: "Selling",
      online: "Online",
      markSold: "Mark Sold",
      sold: "Sold",
      active: "Active",
      archived: "Archived",
      typeMessage: "Write a message… (Enter to send)",
      send: "Send",
      savedCount: "saved",
      emptyFavTitle: "No saved items yet",
      emptyFavSub: "Tap the heart on any listing to keep track of it here.",
      goCatalog: "Open catalog",
      listingsStat: "Listings",
      favoritesStat: "Saved",
      soldStat: "Sold",
      myListings: "My Listings",
      myFavorites: "Favorites",
      settings: "Settings",
      helpSupport: "Help & Support",
      signOut: "Sign out",
      signIn: "Sign in",
      guestNotice: "Guest mode — sign in to publish listings, respond to requests, or message students.",
      markSoldTitle: "Confirm handover",
      selectBuyer: "Who bought or received this item?",
      soldOutside: "Sold outside Campus Market",
      confirmSold: "Confirm Sold",
      cancel: "Cancel",
      reviewTitle: "Rate completed handover",
      reviewAsk: "How was your campus pickup with",
      reviewCommentPlaceholder: "Optional note about the pickup…",
      submitReview: "Submit verified review",
      reviewSubmitted: "Verified review saved — seller rating updated.",
      settingsTitle: "Settings",
      interfaceLang: "Interface language",
      verifyEmailTitle: "Verify university email",
      verifyEmailSub: "Link a campus email (@alatoo.edu.kg, @auca.kg, etc.) to receive the Verified Student badge.",
      verifyBtn: "Verify email",
      alreadyVerified: "Your university email is verified.",
      helpTitle: "Help & Support",
      safetyTitle: "Safe campus handovers",
      safety1: "Meet in open campus spaces (Main Building lobby, library, cafeteria).",
      safety2: "Inspect textbooks, electronics, or dorm items before paying.",
      safety3: "Keep messages in Campus Market chat so completed deals stay verifiable.",
      reportTitle: "Feedback or report an issue",
      reportPlaceholder: "Describe an issue or suggestion…",
      reportSubmit: "Send note",
      reportProtoNote: "Prototype mode: submitted locally (API connects in Stage 5).",
      noResults: "No items match your active filters.",
      clearAndShowAll: "Clear all filters",
      noChats: "No conversations yet. Open any listing or student request to start a chat.",
      newItem: "Post",
      edit: "Edit",
      viewItem: "Open",
      quickReplies: ["Still available?", "Can we meet at Main Building?", "Open to a swap?"],
      itemsCount: "items",
      activeFiltersLabel: "Active filters:",
      unsaveUndo: "Removed from Favorites",
      savedToast: "Saved to Favorites",
      supportHelpPrompt: "Trouble signing in? Call or message support:",
      supportContactTitle: "Support hotline & WhatsApp",
      supportContactSub: "Need help with registration, verification, or a listing? Reach our team directly.",
      supportCall: "+996 709 92 82 35",
      supportWhatsApp: "WhatsApp",
    },
    ru: {
      brandTag: "БИШКЕК · 5 КАМПУСОВ",
      authEdTitle: "Покупай, продавай и меняйся в своём вузе.",
      authEdSub: "Проверенная студенческая площадка для учебников, техники, вещей в общагу и встреч прямо на кампусе без комиссий.",
      promise1: "0% комиссии — всегда бесплатно для студентов",
      promise2: "Мгновенный бейдж студента по вузовскому Gmail",
      promise3: "Прямой чат и проверенные отзывы после сделки",
      authFormTitle: "Вход в Campus Market",
      authFormSub: "Введите почту Gmail или войдите через Telegram.",
      gmailLabel: "Почта Gmail",
      gmailPlaceholder: "student@alatoo.edu.kg или name@gmail.com",
      confirmGmail: "Подтвердить Gmail",
      gmailHint: "Вузовская почта (@alatoo.edu.kg, @auca.kg и др.) подтверждает кампус автоматически.",
      gmailEduDetected: "Найден домен вуза — мгновенный статус Подтверждённый студент:",
      gmailPersonalDetected: "Личный Gmail — на следующем шаге нужно будет выбрать ваш университет.",
      gmailInvalid: "Введите корректный адрес Gmail или вузовской почты.",
      quickTest: "Быстрый тест:",
      or: "или",
      continueTelegram: "Войти через Telegram",
      browseGuest: "Смотреть без входа",
      freeStudents: "Бесплатно · 0%",
      selectUniTitle: "Выберите ваш университет",
      selectUniSub: "Обязательно для личного Gmail и Telegram, чтобы лента открывалась с вашего кампуса.",
      searchUni: "Поиск вуза в Бишкеке…",
      requiredStep: "ОБЯЗАТЕЛЬНЫЙ ШАГ",
      continueToMarket: "Перейти в Campus Market",
      homeKicker: "СТУДЕНЧЕСКИЙ МАРКЕТПЛЕЙС · ПРОДАЖА · ОБМЕН · ДАРОМ",
      homeHeadline: "Всё, что студенты передают друг другу в кампусе.",
      searchPlaceholder: "Поиск учебников, ламп, ноутбуков, запросов…",
      searchBtn: "Найти",
      statListings: "Объявлений",
      statRequests: "Запросов",
      statCampuses: "Вузов Бишкека",
      statFee: "Комиссия",
      allUniversities: "Все 5",
      allUniversitiesLong: "Все вузы Бишкека",
      categoriesKicker: "РАЗДЕЛЫ КАТАЛОГА",
      categories: "Категории",
      freshKicker: "СВЕЖИЕ ПОСТУПЛЕНИЯ",
      freshAt: "Свежее в",
      requestsKicker: "ДОСКА СПРОСА СТУДЕНТОВ",
      requestsAt: "Запросы студентов в",
      seeAll: "Смотреть все",
      home: "Главная",
      catalog: "Каталог",
      sell: "Подать",
      chats: "Чаты",
      favorites: "Избранное",
      profile: "Профиль",
      browseListings: "Каталог",
      tabListings: "Объявления",
      tabRequests: "Запросы",
      lookingFor: "ИЩУ",
      budgetUpTo: "До",
      swapOpen: "Готов к обмену",
      respondRequest: "Предложить",
      postRequestBtn: "Создать запрос",
      postModeListing: "Продать / обменять",
      postModeRequest: "Создать запрос (Ищу)",
      budgetLabel: "Бюджет до (KGS, необязательно)",
      budgetPlaceholder: "Например, 1500 (пусто — если обмен)",
      requestTitlePlaceholder: "Например, Ищу электрочайник для общежития",
      requestDescPlaceholder: "Укажите издание, размер или место встречи на кампусе…",
      publishRequest: "Опубликовать запрос",
      filters: "Фильтры",
      all: "Все",
      dealSell: "Продажа",
      dealSwap: "Обмен",
      dealFree: "Даром",
      sortNewest: "Сначала новые",
      sortLow: "Сначала дешевле",
      sortHigh: "Сначала дороже",
      searchFilters: "Фильтры",
      reset: "Сбросить",
      dealType: "Тип сделки",
      category: "Категория",
      priceRange: "Цена (KGS)",
      university: "Университет",
      condition: "Состояние",
      anyCondition: "Любое состояние",
      bookLanguage: "Язык учебника",
      anyLanguage: "Любой язык",
      clear: "Очистить",
      applyFilters: "Показать",
      productDetails: "Карточка товара",
      back: "Назад",
      pickupSpot: "Место встречи",
      description: "Описание",
      verifiedStudent: "Подтверждённый студент",
      reviews: "отзывов",
      messageSeller: "Написать продавцу",
      editListing: "Редактировать",
      saveFav: "В избранное",
      savedFav: "В избранном",
      createListing: "Новая публикация",
      editListingTitle: "Редактировать объявление",
      photos: "Фотографии",
      uploadPhoto: "Загрузить",
      title: "Название",
      titlePlaceholder: "Например, Учебник по матанализу (8-е изд.)",
      priceKgs: "Цена (KGS)",
      pricePlaceholder: "Например, 1200",
      pickupPlaceholder: "Например, AIU Главный корпус, холл",
      descPlaceholder: "Опишите состояние, издание или на что готовы обменяться…",
      postListing: "Опубликовать",
      saveChanges: "Сохранить изменения",
      titleRequired: "Укажите название.",
      priceRequired: "Укажите цену в KGS для продажи.",
      allThreads: "Все",
      buying: "Покупаю",
      selling: "Продаю",
      online: "В сети",
      markSold: "Продано",
      sold: "Продано",
      active: "Активно",
      archived: "В архиве",
      typeMessage: "Напишите сообщение… (Enter — отправить)",
      send: "Отправить",
      savedCount: "сохранено",
      emptyFavTitle: "В избранном пока пусто",
      emptyFavSub: "Нажмите на сердечко в любом объявлении, чтобы сохранить его здесь.",
      goCatalog: "Открыть каталог",
      listingsStat: "Объявления",
      favoritesStat: "Избранное",
      soldStat: "Продано",
      myListings: "Мои объявления",
      myFavorites: "Избранное",
      settings: "Настройки",
      helpSupport: "Помощь и поддержка",
      signOut: "Выйти",
      signIn: "Войти",
      guestNotice: "Режим гостя — войдите, чтобы публиковать объявления, откликаться на запросы и писать в чат.",
      markSoldTitle: "Подтвердить передачу",
      selectBuyer: "Кому вы передали товар?",
      soldOutside: "Продал вне чата",
      confirmSold: "Отметить проданным",
      cancel: "Отмена",
      reviewTitle: "Отзыв после сделки",
      reviewAsk: "Как прошла встреча с",
      reviewCommentPlaceholder: "Короткий комментарий о встрече (необязательно)…",
      submitReview: "Отправить отзыв",
      reviewSubmitted: "Проверенный отзыв сохранён — рейтинг обновлён.",
      settingsTitle: "Настройки",
      interfaceLang: "Язык интерфейса",
      verifyEmailTitle: "Подтвердить вузовскую почту",
      verifyEmailSub: "Привяжите почту вуза (@alatoo.edu.kg, @auca.kg и др.), чтобы получить бейдж студента.",
      verifyBtn: "Подтвердить",
      alreadyVerified: "Ваша вузовская почта подтверждена.",
      helpTitle: "Помощь и поддержка",
      safetyTitle: "Безопасные встречи на кампусе",
      safety1: "Встречайтесь в открытых точках кампуса (главный холл, библиотека, столовая).",
      safety2: "Проверьте учебник, технику или вещь перед оплатой.",
      safety3: "Общайтесь в чате Campus Market, чтобы после сделки работал проверенный рейтинг.",
      reportTitle: "Обратная связь или жалоба",
      reportPlaceholder: "Опишите проблему или предложение…",
      reportSubmit: "Отправить",
      reportProtoNote: "Режим прототипа: проверка прошла локально (API подключим на Этапе 5).",
      noResults: "По активным фильтрам ничего не найдено.",
      clearAndShowAll: "Сбросить фильтры",
      noChats: "Пока нет диалогов. Откройте любой товар или запрос и начните чат.",
      newItem: "Подать",
      edit: "Изменить",
      viewItem: "Открыть",
      quickReplies: ["Ещё актуально?", "Встретимся в главном корпусе?", "Возможен обмен?"],
      itemsCount: "шт.",
      activeFiltersLabel: "Активные фильтры:",
      unsaveUndo: "Удалено из избранного",
      savedToast: "Сохранено в избранное",
      supportHelpPrompt: "Трудности с регистрацией? Служба поддержки:",
      supportContactTitle: "Служба поддержки и WhatsApp",
      supportContactSub: "Если возникли сложности со входом, верификацией или объявлением — позвоните или напишите нам.",
      supportCall: "+996 709 92 82 35",
      supportWhatsApp: "Написать в WhatsApp",
    },
  };

  const state = {
    lang: "ru",
    route: "auth",
    history: [],
    selectedCampus: "aiu",
    catalogTab: "listings",
    user: null,
    pendingAuth: null,
    authEmailInput: "",
    authError: "",
    onboardingSearch: "",
    onboardingSelectedUni: "aiu",
    activeListingId: "l1",
    detailPhotoIdx: 0,
    editingListingId: null,
    activeChatId: "c1",
    mobileChatOpen: false,
    chatFilter: "all",
    mobileFiltersOpen: false,
    myListingsTab: "active",
    markingSoldId: null,
    selectedBuyerForSold: "outside",
    reviewModalOpen: false,
    reviewPending: { sellerId: "u2", sellerName: "Aizhan S.", listingTitle: "Calculus Textbook (8th Edition)", rating: 5, comment: "", submitted: false },
    supportNotice: "",
    settingsVerifyInput: "",
    settingsNotice: "",
    lastOpenerEl: null,
    filters: {
      q: "",
      category: "all",
      dealType: "all",
      university: "aiu",
      condition: "all",
      language: "all",
      minPrice: "",
      maxPrice: "",
      sort: "newest",
    },
    form: {
      mode: "listing",
      photo: "./assets/calculus-textbook.jpg",
      dealType: "sell",
      title: "",
      category: "textbooks",
      price: "",
      condition: "good",
      language: "en",
      universityId: "aiu",
      pickupSpot: "AIU Main Building Lobby",
      description: "",
      errors: {},
    },
    sellers: {
      u1: { id: "u1", name: "Alina Epkinova", initials: "AE", universityId: "aiu", isVerified: true, rating: 5.0, reviews: 8 },
      u2: { id: "u2", name: "Aizhan S.", initials: "AS", universityId: "aiu", isVerified: true, rating: 4.9, reviews: 12 },
      u3: { id: "u3", name: "Timur K.", initials: "TK", universityId: "aiu", isVerified: true, rating: 4.8, reviews: 5 },
      u4: { id: "u4", name: "Daniyar M.", initials: "DM", universityId: "kstu", isVerified: true, rating: 4.7, reviews: 4 },
      u5: { id: "u5", name: "Nurai B.", initials: "NB", universityId: "aiu", isVerified: true, rating: 5.0, reviews: 6 },
      u6: { id: "u6", name: "Bermet T.", initials: "BT", universityId: "auca", isVerified: true, rating: 4.9, reviews: 9 },
      u7: { id: "u7", name: "Eldar A.", initials: "EA", universityId: "auca", isVerified: true, rating: 4.8, reviews: 7 },
      u8: { id: "u8", name: "Kseniya R.", initials: "KR", universityId: "krsu", isVerified: true, rating: 4.9, reviews: 11 },
      u9: { id: "u9", name: "Nurlan J.", initials: "NJ", universityId: "krsu", isVerified: false, rating: 4.6, reviews: 3 },
      u10: { id: "u10", name: "Aibek O.", initials: "AO", universityId: "kstu", isVerified: true, rating: 4.9, reviews: 8 },
      u11: { id: "u11", name: "Madina K.", initials: "MK", universityId: "bsu", isVerified: true, rating: 5.0, reviews: 5 },
      u12: { id: "u12", name: "Sanzhar E.", initials: "SE", universityId: "bsu", isVerified: false, rating: 4.7, reviews: 4 },
    },
    listings: [
      // AIU
      { id: "l1", sellerId: "u2", title: "Calculus Textbook (8th Edition)", category: "textbooks", dealType: "sell", price: 1200, condition: "good", language: "en", universityId: "aiu", pickupSpot: "AIU Main Building Lobby", description: "Stewart Calculus 8th Edition used for MATH-101 and MATH-102 at AIU. Clean hardcover, light pencil notes in Chapter 2.", photo: "./assets/calculus-textbook.jpg", status: "active", createdAt: 22 },
      { id: "l2", sellerId: "u1", title: "LED Desk Lamp", category: "dorm", dealType: "swap", price: null, condition: "like_new", language: null, universityId: "aiu", pickupSpot: "AIU Dormitory Entrance", description: "Warm adjustable study lamp with matte green shade. Open to swap for an electric kettle or Python textbook.", photo: "./assets/dorm-desk-lamp.jpg", status: "active", createdAt: 21 },
      { id: "l3", sellerId: "u5", title: "Hoodie (L size)", category: "clothing", dealType: "sell", price: 850, condition: "great", language: null, universityId: "aiu", pickupSpot: "AIU Block B", description: "Heavyweight slate-blue cotton hoodie, worn twice. Clean and ready for campus pickup.", photo: "./assets/campus-hoodie.jpg", status: "active", createdAt: 20 },
      { id: "l5", sellerId: "u3", title: "Physics Lecture Notes Pack", category: "textbooks", dealType: "free", price: 0, condition: "good", language: "en", universityId: "aiu", pickupSpot: "AIU Library 2nd Floor", description: "Complete handwritten Physics I & II spiral notebooks with solved midterm problems. Giving away to freshmen.", photo: "./assets/physics-notes.jpg", status: "active", createdAt: 19 },
      { id: "l6", sellerId: "u1", title: "Wireless Earbuds", category: "electronics", dealType: "sell", price: 3500, condition: "like_new", language: null, universityId: "aiu", pickupSpot: "AIU Main Building Lobby", description: "Compact matte white earbuds with charging case and USB-C cable.", photo: "./assets/wireless-earbuds.jpg", status: "sold", createdAt: 1 },
      // AUCA
      { id: "l7", sellerId: "u6", title: "FYS & Microeconomics Reader Bundle", category: "textbooks", dealType: "sell", price: 1450, condition: "great", language: "en", universityId: "auca", pickupSpot: "AUCA Main Atrium (7/6 Aaly Tokombaev)", description: "Printed AUCA First Year Seminar anthology + Mankiw Principles of Microeconomics. Highlighted cleanly.", photo: "./assets/calculus-textbook.jpg", status: "active", createdAt: 18 },
      { id: "l8", sellerId: "u7", title: "Ultrabook 14\" (i5, 8GB, 256GB SSD)", category: "electronics", dealType: "sell", price: 16500, condition: "great", language: null, universityId: "auca", pickupSpot: "AUCA Library 3rd Floor", description: "Lightweight aluminum laptop, battery holds 5+ hours. Used for essays, Stata, and Figma. Charger included.", photo: "./assets/student-laptop.jpg", status: "active", createdAt: 17 },
      { id: "l9", sellerId: "u6", title: "Noise-Cancelling Earbuds", category: "accessories", dealType: "swap", price: null, condition: "like_new", language: null, universityId: "auca", pickupSpot: "AUCA Coffee Corner", description: "Matte white earbuds in great condition. Open to swap for a desk lamp or Statistics textbook.", photo: "./assets/wireless-earbuds.jpg", status: "active", createdAt: 16 },
      { id: "l10", sellerId: "u7", title: "Minimalist Reading Lamp", category: "dorm", dealType: "sell", price: 950, condition: "like_new", language: null, universityId: "auca", pickupSpot: "AUCA Main Entrance", description: "Warm LED study lamp, moving out after graduation and selling dorm desk items.", photo: "./assets/dorm-desk-lamp.jpg", status: "active", createdAt: 15 },
      // KRSU
      { id: "l11", sellerId: "u8", title: "Конспекты по анатомии и биохимии (2 курс)", category: "textbooks", dealType: "sell", price: 700, condition: "great", language: "ru", universityId: "krsu", pickupSpot: "КРСУ Главный корпус (ул. Киевская 44)", description: "Аккуратные тетради со схемами, таблицами и разбором экзаменационных билетов медфака КРСУ.", photo: "./assets/physics-notes.jpg", status: "active", createdAt: 14 },
      { id: "l12", sellerId: "u9", title: "Настольная лампа для общаги", category: "dorm", dealType: "sell", price: 800, condition: "good", language: null, universityId: "krsu", pickupSpot: "КРСУ Корпус на Чуй 42", description: "Устойчивая лампа с тёплым светом, не слепит глаза ночью во время подготовки к сессии.", photo: "./assets/dorm-desk-lamp.jpg", status: "active", createdAt: 13 },
      { id: "l13", sellerId: "u8", title: "Оверсайз худи унисекс (размер L)", category: "clothing", dealType: "swap", price: null, condition: "like_new", language: null, universityId: "krsu", pickupSpot: "КРСУ Главный вход", description: "Плотное хлопковое худи серо-синего цвета. Обменяю на учебник по высшей математике или наушники.", photo: "./assets/campus-hoodie.jpg", status: "active", createdAt: 12 },
      { id: "l14", sellerId: "u9", title: "Сборник задач по матанализу (Демидович)", category: "textbooks", dealType: "free", price: 0, condition: "fair", language: "ru", universityId: "krsu", pickupSpot: "КРСУ Библиотека", description: "Отдам даром первокурсникам, все страницы на месте, немного потёртая обложка.", photo: "./assets/calculus-textbook.jpg", status: "active", createdAt: 11 },
      // KSTU
      { id: "l4", sellerId: "u4", title: "Laptop (i5, 8GB RAM, 256GB SSD)", category: "electronics", dealType: "sell", price: 12000, condition: "good", language: null, universityId: "kstu", pickupSpot: "КГТУ Главный корпус (пр. Ч. Айтматова 66)", description: "Надёжный ноутбук для Python, AutoCAD и лабораторных. Батарея держит 4 часа.", photo: "./assets/student-laptop.jpg", status: "active", createdAt: 10 },
      { id: "l15", sellerId: "u10", title: "Лабораторные и лекции по физике и ТОЭ", category: "textbooks", dealType: "sell", price: 550, condition: "good", language: "ru", universityId: "kstu", pickupSpot: "КГТУ Корпус 2 (Политех)", description: "Решённые задачи и аккуратные чертежи по физике и электротехнике для 1–2 курса.", photo: "./assets/physics-notes.jpg", status: "active", createdAt: 9 },
      { id: "l16", sellerId: "u4", title: "Беспроводные наушники TWS", category: "electronics", dealType: "sell", price: 2200, condition: "like_new", language: null, universityId: "kstu", pickupSpot: "КГТУ Столовая / Главный холл", description: "Чистый звук, заряд держат 5 часов, кейс без царапин. Можно проверить при встрече.", photo: "./assets/wireless-earbuds.jpg", status: "active", createdAt: 8 },
      { id: "l17", sellerId: "u10", title: "Лампа на письменный стол (тёплый свет)", category: "dorm", dealType: "swap", price: null, condition: "great", language: null, universityId: "kstu", pickupSpot: "Общежитие КГТУ", description: "Обменяю лампу на USB-хаб или инженерный калькулятор Casio.", photo: "./assets/dorm-desk-lamp.jpg", status: "active", createdAt: 7 },
      // BSU
      { id: "l18", sellerId: "u11", title: "English Grammar & Academic Writing Pack", category: "textbooks", dealType: "sell", price: 900, condition: "great", language: "en", universityId: "bsu", pickupSpot: "БГУ Главный корпус (пр. Ч. Айтматова 27)", description: "Murphy Grammar in Use + Academic Writing workbook. Отлично подойдёт для факультета лингвистики БГУ.", photo: "./assets/calculus-textbook.jpg", status: "active", createdAt: 6 },
      { id: "l19", sellerId: "u12", title: "Тёплое худи (размер M/L)", category: "clothing", dealType: "sell", price: 950, condition: "like_new", language: null, universityId: "bsu", pickupSpot: "БГУ Вход со стороны сквера", description: "Очень мягкий флис внутри, надевал пару раз. Отдам при встрече между парами.", photo: "./assets/campus-hoodie.jpg", status: "active", createdAt: 5 },
      { id: "l20", sellerId: "u11", title: "Тетради и шпаргалки по переводоведению", category: "textbooks", dealType: "free", price: 0, condition: "good", language: "ru", universityId: "bsu", pickupSpot: "БГУ Читальный зал", description: "Передам даром младшим курсам БГУ — конспекты, глоссарий терминов и образцы эссе.", photo: "./assets/physics-notes.jpg", status: "active", createdAt: 4 },
      { id: "l21", sellerId: "u12", title: "Беспроводные наушники для аудирования", category: "accessories", dealType: "sell", price: 2600, condition: "great", language: null, universityId: "bsu", pickupSpot: "БГУ Главный холл", description: "Удобно сидят, хороший микрофон для онлайн-занятий и языковых клубов.", photo: "./assets/wireless-earbuds.jpg", status: "active", createdAt: 3 },
    ],
    requests: [
      { id: "r1", authorId: "u3", universityId: "aiu", category: "dorm", title: "Looking for an electric kettle for AIU dorm", description: "Need a clean working kettle (1.5L or 1.7L) for dorm room. Can pick up at Main Building or Dorm entrance.", budget: 1400, dealType: "sell", pickupSpot: "AIU Dormitory", createdAt: 15 },
      { id: "r2", authorId: "u5", universityId: "aiu", category: "textbooks", title: "Need Linear Algebra textbook (Lay or Strang, EN)", description: "Looking for an English edition for Spring semester. Ready to buy or swap for Calculus notes.", budget: 1200, dealType: "sell", pickupSpot: "AIU Block B", createdAt: 14 },
      { id: "r3", authorId: "u2", universityId: "aiu", category: "dorm", title: "Anyone selling a mini fridge before graduation?", description: "Sharing a dorm room with 2 classmates, looking for a compact working mini fridge.", budget: 6500, dealType: "sell", pickupSpot: "AIU Campus", createdAt: 13 },
      { id: "r4", authorId: "u6", universityId: "auca", category: "textbooks", title: "Looking for Introduction to Econometrics (Stock & Watson)", description: "English paperback or clean printed copy needed by Monday. Can meet in AUCA Atrium.", budget: 1500, dealType: "sell", pickupSpot: "AUCA Main Atrium", createdAt: 12 },
      { id: "r5", authorId: "u7", universityId: "auca", category: "electronics", title: "Need USB-C to HDMI adapter for class presentations", description: "Can buy or swap for an extra laptop stand.", budget: 900, dealType: "swap", pickupSpot: "AUCA Library", createdAt: 11 },
      { id: "r6", authorId: "u6", universityId: "auca", category: "accessories", title: "Looking for a 15-inch laptop backpack", description: "Minimalist dark backpack with padded sleeve, clean zippers.", budget: 2200, dealType: "sell", pickupSpot: "AUCA Main Entrance", createdAt: 10 },
      { id: "r7", authorId: "u8", universityId: "krsu", category: "textbooks", title: "Ищу атлас анатомии Синельникова (1 или 2 том)", description: "Куплю б/у в хорошем состоянии для 1 курса медфака КРСУ, заберу в главном корпусе.", budget: 1800, dealType: "sell", pickupSpot: "КРСУ ул. Киевская 44", createdAt: 9 },
      { id: "r8", authorId: "u9", universityId: "krsu", category: "clothing", title: "Нужен белый медицинский халат (размер M)", description: "Чистый хлопковый халат на длинный рукав для практикумов.", budget: 1000, dealType: "sell", pickupSpot: "КРСУ Медфак", createdAt: 8 },
      { id: "r9", authorId: "u8", universityId: "krsu", category: "dorm", title: "Ищу настольную лампу или удлинитель для общаги", description: "Готова купить или обменять на конспекты по химии.", budget: 900, dealType: "swap", pickupSpot: "КРСУ Главный вход", createdAt: 7 },
      { id: "r10", authorId: "u10", universityId: "kstu", category: "electronics", title: "Ищу инженерный калькулятор Casio fx-991EX", description: "Нужен для экзаменов по сопромату и высшей математике. Заберу в Политехе.", budget: 1600, dealType: "sell", pickupSpot: "КГТУ Главный корпус", createdAt: 6 },
      { id: "r11", authorId: "u4", universityId: "kstu", category: "accessories", title: "Нужен тубус для чертежей формата A1", description: "Пластиковый телескопический тубус с ремешком, можно б/у.", budget: 600, dealType: "sell", pickupSpot: "КГТУ Корпус 2", createdAt: 5 },
      { id: "r12", authorId: "u10", universityId: "kstu", category: "electronics", title: "Ищу планку ОЗУ DDR4 8GB для ноутбука", description: "Куплю или обменяю на настольную лампу / мышку.", budget: 2000, dealType: "swap", pickupSpot: "КГТУ Столовая", createdAt: 4 },
      { id: "r13", authorId: "u11", universityId: "bsu", category: "textbooks", title: "Ищу учебники HSK 3 / HSK 4 или IELTS Cambridge", description: "Нужны для подготовки на факультете востоковедения и лингвистики БГУ.", budget: 1100, dealType: "sell", pickupSpot: "БГУ Главный корпус", createdAt: 3 },
      { id: "r14", authorId: "u12", universityId: "bsu", category: "electronics", title: "Ищу недорогую подставку под ноутбук", description: "Складная алюминиевая подставка для учёбы в библиотеке.", budget: 800, dealType: "sell", pickupSpot: "БГУ Читальный зал", createdAt: 2 },
      { id: "r15", authorId: "u11", universityId: "bsu", category: "dorm", title: "Нужен органайзер для книг и канцелярии на стол", description: "Готова купить или обменять на учебник по английской грамматике.", budget: 700, dealType: "swap", pickupSpot: "БГУ Главный холл", createdAt: 1 },
    ],
    favorites: ["l1", "l3", "l4", "l8"],
    chats: [
      {
        id: "c1", listingId: "l1", requestId: null, peerId: "u2", role: "buying", unread: 1,
        messages: [
          { from: "me", text: "Hi! Is the Calculus textbook still available?", time: "10:24" },
          { from: "peer", text: "Yes, it is available! Are you on AIU campus today or tomorrow?", time: "10:26" },
          { from: "me", text: "Yes! Can I pick it up tomorrow near Main Building around 13:00?", time: "10:27" },
          { from: "peer", text: "Sure! Main Building lobby at 13:00 works great. See you then.", time: "10:28" },
        ],
      },
      {
        id: "c2", listingId: "l2", requestId: null, peerId: "u3", role: "selling", unread: 1,
        messages: [
          { from: "peer", text: "Hi! Would you swap the LED desk lamp for a Python programming book?", time: "09:15" },
        ],
      },
    ],
  };

  /* -------------------- Helpers -------------------- */
  const t = (k) => COPY[state.lang][k] ?? COPY.en[k] ?? k;
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const icon = (id, sz = 18, cls = "") => `<svg width="${sz}" height="${sz}" class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
  const getUni = (id) => UNIVERSITIES.find((u) => u.id === id) || UNIVERSITIES[0];
  const uniLabel = (id) => { const u = getUni(id); return state.lang === "ru" ? u.ru : u.en; };
  const catLabel = (id) => { const c = CATEGORIES.find((x) => x.id === id); return c ? (state.lang === "ru" ? c.ru : c.en) : id; };
  const condLabel = (id) => { const c = CONDITIONS.find((x) => x.id === id); return c ? (state.lang === "ru" ? c.ru : c.en) : id; };
  const bookLangLabel = (id) => { const b = BOOK_LANGS.find((x) => x.id === id); return b ? (state.lang === "ru" ? b.ru : b.en) : id; };
  const fmtNum = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const fmtPrice = (item) => {
    if (item.dealType === "swap") return t("dealSwap");
    if (item.dealType === "free") return t("dealFree");
    return `${fmtNum(item.price)} KGS`;
  };
  const dealTagHtml = (dealType) => {
    const map = { sell: ["tag--sell", t("dealSell")], swap: ["tag--swap", t("dealSwap")], free: ["tag--free", t("dealFree")] };
    const [cls, txt] = map[dealType] || map.sell;
    return `<span class="tag ${cls}">${esc(txt)}</span>`;
  };
  const detectUniDomain = (email) => {
    const clean = String(email || "").trim().toLowerCase();
    const parts = clean.split("@");
    if (parts.length !== 2 || !parts[0] || !parts[1].includes(".")) return null;
    return UNIVERSITIES.find((u) => u.domains.includes(parts[1])) || null;
  };
  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
  const totalUnread = () => state.chats.reduce((acc, c) => acc + (c.unread || 0), 0);

  let toastTimer = null;
  function showToast(msg) {
    const root = document.getElementById("toast-root");
    if (!root) return;
    root.innerHTML = `<div class="toast"><span class="toast-dot" aria-hidden="true"></span><span>${esc(msg)}</span></div>`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { root.innerHTML = ""; }, 2600);
  }

  function navigate(route, opts = {}) {
    if (route !== state.route && !opts.replace) state.history.push(state.route);
    state.route = route;
    if (route !== "chats") state.mobileChatOpen = false;
    state.mobileFiltersOpen = false;
    render();
    if (!opts.keepScroll) window.scrollTo({ top: 0, behavior: "instant" });
  }

  function goBack() {
    const prev = state.history.pop();
    navigate(prev || "home", { replace: true });
  }

  function ensureSignedIn() {
    if (!state.user) {
      showToast(t("guestNotice"));
      navigate("auth");
      return false;
    }
    return true;
  }

  /* -------------------- Filtered Queries -------------------- */
  function activeListings() {
    return state.listings.filter((l) => l.status === "active");
  }

  function getFilteredListings() {
    const f = state.filters;
    const q = f.q.trim().toLowerCase();
    return activeListings()
      .filter((l) => {
        if (f.university !== "all" && l.universityId !== f.university) return false;
        if (f.category !== "all" && l.category !== f.category) return false;
        if (f.dealType !== "all" && l.dealType !== f.dealType) return false;
        if (f.condition !== "all" && l.condition !== f.condition) return false;
        if (f.language !== "all" && l.language !== f.language) return false;
        if (f.minPrice !== "" && (l.price == null || l.price < Number(f.minPrice))) return false;
        if (f.maxPrice !== "" && (l.price == null || l.price > Number(f.maxPrice))) return false;
        if (q && !`${l.title} ${l.description} ${l.pickupSpot}`.toLowerCase().includes(q)) return false;
        return true;
      })
      .sort((a, b) => {
        if (f.sort === "price_asc") return (a.price ?? 999999) - (b.price ?? 999999);
        if (f.sort === "price_desc") return (b.price ?? -1) - (a.price ?? -1);
        return b.createdAt - a.createdAt;
      });
  }

  function getFilteredRequests() {
    const f = state.filters;
    const q = f.q.trim().toLowerCase();
    return state.requests
      .filter((r) => {
        if (f.university !== "all" && r.universityId !== f.university) return false;
        if (f.category !== "all" && r.category !== f.category) return false;
        if (f.dealType !== "all" && r.dealType !== f.dealType) return false;
        if (q && !`${r.title} ${r.description} ${r.pickupSpot}`.toLowerCase().includes(q)) return false;
        return true;
      })
      .sort((a, b) => b.createdAt - a.createdAt);
  }

  function countActiveFilterBadges() {
    const f = state.filters;
    let n = 0;
    if (f.q.trim()) n++;
    if (f.category !== "all") n++;
    if (f.dealType !== "all") n++;
    if (f.condition !== "all") n++;
    if (f.language !== "all") n++;
    if (f.minPrice !== "" || f.maxPrice !== "") n++;
    return n;
  }

  function countForCat(catId, uniScope) {
    return activeListings().filter((l) => (uniScope === "all" || l.universityId === uniScope) && (catId === "all" || l.category === catId)).length;
  }

  /* -------------------- Shared Components -------------------- */
  function renderTopbar() {
    const unread = totalUnread();
    const uni = state.selectedCampus === "all" ? t("allUniversities") : getUni(state.selectedCampus).short;
    const r = state.route;
    const isActive = (name) => (r === name || (name === "profile" && ["my_listings", "settings", "help"].includes(r))) ? "is-active" : "";

    return `
      <header class="topbar">
        <div class="container topbar-inner">
          <button class="brand-btn" data-nav="home" aria-label="Campus Market Home">
            <svg class="brand-mark" aria-hidden="true"><use href="#i-campus-mark"/></svg>
            <span class="brand-copy">
              <span class="brand-name">Campus Market</span>
              <span class="brand-meta">${esc(uni)} · BISHKEK</span>
            </span>
          </button>

          <nav class="desktop-nav" aria-label="Primary navigation">
            <button class="nav-link ${isActive("home")}" data-nav="home" ${r === "home" ? 'aria-current="page"' : ""}>
              ${icon("i-home", 16)} <span>${t("home")}</span>
            </button>
            <button class="nav-link ${isActive("catalog")}" data-nav="catalog" ${r === "catalog" ? 'aria-current="page"' : ""}>
              ${icon("i-grid", 16)} <span>${t("catalog")}</span>
            </button>
            <button class="nav-link ${isActive("chats")}" data-nav="chats" ${r === "chats" ? 'aria-current="page"' : ""}>
              ${icon("i-chat", 16)} <span>${t("chats")}</span>
              ${unread ? `<span class="nav-badge">${unread}</span>` : ""}
            </button>
            <button class="nav-link ${isActive("favorites")}" data-nav="favorites" ${r === "favorites" ? 'aria-current="page"' : ""}>
              ${icon("i-heart", 16)} <span>${t("favorites")}</span>
            </button>
            <button class="nav-link ${isActive("profile")}" data-nav="profile" ${["profile", "my_listings", "settings", "help"].includes(r) ? 'aria-current="page"' : ""}>
              ${icon("i-user", 16)} <span>${t("profile")}</span>
            </button>
          </nav>

          <form class="topbar-search" data-action="global-search" role="search">
            ${icon("i-search", 16, "search-ico")}
            <input type="search" name="q" value="${esc(state.filters.q)}" placeholder="${esc(t("searchPlaceholder"))}" aria-label="${esc(t("searchPlaceholder"))}" />
          </form>

          <div class="topbar-actions">
            <button class="btn btn--emerald btn--sm desktop-only" data-action="open-create">
              ${icon("i-plus", 16)} <span>${t("newItem")}</span>
            </button>
            <div class="lang-switch" role="group" aria-label="Language">
              <button class="lang-btn ${state.lang === "en" ? "is-active" : ""}" data-lang="en">EN</button>
              <button class="lang-btn ${state.lang === "ru" ? "is-active" : ""}" data-lang="ru">RU</button>
            </div>
            ${state.user
              ? `<button class="avatar-pill desktop-only" data-nav="profile" aria-label="${esc(t("profile"))}">${esc(state.user.initials)}</button>`
              : `<button class="btn btn--primary btn--sm desktop-only" data-nav="auth">${t("signIn")}</button>`
            }
          </div>
        </div>
      </header>
    `;
  }

  function renderBottomBar() {
    const unread = totalUnread();
    const r = state.route;
    const act = (names) => names.includes(r) ? "is-active" : "";
    return `
      <nav class="bottombar" aria-label="Mobile navigation">
        <div class="bottombar-grid">
          <button class="btab ${act(["home"])}" data-nav="home" ${r === "home" ? 'aria-current="page"' : ""}>
            ${icon("i-home", 20)}
            <span class="btab-label">${t("home")}</span>
          </button>
          <button class="btab ${act(["catalog", "detail"])}" data-nav="catalog" ${r === "catalog" ? 'aria-current="page"' : ""}>
            ${icon("i-grid", 20)}
            <span class="btab-label">${t("catalog")}</span>
          </button>
          <button class="btab btab--post ${act(["create"])}" data-action="open-create" aria-label="${esc(t("sell"))}">
            ${icon("i-plus", 22)}
            <span class="btab-label">${t("sell")}</span>
          </button>
          <button class="btab ${act(["chats"])}" data-nav="chats" ${r === "chats" ? 'aria-current="page"' : ""}>
            ${icon("i-chat", 20)}
            ${unread ? `<span class="btab-badge">${unread}</span>` : ""}
            <span class="btab-label">${t("chats")}</span>
          </button>
          <button class="btab ${act(["profile", "favorites", "my_listings", "settings", "help"])}" data-nav="profile">
            ${icon("i-user", 20)}
            <span class="btab-label">${t("profile")}</span>
          </button>
        </div>
      </nav>
    `;
  }

  function renderCategoryMatrix(opts = { includeAll: false, activeCat: null, uniScope: "aiu" }) {
    const items = opts.includeAll
      ? [{ id: "all", en: t("all"), ru: t("all"), icon: "i-grid", cls: "cat-card--all" }, ...CATEGORIES]
      : CATEGORIES;
    const gridCls = opts.includeAll ? "cat-matrix cat-matrix--7" : "cat-matrix";
    return `
      <div class="${gridCls}" role="group" aria-label="${esc(t("categories"))}">
        ${items.map((c) => {
          const cnt = countForCat(c.id, opts.uniScope);
          const isActive = opts.activeCat === c.id;
          const label = c.id === "all" ? t("all") : (state.lang === "ru" ? c.ru : c.en);
          return `
            <button class="cat-card ${c.cls} ${isActive ? "is-active" : ""}" data-cat="${c.id}" aria-pressed="${isActive}">
              <span class="cat-ico-box">${icon(c.icon, 18)}</span>
              <span class="cat-text">
                <span class="cat-name">${esc(label)}</span>
                <span class="cat-count">${cnt} ${t("itemsCount")}</span>
              </span>
            </button>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderListingCard(item) {
    const seller = state.sellers[item.sellerId] || state.sellers.u1;
    const uni = getUni(item.universityId);
    const saved = state.favorites.includes(item.id);
    const priceCls = item.dealType === "swap" ? "item-price--swap" : item.dealType === "free" ? "item-price--free" : "";
    return `
      <article class="item-card">
        <div class="item-media">
          <button class="item-media-btn" data-open-listing="${item.id}" aria-label="${esc(item.title)}">
            <img src="${esc(item.photo)}" alt="${esc(item.title)}" loading="lazy" />
          </button>
          <div class="item-deal-badge">${dealTagHtml(item.dealType)}</div>
          <button class="fav-fab ${saved ? "is-saved" : ""}" data-toggle-fav="${item.id}" aria-label="${esc(saved ? t("savedFav") : t("saveFav"))}" aria-pressed="${saved}">
            ${icon(saved ? "i-heart-fill" : "i-heart", 18)}
          </button>
        </div>
        <div class="item-body">
          <div class="item-kicker">
            <span class="item-uni-chip">${esc(uni.short)}</span>
            <span>${esc(condLabel(item.condition))}</span>
          </div>
          <button class="item-title-btn" data-open-listing="${item.id}">${esc(item.title)}</button>
          <div class="item-foot">
            <span class="item-price ${priceCls}">${esc(fmtPrice(item))}</span>
            <span class="item-seller">
              ${seller.isVerified ? icon("i-shield", 14, "verified-dot") : ""}
              <span class="item-seller-name">${esc(seller.name)}</span>
            </span>
          </div>
        </div>
      </article>
    `;
  }

  function renderRequestCard(req) {
    const author = state.sellers[req.authorId] || state.sellers.u2;
    const uni = getUni(req.universityId);
    const budgetText = req.budget ? `${t("budgetUpTo")} ${fmtNum(req.budget)} KGS` : t("swapOpen");
    return `
      <article class="req-card">
        <div class="req-top">
          <span class="tag tag--wanted">${icon("i-megaphone", 13)} ${t("lookingFor")}</span>
          <span class="mono" style="font-size:0.74rem;color:var(--ink-muted)">${esc(uni.short)} · ${esc(catLabel(req.category))}</span>
        </div>
        <h3 class="req-title">${esc(req.title)}</h3>
        <p class="req-desc">${esc(req.description)}</p>
        <div class="req-meta">
          <div>
            <div class="req-budget">${esc(budgetText)}</div>
            <div class="mono" style="font-size:0.72rem;color:var(--ink-muted)">${esc(author.name)} · ${esc(req.pickupSpot)}</div>
          </div>
          <button class="btn btn--primary btn--sm" data-respond-request="${req.id}">
            ${icon("i-chat", 15)} <span>${t("respondRequest")}</span>
          </button>
        </div>
      </article>
    `;
  }

  const SUPPORT_PHONE_DISPLAY = "+996 709 92 82 35";
  const SUPPORT_TEL_HREF = "tel:+996709928235";
  const SUPPORT_WA_HREF = "https://wa.me/996709928235";

  function renderSupportStrip() {
    return `
      <div class="support-strip">
        <div class="support-strip-title">${t("supportHelpPrompt")}</div>
        <div class="support-links">
          <a class="support-pill" href="${SUPPORT_TEL_HREF}" aria-label="${esc(t("supportCall"))}">
            ${icon("i-phone", 15)} <span>${SUPPORT_PHONE_DISPLAY}</span>
          </a>
          <a class="support-pill support-pill--wa" href="${SUPPORT_WA_HREF}" target="_blank" rel="noopener noreferrer">
            ${icon("i-whatsapp", 16)} <span>${t("supportWhatsApp")}</span>
          </a>
        </div>
      </div>
    `;
  }

  /* -------------------- SCREENS -------------------- */
  function renderAuth() {
    const detected = detectUniDomain(state.authEmailInput);
    const showPersonalHint = state.authEmailInput.includes("@") && isValidEmail(state.authEmailInput) && !detected;

    return `
      <div class="auth-page">
        <div class="auth-topbar">
          <div class="brand-btn" style="cursor:default">
            <svg class="brand-mark" aria-hidden="true"><use href="#i-campus-mark"/></svg>
            <span class="brand-copy">
              <span class="brand-name">Campus Market</span>
              <span class="brand-meta">${t("brandTag")}</span>
            </span>
          </div>
          <div class="lang-switch" role="group" aria-label="Language">
            <button class="lang-btn ${state.lang === "en" ? "is-active" : ""}" data-lang="en">EN</button>
            <button class="lang-btn ${state.lang === "ru" ? "is-active" : ""}" data-lang="ru">RU</button>
          </div>
        </div>

        <main id="main-content" class="auth-shell">
          <section class="auth-editorial" aria-label="Campus Market overview">
            <div>
              <div class="auth-kicker"><span class="auth-kicker-dot"></span> ${t("brandTag")}</div>
              <h1 class="auth-ed-title">${t("authEdTitle")}</h1>
              <p class="auth-ed-sub">${t("authEdSub")}</p>
              <ul class="auth-promises">
                <li>${icon("i-check", 16)} <span>${t("promise1")}</span></li>
                <li>${icon("i-shield", 16)} <span>${t("promise2")}</span></li>
                <li>${icon("i-chat", 16)} <span>${t("promise3")}</span></li>
              </ul>
            </div>
            <div class="auth-campus-strip">
              ${UNIVERSITIES.map((u) => `<span class="auth-campus-chip">${u.short}</span>`).join("")}
            </div>
          </section>

          <section class="auth-form-pane">
            <div class="auth-mobile-head">
              <h2 class="auth-form-title">${t("authFormTitle")}</h2>
              <p class="auth-form-sub">${t("authFormSub")}</p>
            </div>

            <form data-action="submit-gmail" novalidate style="display:flex;flex-direction:column;gap:12px">
              <div class="field">
                <label class="field-label" for="auth-gmail">${t("gmailLabel")}</label>
                <input
                  id="auth-gmail"
                  class="input"
                  type="email"
                  inputmode="email"
                  autocomplete="email"
                  value="${esc(state.authEmailInput)}"
                  placeholder="${esc(t("gmailPlaceholder"))}"
                  data-input="auth-email"
                />
                ${state.authError ? `<div class="field-error" role="alert">${esc(state.authError)}</div>` : `<div class="field-hint">${t("gmailHint")}</div>`}
              </div>

              ${detected ? `
                <div class="domain-feedback domain-feedback--edu">
                  ${icon("i-shield", 16)} <span>${t("gmailEduDetected")} <strong>${esc(detected.short)}</strong></span>
                </div>
              ` : ""}

              ${showPersonalHint ? `
                <div class="domain-feedback domain-feedback--personal">
                  ${icon("i-pin", 16)} <span>${t("gmailPersonalDetected")}</span>
                </div>
              ` : ""}

              <button type="submit" class="btn btn--primary btn--full">
                ${icon("i-mail", 18)} <span>${t("confirmGmail")}</span>
              </button>

              <div class="quick-fill-row">
                <span>${t("quickTest")}</span>
                <button type="button" class="quick-pill" data-fill-email="alina.e@alatoo.edu.kg">alina.e@alatoo.edu.kg</button>
                <button type="button" class="quick-pill" data-fill-email="student@gmail.com">student@gmail.com</button>
              </div>
            </form>

            <div class="auth-divider">${t("or")}</div>

            <button class="btn btn--telegram btn--full" data-action="login-telegram">
              ${icon("i-telegram", 18)} <span>${t("continueTelegram")}</span>
            </button>

            <div class="auth-foot">
              <button class="link-btn" data-action="browse-guest">${t("browseGuest")}</button>
              <span class="mono" style="font-size:0.74rem;color:var(--ink-muted)">${t("freeStudents")}</span>
            </div>

            ${renderSupportStrip()}
          </section>
        </main>
      </div>
    `;
  }

  function renderOnboarding() {
    const q = state.onboardingSearch.trim().toLowerCase();
    const list = UNIVERSITIES.filter((u) => !q || `${u.short} ${u.en} ${u.ru}`.toLowerCase().includes(q));
    return `
      <div class="auth-page">
        <div class="auth-topbar" style="max-width:640px">
          <button class="btn btn--ghost btn--sm" data-nav="auth">${icon("i-back", 16)} ${t("back")}</button>
          <span class="tag tag--wanted">${t("requiredStep")}</span>
        </div>
        <main id="main-content" class="onboard-card">
          <div>
            <h1 class="page-h1">${t("selectUniTitle")}</h1>
            <p class="auth-form-sub" style="margin-top:6px">${t("selectUniSub")}</p>
          </div>
          <input class="input" type="search" value="${esc(state.onboardingSearch)}" placeholder="${esc(t("searchUni"))}" data-input="onboard-search" aria-label="${esc(t("searchUni"))}" />
          <div class="uni-list" role="radiogroup" aria-label="${esc(t("university"))}">
            ${list.map((u) => {
              const sel = state.onboardingSelectedUni === u.id;
              return `
                <button class="uni-row ${sel ? "is-selected" : ""}" data-pick-uni="${u.id}" role="radio" aria-checked="${sel}">
                  <span class="uni-row-left">
                    <span class="uni-code">${u.short}</span>
                    <span>
                      <div class="uni-row-name">${esc(state.lang === "ru" ? u.ru : u.en)}</div>
                      <div class="uni-row-sub">${esc(state.lang === "ru" ? u.cityRu : u.cityEn)}</div>
                    </span>
                  </span>
                  ${sel ? icon("i-check", 18) : ""}
                </button>
              `;
            }).join("")}
          </div>
          <button class="btn btn--emerald btn--full" data-action="finish-onboarding">
            <span>${t("continueToMarket")}</span> ${icon("i-chev-r", 18)}
          </button>
          ${renderSupportStrip()}
        </main>
      </div>
    `;
  }

  function renderHome() {
    const scope = state.selectedCampus;
    const scopeName = scope === "all" ? t("allUniversitiesLong") : getUni(scope).short;
    const campusListings = activeListings()
      .filter((l) => scope === "all" || l.universityId === scope)
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, 8);
    const campusRequests = state.requests
      .filter((r) => scope === "all" || r.universityId === scope)
      .slice(0, 3);

    return `
      ${!state.user ? `
        <div class="guest-banner">
          <span>${t("guestNotice")}</span>
          <button class="btn btn--primary btn--sm" data-nav="auth">${t("signIn")}</button>
        </div>
      ` : ""}

      <section class="home-masthead">
        <div>
          <div class="masthead-kicker">${t("homeKicker")}</div>
          <h1 class="masthead-title">${t("homeHeadline")}</h1>
          <form class="hero-search-form" data-action="home-search" role="search">
            <div class="hero-search-wrap">
              ${icon("i-search", 18)}
              <input class="hero-search-input" type="search" name="q" value="${esc(state.filters.q)}" placeholder="${esc(t("searchPlaceholder"))}" aria-label="${esc(t("searchPlaceholder"))}" />
            </div>
            <button type="submit" class="btn btn--primary">${t("searchBtn")}</button>
          </form>
        </div>

        <div class="campus-ledger" aria-label="Marketplace overview">
          <div class="ledger-cell ledger-cell--ink">
            <span class="ledger-val">${activeListings().length}</span>
            <span class="ledger-label">${t("statListings")}</span>
          </div>
          <div class="ledger-cell">
            <span class="ledger-val">${state.requests.length}</span>
            <span class="ledger-label">${t("statRequests")}</span>
          </div>
          <div class="ledger-cell">
            <span class="ledger-val">5</span>
            <span class="ledger-label">${t("statCampuses")}</span>
          </div>
          <div class="ledger-cell">
            <span class="ledger-val">0%</span>
            <span class="ledger-label">${t("statFee")}</span>
          </div>
        </div>
      </section>

      <div class="campus-rail" role="group" aria-label="${esc(t("university"))}">
        <button class="campus-pill ${scope === "all" ? "is-active" : ""}" data-home-campus="all">
          <span>${t("allUniversities")}</span>
          <span class="campus-pill-count">${activeListings().length}</span>
        </button>
        ${UNIVERSITIES.map((u) => {
          const cnt = activeListings().filter((l) => l.universityId === u.id).length;
          return `
            <button class="campus-pill ${scope === u.id ? "is-active" : ""}" data-home-campus="${u.id}">
              <span>${u.short}</span>
              <span class="campus-pill-count">${cnt}</span>
            </button>
          `;
        }).join("")}
      </div>

      <section class="section-block">
        <div class="section-head">
          <div class="section-title-group">
            <span class="section-kicker">${t("categoriesKicker")}</span>
            <h2 class="section-title">${t("categories")}</h2>
          </div>
          <button class="link-btn" data-open-catalog-all="true">${t("seeAll")}</button>
        </div>
        ${renderCategoryMatrix({ includeAll: false, activeCat: null, uniScope: scope })}
      </section>

      <section class="section-block">
        <div class="section-head">
          <div class="section-title-group">
            <span class="section-kicker">${t("freshKicker")}</span>
            <h2 class="section-title">${t("freshAt")} ${esc(scopeName)}</h2>
          </div>
          <button class="link-btn" data-open-catalog-tab="listings">${t("seeAll")} (${activeListings().filter((l) => scope === "all" || l.universityId === scope).length})</button>
        </div>
        <div class="listings-grid listings-grid--4">
          ${campusListings.map(renderListingCard).join("")}
        </div>
      </section>

      <section class="section-block">
        <div class="section-head">
          <div class="section-title-group">
            <span class="section-kicker">${t("requestsKicker")}</span>
            <h2 class="section-title">${t("requestsAt")} ${esc(scopeName)}</h2>
          </div>
          <div style="display:flex;gap:10px;align-items:center">
            <button class="btn btn--sm" data-action="open-create-request">${icon("i-plus", 15)} ${t("postRequestBtn")}</button>
            <button class="link-btn" data-open-catalog-tab="requests">${t("seeAll")}</button>
          </div>
        </div>
        <div class="requests-grid requests-grid--3">
          ${campusRequests.map(renderRequestCard).join("")}
        </div>
      </section>
    `;
  }

  function renderFilterFieldsHtml(prefix = "desk") {
    const f = state.filters;
    return `
      <div class="field">
        <label class="field-label" for="${prefix}-q">${t("searchFilters")}</label>
        <input id="${prefix}-q" class="input" type="search" value="${esc(f.q)}" placeholder="${esc(t("searchPlaceholder"))}" data-filter="q" />
      </div>

      <div class="field">
        <span class="field-label">${t("dealType")}</span>
        <div class="segmented segmented--2x2" role="group" aria-label="${esc(t("dealType"))}">
          ${["all", "sell", "swap", "free"].map((dt) => {
            const lbl = dt === "all" ? t("all") : dt === "sell" ? t("dealSell") : dt === "swap" ? t("dealSwap") : t("dealFree");
            return `<button type="button" class="seg-btn ${f.dealType === dt ? "is-active" : ""}" data-filter-deal="${dt}">${lbl}</button>`;
          }).join("")}
        </div>
      </div>

      <div class="field">
        <label class="field-label" for="${prefix}-uni">${t("university")}</label>
        <select id="${prefix}-uni" class="select" data-filter="university">
          <option value="all" ${f.university === "all" ? "selected" : ""}>${t("allUniversitiesLong")}</option>
          ${UNIVERSITIES.map((u) => `<option value="${u.id}" ${f.university === u.id ? "selected" : ""}>${u.short} — ${esc(state.lang === "ru" ? u.ru : u.en)}</option>`).join("")}
        </select>
      </div>

      ${state.catalogTab === "listings" ? `
        <div class="field">
          <span class="field-label">${t("priceRange")}</span>
          <div class="price-pair">
            <input class="input" type="number" inputmode="numeric" min="0" placeholder="Min" value="${esc(f.minPrice)}" data-filter="minPrice" aria-label="Min price" />
            <input class="input" type="number" inputmode="numeric" min="0" placeholder="Max" value="${esc(f.maxPrice)}" data-filter="maxPrice" aria-label="Max price" />
          </div>
        </div>

        <div class="field">
          <label class="field-label" for="${prefix}-cond">${t("condition")}</label>
          <select id="${prefix}-cond" class="select" data-filter="condition">
            <option value="all">${t("anyCondition")}</option>
            ${CONDITIONS.map((c) => `<option value="${c.id}" ${f.condition === c.id ? "selected" : ""}>${esc(state.lang === "ru" ? c.ru : c.en)}</option>`).join("")}
          </select>
        </div>

        <div class="field">
          <label class="field-label" for="${prefix}-lang">${t("bookLanguage")}</label>
          <select id="${prefix}-lang" class="select" data-filter="language">
            <option value="all">${t("anyLanguage")}</option>
            ${BOOK_LANGS.map((b) => `<option value="${b.id}" ${f.language === b.id ? "selected" : ""}>${esc(state.lang === "ru" ? b.ru : b.en)}</option>`).join("")}
          </select>
        </div>
      ` : ""}
    `;
  }

  function renderActiveFilterChips() {
    const f = state.filters;
    const chips = [];
    if (f.q.trim()) chips.push({ key: "q", label: `"${f.q.trim()}"` });
    if (f.category !== "all") chips.push({ key: "category", label: catLabel(f.category) });
    if (f.dealType !== "all") chips.push({ key: "dealType", label: f.dealType === "sell" ? t("dealSell") : f.dealType === "swap" ? t("dealSwap") : t("dealFree") });
    if (f.condition !== "all") chips.push({ key: "condition", label: condLabel(f.condition) });
    if (f.language !== "all") chips.push({ key: "language", label: bookLangLabel(f.language) });
    if (f.minPrice !== "" || f.maxPrice !== "") chips.push({ key: "price", label: `${f.minPrice || "0"}–${f.maxPrice || "∞"} KGS` });
    if (!chips.length) return "";
    return `
      <div class="active-chips" role="region" aria-label="${esc(t("activeFiltersLabel"))}">
        ${chips.map((c) => `<button class="filter-chip" data-clear-chip="${c.key}">${esc(c.label)} ${icon("i-x", 13)}</button>`).join("")}
        <button class="link-btn" data-action="reset-filters">${t("reset")}</button>
      </div>
    `;
  }

  function renderCatalog() {
    const listings = getFilteredListings();
    const requests = getFilteredRequests();
    const f = state.filters;
    const badgeCount = countActiveFilterBadges();

    return `
      <div class="catalog-head">
        <h1 class="page-h1">${t("browseListings")}</h1>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <div class="segmented" role="tablist" aria-label="Marketplace mode">
            <button class="seg-btn ${state.catalogTab === "listings" ? "is-active" : ""}" data-catalog-tab="listings" role="tab" aria-selected="${state.catalogTab === "listings"}">
              ${t("tabListings")} (${listings.length})
            </button>
            <button class="seg-btn ${state.catalogTab === "requests" ? "is-active" : ""}" data-catalog-tab="requests" role="tab" aria-selected="${state.catalogTab === "requests"}">
              ${t("tabRequests")} (${requests.length})
            </button>
          </div>
          ${state.catalogTab === "listings" ? `
            <select class="select" style="width:auto;min-height:42px" data-filter="sort" aria-label="Sort">
              <option value="newest" ${f.sort === "newest" ? "selected" : ""}>${t("sortNewest")}</option>
              <option value="price_asc" ${f.sort === "price_asc" ? "selected" : ""}>${t("sortLow")}</option>
              <option value="price_desc" ${f.sort === "price_desc" ? "selected" : ""}>${t("sortHigh")}</option>
            </select>
          ` : `
            <button class="btn btn--emerald btn--sm" data-action="open-create-request">${icon("i-plus", 16)} ${t("postRequestBtn")}</button>
          `}
        </div>
      </div>

      ${renderCategoryMatrix({ includeAll: true, activeCat: f.category, uniScope: f.university })}

      <div class="campus-rail" role="group" aria-label="${esc(t("university"))}">
        <button class="campus-pill ${f.university === "all" ? "is-active" : ""}" data-filter-uni="all">${t("allUniversities")}</button>
        ${UNIVERSITIES.map((u) => `
          <button class="campus-pill ${f.university === u.id ? "is-active" : ""}" data-filter-uni="${u.id}">${u.short}</button>
        `).join("")}
      </div>

      <div class="catalog-worktop">
        <aside class="filter-panel" aria-label="${esc(t("filters"))}">
          <div class="filter-panel-head">
            <h2 class="filter-panel-title">${t("filters")}</h2>
            <button class="link-btn" data-action="reset-filters">${t("reset")}</button>
          </div>
          ${renderFilterFieldsHtml("desk")}
        </aside>

        <div>
          <div class="mobile-filter-bar">
            <button class="btn btn--sm" data-action="open-mobile-filters">
              ${icon("i-sliders", 16)} <span>${t("filters")}${badgeCount ? ` (${badgeCount})` : ""}</span>
            </button>
            <span class="mono" style="font-size:0.78rem;color:var(--ink-muted)">
              ${state.catalogTab === "listings" ? listings.length : requests.length} ${t("itemsCount")}
            </span>
          </div>

          ${renderActiveFilterChips()}

          ${state.catalogTab === "listings" ? (
            listings.length
              ? `<div class="listings-grid">${listings.map(renderListingCard).join("")}</div>`
              : `<div class="empty-box"><h3>${t("noResults")}</h3><button class="btn btn--primary" data-action="reset-filters">${t("clearAndShowAll")}</button></div>`
          ) : (
            requests.length
              ? `<div class="requests-grid">${requests.map(renderRequestCard).join("")}</div>`
              : `<div class="empty-box"><h3>${t("noResults")}</h3><button class="btn btn--primary" data-action="reset-filters">${t("clearAndShowAll")}</button></div>`
          )}
        </div>
      </div>
    `;
  }

  function renderDetail() {
    const item = state.listings.find((l) => l.id === state.activeListingId) || state.listings[0];
    const seller = state.sellers[item.sellerId] || state.sellers.u2;
    const uni = getUni(item.universityId);
    const saved = state.favorites.includes(item.id);
    const isMine = state.user && item.sellerId === state.user.id;
    const gallery = [item.photo, ...SAMPLE_PHOTOS.filter((p) => p.src !== item.photo).slice(0, 2).map((p) => p.src)];
    const activeSrc = gallery[state.detailPhotoIdx % gallery.length];

    return `
      <div class="detail-topbar">
        <button class="btn btn--sm" data-action="go-back">${icon("i-back", 16)} <span>${t("back")}</span></button>
        <div style="display:flex;gap:8px;align-items:center">
          <span class="mono" style="font-size:0.76rem;color:var(--ink-muted)">${esc(uni.short)} · #CM-${esc(item.id.toUpperCase())}</span>
          <button class="btn btn--sm ${saved ? "btn--danger" : ""}" data-toggle-fav="${item.id}" aria-pressed="${saved}">
            ${icon(saved ? "i-heart-fill" : "i-heart", 16)} <span>${saved ? t("savedFav") : t("saveFav")}</span>
          </button>
        </div>
      </div>

      <div class="detail-grid">
        <div>
          <div class="gallery-stage">
            <img src="${esc(activeSrc)}" alt="${esc(item.title)}" />
            <button class="gallery-nav gallery-nav--prev" data-gallery-step="-1" aria-label="Previous photo">${icon("i-back", 18)}</button>
            <button class="gallery-nav gallery-nav--next" data-gallery-step="1" aria-label="Next photo">${icon("i-chev-r", 18)}</button>
          </div>
          <div class="gallery-thumbs">
            ${gallery.map((src, idx) => `
              <button class="thumb-btn ${idx === (state.detailPhotoIdx % gallery.length) ? "is-active" : ""}" data-gallery-idx="${idx}" aria-label="Photo ${idx + 1}">
                <img src="${esc(src)}" alt="" />
              </button>
            `).join("")}
          </div>

          <section class="section-block">
            <div class="section-head">
              <h2 class="section-title">${t("description")}</h2>
            </div>
            <p style="margin:0;font-size:0.98rem;line-height:1.65;color:var(--ink-2);max-width:68ch">${esc(item.description)}</p>
          </section>
        </div>

        <aside class="decision-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
            ${dealTagHtml(item.dealType)}
            ${item.status === "sold" ? `<span class="tag tag--sold">${t("sold")}</span>` : `<span class="mono" style="font-size:0.74rem;color:var(--signal-emerald-text)">● ${t("active")}</span>`}
          </div>

          <div class="detail-price">${esc(fmtPrice(item))}</div>
          <h1 class="detail-title">${esc(item.title)}</h1>

          <div class="spec-table">
            <div class="spec-row"><span class="spec-key">${t("university")}</span><span class="spec-val">${esc(uni.short)} · ${esc(uniLabel(item.universityId))}</span></div>
            <div class="spec-row"><span class="spec-key">${t("category")}</span><span class="spec-val">${esc(catLabel(item.category))}</span></div>
            <div class="spec-row"><span class="spec-key">${t("condition")}</span><span class="spec-val">${esc(condLabel(item.condition))}</span></div>
            ${item.language ? `<div class="spec-row"><span class="spec-key">${t("bookLanguage")}</span><span class="spec-val">${esc(bookLangLabel(item.language))}</span></div>` : ""}
            <div class="spec-row"><span class="spec-key">${t("pickupSpot")}</span><span class="spec-val">${esc(item.pickupSpot)}</span></div>
          </div>

          <div class="seller-card">
            <div class="seller-left">
              <span class="seller-avatar">${esc(seller.initials)}</span>
              <div>
                <div style="font-weight:600;color:var(--ink)">${esc(seller.name)}</div>
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:2px">
                  ${seller.isVerified ? `<span class="tag tag--verified">${icon("i-shield", 12)} ${t("verifiedStudent")}</span>` : `<span class="mono" style="font-size:0.74rem;color:var(--ink-muted)">${esc(getUni(seller.universityId).short)}</span>`}
                </div>
              </div>
            </div>
            <div class="seller-rating">
              ${icon("i-star", 15)} <span>${seller.rating.toFixed(1)}</span>
              <span style="color:var(--ink-muted);font-weight:400">(${seller.reviews})</span>
            </div>
          </div>

          ${isMine ? `
            <div style="display:grid;gap:8px">
              <button class="btn btn--primary btn--full" data-edit-listing="${item.id}">${icon("i-edit", 16)} ${t("editListing")}</button>
              ${item.status === "active" ? `<button class="btn btn--full" data-open-sold="${item.id}">${icon("i-check", 16)} ${t("markSold")}</button>` : ""}
            </div>
          ` : `
            <button class="btn btn--emerald btn--full" data-message-seller="${item.id}">
              ${icon("i-chat", 18)} <span>${t("messageSeller")}</span>
            </button>
          `}
        </aside>
      </div>
    `;
  }

  function renderCreate() {
    const f = state.form;
    const isEdit = Boolean(state.editingListingId);
    const isReq = f.mode === "request" && !isEdit;

    return `
      <div class="create-wrap">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
          <h1 class="page-h1">${isEdit ? t("editListingTitle") : t("createListing")}</h1>
          <button class="btn btn--sm" data-action="go-back">${icon("i-x", 16)} ${t("cancel")}</button>
        </div>

        ${!isEdit ? `
          <div class="segmented segmented--full" role="tablist">
            <button class="seg-btn ${f.mode === "listing" ? "is-active" : ""}" data-form-mode="listing" role="tab" aria-selected="${f.mode === "listing"}">${t("postModeListing")}</button>
            <button class="seg-btn ${f.mode === "request" ? "is-active" : ""}" data-form-mode="request" role="tab" aria-selected="${f.mode === "request"}">${t("postModeRequest")}</button>
          </div>
        ` : ""}

        <form data-action="submit-create" novalidate style="display:flex;flex-direction:column;gap:18px">
          ${!isReq ? `
            <div class="field">
              <span class="field-label">${t("photos")}</span>
              <div class="photo-picker-grid">
                ${SAMPLE_PHOTOS.map((p) => `
                  <button type="button" class="photo-pick-tile ${f.photo === p.src ? "is-selected" : ""}" data-pick-photo="${p.src}" aria-label="${esc(state.lang === "ru" ? p.labelRu : p.labelEn)}">
                    <img src="${esc(p.src)}" alt="" />
                  </button>
                `).join("")}
                <label class="photo-upload-label">
                  ${icon("i-camera", 18)}
                  <span>${t("uploadPhoto")}</span>
                  <input type="file" accept="image/*" style="display:none" data-action="upload-photo" />
                </label>
              </div>
            </div>
          ` : ""}

          <div class="field">
            <span class="field-label">${t("dealType")}</span>
            <div class="segmented segmented--full">
              ${(isReq ? ["sell", "swap"] : ["sell", "swap", "free"]).map((dt) => {
                const lbl = dt === "sell" ? t("dealSell") : dt === "swap" ? t("dealSwap") : t("dealFree");
                return `<button type="button" class="seg-btn ${f.dealType === dt ? "is-active" : ""}" data-form-deal="${dt}">${lbl}</button>`;
              }).join("")}
            </div>
          </div>

          <div class="field">
            <label class="field-label" for="f-title">${t("title")} *</label>
            <input id="f-title" class="input" type="text" value="${esc(f.title)}" placeholder="${esc(isReq ? t("requestTitlePlaceholder") : t("titlePlaceholder"))}" data-form-field="title" />
            ${f.errors.title ? `<div class="field-error" role="alert">${esc(f.errors.title)}</div>` : ""}
          </div>

          <div class="form-grid-2">
            <div class="field">
              <label class="field-label" for="f-cat">${t("category")}</label>
              <select id="f-cat" class="select" data-form-field="category">
                ${CATEGORIES.map((c) => `<option value="${c.id}" ${f.category === c.id ? "selected" : ""}>${esc(state.lang === "ru" ? c.ru : c.en)}</option>`).join("")}
              </select>
            </div>

            ${(f.dealType === "sell" || isReq) ? `
              <div class="field">
                <label class="field-label" for="f-price">${isReq ? t("budgetLabel") : `${t("priceKgs")} *`}</label>
                <input id="f-price" class="input" type="number" inputmode="numeric" min="0" value="${esc(f.price)}" placeholder="${esc(isReq ? t("budgetPlaceholder") : t("pricePlaceholder"))}" data-form-field="price" />
                ${f.errors.price ? `<div class="field-error" role="alert">${esc(f.errors.price)}</div>` : ""}
              </div>
            ` : `
              <div class="field">
                <label class="field-label" for="f-uni-alt">${t("university")}</label>
                <select id="f-uni-alt" class="select" data-form-field="universityId">
                  ${UNIVERSITIES.map((u) => `<option value="${u.id}" ${f.universityId === u.id ? "selected" : ""}>${u.short} — ${esc(state.lang === "ru" ? u.ru : u.en)}</option>`).join("")}
                </select>
              </div>
            `}
          </div>

          <div class="form-grid-2">
            ${!isReq ? `
              <div class="field">
                <label class="field-label" for="f-cond">${t("condition")}</label>
                <select id="f-cond" class="select" data-form-field="condition">
                  ${CONDITIONS.map((c) => `<option value="${c.id}" ${f.condition === c.id ? "selected" : ""}>${esc(state.lang === "ru" ? c.ru : c.en)}</option>`).join("")}
                </select>
              </div>
            ` : ""}

            ${(f.dealType === "sell" || isReq) ? `
              <div class="field">
                <label class="field-label" for="f-uni">${t("university")}</label>
                <select id="f-uni" class="select" data-form-field="universityId">
                  ${UNIVERSITIES.map((u) => `<option value="${u.id}" ${f.universityId === u.id ? "selected" : ""}>${u.short} — ${esc(state.lang === "ru" ? u.ru : u.en)}</option>`).join("")}
                </select>
              </div>
            ` : ""}
          </div>

          <div class="field">
            <label class="field-label" for="f-pickup">${t("pickupSpot")}</label>
            <input id="f-pickup" class="input" type="text" value="${esc(f.pickupSpot)}" placeholder="${esc(t("pickupPlaceholder"))}" data-form-field="pickupSpot" />
          </div>

          <div class="field">
            <label class="field-label" for="f-desc">${t("description")}</label>
            <textarea id="f-desc" class="textarea" placeholder="${esc(isReq ? t("requestDescPlaceholder") : t("descPlaceholder"))}" data-form-field="description">${esc(f.description)}</textarea>
          </div>

          <button type="submit" class="btn btn--emerald btn--full">
            ${icon("i-check", 18)} <span>${isEdit ? t("saveChanges") : isReq ? t("publishRequest") : t("postListing")}</span>
          </button>
        </form>
      </div>
    `;
  }

  function renderChats() {
    const threads = state.chats.filter((c) => state.chatFilter === "all" || c.role === state.chatFilter);
    const active = state.chats.find((c) => c.id === state.activeChatId) || threads[0] || null;
    const peer = active ? (state.sellers[active.peerId] || state.sellers.u2) : null;
    const listing = active && active.listingId ? state.listings.find((l) => l.id === active.listingId) : null;
    const req = active && active.requestId ? state.requests.find((r) => r.id === active.requestId) : null;
    const quickReplies = COPY[state.lang].quickReplies;

    return `
      <div class="catalog-head">
        <h1 class="page-h1">${t("chats")}</h1>
      </div>

      <div class="chats-shell ${state.mobileChatOpen ? "mobile-thread-open" : ""}">
        <aside class="chats-sidebar">
          <div class="chats-sidebar-head">
            <div class="segmented segmented--full">
              ${["all", "buying", "selling"].map((k) => {
                const lbl = k === "all" ? t("allThreads") : k === "buying" ? t("buying") : t("selling");
                return `<button class="seg-btn ${state.chatFilter === k ? "is-active" : ""}" data-chat-filter="${k}">${lbl}</button>`;
              }).join("")}
            </div>
          </div>
          <div class="thread-list">
            ${threads.length ? threads.map((c) => {
              const p = state.sellers[c.peerId] || state.sellers.u2;
              const l = c.listingId ? state.listings.find((x) => x.id === c.listingId) : null;
              const last = c.messages[c.messages.length - 1];
              const isAct = active && active.id === c.id;
              return `
                <button class="thread-item ${isAct ? "is-active" : ""}" data-open-chat="${c.id}">
                  ${l ? `<img class="thread-thumb" src="${esc(l.photo)}" alt="" />` : `<span class="thread-thumb">${icon("i-megaphone", 20)}</span>`}
                  <span class="thread-main">
                    <div class="thread-top">
                      <span class="thread-peer">${esc(p.name)}</span>
                      <span class="mono" style="font-size:0.7rem;color:var(--ink-muted)">${esc(last ? last.time : "")}</span>
                    </div>
                    <div class="thread-preview">${esc(last ? last.text : "")}</div>
                  </span>
                  ${c.unread ? `<span class="nav-badge">${c.unread}</span>` : ""}
                </button>
              `;
            }).join("") : `<div style="padding:24px;color:var(--ink-muted);font-size:0.9rem">${t("noChats")}</div>`}
          </div>
        </aside>

        <section class="chat-pane" aria-label="Conversation">
          ${active && peer ? `
            <div class="chat-header">
              <div style="display:flex;align-items:center;gap:10px">
                <button class="icon-btn mobile-only" data-action="close-mobile-chat" aria-label="${esc(t("back"))}">${icon("i-back", 18)}</button>
                <span class="seller-avatar" style="width:38px;height:38px;font-size:0.78rem">${esc(peer.initials)}</span>
                <div>
                  <div style="font-weight:600;color:var(--ink)">${esc(peer.name)}</div>
                  <div class="mono" style="font-size:0.72rem;color:var(--signal-emerald-text)">● ${t("online")} · ${esc(getUni(peer.universityId).short)}</div>
                </div>
              </div>
              ${listing && state.user && listing.sellerId === state.user.id && listing.status === "active"
                ? `<button class="btn btn--sm" data-open-sold="${listing.id}">${icon("i-check", 15)} ${t("markSold")}</button>`
                : ""}
            </div>

            ${listing ? `
              <div class="chat-pinned">
                <div class="chat-pinned-left">
                  <img src="${esc(listing.photo)}" alt="" style="width:42px;height:42px;border-radius:8px;object-fit:cover;border:1px solid var(--rule)" />
                  <div>
                    <div style="font-weight:600;font-size:0.88rem;color:var(--ink)">${esc(listing.title)}</div>
                    <div class="mono" style="font-size:0.76rem;color:var(--signal-emerald-text)">${esc(fmtPrice(listing))} · ${esc(getUni(listing.universityId).short)}</div>
                  </div>
                </div>
                <button class="btn btn--sm" data-open-listing="${listing.id}">${t("viewItem")} ${icon("i-arrow-up-right", 14)}</button>
              </div>
            ` : req ? `
              <div class="chat-pinned">
                <div class="chat-pinned-left">
                  <span class="tag tag--wanted">${t("lookingFor")}</span>
                  <div>
                    <div style="font-weight:600;font-size:0.88rem;color:var(--ink)">${esc(req.title)}</div>
                    <div class="mono" style="font-size:0.76rem;color:var(--ink-muted)">${req.budget ? `${t("budgetUpTo")} ${fmtNum(req.budget)} KGS` : t("swapOpen")}</div>
                  </div>
                </div>
              </div>
            ` : ""}

            <div class="chat-messages" id="chat-scroll">
              ${active.messages.map((m) => `
                <div class="msg ${m.from === "me" ? "msg--me" : "msg--peer"}">
                  <div>${esc(m.text)}</div>
                  <span class="msg-time">${esc(m.time)}</span>
                </div>
              `).join("")}
            </div>

            <div class="chat-quick-replies">
              ${quickReplies.map((qr) => `<button type="button" class="quick-reply-btn" data-quick-reply="${esc(qr)}">${esc(qr)}</button>`).join("")}
            </div>

            <form class="chat-composer" data-action="send-chat">
              <textarea id="chat-input" rows="1" placeholder="${esc(t("typeMessage"))}" aria-label="${esc(t("typeMessage"))}"></textarea>
              <button type="submit" class="btn btn--primary" aria-label="${esc(t("send"))}">
                ${icon("i-send", 16)} <span class="desktop-only">${t("send")}</span>
              </button>
            </form>
          ` : `<div class="empty-box" style="margin:24px"><p>${t("noChats")}</p></div>`}
        </section>
      </div>
    `;
  }

  function renderFavorites() {
    const items = state.listings.filter((l) => state.favorites.includes(l.id));
    return `
      <div class="catalog-head">
        <div>
          <h1 class="page-h1">${t("favorites")}</h1>
          <div class="mono" style="font-size:0.78rem;color:var(--ink-muted);margin-top:4px">${items.length} ${t("savedCount")}</div>
        </div>
        <button class="btn btn--sm" data-nav="catalog">${t("goCatalog")}</button>
      </div>
      ${items.length
        ? `<div class="listings-grid">${items.map(renderListingCard).join("")}</div>`
        : `<div class="empty-box"><h3>${t("emptyFavTitle")}</h3><p>${t("emptyFavSub")}</p><button class="btn btn--primary" data-nav="catalog">${t("goCatalog")}</button></div>`
      }
    `;
  }

  function renderProfile() {
    const u = state.user || { id: "guest", name: "Guest Student", initials: "GS", universityId: state.selectedCampus === "all" ? "aiu" : state.selectedCampus, isVerified: false, email: "" };
    const myItems = state.listings.filter((l) => l.sellerId === u.id);
    const activeCnt = myItems.filter((l) => l.status === "active").length;
    const soldCnt = myItems.filter((l) => l.status === "sold").length;

    return `
      <div class="profile-grid">
        <section class="panel-card">
          <div style="display:flex;align-items:center;gap:14px">
            <span class="seller-avatar" style="width:58px;height:58px;font-size:1.05rem">${esc(u.initials)}</span>
            <div>
              <h1 style="margin:0;font-family:var(--font-display);font-size:1.12rem;color:var(--ink)">${esc(u.name)}</h1>
              <div class="mono" style="font-size:0.78rem;color:var(--ink-muted);margin-top:3px">${esc(getUni(u.universityId).short)} · ${esc(uniLabel(u.universityId))}</div>
              ${u.isVerified ? `<div style="margin-top:6px"><span class="tag tag--verified">${icon("i-shield", 12)} ${t("verifiedStudent")}</span></div>` : ""}
            </div>
          </div>

          <div class="profile-stats">
            <div class="stat-box"><div class="stat-num">${activeCnt}</div><div class="stat-lbl">${t("listingsStat")}</div></div>
            <div class="stat-box"><div class="stat-num">${state.favorites.length}</div><div class="stat-lbl">${t("favoritesStat")}</div></div>
            <div class="stat-box"><div class="stat-num">${soldCnt}</div><div class="stat-lbl">${t("soldStat")}</div></div>
          </div>

          ${state.user
            ? `<button class="btn btn--danger btn--full" data-action="sign-out">${t("signOut")}</button>`
            : `<button class="btn btn--primary btn--full" data-nav="auth">${t("signIn")}</button>`
          }
        </section>

        <section class="panel-card">
          <div class="menu-list">
            <button class="menu-row" data-nav="my_listings"><span class="menu-row-left">${icon("i-box", 18)} <span>${t("myListings")}</span></span>${icon("i-chev-r", 18)}</button>
            <button class="menu-row" data-nav="favorites"><span class="menu-row-left">${icon("i-heart", 18)} <span>${t("myFavorites")} (${state.favorites.length})</span></span>${icon("i-chev-r", 18)}</button>
            <button class="menu-row" data-nav="settings"><span class="menu-row-left">${icon("i-settings", 18)} <span>${t("settings")}</span></span>${icon("i-chev-r", 18)}</button>
            <button class="menu-row" data-nav="help"><span class="menu-row-left">${icon("i-help", 18)} <span>${t("helpSupport")}</span></span>${icon("i-chev-r", 18)}</button>
          </div>
          ${!state.reviewPending.submitted ? `
            <div style="padding:14px;border-radius:12px;border:1px solid var(--signal-emerald);background:var(--signal-emerald-soft);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
              <div>
                <div style="font-weight:600;color:var(--signal-emerald-soft-ink)">${t("reviewTitle")}</div>
                <div style="font-size:0.84rem;color:var(--signal-emerald-soft-ink)">${esc(state.reviewPending.listingTitle)} · ${esc(state.reviewPending.sellerName)}</div>
              </div>
              <button class="btn btn--emerald btn--sm" data-action="open-review">${icon("i-star", 15)} ${t("submitReview")}</button>
            </div>
          ` : ""}
        </section>
      </div>
    `;
  }

  function renderMyListings() {
    const uid = state.user ? state.user.id : "u1";
    const items = state.listings.filter((l) => l.sellerId === uid && l.status === state.myListingsTab);
    return `
      <div class="catalog-head">
        <div style="display:flex;align-items:center;gap:10px">
          <button class="btn btn--sm" data-nav="profile">${icon("i-back", 16)} ${t("back")}</button>
          <h1 class="page-h1">${t("myListings")}</h1>
        </div>
        <button class="btn btn--emerald btn--sm" data-action="open-create">${icon("i-plus", 16)} ${t("newItem")}</button>
      </div>
      <div class="segmented" style="margin-bottom:20px">
        ${["active", "sold", "archived"].map((st) => `
          <button class="seg-btn ${state.myListingsTab === st ? "is-active" : ""}" data-my-tab="${st}">${t(st)}</button>
        `).join("")}
      </div>
      ${items.length
        ? `<div class="listings-grid">${items.map((item) => `
            <div style="display:flex;flex-direction:column;gap:8px">
              ${renderListingCard(item)}
              <div style="display:flex;gap:8px">
                <button class="btn btn--sm btn--full" data-edit-listing="${item.id}">${t("edit")}</button>
                ${item.status === "active" ? `<button class="btn btn--primary btn--sm btn--full" data-open-sold="${item.id}">${t("markSold")}</button>` : ""}
              </div>
            </div>
          `).join("")}</div>`
        : `<div class="empty-box"><p>${t("noResults")}</p></div>`
      }
    `;
  }

  function renderSettings() {
    const verified = state.user && state.user.isVerified;
    return `
      <div class="create-wrap">
        <div style="display:flex;align-items:center;gap:10px">
          <button class="btn btn--sm" data-nav="profile">${icon("i-back", 16)} ${t("back")}</button>
          <h1 class="page-h1">${t("settingsTitle")}</h1>
        </div>

        <div class="field">
          <span class="field-label">${t("interfaceLang")}</span>
          <div class="segmented" style="max-width:260px">
            <button class="seg-btn ${state.lang === "en" ? "is-active" : ""}" data-lang="en">English</button>
            <button class="seg-btn ${state.lang === "ru" ? "is-active" : ""}" data-lang="ru">Русский</button>
          </div>
        </div>

        <div class="panel-card" style="border-top-width:1px">
          <h2 style="margin:0;font-size:1rem;color:var(--ink)">${t("verifyEmailTitle")}</h2>
          ${verified ? `
            <div class="domain-feedback domain-feedback--edu">${icon("i-shield", 16)} ${t("alreadyVerified")}</div>
          ` : `
            <p class="field-hint" style="margin:0">${t("verifyEmailSub")}</p>
            <form data-action="verify-settings-email" style="display:flex;gap:8px;flex-wrap:wrap">
              <input class="input" style="flex:1;min-width:220px" type="email" inputmode="email" value="${esc(state.settingsVerifyInput)}" placeholder="name@alatoo.edu.kg" data-input="settings-email" />
              <button type="submit" class="btn btn--emerald">${t("verifyBtn")}</button>
            </form>
            ${state.settingsNotice ? `<div class="field-hint" style="color:var(--signal-emerald-text);font-weight:600">${esc(state.settingsNotice)}</div>` : ""}
          `}
        </div>
      </div>
    `;
  }

  function renderHelp() {
    return `
      <div class="create-wrap">
        <div style="display:flex;align-items:center;gap:10px">
          <button class="btn btn--sm" data-nav="profile">${icon("i-back", 16)} ${t("back")}</button>
          <h1 class="page-h1">${t("helpTitle")}</h1>
        </div>

        <div class="panel-card" style="border-top-width:1px">
          <h2 style="margin:0;font-size:1rem;color:var(--ink)">${t("supportContactTitle")}</h2>
          <p class="field-hint" style="margin:0">${t("supportContactSub")}</p>
          <div class="support-links">
            <a class="btn btn--primary btn--sm" href="${SUPPORT_TEL_HREF}">
              ${icon("i-phone", 16)} <span>${SUPPORT_PHONE_DISPLAY}</span>
            </a>
            <a class="btn btn--emerald btn--sm" href="${SUPPORT_WA_HREF}" target="_blank" rel="noopener noreferrer">
              ${icon("i-whatsapp", 17)} <span>${t("supportWhatsApp")}</span>
            </a>
          </div>
        </div>

        <div class="panel-card" style="border-top-width:1px">
          <h2 style="margin:0;font-size:1rem;color:var(--ink)">${t("safetyTitle")}</h2>
          <ul style="margin:0;padding-left:20px;display:grid;gap:8px;color:var(--ink-2)">
            <li>${t("safety1")}</li>
            <li>${t("safety2")}</li>
            <li>${t("safety3")}</li>
          </ul>
        </div>

        <form data-action="submit-support" style="display:flex;flex-direction:column;gap:12px">
          <label class="field-label" for="help-msg">${t("reportTitle")}</label>
          <textarea id="help-msg" class="textarea" placeholder="${esc(t("reportPlaceholder"))}"></textarea>
          <button type="submit" class="btn btn--primary" style="align-self:flex-start">${t("reportSubmit")}</button>
          ${state.supportNotice ? `<div class="domain-feedback domain-feedback--edu">${esc(state.supportNotice)}</div>` : ""}
        </form>
      </div>
    `;
  }

  /* -------------------- MODALS & MOBILE FILTER DRAWER -------------------- */
  function renderModals() {
    if (state.mobileFiltersOpen) {
      return `
        <div class="modal-backdrop" data-close-modal="true" role="dialog" aria-modal="true" aria-label="${esc(t("filters"))}">
          <div class="modal-card" onclick="event.stopPropagation()">
            <div class="modal-head">
              <h2 class="modal-title">${t("filters")}</h2>
              <button class="icon-btn" data-close-modal="true" aria-label="${esc(t("cancel"))}">${icon("i-x", 18)}</button>
            </div>
            ${renderFilterFieldsHtml("mob")}
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;padding-top:8px">
              <button class="btn" data-action="reset-filters">${t("reset")}</button>
              <button class="btn btn--primary" data-close-modal="true">${t("applyFilters")}</button>
            </div>
          </div>
        </div>
      `;
    }

    if (state.markingSoldId) {
      return `
        <div class="modal-backdrop" data-close-modal="true" role="dialog" aria-modal="true" aria-label="${esc(t("markSoldTitle"))}">
          <div class="modal-card" onclick="event.stopPropagation()">
            <div class="modal-head">
              <h2 class="modal-title">${t("markSoldTitle")}</h2>
              <button class="icon-btn" data-close-modal="true" aria-label="${esc(t("cancel"))}">${icon("i-x", 18)}</button>
            </div>
            <p style="margin:0;font-size:0.9rem;color:var(--ink-muted)">${t("selectBuyer")}</p>
            <div class="uni-list">
              ${[
                { id: "u3", label: "Timur K. (AIU)" },
                { id: "u2", label: "Aizhan S. (AIU)" },
                { id: "outside", label: t("soldOutside") },
              ].map((b) => `
                <button class="uni-row ${state.selectedBuyerForSold === b.id ? "is-selected" : ""}" data-pick-buyer="${b.id}">
                  <span>${esc(b.label)}</span>
                  ${state.selectedBuyerForSold === b.id ? icon("i-check", 16) : ""}
                </button>
              `).join("")}
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
              <button class="btn" data-close-modal="true">${t("cancel")}</button>
              <button class="btn btn--emerald" data-action="confirm-sold">${t("confirmSold")}</button>
            </div>
          </div>
        </div>
      `;
    }

    if (state.reviewModalOpen) {
      const rp = state.reviewPending;
      return `
        <div class="modal-backdrop" data-close-modal="true" role="dialog" aria-modal="true" aria-label="${esc(t("reviewTitle"))}">
          <div class="modal-card" onclick="event.stopPropagation()">
            <div class="modal-head">
              <h2 class="modal-title">${t("reviewTitle")}</h2>
              <button class="icon-btn" data-close-modal="true" aria-label="${esc(t("cancel"))}">${icon("i-x", 18)}</button>
            </div>
            <p style="margin:0;font-size:0.92rem;color:var(--ink-2)">${t("reviewAsk")} <strong>${esc(rp.sellerName)}</strong>?</p>
            <div class="star-row" role="radiogroup" aria-label="Rating">
              ${[1, 2, 3, 4, 5].map((n) => `
                <button type="button" class="star-btn ${n <= rp.rating ? "is-lit" : ""}" data-rate="${n}" aria-label="${n} stars" aria-pressed="${n === rp.rating}">
                  ${icon("i-star", 22)}
                </button>
              `).join("")}
            </div>
            <textarea class="textarea" placeholder="${esc(t("reviewCommentPlaceholder"))}" data-input="review-comment">${esc(rp.comment)}</textarea>
            <button class="btn btn--emerald btn--full" data-action="submit-review">${t("submitReview")}</button>
          </div>
        </div>
      `;
    }

    return "";
  }

  /* -------------------- MAIN RENDER -------------------- */
  function render() {
    document.documentElement.lang = state.lang;
    const root = document.getElementById("app");
    if (!root) return;

    if (state.route === "auth") {
      root.innerHTML = renderAuth();
      return;
    }
    if (state.route === "onboarding") {
      root.innerHTML = renderOnboarding();
      return;
    }

    const bodyMap = {
      home: renderHome,
      catalog: renderCatalog,
      detail: renderDetail,
      create: renderCreate,
      chats: renderChats,
      favorites: renderFavorites,
      profile: renderProfile,
      my_listings: renderMyListings,
      settings: renderSettings,
      help: renderHelp,
    };
    const screenHtml = (bodyMap[state.route] || renderHome)();

    root.innerHTML = `
      ${renderTopbar()}
      <main id="main-content" class="main-content">
        <div class="container">${screenHtml}</div>
      </main>
      ${renderBottomBar()}
      ${renderModals()}
    `;

    const sc = document.getElementById("chat-scroll");
    if (sc) sc.scrollTop = sc.scrollHeight;
  }

  /* -------------------- EVENT DELEGATION -------------------- */
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-nav],[data-lang],[data-action],[data-fill-email],[data-pick-uni],[data-home-campus],[data-cat],[data-open-catalog-all],[data-open-catalog-tab],[data-catalog-tab],[data-filter-uni],[data-filter-deal],[data-clear-chip],[data-open-listing],[data-toggle-fav],[data-respond-request],[data-gallery-step],[data-gallery-idx],[data-message-seller],[data-edit-listing],[data-open-sold],[data-form-mode],[data-form-deal],[data-pick-photo],[data-chat-filter],[data-open-chat],[data-quick-reply],[data-my-tab],[data-close-modal],[data-pick-buyer],[data-rate]");
    if (!el) return;

    if (el.dataset.lang) {
      state.lang = el.dataset.lang;
      render();
      return;
    }
    if (el.dataset.nav) {
      navigate(el.dataset.nav);
      return;
    }
    if (el.dataset.fillEmail) {
      state.authEmailInput = el.dataset.fillEmail;
      state.authError = "";
      render();
      return;
    }
    if (el.dataset.pickUni) {
      state.onboardingSelectedUni = el.dataset.pickUni;
      render();
      return;
    }
    if (el.dataset.homeCampus) {
      state.selectedCampus = el.dataset.homeCampus;
      state.filters.university = el.dataset.homeCampus;
      render();
      return;
    }
    if (el.dataset.cat) {
      state.filters.category = el.dataset.cat;
      if (state.route === "home") {
        state.filters.university = state.selectedCampus;
        state.catalogTab = "listings";
        navigate("catalog");
      } else {
        render();
      }
      return;
    }
    if (el.dataset.openCatalogAll) {
      state.filters.category = "all";
      state.filters.university = state.selectedCampus;
      state.catalogTab = "listings";
      navigate("catalog");
      return;
    }
    if (el.dataset.openCatalogTab) {
      state.filters.university = state.selectedCampus;
      state.catalogTab = el.dataset.openCatalogTab;
      navigate("catalog");
      return;
    }
    if (el.dataset.catalogTab) {
      state.catalogTab = el.dataset.catalogTab;
      render();
      return;
    }
    if (el.dataset.filterUni) {
      state.filters.university = el.dataset.filterUni;
      state.selectedCampus = el.dataset.filterUni;
      render();
      return;
    }
    if (el.dataset.filterDeal) {
      state.filters.dealType = el.dataset.filterDeal;
      render();
      return;
    }
    if (el.dataset.clearChip) {
      const k = el.dataset.clearChip;
      if (k === "price") { state.filters.minPrice = ""; state.filters.maxPrice = ""; }
      else if (k === "q") state.filters.q = "";
      else state.filters[k] = "all";
      render();
      return;
    }
    if (el.dataset.openListing) {
      state.activeListingId = el.dataset.openListing;
      state.detailPhotoIdx = 0;
      navigate("detail");
      return;
    }
    if (el.dataset.toggleFav) {
      const id = el.dataset.toggleFav;
      const idx = state.favorites.indexOf(id);
      if (idx >= 0) {
        state.favorites.splice(idx, 1);
        showToast(t("unsaveUndo"));
      } else {
        state.favorites.push(id);
        showToast(t("savedToast"));
      }
      render();
      return;
    }
    if (el.dataset.respondRequest) {
      if (!ensureSignedIn()) return;
      const req = state.requests.find((r) => r.id === el.dataset.respondRequest);
      if (!req) return;
      let thread = state.chats.find((c) => c.requestId === req.id);
      if (!thread) {
        thread = {
          id: "c_" + Date.now(),
          listingId: null,
          requestId: req.id,
          peerId: req.authorId,
          role: "selling",
          unread: 0,
          messages: [{ from: "me", text: `${state.lang === "ru" ? "Привет! У меня есть то, что вы ищете:" : "Hi! I can help with your request:"} ${req.title}`, time: "Now" }],
        };
        state.chats.unshift(thread);
      }
      state.activeChatId = thread.id;
      state.mobileChatOpen = true;
      navigate("chats");
      return;
    }
    if (el.dataset.galleryStep) {
      state.detailPhotoIdx = (state.detailPhotoIdx + Number(el.dataset.galleryStep) + 3) % 3;
      render();
      return;
    }
    if (el.dataset.galleryIdx !== undefined) {
      state.detailPhotoIdx = Number(el.dataset.galleryIdx);
      render();
      return;
    }
    if (el.dataset.messageSeller) {
      if (!ensureSignedIn()) return;
      const item = state.listings.find((l) => l.id === el.dataset.messageSeller);
      if (!item) return;
      let thread = state.chats.find((c) => c.listingId === item.id);
      if (!thread) {
        thread = {
          id: "c_" + Date.now(),
          listingId: item.id,
          requestId: null,
          peerId: item.sellerId,
          role: "buying",
          unread: 0,
          messages: [{ from: "me", text: `${state.lang === "ru" ? "Здравствуйте! Актуально ли объявление:" : "Hi! Is this still available:"} ${item.title}?`, time: "Now" }],
        };
        state.chats.unshift(thread);
      }
      state.activeChatId = thread.id;
      state.mobileChatOpen = true;
      navigate("chats");
      return;
    }
    if (el.dataset.editListing) {
      const item = state.listings.find((l) => l.id === el.dataset.editListing);
      if (!item) return;
      state.editingListingId = item.id;
      state.form = {
        mode: "listing", photo: item.photo, dealType: item.dealType, title: item.title,
        category: item.category, price: item.price ? String(item.price) : "", condition: item.condition,
        language: item.language || "en", universityId: item.universityId, pickupSpot: item.pickupSpot,
        description: item.description, errors: {},
      };
      navigate("create");
      return;
    }
    if (el.dataset.openSold) {
      state.lastOpenerEl = el;
      state.markingSoldId = el.dataset.openSold;
      state.selectedBuyerForSold = "u3";
      render();
      return;
    }
    if (el.dataset.formMode) {
      state.form.mode = el.dataset.formMode;
      state.form.errors = {};
      render();
      return;
    }
    if (el.dataset.formDeal) {
      state.form.dealType = el.dataset.formDeal;
      state.form.errors = {};
      render();
      return;
    }
    if (el.dataset.pickPhoto) {
      state.form.photo = el.dataset.pickPhoto;
      render();
      return;
    }
    if (el.dataset.chatFilter) {
      state.chatFilter = el.dataset.chatFilter;
      render();
      return;
    }
    if (el.dataset.openChat) {
      state.activeChatId = el.dataset.openChat;
      const ch = state.chats.find((c) => c.id === el.dataset.openChat);
      if (ch) ch.unread = 0;
      state.mobileChatOpen = true;
      render();
      return;
    }
    if (el.dataset.quickReply) {
      sendChatMessage(el.dataset.quickReply);
      return;
    }
    if (el.dataset.myTab) {
      state.myListingsTab = el.dataset.myTab;
      render();
      return;
    }
    if (el.dataset.pickBuyer) {
      state.selectedBuyerForSold = el.dataset.pickBuyer;
      render();
      return;
    }
    if (el.dataset.rate) {
      state.reviewPending.rating = Number(el.dataset.rate);
      render();
      return;
    }
    if (el.dataset.closeModal) {
      closeModals();
      return;
    }

    const act = el.dataset.action;
    if (act === "login-telegram") {
      state.pendingAuth = { method: "telegram", email: "", name: "Alina Epkinova", initials: "AE" };
      state.onboardingSelectedUni = "aiu";
      navigate("onboarding");
    } else if (act === "browse-guest") {
      state.user = null;
      state.selectedCampus = "aiu";
      state.filters.university = "aiu";
      navigate("home");
    } else if (act === "finish-onboarding") {
      const uniId = state.onboardingSelectedUni || "aiu";
      state.user = {
        id: "u1",
        name: state.pendingAuth?.name || "Alina Epkinova",
        initials: state.pendingAuth?.initials || "AE",
        email: state.pendingAuth?.email || "",
        universityId: uniId,
        isVerified: false,
      };
      state.selectedCampus = uniId;
      state.filters.university = uniId;
      navigate("home");
    } else if (act === "open-create" || act === "open-create-request") {
      if (!ensureSignedIn()) return;
      state.editingListingId = null;
      const uId = state.selectedCampus === "all" ? (state.user?.universityId || "aiu") : state.selectedCampus;
      state.form = {
        mode: act === "open-create-request" ? "request" : "listing",
        photo: "./assets/calculus-textbook.jpg",
        dealType: "sell", title: "", category: "textbooks", price: "", condition: "good",
        language: "en", universityId: uId, pickupSpot: `${getUni(uId).short} Main Building Lobby`,
        description: "", errors: {},
      };
      navigate("create");
    } else if (act === "reset-filters") {
      state.filters = { q: "", category: "all", dealType: "all", university: state.filters.university, condition: "all", language: "all", minPrice: "", maxPrice: "", sort: "newest" };
      render();
    } else if (act === "open-mobile-filters") {
      state.lastOpenerEl = el;
      state.mobileFiltersOpen = true;
      render();
    } else if (act === "go-back") {
      goBack();
    } else if (act === "close-mobile-chat") {
      state.mobileChatOpen = false;
      render();
    } else if (act === "sign-out") {
      state.user = null;
      navigate("auth");
    } else if (act === "confirm-sold") {
      const item = state.listings.find((l) => l.id === state.markingSoldId);
      if (item) item.status = "sold";
      closeModals();
      showToast(t("sold"));
      render();
    } else if (act === "open-review") {
      state.lastOpenerEl = el;
      state.reviewModalOpen = true;
      render();
    } else if (act === "submit-review") {
      state.reviewPending.submitted = true;
      const s = state.sellers[state.reviewPending.sellerId];
      if (s) {
        s.reviews += 1;
        s.rating = Math.min(5, Number(((s.rating * (s.reviews - 1) + state.reviewPending.rating) / s.reviews).toFixed(1)));
      }
      closeModals();
      showToast(t("reviewSubmitted"));
      render();
    }
  });

  document.addEventListener("input", (e) => {
    const el = e.target;
    if (el.dataset.input === "auth-email") {
      state.authEmailInput = el.value;
      state.authError = "";
      // Re-render feedback smoothly only if @ typed without stealing focus
      const pos = el.selectionStart;
      render();
      const inp = document.getElementById("auth-gmail");
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
      return;
    }
    if (el.dataset.input === "onboard-search") {
      state.onboardingSearch = el.value;
      const pos = el.selectionStart;
      render();
      const inp = document.querySelector('[data-input="onboard-search"]');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
      return;
    }
    if (el.dataset.input === "settings-email") {
      state.settingsVerifyInput = el.value;
      return;
    }
    if (el.dataset.input === "review-comment") {
      state.reviewPending.comment = el.value;
      return;
    }
    if (el.dataset.filter) {
      const key = el.dataset.filter;
      state.filters[key] = el.value;
      if (key === "university") state.selectedCampus = el.value;
      if (el.tagName === "SELECT") {
        render();
      } else {
        const id = el.id;
        const pos = el.selectionStart;
        render();
        const next = id ? document.getElementById(id) : null;
        if (next && next.type !== "number") { next.focus(); next.setSelectionRange(pos, pos); }
        else if (next) next.focus();
      }
      return;
    }
    if (el.dataset.formField) {
      state.form[el.dataset.formField] = el.value;
      delete state.form.errors[el.dataset.formField];
    }
  });

  document.addEventListener("change", (e) => {
    const el = e.target;
    if (el.dataset.action === "upload-photo" && el.files && el.files[0]) {
      const reader = new FileReader();
      reader.onload = () => { state.form.photo = String(reader.result); render(); };
      reader.readAsDataURL(el.files[0]);
    }
  });

  document.addEventListener("submit", (e) => {
    const form = e.target.closest("form[data-action]");
    if (!form) return;
    e.preventDefault();
    const act = form.dataset.action;

    if (act === "submit-gmail") {
      const email = state.authEmailInput.trim();
      if (!isValidEmail(email)) {
        state.authError = t("gmailInvalid");
        render();
        return;
      }
      const uni = detectUniDomain(email);
      const rawName = email.split("@")[0].replace(/[._-]+/g, " ");
      const niceName = rawName.replace(/\b\w/g, (m) => m.toUpperCase());
      const initials = niceName.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase() || "ST";
      if (uni) {
        state.user = { id: "u1", name: niceName || "Alina Epkinova", initials, email, universityId: uni.id, isVerified: true };
        state.selectedCampus = uni.id;
        state.filters.university = uni.id;
        navigate("home");
      } else {
        state.pendingAuth = { method: "gmail", email, name: niceName || "Student", initials };
        state.onboardingSelectedUni = "aiu";
        navigate("onboarding");
      }
    } else if (act === "home-search" || act === "global-search") {
      const q = (form.querySelector('input[name="q"]')?.value || "").trim();
      state.filters.q = q;
      state.filters.university = state.selectedCampus;
      navigate("catalog");
    } else if (act === "submit-create") {
      const f = state.form;
      f.errors = {};
      if (!f.title.trim()) f.errors.title = t("titleRequired");
      if (f.mode === "listing" && f.dealType === "sell" && (!f.price || Number(f.price) <= 0)) {
        f.errors.price = t("priceRequired");
      }
      if (Object.keys(f.errors).length) {
        render();
        return;
      }
      if (f.mode === "request" && !state.editingListingId) {
        state.requests.unshift({
          id: "r_" + Date.now(),
          authorId: state.user?.id || "u1",
          universityId: f.universityId,
          category: f.category,
          title: f.title.trim(),
          description: f.description.trim() || f.title.trim(),
          budget: f.price ? Number(f.price) : null,
          dealType: f.dealType,
          pickupSpot: f.pickupSpot.trim() || getUni(f.universityId).short,
          createdAt: Date.now(),
        });
        state.selectedCampus = f.universityId;
        state.filters.university = f.universityId;
        state.catalogTab = "requests";
        showToast(t("publishRequest"));
        navigate("catalog");
      } else if (state.editingListingId) {
        const item = state.listings.find((l) => l.id === state.editingListingId);
        if (item) {
          Object.assign(item, {
            title: f.title.trim(), category: f.category, dealType: f.dealType,
            price: f.dealType === "sell" ? Number(f.price) : f.dealType === "free" ? 0 : null,
            condition: f.condition, universityId: f.universityId,
            pickupSpot: f.pickupSpot.trim(), description: f.description.trim(), photo: f.photo,
          });
        }
        state.activeListingId = state.editingListingId;
        state.editingListingId = null;
        showToast(t("saveChanges"));
        navigate("detail");
      } else {
        const newId = "l_" + Date.now();
        state.listings.unshift({
          id: newId, sellerId: state.user?.id || "u1", title: f.title.trim(), category: f.category,
          dealType: f.dealType, price: f.dealType === "sell" ? Number(f.price) : f.dealType === "free" ? 0 : null,
          condition: f.condition, language: f.category === "textbooks" ? f.language : null,
          universityId: f.universityId, pickupSpot: f.pickupSpot.trim() || getUni(f.universityId).short,
          description: f.description.trim() || f.title.trim(), photo: f.photo, status: "active", createdAt: Date.now(),
        });
        state.activeListingId = newId;
        showToast(t("postListing"));
        navigate("detail");
      }
    } else if (act === "send-chat") {
      const inp = document.getElementById("chat-input");
      if (inp && inp.value.trim()) {
        sendChatMessage(inp.value.trim());
      }
    } else if (act === "verify-settings-email") {
      const uni = detectUniDomain(state.settingsVerifyInput);
      if (uni && state.user) {
        state.user.isVerified = true;
        state.user.universityId = uni.id;
        state.settingsNotice = t("alreadyVerified");
        showToast(t("verifiedStudent"));
      } else {
        state.settingsNotice = t("gmailInvalid");
      }
      render();
    } else if (act === "submit-support") {
      state.supportNotice = t("reportProtoNote");
      render();
    }
  });

  // UI UX Pro Max: IME-safe Enter handling for chat + Escape modal close
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && (state.mobileFiltersOpen || state.markingSoldId || state.reviewModalOpen)) {
      closeModals();
      return;
    }
    const chatInput = e.target.closest("#chat-input");
    if (chatInput && e.key === "Enter" && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      if (e.isComposing || e.keyCode === 229 || e.repeat) return;
      if (chatInput.value.trim()) sendChatMessage(chatInput.value.trim());
    }
  });

  function sendChatMessage(text) {
    const ch = state.chats.find((c) => c.id === state.activeChatId);
    if (!ch) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    ch.messages.push({ from: "me", text, time: `${hh}:${mm}` });
    render();
    const inp = document.getElementById("chat-input");
    if (inp) inp.focus();
  }

  function closeModals() {
    state.mobileFiltersOpen = false;
    state.markingSoldId = null;
    state.reviewModalOpen = false;
    const opener = state.lastOpenerEl;
    state.lastOpenerEl = null;
    render();
    if (opener && opener.isConnected) opener.focus();
  }

  render();
})();
