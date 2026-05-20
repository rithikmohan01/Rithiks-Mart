const PRODUCTS = [
  // Electronics
  {
    id: "elec-1",
    name: "Acoustiq ANC Wireless Headphones",
    slug: "acoustiq-headphones",
    category: "electronics",
    categoryName: "Electronics",
    price: 18999,
    originalPrice: 24999,
    rating: 4.9,
    reviewsCount: 238,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Experience absolute audio purity with Acoustiq. Built with state-of-the-art hybrid Active Noise Cancellation (ANC), 40mm custom drivers, and an outstanding 45-hour battery life. Crafted with premium aluminum arms and genuine memory foam earcups for exceptional all-day comfort.",
    trending: true,
    bestSeller: true,
    deal: false,
    discount: null,
    features: [
      "Hybrid Active Noise Cancellation (up to 40dB)",
      "45 Hours of continuous playback with fast charge",
      "Hi-Res Audio certified with aptX Adaptive codec",
      "Ultra-soft memory foam ear cushions"
    ],
    colors: [
      { name: "Matte Black", hex: "#1a1a1a" },
      { name: "Platinum Silver", hex: "#dcdde1" },
      { name: "Champagne Gold", hex: "#f3e5ab" }
    ]
  },
  {
    id: "elec-2",
    name: "KeyCraft Mechanical Keyboard",
    slug: "keycraft-keyboard",
    category: "electronics",
    categoryName: "Electronics",
    price: 9999,
    originalPrice: 12999,
    rating: 4.8,
    reviewsCount: 112,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Designed for typists and creators, the KeyCraft mechanical keyboard features custom hot-swappable linear yellow switches, premium double-shot PBT keycaps, and a robust CNC aluminum casing. Features Bluetooth 5.1, 2.4Ghz wireless, and Type-C wired connectivity.",
    trending: false,
    bestSeller: true,
    deal: true,
    discount: "23% OFF",
    features: [
      "Hot-swappable custom linear yellow switches",
      "Tri-mode connectivity: Bluetooth, 2.4Ghz, and USB-C",
      "Double-shot PBT keycaps (Cherry profile)",
      "Vibrant customizable per-key RGB backlighting"
    ],
    colors: [
      { name: "Slate Grey", hex: "#2f3640" },
      { name: "Chalk White", hex: "#f5f6fa" }
    ]
  },
  {
    id: "elec-3",
    name: "Chronos Premium Smart Watch",
    slug: "chronos-watch",
    category: "electronics",
    categoryName: "Electronics",
    price: 15999,
    originalPrice: 19999,
    rating: 4.7,
    reviewsCount: 94,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"
    ],
    description: "An elegant smartwatch that blends horological craftsmanship with smart capabilities. Crafted with sapphire glass, a brilliant 1.43\" AMOLED display, and a marine-grade stainless steel case. Monitores heart rate, blood oxygen (SpO2), stress levels, and offers over 120 sports modes.",
    trending: true,
    bestSeller: false,
    deal: false,
    discount: null,
    features: [
      "1.43-inch Always-On AMOLED sapphire display",
      "Marine-grade 316L Stainless Steel chassis",
      "Comprehensive 24/7 health tracking metrics",
      "5ATM water resistance and 12-day battery life"
    ],
    colors: [
      { name: "Classic Silver", hex: "#bdc581" },
      { name: "Obsidian Black", hex: "#2c3e50" }
    ]
  },

  // Fashion
  {
    id: "fash-1",
    name: "Heritage Double-Breasted Trench",
    slug: "heritage-trench",
    category: "fashion",
    categoryName: "Fashion",
    price: 12999,
    originalPrice: 17999,
    rating: 4.9,
    reviewsCount: 86,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Our signature double-breasted trench coat is tailored in rain-resistant organic cotton gabardine. Designed with classic epaulettes, gun flap, and a self-fabric belt to cinch the waist. A timeless wardrobe centerpiece perfect for all seasons.",
    trending: true,
    bestSeller: true,
    deal: false,
    discount: null,
    features: [
      "Water-repellent 100% organic cotton gabardine",
      "Signature checked undercollar and lining",
      "Genuine horn buttons and leather buckles",
      "Classic double-breasted silhouette"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Honey Beige", hex: "#d1b894" },
      { name: "Midnight Navy", hex: "#1e272c" }
    ]
  },
  {
    id: "fash-2",
    name: "Artisan Silk Jacquard Scarf",
    slug: "silk-scarf",
    category: "fashion",
    categoryName: "Fashion",
    price: 3499,
    originalPrice: 4999,
    rating: 4.8,
    reviewsCount: 64,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Woven by skilled craftsmen from pure 16-momme Mulberry silk, this jacquard scarf features a sophisticated geometric pattern with a subtle lustrous sheen. Delivers a featherlight feel and beautifully drapes around the neck.",
    trending: false,
    bestSeller: false,
    deal: true,
    discount: "30% OFF",
    features: [
      "100% premium Mulberry silk fabric",
      "Intricate hand-woven jacquard patterns",
      "Hand-rolled edges for clean finishing",
      "Generous 70cm x 180cm size"
    ],
    colors: [
      { name: "Emerald Green", hex: "#065f46" },
      { name: "Crimson Red", hex: "#991b1b" },
      { name: "Royal Indigo", hex: "#1e3a8a" }
    ]
  },
  {
    id: "fash-3",
    name: "Calfskin Chelsea Leather Boots",
    slug: "chelsea-boots",
    category: "fashion",
    categoryName: "Fashion",
    price: 8999,
    originalPrice: 11999,
    rating: 4.7,
    reviewsCount: 78,
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "The ultimate modern Chelsea boot. Crafted from rich, hand-burnished Italian calfskin leather with elastic side gores and convenient pull tabs. Complete with a soft calfskin lining, cushioned leather insole, and a sturdy Goodyear welted sole.",
    trending: false,
    bestSeller: true,
    deal: false,
    discount: null,
    features: [
      "Full-grain burnished Italian calfskin leather",
      "Goodyear welt construction for durability",
      "Comfortable dual-density foam footbed",
      "Highly flexible elasticized ankle panels"
    ],
    sizes: ["7", "8", "9", "10", "11"],
    colors: [
      { name: "Chestnut Brown", hex: "#5c3d2e" },
      { name: "Classic Black", hex: "#1a1a1a" }
    ]
  },

  // Home & Kitchen
  {
    id: "home-1",
    name: "Minimalist Ceramic Coffee Set",
    slug: "ceramic-coffee-set",
    category: "home-kitchen",
    categoryName: "Home & Kitchen",
    price: 2499,
    originalPrice: 3499,
    rating: 4.8,
    reviewsCount: 142,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=800&q=80"
    ],
    description: "An elegant coffee set that transforms your morning routine. Crafted in stoneware with a matte, textured reactive glaze. Includes a beautifully contoured 600ml pour-over carafe, a stainless steel micro-filter, and two matching 250ml mugs.",
    trending: true,
    bestSeller: true,
    deal: false,
    discount: null,
    features: [
      "Durable high-fire stoneware ceramic construction",
      "Hand-finished matte reactive glaze",
      "Re-usable double-mesh stainless steel filter",
      "Dishwasher and microwave safe"
    ],
    colors: [
      { name: "Sand Beige", hex: "#dfd5c6" },
      { name: "Charcoal Grey", hex: "#3e3e3e" }
    ]
  },
  {
    id: "home-2",
    name: "French Flax Pure Linen Bedding",
    slug: "linen-bedding",
    category: "home-kitchen",
    categoryName: "Home & Kitchen",
    price: 7999,
    originalPrice: 10999,
    rating: 4.9,
    reviewsCount: 52,
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Loomed from 100% premium French flax, our linen bedding set offers unrivaled breathability and natural comfort. Pre-washed for incredible softness and featuring beautiful organic textures. Grows softer with every single wash.",
    trending: true,
    bestSeller: false,
    deal: true,
    discount: "27% OFF",
    features: [
      "100% organic French flax linen fabric",
      "Naturally cooling, breathable, and hypoallergenic",
      "Includes 1 duvet cover and 2 pillowcases",
      "Sturdy hidden coconut button closures"
    ],
    sizes: ["Queen", "King"],
    colors: [
      { name: "Olive Green", hex: "#5b604e" },
      { name: "Clay Pink", hex: "#d8a499" },
      { name: "Soft White", hex: "#fcfcfc" }
    ]
  },

  // Beauty
  {
    id: "beau-1",
    name: "Pure Botanic Radiance Face Oil",
    slug: "radiance-face-oil",
    category: "beauty",
    categoryName: "Beauty",
    price: 1899,
    originalPrice: 2499,
    rating: 4.9,
    reviewsCount: 165,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80"
    ],
    description: "A fast-absorbing, nutrient-rich face oil that restores deep skin radiance. Infused with organic rosehip, cold-pressed jojoba, and luxurious sea buckthorn berry extract. Intensely hydrates, brightens, and guards against environmental stress.",
    trending: true,
    bestSeller: true,
    deal: false,
    discount: null,
    features: [
      "100% natural, certified organic plant extracts",
      "Abundant in Vitamin C, E, and Omega-7 fatty acids",
      "Extremely lightweight, non-comedogenic formula",
      "Cruelty-free, vegan, and free of synthetic fragrances"
    ]
  },
  {
    id: "beau-2",
    name: "Santal Woods Eau De Parfum",
    slug: "santal-perfume",
    category: "beauty",
    categoryName: "Beauty",
    price: 4999,
    originalPrice: 6999,
    rating: 4.8,
    reviewsCount: 74,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80"
    ],
    description: "A deep, warm fragrance that captures the serene aroma of sandalwood forests. Opens with cardamon and violet leaf, melting into a creamy core of amber, iris, and cedarwood, anchored by luxurious Australian sandalwood.",
    trending: false,
    bestSeller: true,
    deal: true,
    discount: "28% OFF",
    features: [
      "Extremely long-lasting Eau de Parfum concentration",
      "Premium, responsibly harvested Australian sandalwood",
      "Hand-blended in small artisan batches",
      "Housed in a gorgeous minimalist glass spray bottle"
    ]
  }
];

// Helper functions to fetch product filters
const getProductBySlug = (slug) => PRODUCTS.find(p => p.slug === slug);
const getProductsByCategory = (cat) => PRODUCTS.filter(p => p.category === cat);
const getTrendingProducts = () => PRODUCTS.filter(p => p.trending);
const getBestSellers = () => PRODUCTS.filter(p => p.bestSeller);
const getDeals = () => PRODUCTS.filter(p => p.deal);

// Categories listing
const CATEGORIES = [
  { name: "Electronics", slug: "electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80" },
  { name: "Fashion", slug: "fashion", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=400&q=80" },
  { name: "Home & Kitchen", slug: "home-kitchen", image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=400&q=80" },
  { name: "Beauty", slug: "beauty", image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=400&q=80" }
];
