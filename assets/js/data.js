// Central data store for Devgad Ratna Orchards
window.SITE_DATA = {
  brand: {
    name: "Devgad Ratna Orchards",
    tagline: "Naturally Ripened GI-Tagged Devgad Alphonso Mangoes, Direct from Our Orchards",
    founder: "Rajeshwar Sawant",
    foundedYear: 1998,
    origin: "Devgad, Sindhudurg District, Konkan, Maharashtra",
    phone: "+91 98204 51234",
    phoneHref: "tel:+919820451234",
    whatsapp: "919820451234",
    email: "hello@devgadratna.in",
    address: "Shop 4, Konkan Bhavan Arcade, Sector 11, CBD Belapur, Navi Mumbai, Maharashtra 400614",
    hours: "Mon–Sat: 9:00 AM – 7:30 PM IST",
    currency: "₹",
    certifications: [
      "GI Tag Registered (Devgad Alphonso)",
      "FSSAI Lic. No. 11524012000489",
      "APEDA Registered"
    ],
    social: {
      facebook: "https://facebook.com/devgadratna",
      instagram: "https://instagram.com/devgadratna",
      youtube: "https://youtube.com/@devgadratna"
    }
  },

  products: [
    {
      id: "devgad-alphonso-a1",
      slug: "devgad-alphonso-king-grade-a1",
      name: "Devgad Alphonso – King Grade (A1)",
      size: "1 Dozen (3.2–3.6 kg)",
      price: 1850,
      salePrice: 1650,
      category: "Fresh Mangoes",
      type: "variants",
      variants: [
        { label: "1 Dozen (3.2–3.6 kg)", price: 1850, salePrice: 1650 },
        { label: "2 Dozen (6.4–7.2 kg)", price: 3600, salePrice: 3150 }
      ],
      inStock: true,
      badge: "Bestseller",
      image: "/assets/images/mango-king.svg",
      shortDesc: "Our largest, hand-picked GI-tagged Devgad Alphonso mangoes, naturally hay-ripened for rich aroma and saffron-gold pulp.",
      specs: {
        origin: "Jamsande & Devgad, Sindhudurg",
        ingredients: "100% Natural Devgad Alphonso (Hapus) Mangoes",
        storage: "Keep in the hay-lined box at room temperature until ripe; refrigerate only after ripening.",
        shelfLife: "5–7 days at room temperature; up to 10 days refrigerated once ripe."
      },
      moreInfo: "Harvested at 85% maturity from red laterite soil orchards in Devgad. Each fruit weighs 270g–310g at packing, inspected for zero blemishes and zero carbide."
    },
    {
      id: "devgad-alphonso-premium-a2",
      slug: "devgad-alphonso-premium-grade-a2",
      name: "Devgad Alphonso – Premium Grade (A2)",
      size: "1 Dozen (2.7–3.1 kg)",
      price: 1550,
      salePrice: 1390,
      category: "Fresh Mangoes",
      type: "variants",
      variants: [
        { label: "1 Dozen (2.7–3.1 kg)", price: 1550, salePrice: 1390 },
        { label: "2 Dozen (5.4–6.2 kg)", price: 3000, salePrice: 2650 }
      ],
      inStock: true,
      badge: "Family Favorite",
      image: "/assets/images/mango-premium.svg",
      shortDesc: "Classic medium-large Devgad Hapus mangoes with balanced sweetness, thin skin, and unmistakable Konkan fragrance.",
      specs: {
        origin: "Devgad & Vijaydurg, Sindhudurg",
        ingredients: "100% Natural Devgad Alphonso Mangoes",
        storage: "Store in a cool, dry, ventilated space away from direct sunlight.",
        shelfLife: "5–7 days at room temperature."
      },
      moreInfo: "Ideal for daily family enjoyment and gifting. Each fruit weighs 225g–265g at dispatch and arrives semi-ripe so you can enjoy them over several days."
    },
    {
      id: "devgad-alphonso-standard-a3",
      slug: "devgad-alphonso-standard-grade-a3",
      name: "Devgad Alphonso – Standard Grade (A3)",
      size: "1 Dozen (2.2–2.6 kg)",
      price: 1250,
      salePrice: null,
      category: "Fresh Mangoes",
      type: "simple",
      inStock: true,
      badge: "Value Pack",
      image: "/assets/images/mango-standard.svg",
      shortDesc: "Sweet, aromatic everyday Devgad Alphonso mangoes, perfect for aamras, milkshakes, and desserts.",
      specs: {
        origin: "Devgad & Malvan, Sindhudurg",
        ingredients: "100% Natural Devgad Alphonso Mangoes",
        storage: "Room temperature until soft to gentle touch.",
        shelfLife: "5–6 days."
      },
      moreInfo: "Same authentic Devgad tree-ripened flavor in a slightly smaller 185g–220g fruit size."
    },
    {
      id: "devgad-mango-pulp",
      slug: "natural-devgad-alphonso-pulp",
      name: "Natural Devgad Alphonso Pulp",
      size: "850g Tin (Pack of 2)",
      price: 920,
      salePrice: 840,
      category: "Mango Pulp & Preserves",
      type: "simple",
      inStock: true,
      badge: "No Added Sugar",
      image: "/assets/images/mango-pulp.svg",
      shortDesc: "100% pure, sweetened-only-by-nature Alphonso mango pulp, sealed fresh for year-round aamras and desserts.",
      specs: {
        origin: "Devgad, Sindhudurg",
        ingredients: "100% Devgad Alphonso Mango Pulp (No added sugar, no preservatives)",
        storage: "Store in a cool, dry place. Refrigerate after opening and consume within 4 days.",
        shelfLife: "12 months unopened."
      },
      moreInfo: "Prepared from fully ripe Devgad Alphonso mangoes in our FSSAI-certified facility."
    },
    {
      id: "raw-mango-amchur-pickle",
      slug: "konkan-raw-mango-pickle",
      name: "Konkan Raw Mango Pickle (Lonche)",
      size: "500g Glass Jar",
      price: 420,
      salePrice: null,
      category: "Mango Pulp & Preserves",
      type: "simple",
      inStock: true,
      badge: "Small Batch",
      image: "/assets/images/mango-pickle.svg",
      shortDesc: "Traditional Sindhudurg-style raw Alphonso mango pickle cured with cold-pressed mustard oil and roasted spices.",
      specs: {
        origin: "Devgad, Sindhudurg",
        ingredients: "Raw Devgad Mango, Cold-pressed Mustard Oil, Sea Salt, Fenugreek, Turmeric, Red Chilli",
        storage: "Keep in a dry place; always use a clean, dry spoon.",
        shelfLife: "12 months."
      },
      moreInfo: "Sun-cured in small batches using our family recipe from 1998."
    },
    {
      id: "corporate-gift-hamper",
      slug: "royal-devgad-gift-box",
      name: "Royal Devgad Mango Gift Box",
      size: "6 King Grade Mangoes (1.7 kg)",
      price: 1150,
      salePrice: 990,
      category: "Gift Boxes",
      type: "simple",
      inStock: true,
      badge: "Gift Ready",
      image: "/assets/images/mango-gift.svg",
      shortDesc: "Handcrafted rigid gift box with 6 King Grade Devgad Alphonso mangoes and a personalized message card.",
      specs: {
        origin: "Devgad, Sindhudurg",
        ingredients: "6 GI-Tagged King Grade Devgad Alphonso Mangoes",
        storage: "Keep box slightly open in a cool room until mangoes turn golden yellow.",
        shelfLife: "5–7 days."
      },
      moreInfo: "Designed for corporate gifting, festivals, and family celebrations."
    }
  ],

  testimonials: [
    { name: "Ananya Deshmukh", city: "Pune", rating: 5, text: "The aroma filled our entire kitchen the moment we opened the hay-packed box. Truly authentic Devgad Hapus!" },
    { name: "Vikram Kulkarni", city: "Mumbai", rating: 5, text: "Ordered the King Grade A1 box for my parents' anniversary. Every single mango ripened evenly without any sourness." },
    { name: "Meera Nair", city: "Bengaluru", rating: 5, text: "Delivered to Bengaluru in 48 hours in perfect condition. The pulp is so rich and saffron-colored." },
    { name: "Rohan Mehta", city: "Ahmedabad", rating: 4, text: "Great customer support on WhatsApp and transparent grading. Will definitely order again next month." },
    { name: "Priya Joshi", city: "Delhi NCR", rating: 5, text: "Finally found genuine carbide-free Devgad mangoes in Delhi. Worth every rupee." }
  ],

  blogs: [
    {
      slug: "how-to-identify-genuine-devgad-alphonso",
      title: "How to Identify Genuine GI-Tagged Devgad Alphonso Mangoes",
      date: "May 12, 2026",
      author: "Rajeshwar Sawant",
      excerpt: "Learn the 5 unmistakable signs of authentic Devgad Hapus—from skin texture and aroma to natural ripening.",
      image: "/assets/images/mango-king.svg",
      content: [
        "With so many mangoes sold under the 'Alphonso' label, knowing how to spot a genuine Devgad Alphonso (Hapus) protects both your taste buds and your health.",
        "1. Natural Aroma: A naturally ripened Devgad Alphonso emits a rich, sweet, floral fragrance near the stem even before you cut it.",
        "2. Wrinkled vs. Smooth Skin: As it ripens naturally in paddy hay, the skin develops subtle, soft wrinkles and a warm golden-saffron hue—never a flat, uniform neon yellow.",
        "3. Reddish-Orange Blush: Grown in Devgad's iron-rich red laterite soil, many fruits show a gentle, natural reddish blush on the shoulder.",
        "4. Deep Saffron Pulp: Inside, the flesh is fiberless, creamy, and deep saffron-orange, not pale yellow."
      ]
    },
    {
      slug: "why-we-ripen-mangoes-in-paddy-hay",
      title: "Why We Ripen Our Mangoes in Paddy Hay, Never Carbide",
      date: "May 04, 2026",
      author: "Rajeshwar Sawant",
      excerpt: "Inside our traditional Konkan hay-ripening chambers and why patience creates unmatched sweetness.",
      image: "/assets/images/mango-premium.svg",
      content: [
        "Calcium carbide forces mangoes to turn yellow on the outside while leaving the inside sour and fibrous. At Devgad Ratna Orchards, we strictly forbid artificial ripening.",
        "Instead, we harvest mangoes at 85% maturity and layer them in dry paddy straw (pendha) inside ventilated wooden crates. The natural warmth of the hay triggers even, gentle ripening from the seed outward."
      ]
    },
    {
      slug: "storing-and-ripening-guide-at-home",
      title: "The Complete Guide to Storing & Ripening Mangoes at Home",
      date: "April 26, 2026",
      author: "Sneha Sawant",
      excerpt: "Simple dos and don'ts after your mango box arrives—when to keep them out and when to refrigerate.",
      image: "/assets/images/mango-standard.svg",
      content: [
        "Your mangoes are dispatched semi-ripe so they survive transit safely without bruising. When your box arrives, keep the mangoes in their hay-lined box at room temperature.",
        "Check them daily by gently pressing near the stem. Once they yield slightly and smell sweet, they are ready to eat! Only refrigerate fully ripe mangoes to extend freshness by 3–4 days."
      ]
    },
    {
      slug: "devgad-laterite-soil-secret",
      title: "The Secret Behind Devgad's Red Laterite Soil & Coastal Breeze",
      date: "April 18, 2026",
      author: "Rajeshwar Sawant",
      excerpt: "Why the same Alphonso graft tastes different in Devgad compared to anywhere else in the world.",
      image: "/assets/images/mango-gift.svg",
      content: [
        "Devgad sits along the Arabian Sea coast on rocky, iron-rich red laterite plateaus. The salty sea breeze, intense summer sun, and mineral-dense soil stress the mango trees just enough to concentrate sugars and aromatic esters in the fruit."
      ]
    },
    {
      slug: "three-traditional-konkan-mango-recipes",
      title: "3 Traditional Konkan Recipes Beyond Classic Aamras",
      date: "April 10, 2026",
      author: "Sneha Sawant",
      excerpt: "Try Ambyachi Barfi, Konkan Mango Mastani, and spiced Raw Mango Panna this summer.",
      image: "/assets/images/mango-pulp.svg",
      content: [
        "While chilled Aamras with warm puris is timeless, Konkan kitchens celebrate mangoes in dozens of ways. Try simmering pure Devgad pulp with jaggery and cardamom for Ambyachi Barfi, or blending chilled pulp with saffron milk for Mango Mastani."
      ]
    },
    {
      slug: "supporting-42-family-orchards-in-sindhudurg",
      title: "How Direct-to-Home Orders Support 42 Family Orchards",
      date: "April 02, 2026",
      author: "Rajeshwar Sawant",
      excerpt: "Cutting out middlemen means fairer prices for Konkan growers and fresher fruit for your family.",
      image: "/assets/images/mango-pickle.svg",
      content: [
        "Traditional wholesale mandis take multiple commissions and delay farmer payouts. By partnering directly with 42 family-run orchards across Devgad, Jamsande, and Vijaydurg, we guarantee fair farm-gate prices and traceable, single-origin quality."
      ]
    }
  ]
};
