// Меню Sushi Runner — данные и фото взяты из Telegram-канала @SushiRunnerr72

const MENU = [
  {
    category: "Роллы",
    items: [
      { id: "r2", name: "Ролл Бонито", weight: "—", price: 550, desc: "Лосось, огурец, стружка тунца, творожный сыр", img: "images/bonito.jpg" },
      { id: "r7", name: "Филка", weight: "250 г", price: 500, desc: "Лосось, рис, творожный сыр", img: "images/filka.jpg" },
      { id: "r8", name: "Филадельфия Лайт", weight: "330 г", price: 850, desc: "Лосось, огурец, творожный сыр", img: "images/philadelphia-light.jpg" },
      { id: "r27", name: "Ролл Филадельфия микс", weight: "260 г", price: 660, desc: "", img: "images/philadelphia-mix.jpg" },
      { id: "r28", name: "Филадельфия с рубленым лососем", weight: "390 г", price: 590, desc: "С рубленым лососем", img: "images/philadelphia-chopped-salmon.jpg" },
      { id: "r20", name: "Канада лайт", weight: "300 г", price: 700, desc: "С угрём", img: "images/canada-light-eel.jpg" },
      { id: "r24", name: "Калифорния с лососем", weight: "280 г", price: 500, desc: "С лососем", img: "images/california-salmon.jpg" },
      { id: "r25", name: "Калифорния с креветкой", weight: "280 г", price: 500, desc: "С креветкой", img: "images/california-shrimp.jpg" },
      { id: "r26", name: "Калифорния с крабом", weight: "280 г", price: 500, desc: "С крабом", img: "images/california-crab.jpg" },
      { id: "r21", name: "Запечённая калифорния", weight: "350 г", price: 590, desc: "С крабом", img: "images/baked-california-crab.jpg" },
      { id: "r9", name: "Запечённый с лососем", weight: "380 г", price: 550, desc: "Рис, нори, лосось, творожный сыр, соус, кунжут", img: "images/baked-salmon.jpg" },
      { id: "r23", name: "Запечённый с жареным лососем", weight: "380 г", price: 450, desc: "С жареным лососем", img: "images/baked-fried-salmon.jpg" },
      { id: "r10", name: "Запечённый с угрём", weight: "380 г", price: 600, desc: "Рис, нори, угорь, творожный сыр, соус, кунжут", img: "images/baked-eel.jpg" },
      { id: "r12", name: "Запечённый с крабом", weight: "380 г", price: 500, desc: "Рис, нори, краб, творожный сыр, соус, кунжут", img: "images/baked-crab.jpg" },
      { id: "r13", name: "Запечённый с курицей", weight: "380 г", price: 500, desc: "Рис, нори, курица, творожный сыр, соус, кунжут", img: "images/baked-chicken.jpg" },
      { id: "r14", name: "Запечённый с креветкой", weight: "380 г", price: 550, desc: "Рис, нори, креветка, творожный сыр, соус, кунжут", img: "images/baked-shrimp.jpg" },
      { id: "r16", name: "Темпура с лососем", weight: "250 г", price: 500, desc: "Рис, нори, лосось, сыр, темпура, соус", img: "images/tempura-salmon.jpg" },
      { id: "r18", name: "Темпура с угрём", weight: "250 г", price: 590, desc: "Рис, нори, угорь, сыр, темпура, соус", img: "images/tempura-eel.jpg" },
      { id: "r22", name: "Лава темпура", weight: "420 г", price: 570, desc: "С креветками", img: "images/lava-tempura-shrimp.jpg" },
      { id: "r29", name: "Ролл с лососем и креветкой сверху", weight: "280 г", price: 590, desc: "С лососем и креветкой", img: "images/salmon-shrimp-topped-roll.jpg" },
      { id: "r30", name: "Ролл с жареным лососем", weight: "280 г", price: 490, desc: "С жареным лососем", img: "images/fried-salmon-roll.jpg" },
      { id: "r31", name: "Сенсей", weight: "280 г", price: 490, desc: "", img: "images/sensei.jpg" },
      { id: "r32", name: "Канна сяки", weight: "280 г", price: 490, desc: "", img: "images/kanna-syaki.jpg" },
      { id: "r33", name: "Сяки жареный", weight: "170 г", price: 250, desc: "", img: "images/syaki-fried.jpg" },
      { id: "r34", name: "Сяки маки", weight: "180 г", price: 300, desc: "", img: "images/syaki-maki.jpg" },
      { id: "r35", name: "Унаги маки", weight: "180 г", price: 350, desc: "", img: "images/unagi-maki.jpg" },
      { id: "r36", name: "Эби маки", weight: "180 г", price: 290, desc: "", img: "images/ebi-maki.jpg" },
      { id: "r37", name: "Кана маки", weight: "180 г", price: 220, desc: "", img: "images/kana-maki.jpg" }
    ]
  },
  {
    category: "Сеты",
    items: [
      { id: "s1", name: "Сет Меркурий", weight: "2200 г", price: 2750, desc: "Темпура с лососем, темпура с курицей, темпура с креветками, запечённый с угрём, запечённый с крабом, запечённая мидия", img: "images/set-merkuriy.jpg" },
      { id: "s2", name: "Сет маки", weight: "700 г", price: 999, desc: "Унаги маки, сяки маки, эби маки, капа маки", img: "images/set-maki.jpg" },
      { id: "s3", name: "Сет тар-тар", weight: "1 кг", price: 1700, desc: "Ролл тар-тар с креветками, ролл тар-тар с лососем, ролл тар-тар с угрём", img: "images/set-tartar.jpg" },
      { id: "s4", name: "Сет любимая", weight: "1200 г", price: 1999, desc: "Филка, калифорния с креветкой, лава с лососем, сяки маки с творожной шапочкой", img: "images/set-lyubimaya.jpg" },
      { id: "s5", name: "Сет офис", weight: "2 кг", price: 2950, desc: "Канада с угрём, филка, калифорния с лососем, запечённый с креветками, лава с лососем, карамельная филка", img: "images/set-ofis.jpg" },
      { id: "s6", name: "Сет вечерний", weight: "1350 г", price: 1850, desc: "Филка, запечённый с угрём, лава темпура, эби маки с творожной шапочкой", img: "images/set-vecherniy.jpg" },
      { id: "s7", name: "Сет вкусный", weight: "1200 г", price: 1800, desc: "Запечённая калифорния с крабом, филка, сяки маки, крем ролл с угрём", img: "images/set-vkusniy.jpg" },
      { id: "s8", name: "Сет Апрельский", weight: "1250 г", price: 1850, desc: "Филка, калифорния с креветкой, темпура с курицей, запечённый с лососем", img: "images/set-aprelskiy.jpg" },
      { id: "s9", name: "Сет на четверых", weight: "2 кг", price: 3000, desc: "Калифорния с лососем, лава с лососем, Филадельфия Лайт, темпура с курицей, эби маки, запечённый с угрём", img: "images/set-na-chetveryh.jpg" },
      { id: "s10", name: "Сет на двоих", weight: "650 г", price: 999, desc: "Филка, эби маки, ролл с кунжутом и лососем", img: "images/set-na-dvoih.jpg" },
      { id: "s11", name: "Сет Надежда", weight: "1 кг", price: 1499, desc: "Филка, чука чука, лава с лососем, капа маки", img: "images/set-nadezhda.jpg" },
      { id: "s12", name: "Сет Стипендиальный с жареным лососем", weight: "700 г", price: 999, desc: "", img: "images/set-stipendialnyy.jpg" },
      { id: "s13", name: "Самурай", weight: "750 г", price: 999, desc: "", img: "images/samurai.jpg" }
    ]
  },
  {
    category: "Закуски",
    items: [
      { id: "f1", name: "Сет Фришка", weight: "450 г", price: 690, desc: "Луковые кольца, наггетсы, картофель фри", img: "images/set-frishka.jpg" },
      { id: "f4", name: "Жареный сэндвич", weight: "230 г", price: 250, desc: "С крабом", img: "images/sandwich-crab.jpg" },
      { id: "f6", name: "Жареный сэндвич", weight: "230 г", price: 250, desc: "С лососем", img: "images/sandwich-salmon.jpg" },
      { id: "f5", name: "Твистер", weight: "250 г", price: 290, desc: "С куриными стрипсами, помидор, лист салата, творожный сыр, спайси соус", img: "images/twister.jpg" }
    ]
  }
];
