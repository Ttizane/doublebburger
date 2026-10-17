// ==========================================================================
// DOUBLE B. BURGERS & D.B. BREW (ZERO BRANCO) - MENU UFFICIALE COMPLETO
// TRASCRITTO INTEGRALMENTE DALLE SCHEDE ORIGINALI DEL LOCALE (ASSETS MENU 1-5 & BIRRE)
// ==========================================================================

const DOUBLE_B_DATA = {
  info: {
    name: "Double B. Burgers",
    subname: "Brewpub & Gourmet Burgers",
    address: "Via Noalese, 99, 31059 Zero Branco (TV)",
    phone: "+39 349 472 1506",
    phoneClean: "+393494721506",
    whatsappClean: "393494721506",
    wifiName: "VODAFONE-GUEST",
    wifiPass: "DoubleB2025!",
    instagram: "https://www.instagram.com/doubleb.burgers/",
    facebook: "https://it-it.facebook.com/doublebburgers/",
    mapsUrl: "https://maps.google.com/?q=Double+B.+Burgers+Via+Noalese+99+Zero+Branco",
    notes: "Tutti gli ortaggi vengono lavorati da prodotto fresco, sottovuotati e abbattuti per garantire la massima freschezza. Tutto il pane (Buns, Shokupan, Cassetta) è prodotto artigianalmente da noi. La cucina chiude alle 22:00. Disponibile hamburger vegetariano a base di piselli. Pane senza glutine su richiesta (+ € 1)."
  },

  hours: [
    { day: "Lunedì", lunch: "12:00 - 14:00", dinner: "18:00 - 00:00", dayIdx: 1 },
    { day: "Martedì", lunch: "12:00 - 14:00", dinner: "18:00 - 00:00", dayIdx: 2 },
    { day: "Mercoledì", lunch: "12:00 - 14:00", dinner: "18:00 - 00:00", dayIdx: 3 },
    { day: "Giovedì", lunch: "12:00 - 14:00", dinner: "18:00 - 00:00", dayIdx: 4 },
    { day: "Venerdì", lunch: "12:00 - 14:00", dinner: "18:00 - 00:00", dayIdx: 5 },
    { day: "Sabato", lunch: "Chiuso a pranzo", dinner: "18:00 - 01:00", dayIdx: 6 },
    { day: "Domenica", lunch: "Chiuso", dinner: "Chiuso", dayIdx: 0 }
  ],

  allergensLegend: {
    "1": "Cereali contenenti glutine (grano, farro, khorasan, segale, orzo, avena)",
    "2": "Crostacei e prodotti a base di crostacei",
    "3": "Uova e prodotti a base di uova",
    "4": "Pesce e prodotti a base di pesce",
    "5": "Arachidi e prodotti a base di arachidi",
    "6": "Soia e prodotti a base di soia",
    "7": "Latte e prodotti a base di latte (incluso lattosio)",
    "8": "Sedano e prodotti a base di sedano",
    "9": "Senape e prodotti a base di senape",
    "10": "Anidride solforosa e solfiti (> 10 mg/kg o 10 mg/l)",
    "11": "Semi di sesamo e derivati",
    "12": "Lupini e prodotti a base di lupini",
    "13": "Frutta a guscio (mandorle, nocciole, noci, anacardi, pistacchi)",
    "14": "Molluschi e prodotti a base di molluschi"
  },

  categories: [
    { id: "all", label: "Tutto il Menu", icon: "" },
    { id: "burgers200", label: "Hamburger 200g", icon: "" },
    { id: "smash", label: "Smashburger 100g", icon: "" },
    { id: "beers", label: "Spine D.B. Brew", icon: "" },
    { id: "fritti", label: "Fritti & Sfizi", icon: "" },
    { id: "sandwich", label: "Shokupan, Club & Toast", icon: "" },
    { id: "cucina", label: "Carne & Insalatone", icon: "" },
    { id: "dolci", label: "Dolci & Extra Salse", icon: "" },
    { id: "bar", label: "Aperitivi, Vini & Bar", icon: "" }
  ],

  // BIRRE D.B. BREW (DA ASSETS/BIRRE.PNG)
  taps: [
    {
      id: "tap1",
      number: 1,
      name: "HARINA 2.0",
      style: "Italian Pils",
      abv: "4.9%",
      type: "Spina",
      priceSmall: "€3.50",
      priceMedium: "€5.50",
      description: "Pilsner italiana a bassa fermentazione, freschissima e beverina con luppolatura nobile floreale ed erbacea.",
      allergens: ["1"]
    },
    {
      id: "tap2",
      number: 2,
      name: "AN DEOCH",
      style: "Red Ale",
      abv: "5.5%",
      type: "Spina",
      priceSmall: "€3.50",
      priceMedium: "€5.50",
      description: "Ale ambrata d'ispirazione irlandese con calde note di malto tostato, caramello, biscotto e corpo morbido.",
      allergens: ["1"]
    },
    {
      id: "tap3",
      number: 3,
      name: "FALLING WALRUS",
      style: "Cold IPA",
      abv: "6.5%",
      type: "Spina",
      priceSmall: "€4.00",
      priceMedium: "€6.00",
      description: "Cold IPA esplosiva fermentata a bassa temperatura con generoso dry-hopping. Profilo secco con aromi di resina di pino e pompelmo rosa.",
      allergens: ["1"]
    },
    {
      id: "tap4",
      number: 4,
      name: "DOWNTOWN 'RILLA",
      style: "Modern Blanche",
      abv: "5.2%",
      type: "Spina",
      priceSmall: "€4.00",
      priceMedium: "€6.00",
      description: "Birra di frumento chiara, speziata e rinfrescante con scorze d'arancia e coriandolo, dissetante e profumata.",
      allergens: ["1"]
    },
    {
      id: "tap5",
      number: 5,
      name: "V PER NERVOSO",
      style: "American IPA",
      abv: "6.0%",
      type: "Spina",
      priceSmall: "€4.00",
      priceMedium: "€6.00",
      description: "IPA americana dal colore dorato brillante. Carica massiccia di luppoli d'oltreoceano, note agrumate e amaro deciso persistente.",
      allergens: ["1"]
    },
    {
      id: "tap6",
      number: 6,
      name: "CANDY DOG",
      style: "Barley Wine",
      abv: "12.0%",
      type: "Spina",
      priceSmall: "€4.00",
      priceMedium: "€6.00",
      description: "Birra da meditazione complessa e strutturata. Sentori di frutta secca, fichi, prugna e calore alcolico vellutato.",
      allergens: ["1"]
    },
    {
      id: "tap7",
      number: 7,
      name: "TOO MUCH OMBRE",
      style: "DDH Pale Ale",
      abv: "3.8%",
      type: "Pompa",
      priceSmall: "€4.00",
      priceMedium: "€6.00",
      description: "Double Dry Hopped Pale Ale servita a pompa inglese. Gradazione leggera, beva compulsiva e profumi tropicali intensi.",
      allergens: ["1"]
    },
    {
      id: "tap8",
      number: 8,
      name: "OLD BOY",
      style: "English Bitter",
      abv: "3.5%",
      type: "Pompa",
      priceSmall: "€3.50",
      priceMedium: "€5.50",
      description: "Tradizionale Bitter inglese servita senza CO2 forzata tramite pompa a mano. Note terrose, toffee e finale delicatamente amaro.",
      allergens: ["1"]
    }
  ],

  // MENU COMPLETO DA ASSETS (MENU 1 - MENU 5)
  menuItems: [
    // ------------------------------------------------------------------------
    // HAMBURGER 200GR (CHUCK ROLL DI ANGUS IRLANDESE ASHBOURNE)
    // ------------------------------------------------------------------------
    {
      id: "h-juicy",
      category: "burgers200",
      name: "JUICY LUCY",
      price: 15.00,
      description: "Pane buns ricoperto di pecorino romano, hamburger 200gr ripieno di pecorino sardo semi stagionato, guanciale Fiorucci croccante, mayo al pepe, ovetto all'occhio. Servito con patatine fritte e pane buns fatto da noi.",
      badge: "Special Edition",
      allergens: ["1", "3", "7", "11"],
      tags: ["Angus 200g", "Ripieno", "Guanciale", "Patatine Incluse"]
    },
    {
      id: "h-classico",
      category: "burgers200",
      name: "CLASSICO",
      price: 14.00,
      description: "Hamburger di manzo Angus 200gr, lattuga fresca, pomodoro, formaggio cheddar fuso. Servito con patatine fritte e pane buns fatto da noi.",
      badge: "Evergreen",
      allergens: ["1", "3", "7", "11"],
      tags: ["Angus 200g", "Cheddar", "Patatine Incluse"]
    },
    {
      id: "h-tropea",
      category: "burgers200",
      name: "TROPEA",
      price: 14.00,
      description: "Hamburger di manzo Angus 200gr, cipolla di Tropea caramellata, blue cheese cremoso, bacon croccante, guacamole della casa. Servito con patatine fritte e pane buns fatto da noi.",
      badge: "Gourmet",
      allergens: ["1", "3", "7", "11"],
      tags: ["Angus 200g", "Blue Cheese", "Guacamole", "Patatine Incluse"]
    },
    {
      id: "h-pulled",
      category: "burgers200",
      name: "PULLED PORK",
      price: 14.00,
      description: "Spalla di maiale cotta a bassa temperatura e sfilacciata 180 gr, coleslaw di cappuccio, sesamo tostato. Servito con patatine fritte e pane buns fatto da noi.",
      badge: "Low & Slow",
      allergens: ["1", "3", "7", "9", "11"],
      tags: ["180g Pulled Pork", "Coleslaw", "Patatine Incluse"]
    },
    {
      id: "h-nashville",
      category: "burgers200",
      name: "NASHVILLE",
      price: 14.00,
      description: "Sovracoscia di pollo panato con cornflakes extra-croccante, glassata con salsa al burro spicy, coleslaw di cappuccio e cipolla di Tropea, mayo spicy. Servito con patatine fritte e pane buns fatto da noi.",
      badge: "Spicy Crunch",
      allergens: ["1", "3", "7", "9", "11"],
      tags: ["Pollo Cornflakes", "Spicy Butter", "Patatine Incluse"]
    },
    {
      id: "h-raw",
      category: "burgers200",
      name: "RAW",
      price: 15.00,
      description: "Tartare di manzo 180gr battuta al coltello, stracciatella di burrata fresca, zucchine marinate, senape al miele. Servito con patatine fritte e pane buns fatto da noi.",
      badge: "Tartare",
      allergens: ["1", "3", "4", "7", "9", "11"],
      tags: ["Tartare 180g", "Burrata", "Patatine Incluse"]
    },

    // ------------------------------------------------------------------------
    // SMASHBURGER 100GR (DOPPIO SMASH CON CROSTICINA)
    // ------------------------------------------------------------------------
    {
      id: "s-crispy",
      category: "smash",
      name: "DOUBLE B CRISPY",
      price: 15.00,
      description: "Doppio hamburger di manzo da 100gr smashato, doppio cheddar, doppio bacon croccante, pickled onion (cipolla marinata), salsa 1000 island (Cannery Row). Servito con patatine fritte e pane buns fatto da noi.",
      badge: "Top Smash",
      allergens: ["1", "3", "7", "9", "11"],
      tags: ["2x100g Smash", "Doppio Bacon", "Patatine Incluse"]
    },
    {
      id: "s-oklahoma",
      category: "smash",
      name: "DOUBLE OKLAHOMA",
      price: 15.00,
      description: "Doppio hamburger di manzo da 100gr smashato direttamente con cipolla bianca sottilissima, white cheddar, cetriolini agrodolci, salsa Smokey Baconnaise (Heinz). Servito con patatine fritte e pane buns fatto da noi.",
      badge: "Oklahoma Style",
      allergens: ["1", "3", "7", "9", "11"],
      tags: ["2x100g Smash", "Cipolla Smashata", "Patatine Incluse"]
    },
    {
      id: "s-friedm",
      category: "smash",
      name: "DOUBLE FRIED M",
      price: 15.00,
      description: "Doppio hamburger di manzo da 100gr smashato, fetta di mozzarella fritta dorata, marmellata rustica di pomodoro merinda e cipolla, melanzana sott'olio homemade. Servito con patatine fritte e pane buns fatto da noi.",
      badge: "Original",
      allergens: ["1", "3", "7", "11"],
      tags: ["2x100g Smash", "Mozzarella Fritta", "Patatine Incluse"]
    },
    {
      id: "s-fire",
      category: "smash",
      name: "DOUBLE FIRE SMASH",
      price: 15.00,
      description: "Doppio hamburger di manzo da 100gr smashato, frittata dorata, bacon jam artigianale, doppio cheddar, jalapenos a rondelle, rucola fresca, mayo gochujang piccante. Servito con patatine fritte e pane buns fatto da noi.",
      badge: "Spicy Hot",
      allergens: ["1", "3", "7", "11"],
      tags: ["2x100g Smash", "Bacon Jam", "Jalapenos", "Patatine Incluse"]
    },

    // ------------------------------------------------------------------------
    // FRITTI & SFIZI
    // ------------------------------------------------------------------------
    {
      id: "f-patate",
      category: "fritti",
      name: "PATATE FRITTE*",
      price: 5.00,
      description: "Porzione di patate fritte classiche dorate e croccanti.",
      badge: "Classico",
      allergens: ["1", "3", "7"],
      tags: ["Dorate", "Vegetariano"]
    },
    {
      id: "f-cipolla",
      category: "fritti",
      name: "ANELLI DI CIPOLLA (7 PZ.)",
      price: 5.00,
      description: "7 anelli di vera cipolla pastellata dorata e croccante.",
      badge: "Sharing",
      allergens: ["1", "3", "7"],
      tags: ["Pastella", "7 Pezzi"]
    },
    {
      id: "f-scamorze",
      category: "fritti",
      name: "SCAMORZE FRITTE (12 PZ.)",
      price: 6.00,
      description: "12 bocconcini di scamorza filante con panatura dorata.",
      badge: "Sharing",
      allergens: ["1", "3", "7"],
      tags: ["Filanti", "12 Pezzi"]
    },
    {
      id: "f-ascolane",
      category: "fritti",
      name: "OLIVE ASCOLANA* (8 PZ.)",
      price: 6.00,
      description: "8 olive all'ascolana tradizionali ripiene di carne saporita e panate.",
      badge: "Tradizione",
      allergens: ["1", "3", "7"],
      tags: ["8 Pezzi"]
    },
    {
      id: "f-jalapenos",
      category: "fritti",
      name: "JALAPENOS* RIPIENI DI CHEDDAR (6 PZ.)",
      price: 6.00,
      description: "6 peperoncini jalapenos verdi ripieni di crema di cheddar fondente piccante.",
      badge: "Piccante",
      allergens: ["1", "3", "7"],
      tags: ["Cheddar Melt", "6 Pezzi"]
    },
    {
      id: "f-mozzarella",
      category: "fritti",
      name: "STICK MOZZARELLA* PANATI ALLA BIRRA (6 PZ.)",
      price: 6.00,
      description: "6 bastoncini di mozzarella filante in pastella croccante alla birra.",
      badge: "Beer Batter",
      allergens: ["1", "3", "7"],
      tags: ["Panati alla Birra", "6 Pezzi"]
    },
    {
      id: "f-southern",
      category: "fritti",
      name: "FILETTI DI POLLO* SOUTHERN STYLE (5 PZ.)",
      price: 7.00,
      description: "5 filetti di pollo fresco con panatura speziata stile sud degli Stati Uniti.",
      badge: "Special",
      allergens: ["1", "3", "7"],
      tags: ["Speziati", "5 Pezzi"]
    },
    {
      id: "f-nuggets",
      category: "fritti",
      name: "CHICKEN NUGGETS* CON CORNFLAKES (8 PZ.)",
      price: 7.00,
      description: "8 bocconcini di pollo panati nei cornflakes per una croccantezza estrema.",
      badge: "Super Crunch",
      allergens: ["1", "3", "7"],
      tags: ["Cornflakes", "8 Pezzi"]
    },
    {
      id: "f-beyond",
      category: "fritti",
      name: "BEYOND CHICKEN TENDER* VEGETARIANI (5 PZ.)",
      price: 7.00,
      description: "5 filetti 100% vegetali panati e dorati, morbidi dentro e fragranti fuori.",
      badge: "Vegetariano",
      allergens: ["1", "7"],
      tags: ["100% Veg", "5 Pezzi"]
    },
    {
      id: "f-maccheroni",
      category: "fritti",
      name: "POLPETTE DI MACCHERONI E FORMAGGIO* (8 PZ.)",
      price: 6.00,
      description: "8 bocconcini di Mac and Cheese fritti con crosticina dorata e cuore cremoso.",
      badge: "Comfort Food",
      allergens: ["1", "3", "7"],
      tags: ["Mac & Cheese", "8 Pezzi"]
    },
    {
      id: "f-doubleb",
      category: "fritti",
      name: "PATATE FRITTE* DOUBLE B",
      price: 6.00,
      description: "Patate fritte servite con generosa colata di gorgonzola fondente e crumble di bacon croccante.",
      badge: "Bestseller",
      allergens: ["1", "3", "7"],
      tags: ["Gorgonzola", "Bacon"]
    },
    {
      id: "f-gavatroniche",
      category: "fritti",
      name: "PATATE FRITTE* GAVATRONICHE",
      price: 7.00,
      description: "Patate fritte ricoperte di crema al cheddar fondente, sfilacci di pulled pork cotto a bassa temperatura e pickled onions.",
      badge: "Loaded Max",
      allergens: ["1", "3", "7"],
      tags: ["Pulled Pork", "Cheddar", "Pickled Onions"]
    },

    // ------------------------------------------------------------------------
    // SHOKUPAN, CLUBSANDWICH & TOAST
    // ------------------------------------------------------------------------
    {
      id: "sw-tonnato",
      category: "sandwich",
      name: "SANDWICH TONNATO",
      price: 13.50,
      description: "Pane Shokupan fatto da noi tostato con una spennellata di burro, petto di pollo cotto a bassa temperatura (CBT), salsa tonnata vellutata, insalatina di cavolo viola e carote.",
      badge: "Shokupan",
      allergens: ["1", "3", "4", "7"],
      tags: ["Shokupan Artigianale", "Pollo CBT"]
    },
    {
      id: "sw-mediterraneo",
      category: "sandwich",
      name: "SANDWICH MEDITERRANEO",
      price: 13.50,
      description: "Pane Shokupan fatto da noi tostato al burro, roastbeef all'inglese cotto al punto rosa, rucola selvatica, pomodoro confit, mozzarella di bufala DOP, maionese leggera.",
      badge: "Shokupan",
      allergens: ["1", "3", "7"],
      tags: ["Shokupan Artigianale", "Bufala DOP", "Roastbeef"]
    },
    {
      id: "sw-greco",
      category: "sandwich",
      name: "SANDWICH GRECO",
      price: 14.00,
      description: "Pane Shokupan fatto da noi tostato al burro, salmone affumicato, salsa tzatziki fresca, stracciatella di burrata, avocado a fette, insalata gentile.",
      badge: "Shokupan",
      allergens: ["1", "3", "4", "7"],
      tags: ["Shokupan Artigianale", "Salmone", "Burrata", "Avocado"]
    },
    {
      id: "cl-classico",
      category: "sandwich",
      name: "CLUB CLASSICO",
      price: 13.00,
      description: "Pane in cassetta con farine integrali e semi fatto da noi, prosciutto cotto alla brace di alta qualità, pomodoro fresco, lattuga, frittata dorata, formaggio cheddar.",
      badge: "Club Sandwich",
      allergens: ["1", "3", "7", "11", "13"],
      tags: ["Pane ai Semi Homemade", "Prosciutto alla Brace"]
    },
    {
      id: "cl-sunny",
      category: "sandwich",
      name: "CLUB SUNNY",
      price: 14.00,
      description: "Pane in cassetta con farine integrali e semi fatto da noi, roastbeef all'inglese, white cheddar, frittata, zucchine ai ferri, crema di peperoni arrostiti.",
      badge: "Club Sandwich",
      allergens: ["1", "3", "7", "11", "13"],
      tags: ["Pane ai Semi Homemade", "Roastbeef", "White Cheddar"]
    },
    {
      id: "t-classico",
      category: "sandwich",
      name: "TOAST CLASSICO",
      price: 7.50,
      description: "Maxi pane in cassetta con farine integrali e semi fatto da noi, prosciutto cotto alla brace, formaggio cheddar filante.",
      badge: "Toast",
      allergens: ["1", "3", "7", "11", "13"],
      tags: ["Pane Homemade", "Cotto alla Brace"]
    },
    {
      id: "t-sucato",
      category: "sandwich",
      name: "TOAST SUCATO",
      price: 8.00,
      description: "Maxi pane in cassetta con farine integrali e semi fatto da noi, porchetta nostrana croccante, zucchine ai ferri, gorgonzola fondente.",
      badge: "Toast Veneto",
      allergens: ["1", "3", "7", "11", "13"],
      tags: ["Porchetta", "Gorgonzola"]
    },
    {
      id: "t-pulled",
      category: "sandwich",
      name: "PULLED TOAST",
      price: 8.50,
      description: "Maxi pane in cassetta con farine integrali e semi fatto da noi, pulled pork sfilacciato, doppio cheddar fuso, bacon croccante.",
      badge: "Toast Special",
      allergens: ["1", "3", "7", "11", "13"],
      tags: ["Pulled Pork", "Doppio Cheddar", "Bacon"]
    },

    // ------------------------------------------------------------------------
    // PICCOLA CUCINA & INSALATONE
    // ------------------------------------------------------------------------
    {
      id: "c-tartare",
      category: "cucina",
      name: "TARTARE DI MANZO 180GR",
      price: 15.00,
      description: "Tartare di manzo fresco 180gr battuta al coltello, stracciatella di burrata pugliese, senape al miele, pomodoro confit, crostini di pane aromatizzati all'origano.",
      badge: "Carne Cruda",
      allergens: ["1", "3", "7", "9"],
      tags: ["180g Tartare", "Burrata", "Senape al Miele"]
    },
    {
      id: "c-tagliata",
      category: "cucina",
      name: "TAGLIATA DI MANZO U.S.A. 300GR",
      price: 18.00,
      description: "Circa 300gr di pregiata tagliata di manzo U.S.A. alla griglia, servita con salsa chimichurri aromatica e patate novelle al forno.",
      badge: "U.S.A. Beef",
      allergens: [],
      tags: ["300g Manzo USA", "Chimichurri", "Patate Novelle"]
    },
    {
      id: "ins-caesar",
      category: "cucina",
      name: "CAESAR SALAD",
      price: 11.00,
      description: "Misticanza fresca di stagione, petto di pollo dorato e croccante, crostini di pane casereccio, scaglie di Parmigiano Reggiano, salsa Caesar originale.",
      badge: "Insalatona",
      allergens: ["1", "3", "7", "11"],
      tags: ["Pollo Fritto", "Parmigiano", "Caesar Dressing"]
    },
    {
      id: "ins-smoky",
      category: "cucina",
      name: "INSALATA SMOKY",
      price: 12.00,
      description: "Misticanza, salmone affumicato, mozzarella di bufala campana DOP, cappuccio viola julienne, pomodori datterini confit.",
      badge: "Insalatona",
      allergens: ["4", "7"],
      tags: ["Salmone Affumicato", "Bufala DOP"]
    },
    {
      id: "ins-greek",
      category: "cucina",
      name: "GREEK CHICKEN SALAD",
      price: 12.00,
      description: "Misticanza fresca, pollo cotto a bassa temperatura (CBT), burrata cremosa, carote julienne, olive taggiasche saporite, salsa tzatziki greca.",
      badge: "Insalatona",
      allergens: ["7"],
      tags: ["Pollo CBT", "Burrata", "Tzatziki", "Olive Taggiasche"]
    },

    // ------------------------------------------------------------------------
    // DOLCI FATTI IN CASA & EXTRA SALSE
    // ------------------------------------------------------------------------
    {
      id: "d-tiramisu",
      category: "dolci",
      name: "TIRAMISÙ ARTIGIANALE*",
      price: 5.00,
      description: "Tiramisù veneto preparato secondo la tradizione con savoiardi, caffè espresso, crema di mascarpone e cacao amaro. (Solo uova pastorizzate).",
      badge: "Dessert",
      allergens: ["1", "3", "7"],
      tags: ["Fatto in Casa", "Uova Pastorizzate"]
    },
    {
      id: "d-cheesecake",
      category: "dolci",
      name: "CHEESECAKE AL MANGO",
      price: 6.00,
      description: "Base croccante biscottata, crema di formaggio fresco e copertura di coulis al mango tropicale.",
      badge: "Dessert",
      allergens: ["1", "3", "7"],
      tags: ["Mango", "Fatto in Casa"]
    },
    {
      id: "d-pannacotta",
      category: "dolci",
      name: "PANNA COTTA CON FRAGOLE FRESCHE",
      price: 5.00,
      description: "Panna cotta artigianale servita con salsa e fragole fresche di stagione.",
      badge: "Dessert",
      allergens: ["4", "7"],
      tags: ["Fragole Fresche", "Fatta in Casa"]
    },
    {
      id: "d-sorbetto",
      category: "dolci",
      name: "SORBETTO AL PASSION FRUIT",
      price: 7.00,
      description: "Sorbetto rinfrescante al passion fruit, terra di cioccolato bianco e frutta fresca.",
      badge: "Dessert",
      allergens: ["7", "13"],
      tags: ["Passion Fruit", "Cioccolato Bianco"]
    },
    {
      id: "salse-extra",
      category: "dolci",
      name: "EXTRA SALSE ARTIGIANALI",
      price: 0.50,
      description: "Ketchup Heinz [2] €0.5 • Maionese [3] €0.5 • Salsa Rosa [3/9] €0.5 • Salsa Tartara [3/7/8/9] €0.5 • Senape di Digione [9] €1 • Mayo all'Aglio [3] €1 • Salsa Agrodolce €1 • BBQ Cannery Row €1 • Mayo Spicy [2/3] €1 • 1000 Island Cannery Row €1.5 • Guacamole €1.5 • Sriracha [2] €1.5 • Salsa Cheddar Cannery Row [7] €1.5",
      badge: "Salse",
      allergens: ["2", "3", "7", "8", "9"],
      tags: ["13 Tipi di Salse"]
    },

    // ------------------------------------------------------------------------
    // APERITIVI, BIBITE, VINI & CAFFETTERIA
    // ------------------------------------------------------------------------
    {
      id: "b-spritz",
      category: "bar",
      name: "SPRITZ VENETO",
      price: 3.50,
      description: "Scelta tra Aperol, Campari, Cynar o Select con prosecco e seltz. Disponibile anche Spritz Bianco a € 2.00.",
      badge: "Aperitivo",
      allergens: ["10"],
      tags: ["Aperol", "Campari", "Select", "Cynar"]
    },
    {
      id: "b-cocktail",
      category: "bar",
      name: "COCKTAIL APERITIVO (HUGO / AMERICANO / NEGRONI)",
      price: 3.50,
      description: "Hugo € 3.50 • Gingerino € 3.50 • Analcolico alla Frutta € 5.00 • Americano € 6.00 • Negroni € 7.00.",
      badge: "Cocktail",
      allergens: ["10"],
      tags: ["Hugo", "Negroni", "Americano"]
    },
    {
      id: "b-bibite",
      category: "bar",
      name: "BIBITE & SOFT DRINK",
      price: 3.50,
      description: "Acqua 75cl Microfiltrata € 1.50 • Coca Cola / Fanta / Coca Zero 33cl € 3.50 • Thè Limone / Pesca Lipton 33cl € 3.50 • Chinotto 27.5cl € 3.50 • Limonata / Ginger Beer / Tonica 20cl € 3.00 • Cedrata Tassoni 20cl € 3.00.",
      badge: "Soft Drink",
      allergens: [],
      tags: ["Acqua", "Coca Cola", "Cedrata", "Thè"]
    },
    {
      id: "b-vini",
      category: "bar",
      name: "VINI IN MESCITA (BIANCO / ROSSO)",
      price: 2.00,
      description: "Tipologia secondo disponibilità del locale. Calice € 2.00 • Mezzo Litro € 4.00 • Un Litro € 7.00. Disponibili Bianco Frizzante, Bianco Fermo e Rosso.",
      badge: "Mescita",
      allergens: ["10"],
      tags: ["Calice €2", "1/2 Litro €4", "Litro €7"]
    },
    {
      id: "b-caffe",
      category: "bar",
      name: "CAFFETTERIA & THÈ",
      price: 1.50,
      description: "Caffè / Deca / Orzo € 1.50 • Corretto € 1.70 • Americano € 2.00 • Cappuccino € 2.50 • Caffè Doppio € 3.00 • Thè Caldo € 3.00.",
      badge: "Caffè",
      allergens: ["7"],
      tags: ["Espresso", "Cappuccino", "Thè"]
    }
  ]
};

if (typeof window !== 'undefined') {
  window.DOUBLE_B_DATA = DOUBLE_B_DATA;
}
