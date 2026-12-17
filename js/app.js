/* ==========================================================================
   DOUBLE B. BURGERS & D.B.BREW — DATA & INTERACTIONS
   Depends on: js/config.js (ALLERGEN_NAMES, BUSINESS_CONFIG)
   ========================================================================== */

/* ==========================================================================
   DATI REALI DEL SITO — MENU CUCINA COMPLETO (7 CATEGORIE)
   ========================================================================== */
const KITCHEN_MENU = {
  burgers200: {
    note: 'A richiesta l\'hamburger di manzo può essere sostituito da un hamburger di maccheroni al formaggio o patty vegetariano di piselli. Vista l\'affluenza nel fine settimana, non effettuiamo modifiche ai panini se non per rimuovere ingredienti. Disponibile pane per celiaci su richiesta (+ € 1,00). Tutti i panini sono accompagnati da patatine fritte e pane buns fatto artigianalmente da noi.',
    items: [
      {
        id: 'b200-juicy-lucy',
        name: 'Juicy Lucy',
        tag: 'Iconic Burger',
        desc: 'Pane buns ricoperto di pecorino romano, hamburger 200gr ripieno di pecorino sardo semi stagionato, guanciale Fiorucci croccante, mayo al pepe nero tostato, ovetto all\'occhio di bue. Patatine fritte incluse.',
        price: 15.00,
        image: 'assets/menu_3.png',
        allergens: ['1', '3', '7', '11']
      },
      {
        id: 'b200-classico',
        name: 'Classico',
        tag: 'Angus 200g',
        desc: 'Hamburger di manzo Angus 200gr, lattuga fresca croccante, pomodoro maturo, formaggio cheddar filante. Patatine fritte e buns artigianali inclusi.',
        price: 14.00,
        image: 'assets/hero_burger.jpg',
        allergens: ['1', '3', '7', '11']
      },
      {
        id: 'b200-tropea',
        name: 'Tropea',
        tag: 'Blue Cheese',
        desc: 'Hamburger di manzo Angus 200gr, cipolla di Tropea caramellata, blue cheese cremoso, bacon croccante, salsa guacamole fresca. Patatine fritte incluse.',
        price: 14.00,
        image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80',
        allergens: ['1', '3', '7', '11']
      },
      {
        id: 'b200-pulled',
        name: 'Pulled Pork',
        tag: 'Low & Slow',
        desc: 'Spalla di maiale cotta a bassa temperatura e sfilacciata 180gr, insalata coleslaw di cavolo cappuccio, sesamo tostato. Patatine fritte incluse.',
        price: 14.00,
        image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=800&q=80',
        allergens: ['1', '3', '7', '9', '11']
      },
      {
        id: 'b200-nashville',
        name: 'Nashville',
        tag: 'Spicy Crunch',
        desc: 'Sovracoscia di pollo panato con cornflakes croccanti, glassata con salsa al burro spicy, coleslaw di cappuccio e cipolla di Tropea, mayo spicy. Patatine fritte incluse.',
        price: 14.00,
        image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=80',
        allergens: ['1', '3', '7', '9', '11']
      },
      {
        id: 'b200-raw',
        name: 'Raw (Tartare Burger)',
        tag: 'Tartare 180g',
        desc: 'Tartare di manzo fresco 180gr battuta al coltello, stracciatella di burrata fresca, zucchine marinate, senape al miele delicata. Patatine fritte incluse.',
        price: 15.00,
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
        allergens: ['1', '3', '4', '7', '9', '11']
      }
    ]
  },

  smash: {
    note: 'Tutti gli smashburger pesano 100gr a patty (doppio patty 2x100gr), sono accompagnati da patatine fritte e pane buns fatto artigianalmente da noi.',
    items: [
      {
        id: 'sm-crispy',
        name: 'Double B Crispy',
        tag: 'Best Smash',
        desc: 'Doppio hamburger di manzo da 100gr smashato su piastra rovente, doppio cheddar fuso, doppio bacon croccante, pickled onion (cipolla marinata), salsa 1000 island (Cannery Row).',
        price: 15.00,
        image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80',
        allergens: ['1', '3', '7', '9', '11']
      },
      {
        id: 'sm-oklahoma',
        name: 'Double Oklahoma',
        tag: 'Oklahoma Onion',
        desc: 'Doppio hamburger di manzo da 100gr smashato direttamente con cipolla bianca finissima sulla carne, white cheddar fondente, cetriolini agrodolci, salsa Smokey Baconnaise (Heinz).',
        price: 15.00,
        image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80',
        allergens: ['1', '3', '7', '9', '11']
      },
      {
        id: 'sm-friedm',
        name: 'Double Fried M',
        tag: 'Mozzarella Fritta',
        desc: 'Doppio hamburger di manzo da 100gr smashato, mozzarella fritta croccante dal cuore filante, marmellata rustica di pomodoro merinda e cipolla, melanzana sott\'olio homemade.',
        price: 15.00,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
        allergens: ['1', '3', '7', '11']
      },
      {
        id: 'sm-fire',
        name: 'Double Fire Smash',
        tag: 'Fire Spicy',
        desc: 'Doppio hamburger di manzo da 100gr smashato, frittata dorata, bacon jam saporita, doppio cheddar, jalapenos piccanti, rucola, maionese al gochujang.',
        price: 15.00,
        image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=800&q=80',
        allergens: ['1', '3', '7', '11']
      }
    ]
  },

  sandwich: {
    note: 'Shokupan artigianale tostato al burro, club sandwich e maxi tostoni della tradizione veneta preparati con il nostro pane in cassetta a farine integrali e semi.',
    items: [
      {
        id: 'sw-tonnato',
        name: 'Sandwich Tonnato (Shokupan)',
        tag: 'Shokupan CBT',
        desc: 'Shokupan fatto da noi tostato con spennellata di burro, petto di pollo cotto a bassa temperatura (CBT), salsa tonnata vellutata, insalatina fresca di cavolo viola e carote.',
        price: 13.50,
        image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80',
        allergens: ['1', '3', '4', '7']
      },
      {
        id: 'sw-mediterraneo',
        name: 'Sandwich Mediterraneo (Shokupan)',
        tag: 'Bufala DOP',
        desc: 'Shokupan fatto da noi tostato con spennellata di burro, roastbeef all\'inglese al punto rosa, rucola selvatica, pomodoro confit, mozzarella di bufala campana DOP, mayo leggera.',
        price: 13.50,
        image: 'https://images.unsplash.com/photo-1554433607-66b5efe9d304?auto=format&fit=crop&w=800&q=80',
        allergens: ['1', '3', '7']
      },
      {
        id: 'sw-greco',
        name: 'Sandwich Greco (Shokupan)',
        tag: 'Salmone & Avocado',
        desc: 'Shokupan fatto da noi tostato al burro, salmone affumicato, salsa tzatziki artigianale, stracciatella di burrata fresca, avocado e insalata gentile.',
        price: 14.00,
        image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=800&q=80',
        allergens: ['1', '3', '4', '7']
      },
      {
        id: 'sw-club-classico',
        name: 'Club Classico',
        tag: 'Cotto alla Brace',
        desc: 'Pane in cassetta con farine integrali e semi fatto da noi, prosciutto cotto alla brace di prima scelta, pomodoro fresco, lattuga, frittata, cheddar filante.',
        price: 13.00,
        image: 'https://images.unsplash.com/photo-1567234669003-dce7a7a88821?auto=format&fit=crop&w=800&q=80',
        allergens: ['1', '3', '7', '11', '13']
      },
      {
        id: 'sw-club-sunny',
        name: 'Club Sunny',
        tag: 'Roastbeef',
        desc: 'Pane in cassetta con farine integrali e semi fatto da noi, roastbeef all\'inglese al punto rosa, white cheddar, frittata, zucchine ai ferri, crema di peperoni arrostiti.',
        price: 14.00,
        image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
        allergens: ['1', '3', '7', '11', '13']
      },
      {
        id: 'sw-toast-classico',
        name: 'Toast Classico',
        tag: 'Maxi Toast Veneto',
        desc: 'Maxi pane in cassetta con farine integrali e semi fatto da noi, prosciutto cotto alla brace, formaggio cheddar filante.',
        price: 7.50,
        image: 'https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format&fit=crop&w=800&q=80',
        allergens: ['1', '3', '7', '11', '13']
      },
      {
        id: 'sw-toast-sucato',
        name: 'Toast Sucato',
        tag: 'Porchetta & Zola',
        desc: 'Maxi pane in cassetta con farine integrali e semi fatto da noi, porchetta nostrana croccante, zucchine ai ferri, gorgonzola fondente.',
        price: 8.00,
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
        allergens: ['1', '3', '7', '11', '13']
      },
      {
        id: 'sw-pulled-toast',
        name: 'Pulled Toast',
        tag: 'Pulled Pork',
        desc: 'Maxi pane in cassetta con farine integrali e semi fatto da noi, pulled pork sfilacciato, doppio cheddar fuso, bacon croccante.',
        price: 8.50,
        image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80',
        allergens: ['1', '3', '7', '11', '13']
      }
    ]
  },

  fritti: {
    note: '* Alcuni prodotti potrebbero essere surgelati all\'origine per garantire croccantezza e freschezza costante.',
    items: [
      { id: 'fr-patate', name: 'Patate Fritte*', desc: 'Porzione di patate fritte dorate e croccanti.', price: 5.00, allergens: ['1', '3', '7'] },
      { id: 'fr-cipolla', name: 'Anelli di Cipolla (7 pz.)', desc: '7 anelli di vera cipolla pastellata dorata.', price: 5.00, allergens: ['1', '3', '7'] },
      { id: 'fr-scamorze', name: 'Scamorze Fritte (12 pz.)', desc: '12 bocconcini di scamorza filante panati.', price: 6.00, allergens: ['1', '3', '7'] },
      { id: 'fr-olive', name: 'Olive Ascolana* (8 pz.)', desc: '8 olive all\'ascolana tradizionali ripiene di carne.', price: 6.00, allergens: ['1', '3', '7'] },
      { id: 'fr-jalapenos', name: 'Jalapenos* al Cheddar (6 pz.)', desc: '6 jalapenos verdi ripieni di cheddar fondente.', price: 6.00, allergens: ['1', '3', '7'] },
      { id: 'fr-stick', name: 'Stick Mozzarella alla Birra (6 pz.)', desc: '6 stick di mozzarella panati in pastella alla birra.', price: 6.00, allergens: ['1', '3', '7'] },
      { id: 'fr-southern', name: 'Filetti di Pollo Southern (5 pz.)', desc: '5 filetti di pollo con panatura speziata Southern.', price: 7.00, allergens: ['1', '3', '7'] },
      { id: 'fr-nuggets', name: 'Nuggets Cornflakes (8 pz.)', desc: '8 chicken nuggets con panatura extra crunchy.', price: 7.00, allergens: ['1', '3', '7'] },
      { id: 'fr-beyond', name: 'Beyond Tender Vegetariani (5 pz.)', tag: 'Veg', desc: '5 filetti 100% vegetali panati e dorati.', price: 7.00, allergens: ['1', '7'] },
      { id: 'fr-mac', name: 'Polpette Mac & Cheese (8 pz.)', desc: '8 polpette fritte di maccheroni e formaggio.', price: 6.00, allergens: ['1', '3', '7'] },
      { id: 'fr-doubleb', name: 'Patate Double B', tag: 'Casa', desc: 'Patate fritte croccanti con gorgonzola fondente e crumble di bacon croccante.', price: 6.00, allergens: ['1', '3', '7'] },
      { id: 'fr-gavatroniche', name: 'Patate Gavatroniche', tag: 'Casa', desc: 'Patate fritte croccanti con crema cheddar, pulled pork e pickled onions.', price: 7.00, allergens: ['1', '3', '7'] }
    ]
  },

  cucina: {
    note: 'Piccola cucina espressa e insalatone ricche con carni selezionate e materie prime fresche.',
    items: [
      {
        id: 'cu-tartare',
        name: 'Tartare di Manzo 180gr',
        tag: 'Piccola Cucina',
        desc: 'Tartare di manzo fresco 180gr battuta al coltello, stracciatella di burrata pugliese, senape al miele, pomodoro confit, crostini di pane aromatizzati all\'origano.',
        price: 15.00,
        allergens: ['1', '3', '7', '9']
      },
      {
        id: 'cu-tagliata',
        name: 'Tagliata di Manzo U.S.A. 300gr',
        tag: '300g Beef',
        desc: 'Circa 300gr di carne di manzo U.S.A. cotta alla griglia, servita con salsa chimichurri aromatica e patate novelle al forno dorate.',
        price: 18.00,
        allergens: []
      },
      {
        id: 'cu-caesar',
        name: 'Caesar Salad',
        desc: 'Misticanza fresca, petto di pollo dorato e croccante, crostini di pane casereccio, scaglie di Parmigiano Reggiano DOP, salsa Caesar.',
        price: 11.00,
        allergens: ['1', '3', '7', '11']
      },
      {
        id: 'cu-smoky',
        name: 'Smoky Salad',
        desc: 'Misticanza, salmone affumicato, mozzarella di bufala campana DOP, cappuccio viola julienne, pomodoro confit.',
        price: 12.00,
        allergens: ['4', '7']
      },
      {
        id: 'cu-greek',
        name: 'Greek Chicken Salad',
        tag: 'Pollo CBT',
        desc: 'Misticanza fresca, pollo cotto a bassa temperatura (CBT), burrata fresca pugliese, carote julienne, olive taggiasche saporite, salsa tzatziki greca.',
        price: 12.00,
        allergens: ['7']
      }
    ]
  },

  dolci: {
    note: 'Dolci preparati artigianalmente con uova pastorizzate e le nostre 13 salse da banco per burger e patate.',
    items: [
      {
        id: 'do-tiramisu',
        name: 'Tiramisù* Artigianale',
        desc: 'Tiramisù veneto preparato secondo la ricetta della tradizione con savoiardi artigianali, caffè espresso, crema mascarpone e cacao amaro. Uova pastorizzate.',
        price: 5.00,
        allergens: ['1', '3', '7']
      },
      {
        id: 'do-mango',
        name: 'Cheesecake al Mango',
        tag: 'Casa',
        desc: 'Base di biscotti al burro croccante, crema di formaggio fresco e copertura vellutata di salsa al mango tropicale. Uova pastorizzate.',
        price: 6.00,
        allergens: ['1', '3', '7']
      },
      {
        id: 'do-pannacotta',
        name: 'Panna Cotta con Fragole Fresche',
        desc: 'Panna cotta artigianale servita con salsa delicata e fragole fresche di stagione a pezzi.',
        price: 5.00,
        allergens: ['4', '7']
      },
      {
        id: 'do-sorbetto',
        name: 'Sorbetto al Passion Fruit',
        desc: 'Sorbetto dissetante al frutto della passione, terra di cioccolato bianco e frutta fresca di stagione.',
        price: 7.00,
        allergens: ['7', '13']
      }
    ],
    sauces: [
      { id: 'sa-ketchup', name: 'Ketchup Heinz', price: 0.50, allergens: ['2'] },
      { id: 'sa-mayo', name: 'Maionese', price: 0.50, allergens: ['3'] },
      { id: 'sa-rosa', name: 'Salsa Rosa', price: 0.50, allergens: ['3', '9'] },
      { id: 'sa-tartara', name: 'Salsa Tartara', price: 0.50, allergens: ['3', '7', '8', '9'] },
      { id: 'sa-digione', name: 'Senape di Digione', price: 1.00, allergens: ['9'] },
      { id: 'sa-aglio', name: 'Mayo all\'Aglio', price: 1.00, allergens: ['3'] },
      { id: 'sa-agrodolce', name: 'Salsa Agrodolce', price: 1.00, allergens: [] },
      { id: 'sa-bbq', name: 'BBQ Cannery Row', price: 1.00, allergens: [] },
      { id: 'sa-spicy', name: 'Mayo Spicy', price: 1.00, allergens: ['2', '3'] },
      { id: 'sa-1000', name: '1000 Island Cannery', price: 1.50, allergens: [] },
      { id: 'sa-guac', name: 'Guacamole', price: 1.50, allergens: [] },
      { id: 'sa-sriracha', name: 'Sriracha Hot', price: 1.50, allergens: ['2'] },
      { id: 'sa-cheddar', name: 'Salsa Cheddar Cannery Row', price: 1.50, allergens: ['7'] }
    ]
  },

  bar: {
    groups: [
      {
        title: 'Aperitivi',
        items: [
          { name: 'Spritz Bianco', priceLabel: '€ 2,00' },
          { name: 'Spritz (Aperol / Campari / Cynar / Select)', priceLabel: '€ 3,50' },
          { name: 'Hugo', priceLabel: '€ 3,50' },
          { name: 'Gingerino', priceLabel: '€ 3,50' },
          { name: 'Analcolico alla Frutta', priceLabel: '€ 5,00' },
          { name: 'Americano', priceLabel: '€ 6,00' },
          { name: 'Negroni', priceLabel: '€ 7,00' }
        ]
      },
      {
        title: 'Bibite & Soft Drink',
        items: [
          { name: 'Acqua Naturale / Frizzante Microfiltrata 75cl', priceLabel: '€ 1,50' },
          { name: 'Coca Cola / Fanta / Coca Zero 33cl', priceLabel: '€ 3,50' },
          { name: 'Thè Limone / Pesca Lipton 33cl', priceLabel: '€ 3,50' },
          { name: 'Chinotto 27.5cl', priceLabel: '€ 3,50' },
          { name: 'Cedrata Tassoni 20cl', priceLabel: '€ 3,00' },
          { name: 'Limonata / Ginger Beer / Tonica 20cl', priceLabel: '€ 3,00' }
        ]
      },
      {
        title: 'Vini in Mescita (Calice / 1/2L / 1L)',
        items: [
          { name: 'Bianco Frizzante', priceLabel: '€ 2,00 / € 4,00 / € 7,00' },
          { name: 'Bianco Fermo', priceLabel: '€ 2,00 / € 4,00 / € 7,00' },
          { name: 'Rosso', priceLabel: '€ 2,00 / € 4,00 / € 7,00' }
        ]
      },
      {
        title: 'Caffetteria',
        items: [
          { name: 'Caffè / Deca / Orzo / Vari ed Eventuali', priceLabel: '€ 1,50' },
          { name: 'Caffè Corretto', priceLabel: '€ 1,70' },
          { name: 'Caffè Americano', priceLabel: '€ 2,00' },
          { name: 'Cappuccino', priceLabel: '€ 2,50' },
          { name: 'Caffè Doppio', priceLabel: '€ 3,00' },
          { name: 'Thè Caldo', priceLabel: '€ 3,00' }
        ]
      }
    ]
  }
};

/* ==========================================================================
   DATI REALI — TAPLIST BIRRIFICIO D.B.BREW (CON ARTWORK ORIGINALI)
   ========================================================================== */
const TAPLIST_SPINE = [
  {
    name: 'HARINA 2.0',
    style: 'Italian Pils',
    abv: 4.9,
    price: '€ 3,50 / € 5,50',
    image: 'assets/beers/harina.png',
    imgFit: 'contain',
    notes: 'Pilsner italiana a bassa fermentazione, freschissima e beverina con luppolatura nobile floreale ed erbacea, finale secco e pulito.'
  },
  {
    name: 'AN DEOCH',
    style: 'Red Ale',
    abv: 5.5,
    price: '€ 3,50 / € 5,50',
    image: 'assets/beers/an_deoch.jpg',
    imgFit: 'cover',
    notes: 'Ale ambrata d\'ispirazione irlandese con calde note di malto tostato, caramello, biscotto e corpo morbido.'
  },
  {
    name: 'FALLING WALRUS',
    style: 'Cold IPA',
    abv: 6.5,
    price: '€ 4,00 / € 6,00',
    image: 'assets/beers/falling_walrus.png',
    imgFit: 'contain',
    notes: 'Cold IPA esplosiva fermentata a bassa temperatura con generoso dry-hopping Citra & Mosaic, profilo secco e note di resina di pino e pompelmo rosa.'
  },
  {
    name: "DOWNTOWN 'RILLA",
    style: 'Modern Blanche',
    abv: 5.2,
    price: '€ 4,00 / € 6,00',
    image: 'assets/beers/downtown_rilla.png',
    imgFit: 'contain',
    notes: 'Birra di frumento chiara, speziata e rinfrescante con scorze d\'arancia e coriandolo, beva dissetante e fragrante.'
  },
  {
    name: 'V PER NERVOSO',
    style: 'American IPA',
    abv: 6.0,
    price: '€ 4,00 / € 6,00',
    image: 'assets/beers/v_per_nervoso.png',
    imgFit: 'contain',
    notes: 'IPA americana dorata e brillante. Carica massiccia di luppoli d\'oltreoceano, note agrumate e amaro deciso persistente.'
  },
  {
    name: 'CANDY DOG',
    style: 'Barley Wine',
    abv: 12.0,
    price: '€ 4,00 / € 6,00',
    image: 'assets/beers/candy_dog.png',
    imgFit: 'contain',
    notes: 'Birra da meditazione complessa e strutturata. Sentori di frutta secca, fichi, prugna e calore alcolico vellutato.'
  }
];

const TAPLIST_POMPE = [
  {
    name: 'TOO MUCH OMBRE',
    style: 'DDH Pale Ale',
    abv: 3.8,
    price: '€ 4,00 / € 6,00',
    isPompa: true,
    image: 'assets/beers/too_much_ombre.png',
    imgFit: 'contain',
    notes: 'Double Dry Hopped Pale Ale servita a pompa inglese tradizionale. Gradazione leggera, beva compulsiva e profumi tropicali intensi.'
  },
  {
    name: 'OLD BOY',
    style: 'English Bitter',
    abv: 3.5,
    price: '€ 3,50 / € 5,50',
    isPompa: true,
    image: 'assets/beers/old_boy.png',
    imgFit: 'contain',
    notes: 'Tradizionale Bitter inglese servita senza CO2 forzata tramite pompa a mano. Note terrose, toffee e finale delicatamente amaro.'
  }
];

const ROTATING_BEERS = [
  { name: 'Sssattoh', style: 'Bock', abv: 6.5, image: 'assets/beers/sssattoh.png' },
  { name: 'Wais Affan Kulen', style: 'Hefeweizen', abv: 5.2, image: 'assets/beers/wais_affan_kulen.png' },
  { name: 'H&M', style: 'Oatmeal Stout', abv: 4.5, image: 'assets/beers/hm_stout.png' },
  { name: 'Puking Rita', style: 'NEIPA', abv: 5.0, image: 'assets/beers/puking_rita.png' },
  { name: 'Miracle Worker', style: 'Pacific IPA', abv: 5.2, image: 'assets/beers/miracle_worker.png' },
  { name: 'Division 19', style: 'American Wheat', abv: 4.5, image: 'assets/beers/division19.png' },
  { name: 'An Bhliadhna', style: 'Medieval Gruyt Golden Ale', abv: 4.5, image: 'assets/beers/an_bhliadhna.jpg' }
];

/* ==========================================================================
   STATO & UTILITY
   ========================================================================== */
let activeKitchenCat = 'burgers200';
let cart = [];
let toastTimer = null;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function formatPrice(val) {
  return '€ ' + val.toFixed(2).replace('.', ',');
}

function formatAbv(val) {
  return val.toFixed(1).replace('.', ',') + '%';
}

function escapeHtmlAttr(str) {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function findMenuItemById(cat, id) {
  const section = KITCHEN_MENU[cat];
  if (!section) return null;
  if (section.items) {
    const found = section.items.find(i => i.id === id);
    if (found) return found;
  }
  if (section.sauces) {
    const foundSauce = section.sauces.find(s => s.id === id);
    if (foundSauce) return foundSauce;
  }
  return null;
}

/* ==========================================================================
   RENDER MENU CUCINA (LISTA EDITORIALE + THUMBNAIL + ALLERGENI + ASPORTO)
   ========================================================================== */
function renderKitchenList(cat) {
  const container = document.getElementById('kitchenListContainer');
  const section = KITCHEN_MENU[cat];
  if (!container || !section) return;

  // Caso speciale: Bar, Vini & Aperitivi (4 gruppi puliti)
  if (cat === 'bar' && section.groups) {
    container.innerHTML = `
      <div class="menu-panel-fade grid grid-cols-1 md:grid-cols-2 gap-10 pt-6">
        ${section.groups.map((group, gIdx) => `
          <div class="stagger-item" style="transition-delay: ${gIdx * 60}ms;">
            <h3 class="font-display text-lg uppercase tracking-wide text-accent pb-3 border-b border-hairline">
              ${group.title}
            </h3>
            <ul class="divide-y divide-hairline">
              ${group.items.map(item => `
                <li class="py-3.5 flex items-baseline justify-between gap-4 text-sm">
                  <span class="text-paper/90 font-medium">${item.name}</span>
                  <span class="text-paper font-bold tnum whitespace-nowrap">${item.priceLabel}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        `).join('')}
      </div>
    `;
    observeAnimatedElements(container);
    return;
  }

  const items = section.items || [];
  let html = `
    <div class="menu-panel-fade">
      ${items.map((item, idx) => `
        <div class="menu-row draw-line stagger-item py-5 sm:py-6 pl-4 pr-1 flex items-start justify-between gap-4 sm:gap-6" style="transition-delay: ${Math.min(idx * 40, 260)}ms;">
          <div class="flex items-start gap-4 sm:gap-5 min-w-0 flex-1">
            ${item.image ? `
              <div class="w-16 h-16 sm:w-20 sm:h-20 shrink-0 bg-surface border border-hairline overflow-hidden mt-0.5">
                <img src="${item.image}" alt="${escapeHtmlAttr(item.name)}" loading="lazy" class="editorial-thumb w-full h-full object-cover" />
              </div>
            ` : ''}
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <h3 class="menu-title text-[17px] sm:text-lg font-bold text-paper leading-snug">${item.name}</h3>
                ${item.tag ? `<span class="text-[11px] font-bold uppercase tracking-wider text-crimson">${item.tag}</span>` : ''}
              </div>
              <p class="mt-1.5 text-sm sm:text-[15px] text-muted leading-relaxed max-w-2xl">
                ${item.desc}
              </p>
              ${Array.isArray(item.allergens) ? `
                <button type="button" onclick="openAllergenModalById('${cat}', '${item.id}')"
                  class="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-accent transition-colors">
                  <span>Allergeni${item.allergens.length ? ' [' + item.allergens.join('/') + ']' : ''}</span>
                  <span aria-hidden="true">→</span>
                </button>
              ` : ''}
            </div>
          </div>

          <div class="flex items-center gap-3 sm:gap-4 shrink-0 pt-0.5">
            <span class="text-sm sm:text-base font-bold text-paper tnum whitespace-nowrap">
              ${formatPrice(item.price)}
            </span>
            <button type="button" onclick="addToCart('${cat}', '${item.id}')" aria-label="Aggiungi ${escapeHtmlAttr(item.name)} all'ordine asporto"
              class="btn-plus w-8 h-8 border border-field text-paper flex items-center justify-center text-base font-semibold leading-none rounded-none">
              +
            </button>
          </div>
        </div>
      `).join('')}
  `;

  // Sezione 13 Salse Artigianali dentro "Dolci & Salse"
  if (section.sauces && section.sauces.length) {
    html += `
      <div class="mt-10 pt-8 border-t border-hairline stagger-item">
        <div class="flex flex-wrap items-baseline justify-between gap-2 mb-5">
          <h3 class="font-display text-lg sm:text-xl uppercase tracking-tight text-paper">
            Le 13 Salse Artigianali da Banco
          </h3>
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">Extra per burger e patate</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 border-t border-hairline">
          ${section.sauces.map(sauce => `
            <div class="py-3 border-b border-hairline flex items-center justify-between gap-3 text-sm">
              <div class="min-w-0">
                <span class="text-paper font-medium">${sauce.name}</span>
                ${sauce.allergens.length ? `<span class="ml-1.5 text-xs text-muted tnum">[${sauce.allergens.join('/')}]</span>` : ''}
              </div>
              <div class="flex items-center gap-3 shrink-0">
                <span class="text-paper font-bold tnum">${formatPrice(sauce.price)}</span>
                <button type="button" onclick="addToCart('dolci', '${sauce.id}')" aria-label="Aggiungi ${escapeHtmlAttr(sauce.name)}"
                  class="btn-plus w-7 h-7 border border-field text-paper flex items-center justify-center text-sm font-semibold leading-none rounded-none">
                  +
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (section.note) {
    html += `
      <p class="mt-8 p-4 bg-surface border border-hairline text-xs sm:text-sm text-muted leading-relaxed">
        <strong class="text-paper">Nota cucina:</strong> ${section.note}
      </p>
    `;
  }

  html += '</div>';
  container.innerHTML = html;
  observeAnimatedElements(container);
}

function updateTabIndicator(activeBtn) {
  const indicator = document.getElementById('tabIndicator');
  if (!indicator || !activeBtn) return;
  indicator.style.left = activeBtn.offsetLeft + 'px';
  indicator.style.width = activeBtn.offsetWidth + 'px';
}

function selectKitchenTab(cat, btnEl) {
  activeKitchenCat = cat;
  document.querySelectorAll('.kitchen-tab').forEach(btn => {
    const isActive = btn.dataset.cat === cat;
    btn.classList.toggle('text-paper', isActive);
    btn.classList.toggle('font-bold', isActive);
    btn.classList.toggle('text-muted', !isActive);
    btn.classList.toggle('font-medium', !isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });
  const targetBtn = btnEl || document.querySelector(`.kitchen-tab[data-cat="${cat}"]`);
  updateTabIndicator(targetBtn);
  renderKitchenList(cat);
}

/* ==========================================================================
   RENDER TAPLIST D.B.BREW (ARTWORK ORIGINALI + ACCORDION + BARRA ABV)
   ========================================================================== */
function buildBeerRowsHtml(beers) {
  return beers.map((beer, idx) => {
    const abvPct = Math.min(Math.round((beer.abv / 12.5) * 100), 100);
    const fitClass = beer.imgFit === 'cover' ? 'object-cover' : 'object-contain p-1';
    return `
      <div class="beer-row draw-line draw-line-beer stagger-item" style="transition-delay: ${Math.min(idx * 50, 300)}ms;">
        <button type="button" onclick="toggleBeerRow(this)" aria-expanded="false"
          class="w-full py-4 sm:py-5 text-left flex items-center justify-between gap-4 group focus:outline-none">
          <div class="flex items-center gap-4 min-w-0 flex-1">
            <div class="w-12 h-12 sm:w-14 sm:h-14 shrink-0 bg-surface border border-accent/25 overflow-hidden flex items-center justify-center">
              <img src="${beer.image}" alt="${escapeHtmlAttr(beer.name)} D.B.Brew" loading="lazy"
                class="w-full h-full ${fitClass} group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span class="font-display text-lg sm:text-xl tracking-tight text-paper group-hover:text-accent transition-colors">${beer.name}</span>
                <span class="text-sm text-muted font-medium">${beer.style}</span>
                <span class="text-xs sm:text-sm font-bold text-accent tnum">${formatAbv(beer.abv)}</span>
                ${beer.isPompa ? `<span class="text-[10px] font-bold uppercase tracking-widest text-crimson">POMPA</span>` : ''}
              </div>
            </div>
          </div>

          <div class="flex items-center gap-3 sm:gap-4 shrink-0">
            <span class="text-xs sm:text-base font-semibold text-paper tnum whitespace-nowrap">${beer.price}</span>
            <span class="beer-toggle-icon w-7 h-7 border border-accent/35 text-paper flex items-center justify-center text-base leading-none">+</span>
          </div>
        </button>

        <div class="accordion-content">
          <div class="accordion-inner">
            <div class="pb-7 pt-1 pl-0 sm:pl-[72px] max-w-2xl space-y-4">
              <p class="text-sm sm:text-[15px] text-paper/85 leading-relaxed">
                ${beer.notes}
              </p>
              <div class="flex items-center gap-4 max-w-xs pb-1">
                <span class="text-xs font-bold uppercase tracking-wider text-muted w-24 shrink-0 tnum">ABV ${formatAbv(beer.abv)}</span>
                <div class="flex-1 h-1.5 bg-hairline overflow-hidden">
                  <div class="abv-bar-fill h-full bg-accent" style="width: ${abvPct}%;"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function renderTaplist() {
  const spineEl = document.getElementById('taplistSpine');
  const pompeEl = document.getElementById('taplistPompe');
  const rotEl = document.getElementById('rotatingBeersList');

  if (spineEl) spineEl.innerHTML = buildBeerRowsHtml(TAPLIST_SPINE);
  if (pompeEl) pompeEl.innerHTML = buildBeerRowsHtml(TAPLIST_POMPE);

  if (rotEl) {
    rotEl.innerHTML = ROTATING_BEERS.map((beer, idx) => `
      <li class="py-3 flex items-center justify-between gap-4 ${idx === ROTATING_BEERS.length - 1 ? 'md:col-span-2' : ''}">
        <div class="flex items-center gap-3 min-w-0">
          <img src="${beer.image}" alt="${escapeHtmlAttr(beer.name)}" loading="lazy"
            class="w-9 h-9 shrink-0 bg-surface border border-hairline object-contain p-0.5" />
          <span class="font-bold text-paper truncate">${beer.name}</span>
        </div>
        <span class="text-muted tnum shrink-0">${beer.style} · ${formatAbv(beer.abv)}</span>
      </li>
    `).join('');
  }
}

function toggleBeerRow(btn) {
  const row = btn.closest('.beer-row');
  if (!row) return;
  const isOpen = row.classList.toggle('is-open');
  btn.setAttribute('aria-expanded', String(isOpen));
}

function toggleRotatingBeers() {
  const acc = document.getElementById('rotatingBeersAccordion');
  const btn = document.getElementById('rotatingToggleBtn');
  const icon = document.getElementById('rotatingToggleIcon');
  if (!acc || !btn || !icon) return;

  const isOpen = acc.style.gridTemplateRows === '1fr';
  acc.style.gridTemplateRows = isOpen ? '0fr' : '1fr';
  btn.setAttribute('aria-expanded', String(!isOpen));
  icon.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(45deg)';
}

/* ==========================================================================
   MODALE ALLERGENI (REG. UE 1169/2011)
   ========================================================================== */
function openAllergenModalById(cat, id) {
  const item = findMenuItemById(cat, id);
  if (!item) return;

  document.getElementById('modalDishTitle').textContent = item.name;
  document.getElementById('modalDishPrice').textContent = formatPrice(item.price);
  document.getElementById('modalDishDesc').textContent = item.desc;

  const listEl = document.getElementById('modalAllergenList');
  const allergens = item.allergens || [];
  if (allergens.length === 0) {
    listEl.innerHTML = '<p class="text-sm text-muted italic">Nessun allergene primario segnalato per questo piatto.</p>';
  } else {
    listEl.innerHTML = allergens.map(code => `
      <div class="flex items-baseline gap-3 py-2 border-b border-hairline last:border-b-0 text-sm">
        <span class="text-accent font-bold tnum w-7 shrink-0">[${code}]</span>
        <span class="text-paper/90">${ALLERGEN_NAMES[code] || 'Altro allergene'}</span>
      </div>
    `).join('');
  }

  const modal = document.getElementById('allergenModal');
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeAllergenModal() {
  const modal = document.getElementById('allergenModal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

/* ==========================================================================
   ORARIO ODIERNO REALE + COPIA WI-FI
   ========================================================================== */
function renderTodayHours() {
  const day = new Date().getDay(); // 0=Dom, 1=Lun..5=Ven, 6=Sab
  const el = document.getElementById('todayHoursText');
  if (!el) return;

  if (day === 0) {
    el.textContent = 'Oggi: Chiuso (riapriamo lunedì alle 12:00)';
  } else if (day === 6) {
    el.textContent = 'Oggi: 18:00 – 01:00 (Cucina fino alle 22:00)';
  } else {
    el.textContent = 'Oggi: 12:00 – 14:00 e 18:00 – 00:00';
  }
}

function copyWifi() {
  const pass = (typeof BUSINESS_CONFIG !== 'undefined' && BUSINESS_CONFIG.wifiPassword) ? BUSINESS_CONFIG.wifiPassword : 'DoubleB2025!';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(pass).then(() => {
      showToast('Password Wi-Fi copiata: ' + pass);
    }).catch(() => {
      showToast('Password Wi-Fi: ' + pass);
    });
  } else {
    showToast('Password Wi-Fi: ' + pass);
  }
}

/* ==========================================================================
   ANIMAZIONI: OBSERVER, SCROLL PROGRESS, PARALLAX, KINETIC, MAGNETIC
   ========================================================================== */
let revealObserver = null;

function setupObserver() {
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal-trigger, .stagger-item, .draw-line').forEach(el => el.classList.add('is-visible'));
    return;
  }

  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.01, rootMargin: '0px 0px 40px 0px' });

  observeAnimatedElements(document);
}

function observeAnimatedElements(root) {
  const nodes = root.querySelectorAll('.reveal-trigger, .stagger-item, .draw-line');
  if (prefersReducedMotion || !revealObserver) {
    nodes.forEach(el => el.classList.add('is-visible'));
    return;
  }
  nodes.forEach(el => revealObserver.observe(el));
}

let scrollTicking = false;
function onScrollUpdate() {
  const scrollY = window.scrollY || window.pageYOffset;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

  const progressBar = document.getElementById('scrollProgress');
  if (progressBar) {
    progressBar.style.transform = `scaleX(${progress})`;
  }

  if (!prefersReducedMotion) {
    const heroImg = document.getElementById('heroParallaxImg');
    if (heroImg && scrollY < 900) {
      const translateY = scrollY * 0.08;
      const scale = 1.06 + (scrollY * 0.00008);
      heroImg.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`;
    }

    const divider = document.getElementById('kineticDivider');
    const row1 = document.getElementById('kineticRow1');
    const row2 = document.getElementById('kineticRow2');
    if (divider && row1 && row2) {
      const rect = divider.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.top < vh + 100 && rect.bottom > -100) {
        const delta = (vh - rect.top) * 0.18;
        row1.style.transform = `translate3d(${-delta}px, 0, 0)`;
        row2.style.transform = `translate3d(${delta - 220}px, 0, 0)`;
      }
    }
  }

  scrollTicking = false;
}

window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    requestAnimationFrame(onScrollUpdate);
    scrollTicking = true;
  }
}, { passive: true });

function initMagneticButtons() {
  if (prefersReducedMotion || window.matchMedia('(pointer: coarse)').matches) return;
  document.querySelectorAll('.magnetic-btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
      btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate3d(0, 0, 0)';
    });
  });
}

/* ==========================================================================
   CARRELLO ASPORTO WHATSAPP
   ========================================================================== */
function addToCart(cat, id) {
  const item = findMenuItemById(cat, id);
  if (!item || typeof item.price !== 'number') return;

  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
  }
  updateCartUI();
  showToast(`Aggiunto: ${item.name}`);
}

function updateQty(idx, delta) {
  if (!cart[idx]) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  updateCartUI();
}

function updateCartUI() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const countWrap = document.getElementById('cartCountWrap');
  const countEl = document.getElementById('cartCount');
  const headerBtn = document.getElementById('cartHeaderBtn');

  countEl.textContent = count;
  if (count > 0) {
    countWrap.classList.remove('hidden');
    headerBtn.className = 'tnum px-4 py-2 text-sm font-bold bg-accent text-ink border border-accent hover:bg-paper hover:border-paper transition-colors rounded-none';
  } else {
    countWrap.classList.add('hidden');
    headerBtn.className = 'tnum px-4 py-2 text-sm font-semibold border border-field text-paper hover:border-paper transition-colors rounded-none';
  }

  document.getElementById('cartTotal').textContent = formatPrice(total);
  document.getElementById('checkoutBtn').disabled = count === 0;

  const listEl = document.getElementById('cartList');
  if (cart.length === 0) {
    listEl.innerHTML = `
      <div class="py-12 text-sm text-muted">
        Nessun piatto selezionato. Aggiungi piatti dal menu cucina con il tasto +.
      </div>
    `;
  } else {
    listEl.innerHTML = cart.map((item, idx) => `
      <div class="py-4 flex items-center justify-between gap-4">
        <div class="min-w-0">
          <p class="text-sm font-semibold text-paper truncate">${item.name}</p>
          <p class="text-xs text-muted tnum mt-0.5">${formatPrice(item.price * item.qty)}</p>
        </div>
        <div class="flex items-center border border-field shrink-0 tnum">
          <button type="button" onclick="updateQty(${idx}, -1)" aria-label="Rimuovi uno"
            class="w-8 h-8 text-paper hover:bg-ink transition-colors text-sm font-semibold">−</button>
          <span class="w-8 text-center text-sm font-semibold text-paper">${item.qty}</span>
          <button type="button" onclick="updateQty(${idx}, 1)" aria-label="Aggiungi uno"
            class="w-8 h-8 text-paper hover:bg-ink transition-colors text-sm font-semibold">+</button>
        </div>
      </div>
    `).join('');
  }
}

function openCart() {
  const drawer = document.getElementById('cartDrawer');
  drawer.classList.remove('hidden');
  requestAnimationFrame(() => drawer.classList.add('drawer-open'));
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  const drawer = document.getElementById('cartDrawer');
  drawer.classList.remove('drawer-open');
  setTimeout(() => {
    drawer.classList.add('hidden');
    document.body.style.overflow = '';
  }, 280);
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

/* ==========================================================================
   WHATSAPP: ASPORTO, LATTINE E PRENOTAZIONE TAVOLO
   ========================================================================== */
function getWhatsAppNumber() {
  return (typeof BUSINESS_CONFIG !== 'undefined' && BUSINESS_CONFIG.whatsappNumber)
    ? BUSINESS_CONFIG.whatsappNumber
    : '393494721506';
}

function sendTakeawayOrder() {
  if (cart.length === 0) return;
  const name = document.getElementById('pickupName').value.trim();
  const time = document.getElementById('pickupTime').value;
  const notes = document.getElementById('pickupNotes').value.trim();
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  let msg = `Ciao Double B., vorrei ordinare da asporto per le ${time}`;
  if (name) msg += ` a nome ${name}`;
  msg += `:\n\n`;
  cart.forEach(item => {
    msg += `- ${item.qty}x ${item.name} (${formatPrice(item.price * item.qty)})\n`;
  });
  msg += `\nTotale stimato: ${formatPrice(total)}`;
  if (notes) msg += `\nNote: ${notes}`;

  window.open(`https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
}

function requestBeerTakeaway() {
  const msg = 'Ciao Double B., vorrei informazioni sulle birre D.B.Brew in lattina (33cl / 44cl) disponibili da asporto.';
  window.open(`https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
}

function submitReservation(event) {
  event.preventDefault();
  const name = document.getElementById('resName').value.trim();
  const guests = document.getElementById('resGuests').value;
  const dateRaw = document.getElementById('resDate').value;
  const time = document.getElementById('resTime').value;
  const notes = document.getElementById('resNotes').value.trim();

  let dateFormatted = dateRaw;
  if (dateRaw && dateRaw.includes('-')) {
    const [y, m, d] = dateRaw.split('-');
    dateFormatted = `${d}/${m}/${y}`;
  }

  let msg = `Ciao Double B., vorrei prenotare un tavolo per ${guests} il ${dateFormatted} alle ${time}, a nome ${name}.`;
  if (notes) msg += ` Note: ${notes}.`;

  window.open(`https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
}

/* ==========================================================================
   MENU MOBILE & INIT
   ========================================================================== */
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const btn = document.getElementById('mobileMenuBtn');
  const isHidden = menu.classList.toggle('hidden');
  btn.setAttribute('aria-expanded', String(!isHidden));
}

function closeMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const btn = document.getElementById('mobileMenuBtn');
  menu.classList.add('hidden');
  btn.setAttribute('aria-expanded', 'false');
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const drawer = document.getElementById('cartDrawer');
    if (drawer && !drawer.classList.contains('hidden')) closeCart();
    const modal = document.getElementById('allergenModal');
    if (modal && !modal.classList.contains('hidden')) closeAllergenModal();
  }
});

window.addEventListener('resize', () => {
  const activeBtn = document.querySelector(`.kitchen-tab[data-cat="${activeKitchenCat}"]`);
  updateTabIndicator(activeBtn);
});

function initApp() {
  const today = new Date().toISOString().split('T')[0];
  const resDate = document.getElementById('resDate');
  if (resDate) {
    resDate.min = today;
    resDate.value = today;
  }

  const footerYear = document.getElementById('footerYear');
  if (footerYear) footerYear.textContent = new Date().getFullYear();

  renderTodayHours();
  renderTaplist();
  setupObserver();
  selectKitchenTab('burgers200');
  updateCartUI();
  initMagneticButtons();
  onScrollUpdate();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      const activeBtn = document.querySelector(`.kitchen-tab[data-cat="${activeKitchenCat}"]`);
      updateTabIndicator(activeBtn);
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

window.addEventListener('load', () => {
  const activeBtn = document.querySelector(`.kitchen-tab[data-cat="${activeKitchenCat}"]`);
  updateTabIndicator(activeBtn);
  onScrollUpdate();
});
