/* Campus Market — Stage 4 Interactive Prototype Engine (EN / RU, All 5 Universities + Student Requests) */
(() => {
  const UNIVERSITIES = [
    { id: "aiu", short: "AIU", en: "Ala-Too International University", ru: "Международный университет Ала-Тоо", cityEn: "Bishkek (Pilot campus)", cityRu: "Бишкек (пилотный кампус)", domains: ["alatoo.edu.kg"] },
    { id: "auca", short: "AUCA", en: "American University of Central Asia", ru: "АУЦА (Американский университет)", cityEn: "Bishkek", cityRu: "Бишкек", domains: ["auca.kg"] },
    { id: "krsu", short: "KRSU", en: "Kyrgyz-Russian Slavic University", ru: "КРСУ им. Б.Н. Ельцина", cityEn: "Bishkek", cityRu: "Бишкек", domains: ["krsu.edu.kg"] },
    { id: "kstu", short: "KSTU", en: "Kyrgyz State Technical University", ru: "КГТУ им. И. Раззакова", cityEn: "Bishkek", cityRu: "Бишкек", domains: ["kstu.kg"] },
    { id: "bsu", short: "BSU", en: "Bishkek State University", ru: "БГУ им. К. Карасаева", cityEn: "Bishkek", cityRu: "Бишкек", domains: ["bsu.kg"] },
  ];

  const CATEGORIES = [
    { id: "textbooks", en: "Textbooks", ru: "Учебники", icon: "i-book", tone: "cat-tile--pine" },
    { id: "dorm", en: "Dorm essentials", ru: "Для общежития", icon: "i-lamp", tone: "cat-tile--gold" },
    { id: "electronics", en: "Electronics", ru: "Электроника", icon: "i-laptop", tone: "" },
    { id: "clothing", en: "Clothing", ru: "Одежда", icon: "i-shirt", tone: "" },
    { id: "accessories", en: "Accessories", ru: "Аксессуары", icon: "i-bag", tone: "cat-tile--pine" },
    { id: "other", en: "Other", ru: "Другое", icon: "i-grid", tone: "cat-tile--gold" },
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
      authTitle: "Buy, sell, and swap across AIU campus",
      authSub: "Sign in with Gmail or Telegram. University email confirms your campus automatically.",
      gmailLabel: "Gmail address",
      gmailPlaceholder: "student@alatoo.edu.kg or name@gmail.com",
      confirmGmail: "Confirm Gmail",
      gmailHint: "University email (@alatoo.edu.kg, @auca.kg, etc.) grants instant Verified Student status.",
      gmailInvalid: "Enter a valid Gmail or university email address.",
      quickTest: "Quick test:",
      or: "or",
      continueTelegram: "Continue with Telegram",
      browseGuest: "Browse as guest",
      freeStudents: "Always free for students",
      selectUniTitle: "Your university",
      selectUniSub: "Required for personal Gmail and Telegram accounts so your campus feed starts in the right place.",
      searchUni: "Search Bishkek universities…",
      requiredStep: "Required step",
      continueToMarket: "Continue to marketplace",
      searchPlaceholder: "Search textbooks, dorm items, requests…",
      categories: "Categories",
      freshAt: "Fresh at",
      requestsAt: "Student requests at",
      seeAll: "See all",
      allUniversities: "All Bishkek universities",
      home: "Home",
      catalog: "Catalog",
      sell: "Post",
      chats: "Chats",
      profile: "Profile",
      browseListings: "Marketplace",
      tabListings: "Listings",
      tabRequests: "Requests",
      lookingFor: "Looking for",
      budgetUpTo: "Up to",
      swapOpen: "Open to swap",
      respondRequest: "Offer in chat",
      postRequestBtn: "Post request",
      postModeListing: "Sell / Swap item",
      postModeRequest: "Post a request (Looking for)",
      budgetLabel: "Max budget (KGS, optional)",
      budgetPlaceholder: "e.g. 1500 (leave empty for Swap)",
      requestTitlePlaceholder: "e.g. Looking for electric kettle for dorm",
      requestDescPlaceholder: "Mention edition, size, or campus pickup time…",
      publishRequest: "Publish Request",
      filters: "Filters",
      all: "All",
      allDeals: "All deals",
      dealSell: "Sell",
      dealSwap: "Swap",
      dealFree: "Free",
      sortNewest: "Newest",
      sortLow: "Price: low to high",
      sortHigh: "Price: high to low",
      searchFilters: "Search & Filters",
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
      applyFilters: "Apply filters",
      productDetails: "Product Details",
      pickupSpot: "Campus pickup",
      description: "Description",
      verifiedStudent: "Verified Student",
      verifiedShort: "Verified",
      reviews: "reviews",
      messageSeller: "Message Seller",
      editListing: "Edit Listing",
      saveFav: "Save to Favorites",
      savedFav: "Saved in Favorites",
      createListing: "Create Post",
      editListingTitle: "Edit Listing",
      photos: "Photos",
      uploadPhoto: "Upload",
      title: "Title",
      titlePlaceholder: "e.g. Calculus Textbook (8th Edition)",
      priceKgs: "Price (KGS)",
      pricePlaceholder: "e.g. 1200",
      pickupPlaceholder: "e.g. AIU Main Building Lobby",
      descPlaceholder: "Describe condition, edition, or what you would swap for…",
      postListing: "Post Listing",
      saveChanges: "Save Changes",
      titleRequired: "Enter a title.",
      priceRequired: "Enter a price in KGS for a Sell listing.",
      allThreads: "All",
      buying: "Buying",
      selling: "Selling",
      unread: "unread",
      online: "Online",
      markSold: "Mark Sold",
      sold: "Sold",
      active: "Active",
      archived: "Archived",
      typeMessage: "Type a message…",
      send: "Send",
      today: "Today",
      favorites: "Favorites",
      savedCount: "saved",
      emptyFavTitle: "No saved items yet",
      emptyFavSub: "Tap the heart on any listing to keep track of it here.",
      goCatalog: "Browse catalog",
      listingsStat: "Listings",
      favoritesStat: "Favorites",
      soldStat: "Sold",
      myListings: "My Listings",
      myFavorites: "My Favorites",
      settings: "Settings",
      helpSupport: "Help & Support",
      signOut: "Sign out",
      signIn: "Sign in",
      guestNotice: "You are browsing as a guest. Sign in to post items, respond to requests, or message sellers.",
      markSoldTitle: "Confirm handover",
      selectBuyer: "Who bought or received this item?",
      soldOutside: "Sold outside Campus Market",
      confirmSold: "Confirm Sold",
      cancel: "Cancel",
      reviewTitle: "Completed handover review",
      reviewAsk: "How was your pickup with",
      reviewCommentPlaceholder: "Optional short note about the handover…",
      submitReview: "Submit verified review",
      reviewSubmitted: "Review saved. Seller rating updated.",
      settingsTitle: "Settings",
      interfaceLang: "Interface language",
      verifyEmailTitle: "Verify student email",
      verifyEmailSub: "Link a university email (e.g. @alatoo.edu.kg) to get the Verified Student badge.",
      verifyBtn: "Verify email",
      alreadyVerified: "Your university email is verified.",
      helpTitle: "Help & Support",
      safetyTitle: "Safe campus handovers",
      safety1: "Meet in public campus spots (Main Building lobby, library, cafeteria).",
      safety2: "Inspect textbooks, electronics, or dorm items before paying in cash or transfer.",
      safety3: "Keep conversations inside Campus Market chat so completed deals stay verifiable.",
      reportTitle: "Send feedback or report an issue",
      reportPlaceholder: "Describe the issue or suggestion…",
      reportSubmit: "Send note",
      reportProtoNote: "Prototype mode: message validated locally (backend connects at Stage 5).",
      noResults: "No items match these filters.",
      clearAndShowAll: "Clear filters",
      noChats: "No conversations yet. Open any listing or request and start a chat.",
      newItem: "New post",
      edit: "Edit",
      requestLabel: "Request",
    },
    ru: {
      authTitle: "Покупай, продавай и меняй в кампусе AIU",
      authSub: "Войди через Gmail или Telegram. Вузовская почта подтверждает университет автоматически.",
      gmailLabel: "Почта Gmail",
      gmailPlaceholder: "student@alatoo.edu.kg или name@gmail.com",
      confirmGmail: "Подтвердить Gmail",
      gmailHint: "Вузовский Gmail (@alatoo.edu.kg, @auca.kg и др.) сразу даёт статус Подтверждённый студент.",
      gmailInvalid: "Введите корректный адрес Gmail или вузовской почты.",
      quickTest: "Быстрый тест:",
      or: "или",
      continueTelegram: "Войти через Telegram",
      browseGuest: "Смотреть без входа",
      freeStudents: "Всегда бесплатно для студентов",
      selectUniTitle: "Ваш университет",
      selectUniSub: "Обязательно для личного Gmail и Telegram, чтобы лента открывалась с вашего кампуса.",
      searchUni: "Поиск вуза в Бишкеке…",
      requiredStep: "Обязательный шаг",
      continueToMarket: "Перейти в маркетплейс",
      searchPlaceholder: "Поиск учебников, вещей, запросов…",
      categories: "Категории",
      freshAt: "Свежее в",
      requestsAt: "Запросы студентов в",
      seeAll: "Смотреть все",
      allUniversities: "Все вузы Бишкека",
      home: "Главная",
      catalog: "Каталог",
      sell: "Подать",
      chats: "Чаты",
      profile: "Профиль",
      browseListings: "Каталог",
      tabListings: "Объявления",
      tabRequests: "Запросы",
      lookingFor: "Ищу",
      budgetUpTo: "До",
      swapOpen: "Готов к обмену",
      respondRequest: "Откликнуться",
      postRequestBtn: "Создать запрос",
      postModeListing: "Продать / обменять",
      postModeRequest: "Создать запрос (Ищу)",
      budgetLabel: "Бюджет до (KGS, необязательно)",
      budgetPlaceholder: "Например, 1500 (пусто — если обмен)",
      requestTitlePlaceholder: "Например, Ищу электрочайник для общежития",
      requestDescPlaceholder: "Укажите издание, размер или удобное место встречи…",
      publishRequest: "Опубликовать запрос",
      filters: "Фильтры",
      all: "Все",
      allDeals: "Все сделки",
      dealSell: "Продажа",
      dealSwap: "Обмен",
      dealFree: "Даром",
      sortNewest: "Сначала новые",
      sortLow: "Сначала дешевле",
      sortHigh: "Сначала дороже",
      searchFilters: "Поиск и фильтры",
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
      pickupSpot: "Место встречи",
      description: "Описание",
      verifiedStudent: "Подтверждённый студент",
      verifiedShort: "Подтверждён",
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
      unread: "непрочитанных",
      online: "В сети",
      markSold: "Продано",
      sold: "Продано",
      active: "Активно",
      archived: "В архиве",
      typeMessage: "Напишите сообщение…",
      send: "Отправить",
      today: "Сегодня",
      favorites: "Избранное",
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
      guestNotice: "Вы просматриваете как гость. Войдите, чтобы публиковать объявления, откликаться на запросы и писать в чат.",
      markSoldTitle: "Подтвердить передачу",
      selectBuyer: "Кому вы передали товар?",
      soldOutside: "Продал вне чата",
      confirmSold: "Отметить проданным",
      cancel: "Отмена",
      reviewTitle: "Отзыв после сделки",
      reviewAsk: "Как прошла встреча с",
      reviewCommentPlaceholder: "Короткий комментарий о встрече (необязательно)…",
      submitReview: "Отправить отзыв",
      reviewSubmitted: "Отзыв сохранён, рейтинг продавца обновлён.",
      settingsTitle: "Настройки",
      interfaceLang: "Язык интерфейса",
      verifyEmailTitle: "Подтвердить вузовскую почту",
      verifyEmailSub: "Привяжите почту вуза (например, @alatoo.edu.kg), чтобы получить бейдж студента.",
      verifyBtn: "Подтвердить",
      alreadyVerified: "Ваша вузовская почта подтверждена.",
      helpTitle: "Помощь и поддержка",
      safetyTitle: "Безопасные встречи на кампусе",
      safety1: "Встречайтесь в людных точках кампуса (главный корпус, библиотека, столовая).",
      safety2: "Проверьте учебник, технику или вещь до оплаты наличными или переводом.",
      safety3: "Договаривайтесь в чате Campus Market, чтобы после сделки работал рейтинг.",
      reportTitle: "Обратная связь или жалоба",
      reportPlaceholder: "Опишите проблему или предложение…",
      reportSubmit: "Отправить",
      reportProtoNote: "Режим прототипа: проверка прошла локально (бэкенд подключим на Этапе 5).",
      noResults: "По выбранным фильтрам ничего не найдено.",
      clearAndShowAll: "Сбросить фильтры",
      noChats: "Пока нет диалогов. Откройте любой товар или запрос и начните чат.",
      newItem: "Добавить",
      edit: "Изменить",
      requestLabel: "Запрос",
    },
  };

  // Prototype state with rich listings & student requests across all 5 Bishkek universities
  const state = {
    lang: "en",
    route: "auth",
    history: [],
    selectedCampus: "aiu",
    catalogTab: "listings", // listings | requests
    user: null,
    pendingAuth: null,
    authEmailInput: "",
    authError: "",
    onboardingSearch: "",
    onboardingSelectedUni: "aiu",
    activeListingId: "l1",
    editingListingId: null,
    activeChatId: "c1",
    mobileChatOpen: false,
    chatFilter: "all",
    myListingsTab: "active",
    markingSoldId: null,
    selectedBuyerForSold: "outside",
    reviewPending: { sellerId: "u2", sellerName: "Aizhan S.", listingTitle: "Calculus Textbook", rating: 5, comment: "", submitted: false },
    supportNotice: "",
    settingsVerifyInput: "",
    settingsNotice: "",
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
      mode: "listing", // listing | request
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
      error: "",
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
      // === AIU (Ala-Too International University) ===
      {
        id: "l1",
        sellerId: "u2",
        title: "Calculus Textbook (8th Edition)",
        category: "textbooks",
        dealType: "sell",
        price: 1200,
        condition: "good",
        language: "en",
        universityId: "aiu",
        pickupSpot: "AIU Main Building Lobby",
        description: "Stewart Calculus 8th Edition used for MATH-101 and MATH-102 at AIU. Clean hardcover, light pencil notes in Chapter 2.",
        photo: "./assets/calculus-textbook.jpg",
        status: "active",
        createdAt: 22,
      },
      {
        id: "l2",
        sellerId: "u1",
        title: "LED Desk Lamp",
        category: "dorm",
        dealType: "swap",
        price: null,
        condition: "like_new",
        language: null,
        universityId: "aiu",
        pickupSpot: "AIU Dormitory Entrance",
        description: "Warm adjustable study lamp with pine shade. Looking to swap for an electric kettle or Python textbook.",
        photo: "./assets/dorm-desk-lamp.jpg",
        status: "active",
        createdAt: 21,
      },
      {
        id: "l3",
        sellerId: "u5",
        title: "Hoodie (L size)",
        category: "clothing",
        dealType: "sell",
        price: 850,
        condition: "great",
        language: null,
        universityId: "aiu",
        pickupSpot: "AIU Block B",
        description: "Heavyweight slate-blue cotton hoodie, worn twice. Clean and ready for campus pickup.",
        photo: "./assets/campus-hoodie.jpg",
        status: "active",
        createdAt: 20,
      },
      {
        id: "l5",
        sellerId: "u3",
        title: "Physics Lecture Notes Pack",
        category: "textbooks",
        dealType: "free",
        price: 0,
        condition: "good",
        language: "en",
        universityId: "aiu",
        pickupSpot: "AIU Library 2nd Floor",
        description: "Complete handwritten Physics I & II spiral notebooks with solved midterm problems. Giving away to freshmen.",
        photo: "./assets/physics-notes.jpg",
        status: "active",
        createdAt: 19,
      },
      {
        id: "l6",
        sellerId: "u1",
        title: "Wireless Earbuds",
        category: "electronics",
        dealType: "sell",
        price: 3500,
        condition: "like_new",
        language: null,
        universityId: "aiu",
        pickupSpot: "AIU Main Building Lobby",
        description: "Compact matte white earbuds with charging case and USB-C cable.",
        photo: "./assets/wireless-earbuds.jpg",
        status: "sold",
        createdAt: 1,
      },

      // === AUCA (American University of Central Asia) ===
      {
        id: "l7",
        sellerId: "u6",
        title: "FYS & Microeconomics Reader Bundle",
        category: "textbooks",
        dealType: "sell",
        price: 1450,
        condition: "great",
        language: "en",
        universityId: "auca",
        pickupSpot: "AUCA Main Atrium (7/6 Aaly Tokombaev)",
        description: "Printed AUCA First Year Seminar anthology + Mankiw Principles of Microeconomics. Highlighted cleanly.",
        photo: "./assets/calculus-textbook.jpg",
        status: "active",
        createdAt: 18,
      },
      {
        id: "l8",
        sellerId: "u7",
        title: "Ultrabook 14\" (i5, 8GB, 256GB SSD)",
        category: "electronics",
        dealType: "sell",
        price: 16500,
        condition: "great",
        language: null,
        universityId: "auca",
        pickupSpot: "AUCA Library 3rd Floor",
        description: "Lightweight aluminum laptop, battery holds 5+ hours. Used for essays, Stata, and Figma. Charger included.",
        photo: "./assets/student-laptop.jpg",
        status: "active",
        createdAt: 17,
      },
      {
        id: "l9",
        sellerId: "u6",
        title: "Noise-Cancelling Earbuds",
        category: "accessories",
        dealType: "swap",
        price: null,
        condition: "like_new",
        language: null,
        universityId: "auca",
        pickupSpot: "AUCA Coffee Corner",
        description: "Matte white earbuds in great condition. Open to swap for a desk lamp or Statistics textbook.",
        photo: "./assets/wireless-earbuds.jpg",
        status: "active",
        createdAt: 16,
      },
      {
        id: "l10",
        sellerId: "u7",
        title: "Minimalist Reading Lamp",
        category: "dorm",
        dealType: "sell",
        price: 950,
        condition: "like_new",
        language: null,
        universityId: "auca",
        pickupSpot: "AUCA Main Entrance",
        description: "Warm LED study lamp, moving out after graduation and selling dorm desk items.",
        photo: "./assets/dorm-desk-lamp.jpg",
        status: "active",
        createdAt: 15,
      },

      // === KRSU (Kyrgyz-Russian Slavic University) ===
      {
        id: "l11",
        sellerId: "u8",
        title: "Конспекты по анатомии и биохимии (2 курс)",
        category: "textbooks",
        dealType: "sell",
        price: 700,
        condition: "great",
        language: "ru",
        universityId: "krsu",
        pickupSpot: "КРСУ Главный корпус (ул. Киевская 44)",
        description: "Аккуратные тетради со схемами, таблицами и разбором экзаменационных билетов медфака КРСУ.",
        photo: "./assets/physics-notes.jpg",
        status: "active",
        createdAt: 14,
      },
      {
        id: "l12",
        sellerId: "u9",
        title: "Настольная лампа для общаги",
        category: "dorm",
        dealType: "sell",
        price: 800,
        condition: "good",
        language: null,
        universityId: "krsu",
        pickupSpot: "КРСУ Корпус на Чуй 42",
        description: "Устойчивая лампа с тёплым светом, не слепит глаза ночью во время подготовки к сессии.",
        photo: "./assets/dorm-desk-lamp.jpg",
        status: "active",
        createdAt: 13,
      },
      {
        id: "l13",
        sellerId: "u8",
        title: "Оверсайз худи унисекс (размер L)",
        category: "clothing",
        dealType: "swap",
        price: null,
        condition: "like_new",
        language: null,
        universityId: "krsu",
        pickupSpot: "КРСУ Главный вход",
        description: "Плотное хлопковое худи серо-синего цвета. Обменяю на учебник по высшей математике или наушники.",
        photo: "./assets/campus-hoodie.jpg",
        status: "active",
        createdAt: 12,
      },
      {
        id: "l14",
        sellerId: "u9",
        title: "Сборник задач по матанализу (Демидович)",
        category: "textbooks",
        dealType: "free",
        price: 0,
        condition: "fair",
        language: "ru",
        universityId: "krsu",
        pickupSpot: "КРСУ Библиотека",
        description: "Отдам даром первокурсникам, все страницы на месте, немного потёртая обложка.",
        photo: "./assets/calculus-textbook.jpg",
        status: "active",
        createdAt: 11,
      },

      // === KSTU (Kyrgyz State Technical University / Политех) ===
      {
        id: "l4",
        sellerId: "u4",
        title: "Laptop (i5, 8GB RAM, 256GB SSD)",
        category: "electronics",
        dealType: "sell",
        price: 12000,
        condition: "good",
        language: null,
        universityId: "kstu",
        pickupSpot: "КГТУ Главный корпус (пр. Ч. Айтматова 66)",
        description: "Надёжный ноутбук для Python, AutoCAD и лабораторных. Батарея держит 4 часа.",
        photo: "./assets/student-laptop.jpg",
        status: "active",
        createdAt: 10,
      },
      {
        id: "l15",
        sellerId: "u10",
        title: "Лабораторные и лекции по физике и ТОЭ",
        category: "textbooks",
        dealType: "sell",
        price: 550,
        condition: "good",
        language: "ru",
        universityId: "kstu",
        pickupSpot: "КГТУ Корпус 2 (Политех)",
        description: "Решённые задачи и аккуратные чертежи по физике и электротехнике для 1–2 курса.",
        photo: "./assets/physics-notes.jpg",
        status: "active",
        createdAt: 9,
      },
      {
        id: "l16",
        sellerId: "u4",
        title: "Беспроводные наушники TWS",
        category: "electronics",
        dealType: "sell",
        price: 2200,
        condition: "like_new",
        language: null,
        universityId: "kstu",
        pickupSpot: "КГТУ Столовая / Главный холл",
        description: "Чистый звук, заряд держат 5 часов, кейс без царапин. Можно проверить при встрече.",
        photo: "./assets/wireless-earbuds.jpg",
        status: "active",
        createdAt: 8,
      },
      {
        id: "l17",
        sellerId: "u10",
        title: "Лампа на письменный стол (тёплый свет)",
        category: "dorm",
        dealType: "swap",
        price: null,
        condition: "great",
        language: null,
        universityId: "kstu",
        pickupSpot: "Общежитие КГТУ",
        description: "Обменяю лампу на USB-хаб или инженерный калькулятор Casio.",
        photo: "./assets/dorm-desk-lamp.jpg",
        status: "active",
        createdAt: 7,
      },

      // === BSU (Bishkek State University / БГУ) ===
      {
        id: "l18",
        sellerId: "u11",
        title: "English Grammar & Academic Writing Pack",
        category: "textbooks",
        dealType: "sell",
        price: 900,
        condition: "great",
        language: "en",
        universityId: "bsu",
        pickupSpot: "БГУ Главный корпус (пр. Ч. Айтматова 27)",
        description: "Murphy Grammar in Use + Academic Writing workbook. Отлично подойдёт для факультета лингвистики БГУ.",
        photo: "./assets/calculus-textbook.jpg",
        status: "active",
        createdAt: 6,
      },
      {
        id: "l19",
        sellerId: "u12",
        title: "Тёплое худи (размер M/L)",
        category: "clothing",
        dealType: "sell",
        price: 950,
        condition: "like_new",
        language: null,
        universityId: "bsu",
        pickupSpot: "БГУ Вход со стороны сквера",
        description: "Очень мягкий флис внутри, надевал пару раз. Отдам при встрече между парами.",
        photo: "./assets/campus-hoodie.jpg",
        status: "active",
        createdAt: 5,
      },
      {
        id: "l20",
        sellerId: "u11",
        title: "Тетради и шпаргалки по переводоведению",
        category: "textbooks",
        dealType: "free",
        price: 0,
        condition: "good",
        language: "ru",
        universityId: "bsu",
        pickupSpot: "БГУ Читальный зал",
        description: "Передам даром младшим курсам БГУ — конспекты, глоссарий терминов и образцы эссе.",
        photo: "./assets/physics-notes.jpg",
        status: "active",
        createdAt: 4,
      },
      {
        id: "l21",
        sellerId: "u12",
        title: "Беспроводные наушники для аудирования",
        category: "accessories",
        dealType: "sell",
        price: 2600,
        condition: "great",
        language: null,
        universityId: "bsu",
        pickupSpot: "БГУ Главный холл",
        description: "Удобно сидят, хороший микрофон для онлайн-занятий и языковых клубов.",
        photo: "./assets/wireless-earbuds.jpg",
        status: "active",
        createdAt: 3,
      },
    ],

    // === STUDENT REQUESTS ("Looking for..." / "Запросы") FOR EVERY UNIVERSITY ===
    requests: [
      // AIU
      {
        id: "r1",
        authorId: "u3",
        universityId: "aiu",
        category: "dorm",
        title: "Looking for an electric kettle for AIU dorm",
        description: "Need a clean working kettle (1.5L or 1.7L) for dorm room. Can pick up at Main Building or Dorm entrance.",
        budget: 1400,
        dealType: "sell",
        pickupSpot: "AIU Dormitory",
        createdAt: 15,
      },
      {
        id: "r2",
        authorId: "u5",
        universityId: "aiu",
        category: "textbooks",
        title: "Need Linear Algebra textbook (Lay or Strang, EN)",
        description: "Looking for an English edition for Spring semester. Ready to buy or swap for Calculus notes.",
        budget: 1200,
        dealType: "sell",
        pickupSpot: "AIU Block B",
        createdAt: 14,
      },
      {
        id: "r3",
        authorId: "u2",
        universityId: "aiu",
        category: "dorm",
        title: "Anyone selling a mini fridge before graduation?",
        description: "Sharing a dorm room with 2 classmates, looking for a compact working mini fridge.",
        budget: 6500,
        dealType: "sell",
        pickupSpot: "AIU Campus",
        createdAt: 13,
      },

      // AUCA
      {
        id: "r4",
        authorId: "u6",
        universityId: "auca",
        category: "textbooks",
        title: "Looking for Introduction to Econometrics (Stock & Watson)",
        description: "English paperback or clean printed copy needed by Monday. Can meet in AUCA Atrium.",
        budget: 1500,
        dealType: "sell",
        pickupSpot: "AUCA Main Atrium",
        createdAt: 12,
      },
      {
        id: "r5",
        authorId: "u7",
        universityId: "auca",
        category: "electronics",
        title: "Need USB-C to HDMI adapter for class presentations",
        description: "Can buy or swap for an extra laptop stand.",
        budget: 900,
        dealType: "swap",
        pickupSpot: "AUCA Library",
        createdAt: 11,
      },
      {
        id: "r6",
        authorId: "u6",
        universityId: "auca",
        category: "accessories",
        title: "Looking for a 15-inch laptop backpack",
        description: "Minimalist dark backpack with padded sleeve, clean zippers.",
        budget: 2200,
        dealType: "sell",
        pickupSpot: "AUCA Main Entrance",
        createdAt: 10,
      },

      // KRSU
      {
        id: "r7",
        authorId: "u8",
        universityId: "krsu",
        category: "textbooks",
        title: "Ищу атлас анатомии Синельникова (1 или 2 том)",
        description: "Куплю б/у в хорошем состоянии для 1 курса медфака КРСУ, заберу в главном корпусе.",
        budget: 1800,
        dealType: "sell",
        pickupSpot: "КРСУ ул. Киевская 44",
        createdAt: 9,
      },
      {
        id: "r8",
        authorId: "u9",
        universityId: "krsu",
        category: "clothing",
        title: "Нужен белый медицинский халат (размер M)",
        description: "Чистый хлопковый халат на длинный рукав для практикумов.",
        budget: 1000,
        dealType: "sell",
        pickupSpot: "КРСУ Медфак",
        createdAt: 8,
      },
      {
        id: "r9",
        authorId: "u8",
        universityId: "krsu",
        category: "dorm",
        title: "Ищу настольную лампу или удлинитель для общаги",
        description: "Готова купить или обменять на конспекты по химии.",
        budget: 900,
        dealType: "swap",
        pickupSpot: "КРСУ Главный вход",
        createdAt: 7,
      },

      // KSTU
      {
        id: "r10",
        authorId: "u10",
        universityId: "kstu",
        category: "electronics",
        title: "Ищу инженерный калькулятор Casio fx-991EX",
        description: "Нужен для экзаменов по сопромату и высшей математике. Заберу в Политехе.",
        budget: 1600,
        dealType: "sell",
        pickupSpot: "КГТУ Главный корпус",
        createdAt: 6,
      },
      {
        id: "r11",
        authorId: "u4",
        universityId: "kstu",
        category: "accessories",
        title: "Нужен тубус для чертежей формата A1",
        description: "Пластиковый телескопический тубус с ремешком, можно б/у.",
        budget: 600,
        dealType: "sell",
        pickupSpot: "КГТУ Корпус 2",
        createdAt: 5,
      },
      {
        id: "r12",
        authorId: "u10",
        universityId: "kstu",
        category: "electronics",
        title: "Ищу планку ОЗУ DDR4 8GB для ноутбука",
        description: "Куплю или обменяю на настольную лампу / мышку.",
        budget: 2000,
        dealType: "swap",
        pickupSpot: "КГТУ Столовая",
        createdAt: 4,
      },

      // BSU
      {
        id: "r13",
        authorId: "u11",
        universityId: "bsu",
        category: "textbooks",
        title: "Ищу учебники HSK 3 / HSK 4 или IELTS Cambridge",
        description: "Нужны для подготовки на факультете востоковедения и лингвистики БГУ.",
        budget: 1100,
        dealType: "sell",
        pickupSpot: "БГУ Главный корпус",
        createdAt: 3,
      },
      {
        id: "r14",
        authorId: "u12",
        universityId: "bsu",
        category: "electronics",
        title: "Ищу недорогую подставку под ноутбук",
        description: "Складная алюминиевая подставка для учёбы в библиотеке.",
        budget: 800,
        dealType: "sell",
        pickupSpot: "БГУ Читальный зал",
        createdAt: 2,
      },
      {
        id: "r15",
        authorId: "u11",
        universityId: "bsu",
        category: "dorm",
        title: "Нужен органайзер для книг и канцелярии на стол",
        description: "Готова купить или обменять на учебник по английской грамматике.",
        budget: 700,
        dealType: "swap",
        pickupSpot: "БГУ Главный холл",
        createdAt: 1,
      },
    ],

    favorites: ["l1", "l3", "l4", "l6"],
    chats: [
      {
        id: "c1",
        listingId: "l1",
        requestId: null,
        peerId: "u2",
        role: "buying",
        unread: 1,
        messages: [
          { from: "me", text: "Hi! Is the Calculus textbook still available?", time: "10:24", read: true },
          { from: "peer", text: "Yes, it is available! Are you on AIU campus today or tomorrow?", time: "10:26", read: true },
          { from: "me", text: "Yes! Can I pick it up tomorrow near Main Building around 13:00?", time: "10:27", read: true },
          { from: "peer", text: "Sure! Main Building lobby at 13:00 works great. See you then.", time: "10:28", read: false },
        ],
      },
      {
        id: "c2",
        listingId: "l2",
        requestId: null,
        peerId: "u3",
        role: "selling",
        unread: 1,
        messages: [
          { from: "peer", text: "Hi! Would you swap the LED desk lamp for a Python programming book?", time: "09:15", read: false },
        ],
      },
    ],
  };

  function t(key) {
    return COPY[state.lang][key] || COPY.en[key] || key;
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function icon(id, size = 18, extraClass = "") {
    return `<svg width="${size}" height="${size}" class="${extraClass}" aria-hidden="true"><use href="#${id}"/></svg>`;
  }

  function getUni(id) {
    return UNIVERSITIES.find((u) => u.id === id) || UNIVERSITIES[0];
  }

  function uniName(id) {
    const u = getUni(id);
    return state.lang === "ru" ? u.ru : u.en;
  }

  function catLabel(id) {
    const c = CATEGORIES.find((x) => x.id === id);
    return c ? (state.lang === "ru" ? c.ru : c.en) : id;
  }

  function condLabel(id) {
    const c = CONDITIONS.find((x) => x.id === id);
    return c ? (state.lang === "ru" ? c.ru : c.en) : id;
  }

  function langLabel(id) {
    const l = BOOK_LANGS.find((x) => x.id === id);
    return l ? (state.lang === "ru" ? l.ru : l.en) : id;
  }

  function formatKgs(num) {
    return `${Number(num).toLocaleString("ru-RU").replace(/\u00A0/g, "\u00A0")}\u00A0KGS`;
  }

  function formatPriceEl(item) {
    if (item.dealType === "swap") return `<span class="tag tag--swap">${esc(t("dealSwap"))}</span>`;
    if (item.dealType === "free") return `<span class="tag tag--free">${esc(t("dealFree"))}</span>`;
    const cls = item.status === "sold" ? "price-figure price-figure--muted" : "price-figure";
    return `<span class="${cls}">${formatKgs(item.price)}</span>`;
  }

  function totalUnread() {
    return state.chats.reduce((sum, c) => sum + (c.unread || 0), 0);
  }

  function detectUniversityByEmail(email) {
    const domain = (email.split("@")[1] || "").trim().toLowerCase();
    return UNIVERSITIES.find((u) => u.domains.includes(domain)) || null;
  }

  function navigate(route, opts = {}) {
    if (state.route !== route && !opts.replace) {
      state.history.push(state.route);
    }
    state.route = route;
    window.scrollTo(0, 0);
    render();
  }

  function goBack(fallback = "home") {
    const prev = state.history.pop();
    state.route = prev && prev !== state.route ? prev : fallback;
    window.scrollTo(0, 0);
    render();
  }

  function requireAuth(actionFn) {
    if (!state.user) {
      navigate("auth");
      return;
    }
    actionFn();
  }

  function getFilteredListings(overrideFilters) {
    const f = overrideFilters || state.filters;
    const q = f.q.trim().toLowerCase();
    let list = state.listings.filter((item) => item.status === "active");
    if (q) {
      list = list.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q) ||
          catLabel(i.category).toLowerCase().includes(q)
      );
    }
    if (f.category !== "all") list = list.filter((i) => i.category === f.category);
    if (f.dealType !== "all") list = list.filter((i) => i.dealType === f.dealType);
    if (f.university !== "all") list = list.filter((i) => i.universityId === f.university);
    if (f.condition !== "all") list = list.filter((i) => i.condition === f.condition);
    if (f.language !== "all") list = list.filter((i) => i.language === f.language);
    if (f.minPrice !== "") {
      const min = Number(f.minPrice);
      if (!Number.isNaN(min)) list = list.filter((i) => i.dealType === "sell" && i.price >= min);
    }
    if (f.maxPrice !== "") {
      const max = Number(f.maxPrice);
      if (!Number.isNaN(max)) list = list.filter((i) => i.dealType === "sell" && i.price <= max);
    }
    if (f.sort === "price_asc") {
      list.sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
    } else if (f.sort === "price_desc") {
      list.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
    } else {
      list.sort((a, b) => b.createdAt - a.createdAt);
    }
    return list;
  }

  function getFilteredRequests(overrideFilters) {
    const f = overrideFilters || state.filters;
    const q = f.q.trim().toLowerCase();
    let list = [...state.requests];
    if (q) {
      list = list.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          catLabel(r.category).toLowerCase().includes(q)
      );
    }
    if (f.category !== "all") list = list.filter((r) => r.category === f.category);
    if (f.dealType !== "all") list = list.filter((r) => r.dealType === f.dealType);
    if (f.university !== "all") list = list.filter((r) => r.universityId === f.university);
    list.sort((a, b) => b.createdAt - a.createdAt);
    return list;
  }

  function renderLangSwitch() {
    return `
      <div class="lang-switch" role="group" aria-label="Language">
        <button type="button" class="lang-btn ${state.lang === "en" ? "lang-btn--active" : ""}" data-action="set-lang" data-lang="en">EN</button>
        <button type="button" class="lang-btn ${state.lang === "ru" ? "lang-btn--active" : ""}" data-action="set-lang" data-lang="ru">RU</button>
      </div>
    `;
  }

  function renderNavLinks() {
    const unread = totalUnread();
    const r = state.route;
    const isHome = r === "home";
    const isCat = r === "catalog" || r === "filters" || r === "detail";
    const isChats = r === "chats";
    const isFav = r === "favorites";
    const isProf = r === "profile" || r === "my-listings" || r === "settings" || r === "support";

    return `
      <button type="button" class="topbar-nav-btn ${isHome ? "topbar-nav-btn--active" : ""}" data-action="nav" data-route="home">
        ${icon("i-home", 17)}
        <span>${esc(t("home"))}</span>
      </button>
      <button type="button" class="topbar-nav-btn ${isCat ? "topbar-nav-btn--active" : ""}" data-action="nav" data-route="catalog">
        ${icon("i-grid", 17)}
        <span>${esc(t("catalog"))}</span>
      </button>
      <button type="button" class="topbar-nav-btn ${isChats ? "topbar-nav-btn--active" : ""}" data-action="open-chats">
        ${icon("i-chat", 17)}
        <span>${esc(t("chats"))}</span>
        ${unread > 0 ? `<span class="unread-badge">${unread}</span>` : ""}
      </button>
      <button type="button" class="topbar-nav-btn ${isFav ? "topbar-nav-btn--active" : ""}" data-action="open-favorites">
        ${icon(isFav ? "i-heart-fill" : "i-heart", 17, isFav ? "icon-btn--saved" : "")}
        <span>${esc(t("favorites"))}</span>
      </button>
      <button type="button" class="topbar-nav-btn ${isProf ? "topbar-nav-btn--active" : ""}" data-action="open-profile">
        ${icon("i-user", 17)}
        <span>${esc(t("profile"))}</span>
      </button>
    `;
  }

  function renderTopBar() {
    const uniShort = state.selectedCampus === "all" ? (state.lang === "ru" ? "Бишкек" : "Bishkek") : `${getUni(state.selectedCampus).short}, Bishkek`;
    return `
      <header class="topbar">
        <div class="topbar-inner">
          <button type="button" class="brand-btn" data-action="nav" data-route="home" aria-label="Campus Market home">
            <span class="brand-mark">${icon("i-logo", 26)}</span>
            <span>
              <span class="brand-wordmark">Campus Market</span>
              <span class="brand-campus">${esc(uniShort)}</span>
            </span>
          </button>

          <nav class="topbar-nav" aria-label="Desktop navigation">
            ${renderNavLinks()}
          </nav>

          <form class="topbar-search" data-form="topbar-search">
            <div class="search-wrap">
              <span class="search-ico">${icon("i-search", 16)}</span>
              <input class="input" type="search" name="q" value="${esc(state.filters.q)}" placeholder="${esc(t("searchPlaceholder"))}" aria-label="${esc(t("searchPlaceholder"))}">
            </div>
          </form>

          <div class="topbar-actions">
            <button type="button" class="btn btn--primary btn--compact desktop-only" data-action="open-create">
              ${icon("i-plus", 15)}
              <span>${esc(t("sell"))}</span>
            </button>

            <button type="button" class="icon-btn mobile-only ${state.route === "favorites" ? "icon-btn--saved" : ""}" data-action="open-favorites" aria-label="${esc(t("favorites"))}">
              ${icon(state.route === "favorites" ? "i-heart-fill" : "i-heart", 19)}
            </button>

            ${renderLangSwitch()}

            ${
              state.user
                ? `<button type="button" class="avatar-badge avatar-badge--sm desktop-only" style="border:none;cursor:pointer" data-action="nav" data-route="profile" aria-label="${esc(t("profile"))}">${esc(state.user.initials)}</button>`
                : `<button type="button" class="btn btn--secondary btn--compact desktop-only" data-action="nav" data-route="auth">${esc(t("signIn"))}</button>`
            }
          </div>
        </div>
        <nav class="topbar-tablet-nav" aria-label="Tablet navigation">
          <div class="topbar-tablet-nav-inner">
            ${renderNavLinks()}
          </div>
        </nav>
      </header>
    `;
  }

  function renderSubBar(title, rightHtml = "") {
    if (window.innerWidth >= 768 && state.route !== "onboarding") {
      return renderTopBar();
    }
    return `
      <header class="topbar topbar--sub">
        <div class="topbar-inner">
          <div class="subbar-left">
            <button type="button" class="icon-btn" data-action="back" aria-label="Back">
              ${icon("i-back", 20)}
            </button>
            <h1 class="subbar-title">${esc(title)}</h1>
          </div>
          <div class="topbar-actions">
            ${rightHtml}
          </div>
        </div>
      </header>
    `;
  }

  function renderBottomNav(active) {
    const unread = totalUnread();
    return `
      <nav class="bottom-nav" aria-label="Primary navigation">
        <button type="button" class="nav-item ${active === "home" ? "nav-item--active" : ""}" data-action="nav" data-route="home" aria-current="${active === "home" ? "page" : "false"}">
          <span class="nav-item-pill">${icon("i-home", 20)}</span>
          <span>${esc(t("home"))}</span>
        </button>
        <button type="button" class="nav-item ${active === "catalog" ? "nav-item--active" : ""}" data-action="nav" data-route="catalog" aria-current="${active === "catalog" ? "page" : "false"}">
          <span class="nav-item-pill">${icon("i-grid", 20)}</span>
          <span>${esc(t("catalog"))}</span>
        </button>
        <button type="button" class="nav-fab" data-action="open-create" aria-label="${esc(t("sell"))}">
          ${icon("i-plus", 22)}
        </button>
        <button type="button" class="nav-item ${active === "chats" ? "nav-item--active" : ""}" data-action="open-chats" aria-current="${active === "chats" ? "page" : "false"}">
          <span class="nav-item-pill">
            ${icon("i-chat", 20)}
            ${unread > 0 ? `<span class="unread-badge unread-badge--floating" style="top:-4px;right:0">${unread}</span>` : ""}
          </span>
          <span>${esc(t("chats"))}</span>
        </button>
        <button type="button" class="nav-item ${active === "profile" ? "nav-item--active" : ""}" data-action="open-profile" aria-current="${active === "profile" ? "page" : "false"}">
          <span class="nav-item-pill">${icon("i-user", 20)}</span>
          <span>${esc(t("profile"))}</span>
        </button>
      </nav>
    `;
  }

  function renderRequestRow(req) {
    const author = state.sellers[req.authorId] || state.sellers.u1;
    const isMine = state.user && req.authorId === state.user.id;
    return `
      <article class="request-row">
        <div class="request-main">
          <div style="display:flex;align-items:center;gap:var(--space-xs);flex-wrap:wrap">
            <span class="tag tag--swap">${esc(t("lookingFor"))}</span>
            <span class="tag tag--neutral">${esc(catLabel(req.category))}</span>
            <span class="tag tag--neutral">${esc(getUni(req.universityId).short)}</span>
          </div>
          <div class="product-title">${esc(req.title)}</div>
          <p style="font-size:var(--text-xs);color:var(--color-ink-2);max-width:65ch">${esc(req.description)}</p>
          <div class="request-meta">
            <span>${esc(author.name)}</span>
            ${author.isVerified ? `<span class="tag tag--verified">${icon("i-check", 10)} ${esc(t("verifiedShort"))}</span>` : ""}
            <span>${esc(req.pickupSpot)}</span>
            ${
              req.budget
                ? `<span class="request-budget">${esc(t("budgetUpTo"))} ${formatKgs(req.budget)}</span>`
                : `<span class="tag tag--swap">${esc(t("swapOpen"))}</span>`
            }
          </div>
        </div>
        ${
          !isMine
            ? `<button type="button" class="btn btn--secondary btn--compact" data-action="respond-request" data-id="${req.id}">
                 ${icon("i-chat", 15)}
                 <span>${esc(t("respondRequest"))}</span>
               </button>`
            : `<span class="tag tag--neutral">${esc(t("active"))}</span>`
        }
      </article>
    `;
  }

  // ===== SCREEN 1: AUTH =====
  function renderAuth() {
    return `
      <main class="app-main app-main--auth">
        <section class="auth-card" aria-labelledby="auth-heading">
          <div class="auth-top">
            <div class="brand-btn" style="cursor:default">
              <span class="brand-mark">${icon("i-logo", 26)}</span>
              <span>
                <span class="brand-wordmark">Campus Market</span>
                <span class="brand-campus">AIU, Bishkek</span>
              </span>
            </div>
            ${renderLangSwitch()}
          </div>

          <div class="auth-head">
            <h1 id="auth-heading">${esc(t("authTitle"))}</h1>
            <p>${esc(t("authSub"))}</p>
          </div>

          <form class="auth-form" data-form="auth-gmail" novalidate>
            <div class="field-group">
              <label class="field-label" for="auth-email">${esc(t("gmailLabel"))}</label>
              <input
                id="auth-email"
                name="email"
                type="email"
                autocomplete="email"
                class="input"
                value="${esc(state.authEmailInput)}"
                placeholder="${esc(t("gmailPlaceholder"))}"
                required
              >
              ${state.authError ? `<div class="field-error" role="alert">${esc(state.authError)}</div>` : ""}
            </div>

            <button type="submit" class="btn btn--primary btn--full">${esc(t("confirmGmail"))}</button>

            <div class="demo-fills">
              <span>${esc(t("quickTest"))}</span>
              <button type="button" class="demo-chip" data-action="fill-email" data-email="alina@alatoo.edu.kg">alina@alatoo.edu.kg</button>
              <button type="button" class="demo-chip" data-action="fill-email" data-email="student@gmail.com">student@gmail.com</button>
            </div>

            <div class="verify-note">
              ${icon("i-check", 16)}
              <span>${esc(t("gmailHint"))}</span>
            </div>
          </form>

          <div class="auth-divider">${esc(t("or"))}</div>

          <button type="button" class="btn btn--telegram btn--full" data-action="auth-telegram">
            ${icon("i-tg", 16)}
            <span>${esc(t("continueTelegram"))}</span>
          </button>

          <div class="auth-footer">
            <button type="button" class="link-btn" data-action="auth-guest">${esc(t("browseGuest"))}</button>
            <span>${esc(t("freeStudents"))}</span>
          </div>
        </section>
      </main>
    `;
  }

  // ===== SCREEN 2: ONBOARDING =====
  function renderOnboarding() {
    const q = state.onboardingSearch.trim().toLowerCase();
    const list = UNIVERSITIES.filter(
      (u) => !q || u.short.toLowerCase().includes(q) || u.en.toLowerCase().includes(q) || u.ru.toLowerCase().includes(q)
    );
    return `
      ${renderSubBar(t("selectUniTitle"), `<span class="tag tag--neutral">${esc(t("requiredStep"))}</span>`)}
      <main class="app-main">
        <div class="narrow-page">
          <p style="font-size:var(--text-sm);color:var(--color-ink-2)">${esc(t("selectUniSub"))}</p>

          <div class="search-wrap">
            <span class="search-ico">${icon("i-search", 16)}</span>
            <input class="input" type="search" data-input="onboarding-search" value="${esc(state.onboardingSearch)}" placeholder="${esc(t("searchUni"))}" aria-label="${esc(t("searchUni"))}">
          </div>

          <div class="uni-list" role="radiogroup" aria-label="${esc(t("university"))}">
            ${list
              .map((u) => {
                const sel = state.onboardingSelectedUni === u.id;
                return `
                  <button type="button" class="uni-option ${sel ? "uni-option--selected" : ""}" role="radio" aria-checked="${sel}" data-action="pick-uni" data-uni="${u.id}">
                    <span class="uni-code">${esc(u.short)}</span>
                    <span>
                      <strong style="display:block;font-size:var(--text-sm)">${esc(state.lang === "ru" ? u.ru : u.en)}</strong>
                      <span style="display:block;font-size:var(--text-2xs);color:var(--color-ink-2)">${esc(state.lang === "ru" ? u.cityRu : u.cityEn)}</span>
                    </span>
                    <span class="radio-mark" aria-hidden="true"></span>
                  </button>
                `;
              })
              .join("")}
          </div>

          <button type="button" class="btn btn--primary btn--full" data-action="complete-onboarding" ${!state.onboardingSelectedUni ? "disabled" : ""}>
            ${esc(t("continueToMarket"))}
          </button>
        </div>
      </main>
    `;
  }

  // ===== SCREEN 3: HOME =====
  function renderHome() {
    const campusListings = state.listings
      .filter((i) => i.status === "active" && (state.selectedCampus === "all" || i.universityId === state.selectedCampus))
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, 6);

    const campusRequests = state.requests
      .filter((r) => state.selectedCampus === "all" || r.universityId === state.selectedCampus)
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, 3);

    const campusLabel = state.selectedCampus === "all" ? t("allUniversities") : getUni(state.selectedCampus).short;

    return `
      ${renderTopBar()}
      <main class="app-main app-main--with-tabbar">
        <div class="stack-md">
          ${
            !state.user
              ? `<div class="notice-banner">
                   <span>${esc(t("guestNotice"))}</span>
                   <button type="button" class="btn btn--primary btn--compact" data-action="nav" data-route="auth">${esc(t("signIn"))}</button>
                 </div>`
              : ""
          }

          <form class="mobile-only" data-form="home-search">
            <div class="search-wrap">
              <span class="search-ico">${icon("i-search", 16)}</span>
              <input class="input" type="search" name="q" value="${esc(state.filters.q)}" placeholder="${esc(t("searchPlaceholder"))}" aria-label="${esc(t("searchPlaceholder"))}">
              <button type="button" class="icon-btn search-action" data-action="nav" data-route="filters" aria-label="${esc(t("filters"))}">
                ${icon("i-filter", 18)}
              </button>
            </div>
          </form>

          <div class="section-head">
            <h2>${esc(t("categories"))}</h2>
            <select class="select" style="width:auto;min-height:36px;font-size:var(--text-xs)" data-change="campus-select" aria-label="${esc(t("university"))}">
              <option value="all" ${state.selectedCampus === "all" ? "selected" : ""}>${esc(t("allUniversities"))}</option>
              ${UNIVERSITIES.map((u) => `<option value="${u.id}" ${state.selectedCampus === u.id ? "selected" : ""}>${esc(u.short)}</option>`).join("")}
            </select>
          </div>

          <div class="cat-grid">
            ${CATEGORIES.map(
              (c) => `
                <button type="button" class="cat-tile ${c.tone}" data-action="open-category" data-category="${c.id}">
                  ${icon(c.icon, 20)}
                  <span>${esc(state.lang === "ru" ? c.ru : c.en)}</span>
                </button>
              `
            ).join("")}
          </div>

          <div class="section-head">
            <h2>${esc(t("freshAt"))} ${esc(campusLabel)}</h2>
            <button type="button" class="link-btn" data-action="open-catalog-tab" data-tab="listings">${esc(t("seeAll"))}</button>
          </div>

          <div class="product-grid">
            ${campusListings.map((item) => renderProductTile(item)).join("")}
          </div>

          <div class="section-head" style="padding-top:var(--space-sm)">
            <h2>${esc(t("requestsAt"))} ${esc(campusLabel)}</h2>
            <button type="button" class="link-btn" data-action="open-catalog-tab" data-tab="requests">${esc(t("seeAll"))}</button>
          </div>

          <div class="request-list">
            ${campusRequests.map(renderRequestRow).join("")}
          </div>
        </div>
      </main>
      ${renderBottomNav("home")}
    `;
  }

  function renderProductTile(item) {
    const isFav = state.favorites.includes(item.id);
    const isSold = item.status === "sold";
    return `
      <article class="product-tile ${isSold ? "listing-row--sold" : ""}">
        <button type="button" class="product-tile-btn" data-action="open-detail" data-id="${item.id}">
          <div class="product-tile-media">
            <img src="${esc(item.photo)}" width="320" height="240" alt="${esc(item.title)}">
          </div>
          <div class="product-tile-body">
            <div class="product-title">${esc(item.title)}</div>
            <div class="product-meta">
              <span>${esc(condLabel(item.condition))}</span>
              <span>${esc(getUni(item.universityId).short)}</span>
            </div>
            <div class="product-bottom">
              ${formatPriceEl(item)}
              ${isSold ? `<span class="tag tag--sold">${esc(t("sold"))}</span>` : ""}
            </div>
          </div>
        </button>
        <button type="button" class="icon-btn ${isFav ? "icon-btn--saved" : ""}" style="position:absolute;top:var(--space-xs);right:var(--space-xs);background-color:var(--color-surface)" data-action="toggle-fav" data-id="${item.id}" aria-label="${esc(isFav ? t("savedFav") : t("saveFav"))}">
          ${icon(isFav ? "i-heart-fill" : "i-heart", 17)}
        </button>
      </article>
    `;
  }

  function renderListingRow(item) {
    const isFav = state.favorites.includes(item.id);
    const isSold = item.status === "sold";
    return `
      <article class="listing-row ${isSold ? "listing-row--sold" : ""}">
        <img class="listing-thumb" src="${esc(item.photo)}" width="76" height="76" alt="${esc(item.title)}" data-action="open-detail" data-id="${item.id}">
        <div class="listing-info" data-action="open-detail" data-id="${item.id}">
          <div class="product-title">${esc(item.title)}</div>
          <div class="product-meta">
            <span>${esc(condLabel(item.condition))}</span>
            <span>${esc(getUni(item.universityId).short)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:var(--space-xs);margin-top:var(--space-3xs)">
            ${formatPriceEl(item)}
            ${isSold ? `<span class="tag tag--sold">${esc(t("sold"))}</span>` : ""}
          </div>
        </div>
        <button type="button" class="icon-btn ${isFav ? "icon-btn--saved" : ""}" data-action="toggle-fav" data-id="${item.id}" aria-label="${esc(isFav ? t("savedFav") : t("saveFav"))}">
          ${icon(isFav ? "i-heart-fill" : "i-heart", 18)}
        </button>
      </article>
    `;
  }

  // ===== SCREEN 4: BROWSE LISTINGS & STUDENT REQUESTS =====
  function renderCatalog() {
    const results = getFilteredListings();
    const reqResults = getFilteredRequests();
    const isReqTab = state.catalogTab === "requests";

    return `
      ${renderTopBar()}
      <main class="app-main app-main--with-tabbar">
        <div class="stack-md">
          <div class="section-head">
            <h2>${esc(t("browseListings"))}</h2>
            <div style="display:flex;align-items:center;gap:var(--space-xs)">
              <button type="button" class="btn btn--secondary btn--compact mobile-only" data-action="nav" data-route="filters">
                ${icon("i-filter", 15)}
                <span>${esc(t("filters"))}</span>
              </button>
              ${
                !isReqTab
                  ? `<select class="select" style="width:auto;min-height:36px;font-size:var(--text-xs)" data-change="filter-sort" aria-label="Sort">
                       <option value="newest" ${state.filters.sort === "newest" ? "selected" : ""}>${esc(t("sortNewest"))}</option>
                       <option value="price_asc" ${state.filters.sort === "price_asc" ? "selected" : ""}>${esc(t("sortLow"))}</option>
                       <option value="price_desc" ${state.filters.sort === "price_desc" ? "selected" : ""}>${esc(t("sortHigh"))}</option>
                     </select>`
                  : `<button type="button" class="btn btn--primary btn--compact" data-action="open-create-request">${esc(t("postRequestBtn"))}</button>`
              }
            </div>
          </div>

          <div class="segmented" style="grid-template-columns:repeat(2,minmax(0,1fr));max-width:360px">
            <button type="button" class="seg-btn ${!isReqTab ? "seg-btn--active" : ""}" data-action="catalog-tab" data-tab="listings">${esc(t("tabListings"))} (${results.length})</button>
            <button type="button" class="seg-btn ${isReqTab ? "seg-btn--active" : ""}" data-action="catalog-tab" data-tab="requests">${esc(t("tabRequests"))} (${reqResults.length})</button>
          </div>

          <div class="cat-grid cat-grid--catalog">
            <button type="button" class="cat-tile ${state.filters.category === "all" ? "cat-tile--active" : ""}" data-action="filter-cat" data-val="all">
              ${icon("i-grid", 20)}
              <span>${esc(t("all"))}</span>
            </button>
            ${CATEGORIES.map(
              (c) => `<button type="button" class="cat-tile ${state.filters.category === c.id ? "cat-tile--active" : c.tone}" data-action="filter-cat" data-val="${c.id}">${icon(c.icon, 20)}<span>${esc(state.lang === "ru" ? c.ru : c.en)}</span></button>`
            ).join("")}
          </div>

          <div class="chip-row chip-row--wrap-desktop">
            <button type="button" class="chip ${state.filters.university === "all" ? "chip--active" : ""}" data-action="filter-uni" data-val="all">${esc(t("all"))}</button>
            ${UNIVERSITIES.map(
              (u) => `<button type="button" class="chip ${state.filters.university === u.id ? "chip--active" : ""}" data-action="filter-uni" data-val="${u.id}">${esc(u.short)}</button>`
            ).join("")}
          </div>

          <div class="catalog-layout">
            <aside class="catalog-sidebar" aria-label="${esc(t("filters"))}">
              <div class="section-head">
                <h3 style="font-size:var(--text-base)">${esc(t("filters"))}</h3>
                <button type="button" class="link-btn" data-action="reset-filters">${esc(t("reset"))}</button>
              </div>
              ${renderFilterFields("sidebar")}
            </aside>

            <div>
              ${
                isReqTab
                  ? reqResults.length === 0
                    ? `<div class="empty-state">
                         <p>${esc(t("noResults"))}</p>
                         <button type="button" class="btn btn--secondary" data-action="reset-filters">${esc(t("clearAndShowAll"))}</button>
                       </div>`
                    : `<div class="request-list">${reqResults.map(renderRequestRow).join("")}</div>`
                  : results.length === 0
                    ? `<div class="empty-state">
                         <p>${esc(t("noResults"))}</p>
                         <button type="button" class="btn btn--secondary" data-action="reset-filters">${esc(t("clearAndShowAll"))}</button>
                       </div>`
                    : `<div class="listing-stack mobile-only">${results.map(renderListingRow).join("")}</div>
                       <div class="product-grid desktop-grid">${results.map(renderProductTile).join("")}</div>`
              }
            </div>
          </div>
        </div>
      </main>
      ${renderBottomNav("catalog")}
    `;
  }

  function renderFilterFields(prefix) {
    const f = state.filters;
    return `
      <div class="field-group">
        <label class="field-label" for="${prefix}-q">${esc(t("searchFilters"))}</label>
        <input id="${prefix}-q" class="input" type="search" value="${esc(f.q)}" placeholder="${esc(t("searchPlaceholder"))}" data-filter-field="q">
      </div>
      <div class="field-group">
        <span class="field-label">${esc(t("dealType"))}</span>
        <div class="segmented segmented--4">
          ${[
            ["all", t("all")],
            ["sell", t("dealSell")],
            ["swap", t("dealSwap")],
            ["free", t("dealFree")],
          ]
            .map(([v, l]) => `<button type="button" class="seg-btn ${f.dealType === v ? "seg-btn--active" : ""}" data-action="filter-deal" data-val="${v}">${esc(l)}</button>`)
            .join("")}
        </div>
      </div>
      <div class="field-group">
        <label class="field-label" for="${prefix}-uni">${esc(t("university"))}</label>
        <select id="${prefix}-uni" class="select" data-filter-field="university">
          <option value="all" ${f.university === "all" ? "selected" : ""}>${esc(t("allUniversities"))}</option>
          ${UNIVERSITIES.map((u) => `<option value="${u.id}" ${f.university === u.id ? "selected" : ""}>${esc(u.short)} (${esc(state.lang === "ru" ? u.ru : u.en)})</option>`).join("")}
        </select>
      </div>
      <div class="field-group">
        <span class="field-label">${esc(t("priceRange"))}</span>
        <div class="form-row-2">
          <input class="input num" type="number" inputmode="numeric" placeholder="Min" value="${esc(f.minPrice)}" data-filter-field="minPrice" aria-label="Min price">
          <input class="input num" type="number" inputmode="numeric" placeholder="Max" value="${esc(f.maxPrice)}" data-filter-field="maxPrice" aria-label="Max price">
        </div>
      </div>
      <div class="field-group">
        <label class="field-label" for="${prefix}-cond">${esc(t("condition"))}</label>
        <select id="${prefix}-cond" class="select" data-filter-field="condition">
          <option value="all" ${f.condition === "all" ? "selected" : ""}>${esc(t("anyCondition"))}</option>
          ${CONDITIONS.map((c) => `<option value="${c.id}" ${f.condition === c.id ? "selected" : ""}>${esc(state.lang === "ru" ? c.ru : c.en)}</option>`).join("")}
        </select>
      </div>
      <div class="field-group">
        <label class="field-label" for="${prefix}-lang">${esc(t("bookLanguage"))}</label>
        <select id="${prefix}-lang" class="select" data-filter-field="language">
          <option value="all" ${f.language === "all" ? "selected" : ""}>${esc(t("anyLanguage"))}</option>
          ${BOOK_LANGS.map((l) => `<option value="${l.id}" ${f.language === l.id ? "selected" : ""}>${esc(state.lang === "ru" ? l.ru : l.en)}</option>`).join("")}
        </select>
      </div>
    `;
  }

  // ===== SCREEN 5: MOBILE SEARCH & FILTERS =====
  function renderFiltersScreen() {
    const count = state.catalogTab === "requests" ? getFilteredRequests().length : getFilteredListings().length;
    return `
      ${renderSubBar(t("searchFilters"), `<button type="button" class="link-btn" data-action="reset-filters">${esc(t("reset"))}</button>`)}
      <main class="app-main">
        <div class="narrow-page">
          ${renderFilterFields("mob")}
          <div class="form-row-2" style="padding-top:var(--space-sm)">
            <button type="button" class="btn btn--secondary" data-action="reset-filters">${esc(t("clear"))}</button>
            <button type="button" class="btn btn--primary" data-action="nav" data-route="catalog">${esc(t("applyFilters"))} (${count})</button>
          </div>
        </div>
      </main>
    `;
  }

  // ===== SCREEN 6: PRODUCT DETAILS =====
  function renderDetail() {
    const item = state.listings.find((l) => l.id === state.activeListingId) || state.listings[0];
    const seller = state.sellers[item.sellerId] || state.sellers.u2;
    const isFav = state.favorites.includes(item.id);
    const isMine = state.user && item.sellerId === state.user.id;
    const stars = Array.from({ length: 5 }, () => icon("i-star", 14)).join("");

    return `
      ${renderSubBar(
        t("productDetails"),
        `<button type="button" class="icon-btn ${isFav ? "icon-btn--saved" : ""}" data-action="toggle-fav" data-id="${item.id}" aria-label="${esc(isFav ? t("savedFav") : t("saveFav"))}">
           ${icon(isFav ? "i-heart-fill" : "i-heart", 19)}
         </button>`
      )}
      <main class="app-main">
        <div class="detail-layout">
          <div class="stack-md">
            <div class="detail-photo-frame">
              <img src="${esc(item.photo)}" width="720" height="540" alt="${esc(item.title)}">
              <span class="photo-counter">1 / 1</span>
            </div>
            <div class="well-box">
              <h2 style="font-family:var(--font-display);font-size:var(--text-md)">${esc(t("description"))}</h2>
              <p style="font-size:var(--text-sm);color:var(--color-ink-2);max-width:65ch">${esc(item.description)}</p>
            </div>
          </div>

          <div class="detail-panel">
            <div style="display:flex;gap:var(--space-xs);flex-wrap:wrap">
              <span class="tag tag--neutral">${esc(catLabel(item.category))}</span>
              <span class="tag tag--neutral">${esc(condLabel(item.condition))}</span>
              ${item.status === "sold" ? `<span class="tag tag--sold">${esc(t("sold"))}</span>` : ""}
            </div>

            <h2 style="font-family:var(--font-display);font-size:var(--text-xl);line-height:1.15">${esc(item.title)}</h2>
            <div>
              ${
                item.dealType === "sell"
                  ? `<span class="price-figure price-figure--lg">${formatKgs(item.price)}</span>`
                  : formatPriceEl(item)
              }
            </div>

            <dl class="spec-list">
              <div class="spec-row"><dt>${esc(t("condition"))}</dt><dd>${esc(condLabel(item.condition))}</dd></div>
              ${item.language ? `<div class="spec-row"><dt>${esc(t("bookLanguage"))}</dt><dd>${esc(langLabel(item.language))}</dd></div>` : ""}
              <div class="spec-row"><dt>${esc(t("university"))}</dt><dd>${esc(uniName(item.universityId))}</dd></div>
              ${item.pickupSpot ? `<div class="spec-row"><dt>${esc(t("pickupSpot"))}</dt><dd>${esc(item.pickupSpot)}</dd></div>` : ""}
            </dl>

            <div class="stack-sm">
              ${
                isMine
                  ? `<button type="button" class="btn btn--primary btn--full" data-action="edit-listing" data-id="${item.id}">${esc(t("editListing"))}</button>`
                  : `<button type="button" class="btn btn--primary btn--full" data-action="message-seller" data-id="${item.id}" ${item.status === "sold" ? "disabled" : ""}>
                       ${icon("i-chat", 17)}
                       <span>${esc(t("messageSeller"))}</span>
                     </button>`
              }
              <button type="button" class="btn btn--secondary btn--full" data-action="toggle-fav" data-id="${item.id}">
                ${icon(isFav ? "i-heart-fill" : "i-heart", 17, isFav ? "icon-btn--saved" : "")}
                <span>${esc(isFav ? t("savedFav") : t("saveFav"))}</span>
              </button>
            </div>

            <div class="seller-strip">
              <span class="avatar-badge">${esc(seller.initials)}</span>
              <div style="flex:1;min-width:0">
                <div style="display:flex;align-items:center;gap:var(--space-xs);flex-wrap:wrap">
                  <strong style="font-size:var(--text-sm)">${esc(seller.name)}</strong>
                  ${
                    seller.isVerified
                      ? `<span class="tag tag--verified">${icon("i-check", 11)} ${esc(t("verifiedShort"))} ${esc(getUni(seller.universityId).short)}</span>`
                      : `<span class="tag tag--neutral">${esc(getUni(seller.universityId).short)}</span>`
                  }
                </div>
                <div class="rating-row">
                  <span class="stars">${stars}</span>
                  <span>${seller.rating.toFixed(1)} (${seller.reviews} ${esc(t("reviews"))})</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    `;
  }

  // ===== SCREEN 7: CREATE / EDIT LISTING OR STUDENT REQUEST =====
  function renderCreateForm() {
    const f = state.form;
    const isEdit = Boolean(state.editingListingId);
    const isReq = !isEdit && f.mode === "request";

    return `
      ${renderSubBar(isEdit ? t("editListingTitle") : t("createListing"))}
      <main class="app-main">
        <form class="narrow-page" data-form="listing-form" novalidate>
          ${
            !isEdit
              ? `<div class="segmented" style="grid-template-columns:repeat(2,minmax(0,1fr))">
                   <button type="button" class="seg-btn ${!isReq ? "seg-btn--active" : ""}" data-action="form-mode" data-val="listing">${esc(t("postModeListing"))}</button>
                   <button type="button" class="seg-btn ${isReq ? "seg-btn--active" : ""}" data-action="form-mode" data-val="request">${esc(t("postModeRequest"))}</button>
                 </div>`
              : ""
          }

          ${
            !isReq
              ? `
                <div class="field-group">
                  <span class="field-label">${esc(t("photos"))}</span>
                  <div class="photo-picker">
                    <label class="photo-upload-label">
                      ${icon("i-camera", 20)}
                      <span>${esc(t("uploadPhoto"))}</span>
                      <input type="file" accept="image/*" class="sr-only" data-change="upload-photo">
                    </label>
                    ${SAMPLE_PHOTOS.map(
                      (p) => `
                        <button type="button" class="photo-choice ${f.photo === p.src ? "photo-choice--selected" : ""}" data-action="pick-photo" data-src="${p.src}" aria-label="${esc(state.lang === "ru" ? p.labelRu : p.labelEn)}">
                          <img src="${p.src}" width="72" height="72" alt="">
                        </button>
                      `
                    ).join("")}
                  </div>
                </div>

                <div class="field-group">
                  <span class="field-label">${esc(t("dealType"))}</span>
                  <div class="segmented">
                    ${[
                      ["sell", t("dealSell")],
                      ["swap", t("dealSwap")],
                      ["free", t("dealFree")],
                    ]
                      .map(([v, l]) => `<button type="button" class="seg-btn ${f.dealType === v ? "seg-btn--active" : ""}" data-action="form-deal" data-val="${v}">${esc(l)}</button>`)
                      .join("")}
                  </div>
                </div>
              `
              : ""
          }

          <div class="field-group">
            <label class="field-label" for="lf-title">${esc(t("title"))}</label>
            <input id="lf-title" name="title" class="input" type="text" value="${esc(f.title)}" placeholder="${esc(isReq ? t("requestTitlePlaceholder") : t("titlePlaceholder"))}" data-form-field="title" required>
          </div>

          <div class="form-row-2">
            <div class="field-group">
              <label class="field-label" for="lf-cat">${esc(t("category"))}</label>
              <select id="lf-cat" name="category" class="select" data-form-field="category">
                ${CATEGORIES.map((c) => `<option value="${c.id}" ${f.category === c.id ? "selected" : ""}>${esc(state.lang === "ru" ? c.ru : c.en)}</option>`).join("")}
              </select>
            </div>
            ${
              isReq
                ? `<div class="field-group">
                     <label class="field-label" for="lf-price">${esc(t("budgetLabel"))}</label>
                     <input id="lf-price" name="price" class="input num" type="number" inputmode="numeric" value="${esc(f.price)}" placeholder="${esc(t("budgetPlaceholder"))}" data-form-field="price">
                   </div>`
                : f.dealType === "sell"
                  ? `<div class="field-group">
                       <label class="field-label" for="lf-price">${esc(t("priceKgs"))}</label>
                       <input id="lf-price" name="price" class="input num" type="number" inputmode="numeric" value="${esc(f.price)}" placeholder="${esc(t("pricePlaceholder"))}" data-form-field="price" required>
                     </div>`
                  : `<div class="field-group">
                       <span class="field-label">${esc(t("dealType"))}</span>
                       <div class="input" style="background-color:var(--color-paper-2);border-color:transparent;display:flex;align-items:center">
                         ${f.dealType === "swap" ? `<span class="tag tag--swap">${esc(t("dealSwap"))}</span>` : `<span class="tag tag--free">${esc(t("dealFree"))}</span>`}
                       </div>
                     </div>`
            }
          </div>

          ${
            !isReq
              ? `
                <div class="form-row-2">
                  <div class="field-group">
                    <label class="field-label" for="lf-cond">${esc(t("condition"))}</label>
                    <select id="lf-cond" name="condition" class="select" data-form-field="condition">
                      ${CONDITIONS.map((c) => `<option value="${c.id}" ${f.condition === c.id ? "selected" : ""}>${esc(state.lang === "ru" ? c.ru : c.en)}</option>`).join("")}
                    </select>
                  </div>
                  ${
                    f.category === "textbooks"
                      ? `<div class="field-group">
                           <label class="field-label" for="lf-lang">${esc(t("bookLanguage"))}</label>
                           <select id="lf-lang" name="language" class="select" data-form-field="language">
                             ${BOOK_LANGS.map((l) => `<option value="${l.id}" ${f.language === l.id ? "selected" : ""}>${esc(state.lang === "ru" ? l.ru : l.en)}</option>`).join("")}
                           </select>
                         </div>`
                      : `<div class="field-group">
                           <label class="field-label" for="lf-uni">${esc(t("university"))}</label>
                           <select id="lf-uni" name="universityId" class="select" data-form-field="universityId">
                             ${UNIVERSITIES.map((u) => `<option value="${u.id}" ${f.universityId === u.id ? "selected" : ""}>${esc(u.short)}</option>`).join("")}
                           </select>
                         </div>`
                  }
                </div>
              `
              : ""
          }

          ${
            isReq || f.category === "textbooks"
              ? `<div class="field-group">
                   <label class="field-label" for="lf-uni2">${esc(t("university"))}</label>
                   <select id="lf-uni2" name="universityId" class="select" data-form-field="universityId">
                     ${UNIVERSITIES.map((u) => `<option value="${u.id}" ${f.universityId === u.id ? "selected" : ""}>${esc(u.short)} (${esc(state.lang === "ru" ? u.ru : u.en)})</option>`).join("")}
                   </select>
                 </div>`
              : ""
          }

          <div class="field-group">
            <label class="field-label" for="lf-spot">${esc(t("pickupSpot"))}</label>
            <input id="lf-spot" name="pickupSpot" class="input" type="text" value="${esc(f.pickupSpot)}" placeholder="${esc(t("pickupPlaceholder"))}" data-form-field="pickupSpot">
          </div>

          <div class="field-group">
            <label class="field-label" for="lf-desc">${esc(t("description"))}</label>
            <textarea id="lf-desc" name="description" class="textarea" placeholder="${esc(isReq ? t("requestDescPlaceholder") : t("descPlaceholder"))}" data-form-field="description">${esc(f.description)}</textarea>
          </div>

          ${f.error ? `<div class="field-error" role="alert">${esc(f.error)}</div>` : ""}

          <button type="submit" class="btn btn--primary btn--full">${esc(isEdit ? t("saveChanges") : isReq ? t("publishRequest") : t("postListing"))}</button>
        </form>
      </main>
    `;
  }

  // ===== SCREENS 8 & 9: CHATS =====
  function renderChats() {
    const filtered = state.chats.filter((c) => state.chatFilter === "all" || c.role === state.chatFilter);
    const activeChat = state.chats.find((c) => c.id === state.activeChatId) || filtered[0] || null;
    const activeListing = activeChat && activeChat.listingId ? state.listings.find((l) => l.id === activeChat.listingId) : null;
    const activeRequest = activeChat && activeChat.requestId ? state.requests.find((r) => r.id === activeChat.requestId) : null;
    const activePeer = activeChat ? state.sellers[activeChat.peerId] : null;
    const isDesktop = window.innerWidth >= 1024;
    const showList = isDesktop || !state.mobileChatOpen;
    const showRoom = isDesktop || state.mobileChatOpen;

    return `
      ${
        !isDesktop && state.mobileChatOpen && activePeer
          ? renderSubBar(
              activePeer.name,
              `<span role="status" style="font-size:var(--text-2xs);font-weight:600;color:var(--color-success)">${esc(t("online"))}</span>`
            )
          : renderTopBar()
      }
      <main class="app-main ${!state.mobileChatOpen ? "app-main--with-tabbar" : ""}">
        ${
          state.chats.length === 0
            ? `<div class="empty-state">
                 <p>${esc(t("noChats"))}</p>
                 <button type="button" class="btn btn--primary" data-action="nav" data-route="catalog">${esc(t("goCatalog"))}</button>
               </div>`
            : `<div class="chats-shell">
                 <aside class="chats-list-pane ${showList ? "" : "is-hidden"}" aria-label="${esc(t("chats"))}">
                   <div style="padding:var(--space-md);border-bottom:1px solid var(--color-rule);display:flex;flex-direction:column;gap:var(--space-sm)">
                     <div style="display:flex;justify-content:space-between;align-items:center">
                       <h2 style="font-family:var(--font-display);font-size:var(--text-lg)">${esc(t("chats"))}</h2>
                       ${totalUnread() > 0 ? `<span class="tag tag--sold num">${totalUnread()} ${esc(t("unread"))}</span>` : ""}
                     </div>
                     <div class="chip-row">
                       ${[
                         ["all", t("allThreads")],
                         ["buying", t("buying")],
                         ["selling", t("selling")],
                       ]
                         .map(([v, l]) => `<button type="button" class="chip ${state.chatFilter === v ? "chip--active" : ""}" data-action="chat-filter" data-val="${v}">${esc(l)}</button>`)
                         .join("")}
                     </div>
                   </div>
                   <div>
                     ${filtered
                       .map((c) => {
                         const item = c.listingId ? state.listings.find((l) => l.id === c.listingId) : null;
                         const req = c.requestId ? state.requests.find((r) => r.id === c.requestId) : null;
                         const peer = state.sellers[c.peerId];
                         const last = c.messages[c.messages.length - 1];
                         const isAct = activeChat && activeChat.id === c.id;
                         const subjectTitle = item ? item.title : req ? `${t("requestLabel")}: ${req.title}` : "";
                         const thumbSrc = item ? item.photo : SAMPLE_PHOTOS[4].src;
                         return `
                           <button type="button" class="chat-thread ${isAct ? "chat-thread--active" : ""}" data-action="open-chat" data-id="${c.id}">
                             <img class="chat-thumb" src="${esc(thumbSrc)}" width="54" height="54" alt="">
                             <div style="min-width:0;display:flex;flex-direction:column;gap:var(--space-3xs)">
                               <div style="display:flex;justify-content:space-between;align-items:baseline;gap:var(--space-xs)">
                                 <strong style="font-size:var(--text-sm)">${esc(peer ? peer.name : "Student")}</strong>
                                 <span class="num" style="font-size:var(--text-2xs);color:var(--color-muted)">${esc(last ? last.time : "")}</span>
                               </div>
                               <div style="font-size:var(--text-2xs);font-weight:600;color:var(--color-accent);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(subjectTitle)}</div>
                               <div style="display:flex;justify-content:space-between;align-items:center;gap:var(--space-xs)">
                                 <span style="font-size:var(--text-xs);color:var(--color-ink-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(last ? last.text : "")}</span>
                                 ${c.unread > 0 ? `<span class="unread-badge">${c.unread}</span>` : ""}
                               </div>
                             </div>
                           </button>
                         `;
                       })
                       .join("")}
                   </div>
                 </aside>

                 <section class="chats-room-pane ${showRoom ? "" : "is-hidden"}" aria-label="Chat messages">
                   ${
                     activeChat && activePeer && (activeListing || activeRequest)
                       ? `
                         <div class="chat-pinned">
                           ${
                             activeListing
                               ? `
                                 <button type="button" class="brand-btn" data-action="open-detail" data-id="${activeListing.id}">
                                   <img src="${esc(activeListing.photo)}" width="42" height="42" style="width:42px;height:42px;border-radius:var(--radius-xs);object-fit:cover" alt="">
                                   <span>
                                     <strong style="display:block;font-size:var(--text-sm)">${esc(activeListing.title)}</strong>
                                     <span style="display:block;font-size:var(--text-2xs);color:var(--color-ink-2)">${activeListing.dealType === "sell" ? formatKgs(activeListing.price) : esc(activeListing.dealType === "swap" ? t("dealSwap") : t("dealFree"))}, ${esc(activeListing.pickupSpot || getUni(activeListing.universityId).short)}</span>
                                   </span>
                                 </button>
                                 ${
                                   state.user && activeListing.sellerId === state.user.id && activeListing.status === "active"
                                     ? `<button type="button" class="btn btn--primary btn--compact" data-action="quick-mark-sold" data-id="${activeListing.id}">${esc(t("markSold"))}</button>`
                                     : activeListing.status === "sold"
                                       ? `<span class="tag tag--sold">${esc(t("sold"))}</span>`
                                       : ""
                                 }
                               `
                               : `
                                 <div style="min-width:0">
                                   <span class="tag tag--swap">${esc(t("lookingFor"))} (${esc(getUni(activeRequest.universityId).short)})</span>
                                   <strong style="display:block;font-size:var(--text-sm);margin-top:var(--space-3xs)">${esc(activeRequest.title)}</strong>
                                   <span style="display:block;font-size:var(--text-2xs);color:var(--color-ink-2)">${activeRequest.budget ? `${esc(t("budgetUpTo"))} ${formatKgs(activeRequest.budget)}` : esc(t("swapOpen"))}, ${esc(activeRequest.pickupSpot)}</span>
                                 </div>
                               `
                           }
                         </div>

                         <div class="chat-stream">
                           <span class="chat-day-label">${esc(t("today"))}</span>
                           ${activeChat.messages
                             .map(
                               (m) => `
                                 <div class="bubble ${m.from === "me" ? "bubble--out" : "bubble--in"}">
                                   <span>${esc(m.text)}</span>
                                   <span class="bubble-time">
                                     ${esc(m.time)}
                                     ${m.from === "me" ? icon("i-check2", 14) : ""}
                                   </span>
                                 </div>
                               `
                             )
                             .join("")}
                         </div>

                         <form class="chat-composer" data-form="send-message" data-chat-id="${activeChat.id}">
                           <input class="input" name="body" type="text" placeholder="${esc(t("typeMessage"))}" aria-label="${esc(t("typeMessage"))}" autocomplete="off">
                           <button type="submit" class="btn btn--primary btn--compact">
                             ${icon("i-send", 15)}
                             <span>${esc(t("send"))}</span>
                           </button>
                         </form>
                       `
                       : ""
                   }
                 </section>
               </div>`
        }
      </main>
      ${!state.mobileChatOpen ? renderBottomNav("chats") : ""}
    `;
  }

  // ===== SCREEN 10: FAVORITES (Full responsive grid on Tablet/Desktop + large rows on Mobile) =====
  function renderFavorites() {
    const favItems = state.listings.filter((l) => state.favorites.includes(l.id));
    return `
      ${renderSubBar(t("favorites"), `<span class="tag tag--neutral num">${favItems.length} ${esc(t("savedCount"))}</span>`)}
      <main class="app-main app-main--with-tabbar">
        <div class="stack-md">
          <div class="section-head section-head--desktop">
            <h2>${esc(t("favorites"))}</h2>
            <span class="tag tag--neutral num">${favItems.length} ${esc(t("savedCount"))}</span>
          </div>
          ${
            favItems.length === 0
              ? `<div class="empty-state">
                   <h2>${esc(t("emptyFavTitle"))}</h2>
                   <p>${esc(t("emptyFavSub"))}</p>
                   <button type="button" class="btn btn--primary" data-action="nav" data-route="catalog">${esc(t("goCatalog"))}</button>
                 </div>`
              : `<div class="listing-stack mobile-only">${favItems.map(renderListingRow).join("")}</div>
                 <div class="product-grid desktop-grid">${favItems.map(renderProductTile).join("")}</div>`
          }
        </div>
      </main>
      ${renderBottomNav("profile")}
    `;
  }

  // ===== SCREEN 11: PROFILE =====
  function renderProfile() {
    const u = state.user;
    if (!u) return renderAuth();
    const myActive = state.listings.filter((l) => l.sellerId === u.id && l.status === "active").length;
    const mySold = state.listings.filter((l) => l.sellerId === u.id && l.status === "sold").length + (u.soldBase || 0);
    const favCount = state.favorites.length;

    return `
      ${renderTopBar()}
      <main class="app-main app-main--with-tabbar">
        <div class="narrow-page">
          <div style="display:flex;align-items:center;gap:var(--space-md)">
            <span class="avatar-badge avatar-badge--lg">${esc(u.initials)}</span>
            <div style="display:flex;flex-direction:column;gap:var(--space-2xs)">
              <h1 style="font-family:var(--font-display);font-size:var(--text-xl);line-height:1.15">${esc(u.name)}</h1>
              <span style="font-size:var(--text-xs);color:var(--color-ink-2)">${esc(uniName(u.universityId))}</span>
              <div style="display:flex;align-items:center;gap:var(--space-xs);flex-wrap:wrap">
                ${
                  u.isVerified
                    ? `<span class="tag tag--verified">${icon("i-check", 11)} ${esc(t("verifiedStudent"))}</span>`
                    : `<button type="button" class="tag tag--swap" style="border:none;cursor:pointer" data-action="nav" data-route="settings">${esc(t("verifyEmailTitle"))}</button>`
                }
                <span class="rating-row">
                  <span class="stars">${icon("i-star", 13)}</span>
                  5.0 (8)
                </span>
              </div>
            </div>
          </div>

          <dl class="profile-stats">
            <div class="profile-stat">
              <dd class="profile-stat-num">${myActive}</dd>
              <dt class="profile-stat-label">${esc(t("listingsStat"))}</dt>
            </div>
            <div class="profile-stat">
              <dd class="profile-stat-num">${favCount}</dd>
              <dt class="profile-stat-label">${esc(t("favoritesStat"))}</dt>
            </div>
            <div class="profile-stat">
              <dd class="profile-stat-num">${mySold}</dd>
              <dt class="profile-stat-label">${esc(t("soldStat"))}</dt>
            </div>
          </dl>

          <div class="menu-list">
            <button type="button" class="menu-row" data-action="nav" data-route="my-listings">
              <span style="display:flex;align-items:center;gap:var(--space-sm)">
                ${icon("i-pkg", 19)}
                <span>
                  <strong style="display:block;font-size:var(--text-sm)">${esc(t("myListings"))}</strong>
                  <span style="display:block;font-size:var(--text-2xs);color:var(--color-muted)">${myActive} ${esc(t("active").toLowerCase())}, ${mySold} ${esc(t("sold").toLowerCase())}</span>
                </span>
              </span>
              ${icon("i-chev-r", 16)}
            </button>
            <button type="button" class="menu-row" data-action="nav" data-route="favorites">
              <span style="display:flex;align-items:center;gap:var(--space-sm)">
                ${icon("i-heart", 19, "icon-btn--saved")}
                <span>
                  <strong style="display:block;font-size:var(--text-sm)">${esc(t("myFavorites"))}</strong>
                  <span style="display:block;font-size:var(--text-2xs);color:var(--color-muted)">${favCount} ${esc(t("savedCount"))}</span>
                </span>
              </span>
              ${icon("i-chev-r", 16)}
            </button>
            <button type="button" class="menu-row" data-action="nav" data-route="settings">
              <span style="display:flex;align-items:center;gap:var(--space-sm)">
                ${icon("i-settings", 19)}
                <span>
                  <strong style="display:block;font-size:var(--text-sm)">${esc(t("settings"))}</strong>
                  <span style="display:block;font-size:var(--text-2xs);color:var(--color-muted)">EN / RU, ${esc(getUni(u.universityId).short)}</span>
                </span>
              </span>
              ${icon("i-chev-r", 16)}
            </button>
            <button type="button" class="menu-row" data-action="nav" data-route="support">
              <span style="display:flex;align-items:center;gap:var(--space-sm)">
                ${icon("i-help", 19)}
                <span>
                  <strong style="display:block;font-size:var(--text-sm)">${esc(t("helpSupport"))}</strong>
                  <span style="display:block;font-size:var(--text-2xs);color:var(--color-muted)">${esc(t("safetyTitle"))}</span>
                </span>
              </span>
              ${icon("i-chev-r", 16)}
            </button>
          </div>

          <button type="button" class="btn btn--danger btn--full" data-action="sign-out">${esc(t("signOut"))}</button>
        </div>
      </main>
      ${renderBottomNav("profile")}
    `;
  }

  // ===== SCREEN 12: MY LISTINGS =====
  function renderMyListings() {
    const u = state.user;
    if (!u) return renderAuth();
    const mine = state.listings.filter((l) => l.sellerId === u.id);
    const activeItems = mine.filter((l) => l.status === "active");
    const soldItems = mine.filter((l) => l.status === "sold");
    const archItems = mine.filter((l) => l.status === "archived");
    const shown = state.myListingsTab === "active" ? activeItems : state.myListingsTab === "sold" ? soldItems : archItems;
    const rev = state.reviewPending;

    return `
      ${renderSubBar(t("myListings"), `<button type="button" class="btn btn--primary btn--compact" data-action="open-create">${esc(t("newItem"))}</button>`)}
      <main class="app-main app-main--with-tabbar">
        <div class="narrow-page">
          <div class="chip-row">
            <button type="button" class="chip ${state.myListingsTab === "active" ? "chip--active" : ""}" data-action="mylisting-tab" data-val="active">${esc(t("active"))} (${activeItems.length})</button>
            <button type="button" class="chip ${state.myListingsTab === "sold" ? "chip--active" : ""}" data-action="mylisting-tab" data-val="sold">${esc(t("sold"))} (${soldItems.length})</button>
            <button type="button" class="chip ${state.myListingsTab === "archived" ? "chip--active" : ""}" data-action="mylisting-tab" data-val="archived">${esc(t("archived"))} (${archItems.length})</button>
          </div>

          ${
            shown.length === 0
              ? `<div class="empty-state"><p>${esc(t("noResults"))}</p></div>`
              : shown
                  .map((item) => {
                    const isMarking = state.markingSoldId === item.id;
                    return `
                      <article class="my-listing-item">
                        <div style="display:flex;gap:var(--space-sm);align-items:center">
                          <img class="chat-thumb" src="${esc(item.photo)}" width="54" height="54" alt="">
                          <div style="flex:1;min-width:0">
                            <div class="product-title">${esc(item.title)}</div>
                            <div style="margin-top:var(--space-3xs)">${formatPriceEl(item)}</div>
                          </div>
                          <span class="tag ${item.status === "active" ? "tag--verified" : item.status === "sold" ? "tag--sold" : "tag--neutral"}">${esc(t(item.status))}</span>
                        </div>

                        ${
                          isMarking
                            ? `<div class="well-box" style="background-color:var(--color-surface)">
                                 <strong style="font-size:var(--text-sm)">${esc(t("markSoldTitle"))}</strong>
                                 <label class="field-label" for="sold-buyer">${esc(t("selectBuyer"))}</label>
                                 <select id="sold-buyer" class="select" data-change="sold-buyer">
                                   <option value="u3" ${state.selectedBuyerForSold === "u3" ? "selected" : ""}>Timur K. (AIU chat)</option>
                                   <option value="outside" ${state.selectedBuyerForSold === "outside" ? "selected" : ""}>${esc(t("soldOutside"))}</option>
                                 </select>
                                 <div class="form-row-2">
                                   <button type="button" class="btn btn--secondary btn--compact" data-action="cancel-sold">${esc(t("cancel"))}</button>
                                   <button type="button" class="btn btn--primary btn--compact" data-action="confirm-sold" data-id="${item.id}">${esc(t("confirmSold"))}</button>
                                 </div>
                               </div>`
                            : item.status === "active"
                              ? `<div class="form-row-2">
                                   <button type="button" class="btn btn--secondary btn--compact" data-action="edit-listing" data-id="${item.id}">${esc(t("edit"))}</button>
                                   <button type="button" class="btn btn--primary btn--compact" data-action="start-sold" data-id="${item.id}">${esc(t("markSold"))}</button>
                                 </div>`
                              : ""
                        }
                      </article>
                    `;
                  })
                  .join("")
          }

          <div class="review-box">
            <div style="font-size:var(--text-xs);font-weight:600;color:var(--color-gold-ink)">${esc(t("reviewTitle"))}</div>
            ${
              rev.submitted
                ? `<div class="verify-note">${icon("i-check", 16)}<span>${esc(t("reviewSubmitted"))}</span></div>`
                : `
                  <strong style="font-size:var(--text-sm)">${esc(t("reviewAsk"))} ${esc(rev.sellerName)}?</strong>
                  <div class="stars" role="radiogroup" aria-label="Rating">
                    ${[1, 2, 3, 4, 5]
                      .map(
                        (n) =>
                          `<button type="button" class="star-btn ${n <= rev.rating ? "star-btn--lit" : ""}" data-action="set-rating" data-val="${n}" aria-label="${n} stars">${icon("i-star", 22)}</button>`
                      )
                      .join("")}
                  </div>
                  <input class="input" type="text" value="${esc(rev.comment)}" placeholder="${esc(t("reviewCommentPlaceholder"))}" data-input="review-comment">
                  <button type="button" class="btn btn--primary btn--compact btn--full" data-action="submit-review">${esc(t("submitReview"))}</button>
                `
            }
          </div>
        </div>
      </main>
      ${renderBottomNav("profile")}
    `;
  }

  // ===== SCREEN 13: SETTINGS =====
  function renderSettings() {
    const u = state.user;
    if (!u) return renderAuth();
    return `
      ${renderSubBar(t("settingsTitle"))}
      <main class="app-main">
        <div class="narrow-page">
          <div class="well-box">
            <span class="field-label">${esc(t("interfaceLang"))}</span>
            ${renderLangSwitch()}
          </div>

          <div class="well-box">
            <label class="field-label" for="set-uni">${esc(t("university"))}</label>
            <select id="set-uni" class="select" data-change="settings-uni">
              ${UNIVERSITIES.map((uni) => `<option value="${uni.id}" ${u.universityId === uni.id ? "selected" : ""}>${esc(uni.short)} (${esc(state.lang === "ru" ? uni.ru : uni.en)})</option>`).join("")}
            </select>
          </div>

          <div class="well-box">
            <strong style="font-size:var(--text-sm)">${esc(t("verifyEmailTitle"))}</strong>
            ${
              u.isVerified
                ? `<div class="verify-note">${icon("i-check", 16)}<span>${esc(t("alreadyVerified"))} (${esc(u.email)})</span></div>`
                : `
                  <p style="font-size:var(--text-xs);color:var(--color-ink-2)">${esc(t("verifyEmailSub"))}</p>
                  <form class="stack-sm" data-form="settings-verify">
                    <input class="input" type="email" name="email" value="${esc(state.settingsVerifyInput)}" placeholder="name@alatoo.edu.kg" required>
                    <button type="submit" class="btn btn--primary btn--compact">${esc(t("verifyBtn"))}</button>
                  </form>
                  ${state.settingsNotice ? `<div class="field-error">${esc(state.settingsNotice)}</div>` : ""}
                `
            }
          </div>
        </div>
      </main>
    `;
  }

  // ===== SCREEN 14: HELP & SUPPORT =====
  function renderSupport() {
    return `
      ${renderSubBar(t("helpTitle"))}
      <main class="app-main">
        <div class="narrow-page">
          <div class="well-box">
            <h2 style="font-family:var(--font-display);font-size:var(--text-md)">${esc(t("safetyTitle"))}</h2>
            <ul style="margin:0;padding-left:var(--space-md);display:flex;flex-direction:column;gap:var(--space-xs);font-size:var(--text-sm);color:var(--color-ink-2)">
              <li>${esc(t("safety1"))}</li>
              <li>${esc(t("safety2"))}</li>
              <li>${esc(t("safety3"))}</li>
            </ul>
          </div>

          <form class="well-box" data-form="support-form" data-endpoint="">
            <label class="field-label" for="sup-msg">${esc(t("reportTitle"))}</label>
            <textarea id="sup-msg" name="msg" class="textarea" placeholder="${esc(t("reportPlaceholder"))}" required></textarea>
            <button type="submit" class="btn btn--primary btn--compact">${esc(t("reportSubmit"))}</button>
            ${state.supportNotice ? `<div class="field-hint" style="color:var(--color-accent);font-weight:600">${esc(state.supportNotice)}</div>` : ""}
          </form>
        </div>
      </main>
    `;
  }

  function render() {
    document.documentElement.lang = state.lang;
    const root = document.getElementById("app");
    const routes = {
      auth: renderAuth,
      onboarding: renderOnboarding,
      home: renderHome,
      catalog: renderCatalog,
      filters: renderFiltersScreen,
      detail: renderDetail,
      create: renderCreateForm,
      edit: renderCreateForm,
      chats: renderChats,
      favorites: renderFavorites,
      profile: renderProfile,
      "my-listings": renderMyListings,
      settings: renderSettings,
      support: renderSupport,
    };
    root.innerHTML = (routes[state.route] || renderHome)();
  }

  // ===== Event Delegation =====
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-action]");
    if (!el) return;
    const act = el.dataset.action;

    if (act === "set-lang") {
      state.lang = el.dataset.lang;
      render();
      return;
    }

    if (act === "nav") {
      if (el.dataset.route === "chats") state.mobileChatOpen = false;
      navigate(el.dataset.route);
      return;
    }

    if (act === "back") {
      if (state.route === "chats" && state.mobileChatOpen) {
        state.mobileChatOpen = false;
        render();
        return;
      }
      goBack("home");
      return;
    }

    if (act === "fill-email") {
      state.authEmailInput = el.dataset.email;
      state.authError = "";
      render();
      return;
    }

    if (act === "auth-telegram") {
      state.pendingAuth = { provider: "telegram", email: "", name: "Alina Epkinova" };
      state.onboardingSelectedUni = "aiu";
      navigate("onboarding");
      return;
    }

    if (act === "auth-guest") {
      state.user = null;
      navigate("home");
      return;
    }

    if (act === "pick-uni") {
      state.onboardingSelectedUni = el.dataset.uni;
      render();
      return;
    }

    if (act === "complete-onboarding") {
      const p = state.pendingAuth || { provider: "gmail", email: "student@gmail.com", name: "Alina Epkinova" };
      state.user = {
        id: "u1",
        name: p.name,
        initials: "AE",
        email: p.email,
        universityId: state.onboardingSelectedUni,
        isVerified: false,
        authProvider: p.provider,
        soldBase: 4,
      };
      state.selectedCampus = state.onboardingSelectedUni;
      state.filters.university = state.onboardingSelectedUni;
      state.pendingAuth = null;
      navigate("home", { replace: true });
      return;
    }

    if (act === "open-category") {
      state.catalogTab = "listings";
      state.filters.category = el.dataset.category;
      state.filters.university = state.selectedCampus;
      navigate("catalog");
      return;
    }

    if (act === "open-catalog-tab") {
      state.catalogTab = el.dataset.tab;
      state.filters.university = state.selectedCampus;
      navigate("catalog");
      return;
    }

    if (act === "catalog-tab") {
      state.catalogTab = el.dataset.tab;
      render();
      return;
    }

    if (act === "open-detail") {
      state.activeListingId = el.dataset.id;
      navigate("detail");
      return;
    }

    if (act === "toggle-fav") {
      requireAuth(() => {
        const id = el.dataset.id;
        if (state.favorites.includes(id)) {
          state.favorites = state.favorites.filter((x) => x !== id);
        } else {
          state.favorites = [id, ...state.favorites];
        }
        render();
      });
      return;
    }

    if (act === "open-favorites") {
      requireAuth(() => navigate("favorites"));
      return;
    }

    if (act === "open-chats") {
      requireAuth(() => {
        state.mobileChatOpen = false;
        navigate("chats");
      });
      return;
    }

    if (act === "open-profile") {
      requireAuth(() => navigate("profile"));
      return;
    }

    if (act === "open-create" || act === "open-create-request") {
      requireAuth(() => {
        const uId = state.user.universityId;
        state.editingListingId = null;
        state.form = {
          mode: act === "open-create-request" ? "request" : "listing",
          photo: "./assets/calculus-textbook.jpg",
          dealType: "sell",
          title: "",
          category: "textbooks",
          price: "",
          condition: "good",
          language: "en",
          universityId: uId,
          pickupSpot: `${getUni(uId).short} Main Building`,
          description: "",
          error: "",
        };
        navigate("create");
      });
      return;
    }

    if (act === "edit-listing") {
      const item = state.listings.find((l) => l.id === el.dataset.id);
      if (!item) return;
      state.editingListingId = item.id;
      state.form = {
        mode: "listing",
        photo: item.photo,
        dealType: item.dealType,
        title: item.title,
        category: item.category,
        price: item.price ?? "",
        condition: item.condition,
        language: item.language || "en",
        universityId: item.universityId,
        pickupSpot: item.pickupSpot || "",
        description: item.description,
        error: "",
      };
      navigate("edit");
      return;
    }

    if (act === "filter-cat") {
      state.filters.category = el.dataset.val;
      render();
      return;
    }

    if (act === "filter-uni") {
      state.filters.university = el.dataset.val;
      state.selectedCampus = el.dataset.val;
      render();
      return;
    }

    if (act === "filter-deal") {
      state.filters.dealType = el.dataset.val;
      render();
      return;
    }

    if (act === "reset-filters") {
      state.filters = {
        q: "",
        category: "all",
        dealType: "all",
        university: state.selectedCampus,
        condition: "all",
        language: "all",
        minPrice: "",
        maxPrice: "",
        sort: "newest",
      };
      render();
      return;
    }

    if (act === "pick-photo") {
      state.form.photo = el.dataset.src;
      render();
      return;
    }

    if (act === "form-mode") {
      state.form.mode = el.dataset.val;
      state.form.error = "";
      render();
      return;
    }

    if (act === "form-deal") {
      state.form.dealType = el.dataset.val;
      state.form.error = "";
      render();
      return;
    }

    if (act === "message-seller") {
      requireAuth(() => {
        const item = state.listings.find((l) => l.id === el.dataset.id);
        if (!item) return;
        let chat = state.chats.find((c) => c.listingId === item.id);
        if (!chat) {
          chat = {
            id: `c${Date.now()}`,
            listingId: item.id,
            requestId: null,
            peerId: item.sellerId,
            role: "buying",
            unread: 0,
            messages: [],
          };
          state.chats.unshift(chat);
        }
        chat.unread = 0;
        state.activeChatId = chat.id;
        state.mobileChatOpen = true;
        navigate("chats");
      });
      return;
    }

    if (act === "respond-request") {
      requireAuth(() => {
        const req = state.requests.find((r) => r.id === el.dataset.id);
        if (!req) return;
        let chat = state.chats.find((c) => c.requestId === req.id);
        if (!chat) {
          const now = new Date();
          const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
          chat = {
            id: `cr${Date.now()}`,
            listingId: null,
            requestId: req.id,
            peerId: req.authorId,
            role: "selling",
            unread: 0,
            messages: [
              {
                from: "peer",
                text: `${req.title} — ${req.description}`,
                time: hhmm,
                read: true,
              },
            ],
          };
          state.chats.unshift(chat);
        }
        chat.unread = 0;
        state.activeChatId = chat.id;
        state.mobileChatOpen = true;
        navigate("chats");
      });
      return;
    }

    if (act === "chat-filter") {
      state.chatFilter = el.dataset.val;
      render();
      return;
    }

    if (act === "open-chat") {
      const chat = state.chats.find((c) => c.id === el.dataset.id);
      if (chat) {
        chat.unread = 0;
        state.activeChatId = chat.id;
        state.mobileChatOpen = true;
        render();
      }
      return;
    }

    if (act === "quick-mark-sold") {
      const item = state.listings.find((l) => l.id === el.dataset.id);
      if (item) {
        item.status = "sold";
        render();
      }
      return;
    }

    if (act === "mylisting-tab") {
      state.myListingsTab = el.dataset.val;
      state.markingSoldId = null;
      render();
      return;
    }

    if (act === "start-sold") {
      state.markingSoldId = el.dataset.id;
      render();
      return;
    }

    if (act === "cancel-sold") {
      state.markingSoldId = null;
      render();
      return;
    }

    if (act === "confirm-sold") {
      const item = state.listings.find((l) => l.id === el.dataset.id);
      if (item) {
        item.status = "sold";
        state.markingSoldId = null;
        render();
      }
      return;
    }

    if (act === "set-rating") {
      state.reviewPending.rating = Number(el.dataset.val);
      render();
      return;
    }

    if (act === "submit-review") {
      const seller = state.sellers[state.reviewPending.sellerId];
      if (seller) {
        const totalScore = seller.rating * seller.reviews + state.reviewPending.rating;
        seller.reviews += 1;
        seller.rating = totalScore / seller.reviews;
      }
      state.reviewPending.submitted = true;
      render();
      return;
    }

    if (act === "sign-out") {
      state.user = null;
      state.authEmailInput = "";
      state.authError = "";
      state.history = [];
      navigate("auth", { replace: true });
    }
  });

  document.addEventListener("input", (e) => {
    const tEl = e.target;
    if (tEl.id === "auth-email") {
      state.authEmailInput = tEl.value;
      state.authError = "";
    }
    if (tEl.dataset.input === "onboarding-search") {
      state.onboardingSearch = tEl.value;
      render();
      const inp = document.querySelector('[data-input="onboarding-search"]');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    }
    if (tEl.dataset.input === "review-comment") {
      state.reviewPending.comment = tEl.value;
    }
    if (tEl.dataset.formField) {
      state.form[tEl.dataset.formField] = tEl.value;
    }
    if (tEl.dataset.filterField && (tEl.dataset.filterField === "q" || tEl.dataset.filterField === "minPrice" || tEl.dataset.filterField === "maxPrice")) {
      state.filters[tEl.dataset.filterField] = tEl.value;
    }
  });

  document.addEventListener("change", (e) => {
    const tEl = e.target;
    if (tEl.dataset.change === "campus-select") {
      state.selectedCampus = tEl.value;
      state.filters.university = tEl.value;
      render();
      return;
    }
    if (tEl.dataset.change === "filter-sort") {
      state.filters.sort = tEl.value;
      render();
      return;
    }
    if (tEl.dataset.filterField) {
      state.filters[tEl.dataset.filterField] = tEl.value;
      if (tEl.dataset.filterField === "university") {
        state.selectedCampus = tEl.value;
      }
      render();
      return;
    }
    if (tEl.dataset.formField) {
      state.form[tEl.dataset.formField] = tEl.value;
      render();
      return;
    }
    if (tEl.dataset.change === "upload-photo" && tEl.files && tEl.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        state.form.photo = String(reader.result);
        render();
      };
      reader.readAsDataURL(tEl.files[0]);
      return;
    }
    if (tEl.dataset.change === "sold-buyer") {
      state.selectedBuyerForSold = tEl.value;
      return;
    }
    if (tEl.dataset.change === "settings-uni" && state.user) {
      state.user.universityId = tEl.value;
      state.selectedCampus = tEl.value;
      state.filters.university = tEl.value;
      render();
    }
  });

  document.addEventListener("submit", (e) => {
    const form = e.target.closest("[data-form]");
    if (!form) return;
    e.preventDefault();
    const kind = form.dataset.form;

    if (kind === "auth-gmail") {
      const email = (new FormData(form).get("email") || "").toString().trim();
      state.authEmailInput = email;
      if (!email || !email.includes("@") || !email.includes(".")) {
        state.authError = t("gmailInvalid");
        render();
        return;
      }
      const matchedUni = detectUniversityByEmail(email);
      const rawName = email.split("@")[0].replace(/[._-]+/g, " ");
      const niceName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
      if (matchedUni) {
        state.user = {
          id: "u1",
          name: email.startsWith("alina") ? "Alina Epkinova" : niceName,
          initials: email.startsWith("alina") ? "AE" : niceName.slice(0, 2).toUpperCase(),
          email,
          universityId: matchedUni.id,
          isVerified: true,
          authProvider: "gmail",
          soldBase: 4,
        };
        state.selectedCampus = matchedUni.id;
        state.filters.university = matchedUni.id;
        state.authError = "";
        navigate("home", { replace: true });
      } else {
        state.pendingAuth = { provider: "gmail", email, name: niceName || "Student" };
        state.onboardingSelectedUni = "aiu";
        state.authError = "";
        navigate("onboarding");
      }
      return;
    }

    if (kind === "topbar-search" || kind === "home-search") {
      const q = (new FormData(form).get("q") || "").toString();
      state.filters.q = q;
      navigate("catalog");
      return;
    }

    if (kind === "listing-form") {
      const f = state.form;
      if (!f.title.trim()) {
        f.error = t("titleRequired");
        render();
        return;
      }

      if (!state.editingListingId && f.mode === "request") {
        f.error = "";
        const budgetVal = f.price ? Number(f.price) : null;
        state.requests.unshift({
          id: `r${Date.now()}`,
          authorId: state.user.id,
          universityId: f.universityId,
          category: f.category,
          title: f.title.trim(),
          description: f.description.trim() || f.title.trim(),
          budget: budgetVal && budgetVal > 0 ? budgetVal : null,
          dealType: budgetVal && budgetVal > 0 ? "sell" : "swap",
          pickupSpot: f.pickupSpot.trim() || `${getUni(f.universityId).short} Campus`,
          createdAt: Date.now(),
        });
        state.selectedCampus = f.universityId;
        state.filters.university = f.universityId;
        state.catalogTab = "requests";
        navigate("catalog", { replace: true });
        return;
      }

      if (f.dealType === "sell" && (!f.price || Number(f.price) <= 0)) {
        f.error = t("priceRequired");
        render();
        return;
      }
      f.error = "";
      if (state.editingListingId) {
        const target = state.listings.find((l) => l.id === state.editingListingId);
        if (target) {
          Object.assign(target, {
            title: f.title.trim(),
            category: f.category,
            dealType: f.dealType,
            price: f.dealType === "sell" ? Number(f.price) : f.dealType === "free" ? 0 : null,
            condition: f.condition,
            language: f.category === "textbooks" ? f.language : null,
            universityId: f.universityId,
            pickupSpot: f.pickupSpot.trim(),
            description: f.description.trim() || f.title.trim(),
            photo: f.photo,
          });
          state.activeListingId = target.id;
        }
        state.editingListingId = null;
        navigate("detail", { replace: true });
      } else {
        const newId = `l${Date.now()}`;
        state.listings.unshift({
          id: newId,
          sellerId: state.user.id,
          title: f.title.trim(),
          category: f.category,
          dealType: f.dealType,
          price: f.dealType === "sell" ? Number(f.price) : f.dealType === "free" ? 0 : null,
          condition: f.condition,
          language: f.category === "textbooks" ? f.language : null,
          universityId: f.universityId,
          pickupSpot: f.pickupSpot.trim(),
          description: f.description.trim() || f.title.trim(),
          photo: f.photo,
          status: "active",
          createdAt: Date.now(),
        });
        state.activeListingId = newId;
        navigate("detail", { replace: true });
      }
      return;
    }

    if (kind === "send-message") {
      const body = (new FormData(form).get("body") || "").toString().trim();
      if (!body) return;
      const chat = state.chats.find((c) => c.id === form.dataset.chatId);
      if (!chat) return;
      const now = new Date();
      const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      chat.messages.push({ from: "me", text: body, time: hhmm, read: true });
      render();
      return;
    }

    if (kind === "settings-verify" && state.user) {
      const email = (new FormData(form).get("email") || "").toString().trim();
      const matched = detectUniversityByEmail(email);
      if (!matched) {
        state.settingsNotice = state.lang === "ru" ? "Используйте домен вуза (например, @alatoo.edu.kg)." : "Use a recognized university domain (e.g. @alatoo.edu.kg).";
        render();
        return;
      }
      state.user.email = email;
      state.user.universityId = matched.id;
      state.user.isVerified = true;
      state.settingsNotice = "";
      render();
      return;
    }

    if (kind === "support-form") {
      state.supportNotice = t("reportProtoNote");
      render();
    }
  });

  window.addEventListener("resize", () => render());
  render();
})();
