import type { Theme } from "./trinity/kit";

/* Four sample online stores. Every business, product, price and review here is made up. */

export const photoUrl = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
export const creditUrl = (by: string) => `https://unsplash.com/@${by}?utm_source=trinity_ecommerce_prototype&utm_medium=referral`;
export type Photo = { id: string; by: string };
const P = (id: string, by: string): Photo => ({ id, by });

export type Product = {
  id: string; name: string; cat: string; price: number; mrp?: number; photo: Photo; alt?: Photo;
  blurb: string; rating: number; reviews: number; tag?: string; seller?: string;
  /** coffee roast 1 light – 5 dark, fruity 1–5 */
  roast?: number; notes?: string[]; colors?: { name: string; hex: string }[]; stock?: number;
};

export type ModelInfo = { slug: string; name: string; kind: string; usedBy: string; special: string; hero: Photo; color: string; theme: Theme; freeShip: number; currencyNote?: string };

export const MODELS: ModelInfo[] = [
  {
    slug: "coffee",
    name: "Kaapi Collective",
    kind: "D2C food & beverage brand",
    usedBy: "Coffee, tea, spices, snacks, sweets, health foods, any brand selling direct",
    special: "A taste finder that picks your coffee, subscribe-and-save, and a full checkout with order tracking",
    hero: P("1524350876685-274059332603", "kittinskie"),
    color: "#B4532A",
    freeShip: 799,
    theme: { bg: "#F3EDE4", text: "#2B1A12", muted: "#6E5B4E", accent: "#B4532A", accentText: "#FFFFFF", card: "#FBF8F3", line: "#E2D6C6", soft: "#EADFCF", display: '"DM Serif Display", Georgia, serif' },
  },
  {
    slug: "skincare",
    name: "Glow Botanica",
    kind: "Beauty & personal care brand",
    usedBy: "Skincare, cosmetics, haircare, perfumes, wellness and Ayurveda brands",
    special: "A 3-question skin quiz that builds your routine, bundle savings and ingredient guide",
    hero: P("1616750819456-5cdee9b85d22", "msbirgith"),
    color: "#C2577A",
    freeShip: 599,
    theme: { bg: "#FBF4F1", text: "#3A2A2E", muted: "#7A6468", accent: "#C2577A", accentText: "#FFFFFF", card: "#FFFFFF", line: "#F0DEDA", soft: "#F6E7E3", display: '"Cormorant Garamond", Georgia, serif' },
  },
  {
    slug: "sneakers",
    name: "STRIDE",
    kind: "Fashion & footwear label",
    usedBy: "Sneakers, streetwear, clothing labels, watches, accessories and drops",
    special: "Shoes that turn as you scroll, a size finder, colourways and a live drop countdown",
    hero: P("1595950653106-6c9ebd614d3a", "ryancp"),
    color: "#C6F432",
    freeShip: 2999,
    theme: { bg: "#0B0B0D", text: "#F5F5F2", muted: "#9A9AA3", accent: "#C6F432", accentText: "#0B0B0D", card: "#151518", line: "#26262B", soft: "#1C1C20", display: '"Space Grotesk", Inter, sans-serif', dark: true },
  },
  {
    slug: "handicrafts",
    name: "Kalakriti",
    kind: "Multi-seller marketplace",
    usedBy: "Marketplaces with many sellers, artisans, handmade goods, gifting and home décor",
    special: "Shop by craft, meet the artisan who made it, wishlist, and gift wrap with a message",
    hero: P("1597696929736-6d13bed8e6a8", "crystalmind_design"),
    color: "#B45309",
    freeShip: 999,
    theme: { bg: "#FAF6EE", text: "#2A1F14", muted: "#6F6152", accent: "#9A3412", accentText: "#FFFFFF", card: "#FFFFFF", line: "#EADFCC", soft: "#F2EADB", display: '"Cormorant Garamond", Georgia, serif' },
  },
];

export const PH = {
  // coffee
  sack: P("1524350876685-274059332603", "kittinskie"),
  beansBag: P("1562051036-e0eea191d42f", "nadiavalko"),
  spill: P("1459755486867-b55449bb39ff", "asthetik"),
  bagJar: P("1605711599412-775918dbe770", "madalyncox"),
  bagHand: P("1512372388054-a322888e67a6", "pundalex"),
  latteArt: P("1512568400610-62da28bc8a13", "nate_dumlao"),
  latteHand: P("1514066558159-fc8c737ef259", "nate_dumlao"),
  barista: P("1442512595331-e89e73853f31", "kfred"),
  pourOver: P("1587955245893-389f2215c6eb", "kvncnls"),
  espresso: P("1609050471053-8636409f9f5b", "nate_dumlao"),
  coldBrew: P("1461023058943-07fcbe16d735", "demidearest"),
  icedLatte: P("1592663527359-cf6642f54cff", "tabithaturnervisuals"),
  roasting: P("1607681034540-2c46cc71896d", "timmossholder"),
  beans: P("1690983326555-8b8e27843a32", "sergeykotenev"),
  // skincare
  swatch: P("1585945037805-5fd82c2e60b1", "kelseycurtis"),
  drop: P("1608068811588-3a67006b7489", "molnj"),
  bottles: P("1580870069867-74c57ee1bb07", "valeriiamiller"),
  swatch2: P("1555820585-c5ae44394b79", "sunnysmng"),
  dropper: P("1620916297397-a4a5402a3c6c", "mathildelangevin"),
  tubes: P("1631730486572-226d1f595b68", "pmvch"),
  tube: P("1616750819456-5cdee9b85d22", "msbirgith"),
  serumCream: P("1613803745799-ba6c10aace85", "msbirgith"),
  bottle: P("1585652757141-8837d676fac8", "liubovilchuk"),
  pump: P("1597931752949-98c74b5b159f", "sincerelymedia"),
  jar: P("1627811015433-368c148f6c3c", "edznorton"),
  oils: P("1631390179406-0bfe17e9f89d", "pmvch"),
  // sneakers
  red: P("1542291026-7eec264c27ff", "ryanwaring"),
  lime: P("1606107557195-0e29a4b5b4aa", "usama_1248"),
  runner: P("1571008887538-b36bb32f4571", "sporlab"),
  pastel: P("1595950653106-6c9ebd614d3a", "ryancp"),
  maroon: P("1525966222134-fcfa99b8ae77", "pl_gt"),
  whiteLow: P("1512374382149-233c42b6a83b", "wallofxavier"),
  whiteRed: P("1695073621086-aa692bc32a3d", "spxclicks"),
  feet: P("1626379625260-7111605463e8", "mxpissioli"),
  whitePair: P("1544441892-794166f1e3be", "mnzoutfits"),
  whiteSolo: P("1625860191460-10a66c7384fb", "pixelapse"),
  monochrome: P("1587563871167-1ee9c731aefb", "trendest"),
  // handicrafts
  wheelShelf: P("1595351298020-038700609878", "taylorheeryphoto"),
  vases: P("1597696929736-6d13bed8e6a8", "crystalmind_design"),
  potter: P("1609881583302-61548332039c", "earl_plannerzone"),
  bowl: P("1590605095243-072811dbe64c", "courtneymcook"),
  shaping: P("1620140036708-455ed5c0426a", "aedrian"),
  wheel: P("1607556671927-78a6605e290b", "earl_plannerzone"),
  brassShop: P("1650383044645-5d32141ad1a3", "singhrupinder"),
  brassOrnate: P("1640882343671-51f50ffcc297", "swastikarora"),
  brassIdol: P("1763475945419-20e68c88c05b", "lensfables"),
  brassLamps: P("1666694072112-fa46b14a5d65", "abhinav1bhardwaj"),
  weaver: P("1640292343595-889db1c8262e", "apawar"),
  loom: P("1638722661753-9b3ab8b4252b", "imkishorein"),
  handloom: P("1627705954911-940ac915d557", "j_nishant"),
  threads: P("1627296345489-faf81a8f15ae", "ank_2809"),
  basket: P("1598616068517-c75ad397a436", "nickolasnikolic"),
  brassLot: P("1560845659-4b8335d04625", "eprouzet"),
};

export const PRODUCTS: Record<string, Product[]> = {
  coffee: [
    { id: "baba-budan", name: "Baba Budan Estate", cat: "Single origin", price: 549, photo: PH.beansBag, alt: PH.pourOver, blurb: "Chikmagalur. Jaggery, orange and cocoa.", rating: 4.8, reviews: 412, tag: "Bestseller", roast: 3, notes: ["Jaggery", "Orange", "Cocoa"] },
    { id: "araku-sunrise", name: "Araku Sunrise", cat: "Single origin", price: 649, photo: PH.bagJar, alt: PH.latteHand, blurb: "Araku Valley. Bright, fruity and floral.", rating: 4.7, reviews: 238, tag: "New", roast: 2, notes: ["Berry", "Jasmine", "Honey"] },
    { id: "monsoon-malabar", name: "Monsoon Malabar", cat: "Single origin", price: 499, photo: PH.sack, alt: PH.espresso, blurb: "Low acid, heavy body, earthy and spicy.", rating: 4.6, reviews: 301, roast: 4, notes: ["Spice", "Earth", "Dark chocolate"] },
    { id: "filter-blend", name: "Madras Filter Blend", cat: "Blends", price: 399, mrp: 449, photo: PH.spill, alt: PH.latteArt, blurb: "80:20 coffee–chicory for strong filter kaapi.", rating: 4.9, reviews: 1204, tag: "Bestseller", roast: 5, notes: ["Caramel", "Chicory", "Bold"] },
    { id: "espresso-roast", name: "Everyday Espresso", cat: "Blends", price: 479, photo: PH.beans, alt: PH.espresso, blurb: "Smooth crema for milk drinks and shots.", rating: 4.7, reviews: 520, roast: 4, notes: ["Hazelnut", "Toffee"] },
    { id: "cold-brew-pack", name: "Cold Brew Bags (10)", cat: "Cold brew", price: 449, photo: PH.coldBrew, alt: PH.icedLatte, blurb: "Steep overnight. No equipment needed.", rating: 4.6, reviews: 189, roast: 3, notes: ["Cocoa", "Smooth"] },
    { id: "pour-over-kit", name: "Pour-over Starter Kit", cat: "Gear", price: 1899, mrp: 2299, photo: PH.pourOver, alt: PH.barista, blurb: "Dripper, 50 filters and a 250 g bag.", rating: 4.8, reviews: 96, tag: "Gift" },
    { id: "roasters-box", name: "Roaster's Discovery Box", cat: "Gear", price: 1299, photo: PH.bagHand, alt: PH.roasting, blurb: "Four 100 g bags from four estates.", rating: 4.9, reviews: 147, tag: "Gift" },
  ],
  skincare: [
    { id: "vit-c", name: "Vitamin C Glow Serum", cat: "Serums", price: 799, photo: PH.dropper, alt: PH.drop, blurb: "15% vitamin C for dull, uneven skin.", rating: 4.7, reviews: 2140, tag: "Bestseller" },
    { id: "niacinamide", name: "Niacinamide 10% Serum", cat: "Serums", price: 599, photo: PH.serumCream, alt: PH.drop, blurb: "Calms oil and shrinks the look of pores.", rating: 4.6, reviews: 1820 },
    { id: "gel-wash", name: "Neem & Tulsi Gel Cleanser", cat: "Cleansers", price: 349, photo: PH.pump, alt: PH.swatch2, blurb: "Gentle foam for oily and acne-prone skin.", rating: 4.5, reviews: 960 },
    { id: "milk-wash", name: "Oat Milk Cream Cleanser", cat: "Cleansers", price: 399, photo: PH.bottle, alt: PH.swatch, blurb: "Non-foaming, for dry and sensitive skin.", rating: 4.6, reviews: 640 },
    { id: "gel-cream", name: "Water Gel Moisturiser", cat: "Moisturisers", price: 499, photo: PH.jar, alt: PH.swatch, blurb: "Light hydration that sinks in fast.", rating: 4.7, reviews: 1310, tag: "New" },
    { id: "barrier-cream", name: "Ceramide Barrier Cream", cat: "Moisturisers", price: 649, photo: PH.tubes, alt: PH.swatch2, blurb: "Rich cream that repairs a dry skin barrier.", rating: 4.8, reviews: 870 },
    { id: "spf", name: "Invisible SPF 50 Sunscreen", cat: "Sunscreen", price: 549, mrp: 649, photo: PH.tube, alt: PH.swatch, blurb: "No white cast, no grease. PA++++.", rating: 4.8, reviews: 3020, tag: "Bestseller" },
    { id: "kumkumadi", name: "Kumkumadi Night Oil", cat: "Oils", price: 899, photo: PH.oils, alt: PH.bottles, blurb: "Saffron and 16 herbs for overnight glow.", rating: 4.6, reviews: 450 },
  ],
  sneakers: [
    { id: "volt-runner", name: "Volt Runner", cat: "Running", price: 8999, photo: PH.lime, alt: PH.runner, blurb: "Springy foam, breathable knit. Built for 10Ks.", rating: 4.7, reviews: 320, tag: "Drop 04", colors: [{ name: "Volt", hex: "#C6F432" }, { name: "Black", hex: "#111111" }], stock: 9 },
    { id: "ember-low", name: "Ember Low", cat: "Lifestyle", price: 7499, photo: PH.red, alt: PH.feet, blurb: "Bold red upper with a cushioned sole.", rating: 4.6, reviews: 210, colors: [{ name: "Ember red", hex: "#DC2626" }], stock: 14 },
    { id: "pastel-court", name: "Court Pastel", cat: "Lifestyle", price: 6999, photo: PH.pastel, alt: PH.whitePair, blurb: "Soft pastels on a classic court shape.", rating: 4.8, reviews: 180, tag: "Bestseller", colors: [{ name: "Pastel", hex: "#F9A8D4" }, { name: "Mint", hex: "#86EFAC" }], stock: 4 },
    { id: "burgundy-skate", name: "Burgundy Skate", cat: "Skate", price: 4999, photo: PH.maroon, alt: PH.monochrome, blurb: "Suede skate shoe with a grippy waffle sole.", rating: 4.5, reviews: 260, colors: [{ name: "Burgundy", hex: "#7F1D1D" }], stock: 22 },
    { id: "cloud-white", name: "Cloud White", cat: "Lifestyle", price: 5999, photo: PH.whiteLow, alt: PH.whiteSolo, blurb: "Clean all-white leather, goes with everything.", rating: 4.7, reviews: 540, colors: [{ name: "White", hex: "#F5F5F5" }], stock: 30 },
    { id: "signal-hi", name: "Signal Low", cat: "Lifestyle", price: 6499, photo: PH.whiteRed, alt: PH.feet, blurb: "White leather with a red heel flash.", rating: 4.6, reviews: 150, colors: [{ name: "White / red", hex: "#EF4444" }], stock: 11 },
    { id: "mono-court", name: "Mono Court", cat: "Skate", price: 5499, photo: PH.monochrome, alt: PH.whitePair, blurb: "Black and white, low profile, everyday.", rating: 4.5, reviews: 98, colors: [{ name: "Mono", hex: "#111111" }], stock: 17 },
    { id: "tempo-trainer", name: "Tempo Trainer", cat: "Running", price: 9999, photo: PH.runner, alt: PH.lime, blurb: "Carbon-plated trainer for race day.", rating: 4.9, reviews: 76, tag: "Pro", colors: [{ name: "White", hex: "#F5F5F5" }], stock: 3 },
  ],
  handicrafts: [
    { id: "blue-vase", name: "Khurja glazed vase set", cat: "Pottery", price: 1890, photo: PH.vases, alt: PH.wheelShelf, blurb: "Three hand-thrown vases in soft glazes.", rating: 4.8, reviews: 132, seller: "Ramesh Prajapati, Khurja (UP)", tag: "Bestseller" },
    { id: "terracotta-bowl", name: "Terracotta serving bowls", cat: "Pottery", price: 1250, photo: PH.bowl, alt: PH.shaping, blurb: "Set of 2, food safe, natural clay.", rating: 4.6, reviews: 74, seller: "Lakshmi Kumbhar, Kutch (GJ)" },
    { id: "studio-mug", name: "Wheel-thrown mugs (pair)", cat: "Pottery", price: 990, photo: PH.wheel, alt: PH.potter, blurb: "Each one slightly different, like it should be.", rating: 4.7, reviews: 210, seller: "Ramesh Prajapati, Khurja (UP)" },
    { id: "brass-diya", name: "Brass diya stand", cat: "Brass & metal", price: 2490, photo: PH.brassLamps, alt: PH.brassLot, blurb: "Five-wick lamp, hand-cast and polished.", rating: 4.9, reviews: 96, seller: "Moradabad Metal Guild (UP)", tag: "Festive" },
    { id: "brass-ganesha", name: "Brass Ganesha idol", cat: "Brass & metal", price: 3290, photo: PH.brassIdol, alt: PH.brassShop, blurb: "Lost-wax cast, 8 inches tall.", rating: 4.9, reviews: 158, seller: "Swamimalai Bronze Works (TN)" },
    { id: "brass-urli", name: "Engraved brass urli", cat: "Brass & metal", price: 2790, photo: PH.brassOrnate, alt: PH.brassShop, blurb: "For flowers and floating candles.", rating: 4.7, reviews: 64, seller: "Moradabad Metal Guild (UP)" },
    { id: "ikat-throw", name: "Pochampally ikat throw", cat: "Textiles", price: 2190, photo: PH.handloom, alt: PH.threads, blurb: "Handwoven cotton, 50 × 60 inches.", rating: 4.8, reviews: 88, seller: "Sridevi Weavers, Pochampally (TS)", tag: "Handloom" },
    { id: "cotton-runner", name: "Handloom table runner", cat: "Textiles", price: 890, photo: PH.loom, alt: PH.weaver, blurb: "Natural dyes, 72 inches long.", rating: 4.6, reviews: 51, seller: "Sridevi Weavers, Pochampally (TS)" },
    { id: "sabai-basket", name: "Sabai grass basket", cat: "Home décor", price: 690, photo: PH.basket, alt: PH.threads, blurb: "Woven by hand, strong and light.", rating: 4.5, reviews: 39, seller: "Mayurbhanj Collective (OD)" },
  ],
};

export const getModel = (slug: string) => MODELS.find((m) => m.slug === slug);
export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
