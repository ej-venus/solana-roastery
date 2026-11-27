import heroImage from '../assets/images/hero-roastery.jpg';
import barakoImg from '../assets/images/barako-reserve.jpg';
import mtApoImg from '../assets/images/mt-apo-roast.jpg';
import sagadaImg from '../assets/images/sagada-cold-brew.jpg';
import dripperImg from '../assets/images/kanso-dripper.jpg';
import kettleImg from '../assets/images/gooseneck-kettle.jpg';
import mugImg from '../assets/images/stoneware-mug.jpg';
import ownerEllaImg from '../assets/images/owner-ella.jpg';

export const HERO_MEDIA = heroImage;

export const PRODUCTS = [
  {
    id: 'barako-reserve',
    name: 'Barako Reserve — Single-Origin Beans',
    category: 'Coffee Beans',
    price: 480,
    unit: '250g Whole Bean / Ground',
    tagline: 'Bold dark chocolate, jackfruit warmth, and toasted cacao nibs.',
    description:
      'Sourced from heirloom Liberica trees grown by partner smallholders in Batangas and the Panay uplands, our signature Barako Reserve is slow-roasted in small batches to bring out deep velvety sweetness without harsh bitterness. Ideal for pour-over, French press, or a rich morning moka pot.',
    highlights: [
      '100% Philippine single-origin Liberica beans',
      'Medium-dark roast profile with low acidity',
      'Roasted weekly in Iloilo City for peak aroma',
    ],
    specs: {
      Origin: 'Batangas & Panay Highlands, PH',
      'Roast Level': 'Medium-Dark',
      'Tasting Notes': 'Dark Chocolate, Molasses, Warm Spice',
      'Net Weight': '250g (8.8 oz)',
    },
    image: barakoImg,
    featured: true,
  },
  {
    id: 'mt-apo-roast',
    name: 'Mt. Apo Honey Process Roast',
    category: 'Coffee Beans',
    price: 520,
    unit: '250g Whole Bean',
    tagline: 'Bright wild honey, candied citrus peel, and silky hazelnut finish.',
    description:
      'Cultivated at 1,500 meters above sea level on the volcanic slopes of Mt. Apo, these Arabica beans undergo a careful honey process that preserves natural fruit sugars during drying. Every cup balances vibrant citrus clarity with a comforting nutty finish.',
    highlights: [
      'High-elevation specialty Arabica harvest',
      'Natural honey-processed for syrupy body',
      'Crafted specifically for filter & V60 brews',
    ],
    specs: {
      Origin: 'Bansalan, Mt. Apo, Davao del Sur',
      'Roast Level': 'Light-Medium',
      'Tasting Notes': 'Wild Honey, Calamansi Peel, Roasted Hazelnut',
      'Net Weight': '250g (8.8 oz)',
    },
    image: mtApoImg,
    featured: true,
  },
  {
    id: 'sagada-cold-brew',
    name: 'Sagada Highland Cold Brew Pack',
    category: 'Coffee Beans',
    price: 430,
    unit: '6 Steep Bags (50g each)',
    tagline: 'Crisp mountain caramel and sweet cocoa designed for effortless steeping.',
    description:
      'Made for busy mornings and late-night study sessions, our Sagada Cold Brew Pack pairs coarse-ground Cordillera Arabica with biodegradable steep bags. Drop two bags into cold filtered water, refrigerate overnight, and pour smooth, naturally sweet iced coffee in seconds.',
    highlights: [
      'Zero equipment needed — steep directly in any pitcher',
      'Yields up to 1.5 liters of smooth cold brew concentrate',
      '60% less perceived acidity than hot-brewed iced coffee',
    ],
    specs: {
      Origin: 'Sagada, Mountain Province, PH',
      'Roast Level': 'Medium',
      'Tasting Notes': 'Burnt Caramel, Milk Chocolate, Crisp Almond',
      'Pack Contents': '6 x 50g Steep Pouches',
    },
    image: sagadaImg,
    featured: false,
  },
  {
    id: 'kanso-dripper',
    name: 'Kanso Ceramic Pour-Over Dripper',
    category: 'Brewing Gear',
    price: 790,
    unit: 'Size 02 (1–4 Cups)',
    tagline: 'Fluted stoneware ribs for even heat retention and clean extraction.',
    description:
      'Thrown from high-fired stoneware and finished in a warm speckled terracotta glaze, the Kanso Dripper retains brewing heat far better than plastic or thin glass. Interior spiral ribs keep paper filters lifted so air escapes freely, yielding crisp, sweet filter coffee every time.',
    highlights: [
      'Thick-walled stoneware maintains steady brew temperature',
      'Fits standard Size 02 cone paper filters',
      'Dishwasher-safe satin matte glaze',
    ],
    specs: {
      Material: 'High-Fired Glazed Stoneware',
      Capacity: '1 to 4 Cups (Size 02)',
      Dimensions: '11.5 cm diameter x 9.8 cm height',
      Color: 'Terracotta & Speckled Cream',
    },
    image: dripperImg,
    featured: true,
  },
  {
    id: 'gooseneck-kettle',
    name: 'Artisan Matte Gooseneck Kettle',
    category: 'Brewing Gear',
    price: 1650,
    unit: '800ml Stovetop Kettle',
    tagline: 'Precision flow spout with balanced walnut handle for steady pours.',
    description:
      'Consistent pour-over coffee starts with controlled water flow. Engineered with an elongated S-curve gooseneck spout and a counterbalanced walnut wood handle, this 304 stainless steel kettle lets you trace slow, even spirals across your coffee bed without splashing.',
    highlights: [
      'Precision narrow spout for controlled laminar flow',
      'Food-grade 304 stainless steel with matte espresso coat',
      'Compatible with gas, electric, and induction cooktops',
    ],
    specs: {
      Material: '304 Stainless Steel & Walnut Wood',
      Capacity: '800 ml',
      Finish: 'Matte Espresso Black',
      Compatibility: 'Induction, Gas, Ceramic Stovetops',
    },
    image: kettleImg,
    featured: false,
  },
  {
    id: 'stoneware-mug',
    name: 'Iloilo Speckled Stoneware Mug',
    category: 'Drinkware',
    price: 390,
    unit: '300ml Handcrafted Mug',
    tagline: 'Earthy raw-clay foot and comfortable rounded lip for daily sipping.',
    description:
      'Designed in collaboration with local Visayan ceramicists, our signature 300ml tasting mug pairs a smooth cream speckled glaze with an unglazed warm clay base. Thick walls keep your coffee cozy through morning lectures or quiet afternoon breaks.',
    highlights: [
      'Individually glazed — each mug has unique clay speckles',
      'Ergonomic thumb rest and heat-retaining ceramic body',
      'Microwave and dishwasher safe',
    ],
    specs: {
      Material: 'Natural Speckled Stoneware Clay',
      Capacity: '300 ml (10.1 oz)',
      Finish: 'Satin Cream Glaze / Raw Clay Base',
      Care: 'Microwave & Top-Rack Dishwasher Safe',
    },
    image: mugImg,
    featured: false,
  },
];

export const OUR_STORY = [
  'Solana Roastery began on a quiet study desk in Iloilo City during my Information Technology coursework. Between coding sprints, lab exams, and early morning lectures, I noticed that truly flavorful coffee was either overpriced or overly bitter — while remarkable harvests grown by Filipino farmers across Batangas, Sagada, and Mt. Apo rarely reached student kitchens.',
  'What started as a weekend experiment with small-batch beans and a single ceramic pour-over dripper soon turned into a personal passion project. Inspired by Ilonggo warmth and the craftsmanship of local highland growers, I founded Solana Roastery to make honest Philippine specialty coffee and thoughtfully curated brewing tools approachable for everyone.',
];

export const TEAM_MEMBERS = [
  {
    name: 'Ella Jean P. Venus',
    role: 'Founder, Owner & Storefront Creator',
    initials: 'EV',
    image: ownerEllaImg,
    bio: 'Information Technology student and coffee enthusiast based in Iloilo City. Handles direct highland bean sourcing, small-batch roast curation, and crafting the Solana Roastery online storefront experience.',
    favoriteDrink: 'Barako Reserve V60 Pour-Over',
  },
];

export const STORE_INFO = {
  brandName: 'Solana Roastery',
  tagline: 'Small-Batch Philippine Coffee & Brewing Essentials',
  address: '128 General Luna Street, City Proper, Iloilo City, 5000 Iloilo, Philippines',
  phone: '+63 (33) 509-4821',
  mobile: '+63 917 842 3109',
  email: 'hello@solanaroastery.ph',
  hours: 'Monday – Saturday: 8:00 AM – 7:00 PM | Sunday: 10:00 AM – 5:00 PM',
  pickupNote: 'Same-day local pickup available for Iloilo City orders placed before 2:00 PM.',
};
