import React, { useState, useEffect, useMemo } from "react";
import {
  ArrowRight,
  ArrowDown,
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Heart,
  HelpCircle,
  Layers,
  Leaf,
  Lock,
  Menu,
  Minus,
  Package,
  Plus,
  RefreshCw,
  Search,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Sparkles,
  Star,
  Tag,
  Trash2,
  Truck,
  User,
  X,
  Info,
  Clock,
  RotateCcw,
  Share2,
} from "lucide-react";

// Photo Assets
import heroSofaImg from "../../assets/optimized/ecommerce/hearthlinen/hero-sofa.webp";
import collBeddingImg from "../../assets/optimized/ecommerce/hearthlinen/coll-bedding.webp";
import collPillowsImg from "../../assets/optimized/ecommerce/hearthlinen/coll-pillows.webp";
import collDecorImg from "../../assets/optimized/ecommerce/hearthlinen/coll-decor.webp";
import collDiningImg from "../../assets/optimized/ecommerce/hearthlinen/coll-dining.webp";

import promoThrowImg from "../../assets/optimized/ecommerce/hearthlinen/promo-throw.webp";

import prodSheetsImg from "../../assets/optimized/ecommerce/hearthlinen/prod-sheets.webp";
import prodPillowImg from "../../assets/optimized/ecommerce/hearthlinen/prod-pillow.webp";
import prodVaseImg from "../../assets/optimized/ecommerce/hearthlinen/prod-vase.webp";
import prodCandleImg from "../../assets/optimized/ecommerce/hearthlinen/prod-candle.webp";
import prodDuvetImg from "../../assets/optimized/ecommerce/hearthlinen/prod-duvet.webp";
import prodThrowImg from "../../assets/optimized/ecommerce/hearthlinen/prod-throw.webp";
import prodNapkinsImg from "../../assets/optimized/ecommerce/hearthlinen/prod-napkins.webp";
import prodTrayImg from "../../assets/optimized/ecommerce/hearthlinen/prod-tray.webp";

import layerOatmealImg from "../../assets/optimized/ecommerce/hearthlinen/layer-oatmeal.webp";
import layerWhiteImg from "../../assets/optimized/ecommerce/hearthlinen/layer-white.webp";
import layerTerracottaImg from "../../assets/optimized/ecommerce/hearthlinen/layer-terracotta.webp";

import lookbookRoomImg from "../../assets/optimized/ecommerce/hearthlinen/lookbook-room.webp";
import artisanLinenImg from "../../assets/optimized/ecommerce/hearthlinen/artisan-linen.webp";
import artisanPotteryImg from "../../assets/optimized/ecommerce/hearthlinen/artisan-pottery.webp";
import journalTextilesImg from "../../assets/optimized/ecommerce/hearthlinen/journal-textiles.webp";
import journalShelfImg from "../../assets/optimized/ecommerce/hearthlinen/journal-shelf.webp";

// Minimal Hearth & Linen Framed Monogram Logo
function HearthLinenLogo({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="2" stroke="currentColor" strokeWidth="1.75" />
      <path d="M10 23V9M22 23V9M10 16H22" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

// 3 Curated Hero Sanctuary Editorial Scenes
const heroSlides = [
  {
    id: "bedding",
    eyebrow: "EDITORIAL VOL. IV • FRENCH FLAX COLLECTION",
    titleLead: "Harmony in",
    titleAccent: "Every Detail.",
    sub: "Consciously curated French flax bedding, hand-dyed mudcloth, and sculptural stoneware. Pre-washed with volcanic pumice for buttery lived-in softness from day one.",
    img: heroSofaImg,
    alt: "Warm sunlit bedroom with relaxed French flax linen bedding, fluted nightstand and handcrafted ceramics",
    primaryCta: { label: "EXPLORE BEDDING", href: "#featured" },
    secondaryCta: { label: "CUSTOM BEDROOM STUDIO", href: "#layering-studio" },
    spotlight: {
      productId: "sheets",
      title: "Organic French Flax Sheet Set",
      subtitle: "100% Normandy Linen • Pre-Washed",
      price: 185.0,
      origPrice: 220.0,
      rating: 4.9,
      reviews: 142,
      badge: "BESTSELLER",
      img: prodSheetsImg,
    },
    swatches: [
      { name: "Oatmeal Natural", hex: "#d8c7b5" },
      { name: "Warm Bone", hex: "#f5f0ea" },
      { name: "Terracotta Rust", hex: "#b57e56" },
      { name: "Eucalyptus Sage", hex: "#8a9a86" },
    ],
  },
  {
    id: "room",
    eyebrow: "IMMERSIVE ROOM STYLING • AUTUMN SANCTUARY",
    titleLead: "Tactile Layers &",
    titleAccent: "Honest Fibers.",
    sub: "Harmonizing textural Malian mudcloth, heavyweight linen duvets, and solar-kiln fired stoneware for a slow-living residential retreat.",
    img: lookbookRoomImg,
    alt: "Styled bedroom sanctuary with textured pillows, relaxed sheets, and ceramic vases",
    primaryCta: { label: "SHOP THE ROOM", href: "#lookbook" },
    secondaryCta: { label: "VIEW ARTISAN GUILDS", href: "#provenance" },
    spotlight: {
      productId: "pillow",
      title: "African Mudcloth Cushion",
      subtitle: "Hand-Dyed with River Clay",
      price: 78.0,
      origPrice: 95.0,
      rating: 4.8,
      reviews: 98,
      badge: "HANDMADE",
      img: prodPillowImg,
    },
    swatches: [
      { name: "Charcoal Tribal", hex: "#2b2a29" },
      { name: "Raw Cream", hex: "#ede7dd" },
      { name: "Earth Umber", hex: "#634735" },
    ],
  },
  {
    id: "promo",
    eyebrow: "LIMITED SEASONAL TEXTILE EVENT • 25% OFF",
    titleLead: "Weightless Warmth,",
    titleAccent: "Pure Alpaca.",
    sub: "High-altitude Peruvian baby alpaca wool and ribbed merino blankets brushed for cloudlike comfort across breezy summer nights.",
    img: promoThrowImg,
    alt: "Folded luxurious Hudson wool throw blanket draped over an armchair",
    primaryCta: { label: "CLAIM 25% DEAL", href: "#promo" },
    secondaryCta: { label: "EXPLORE THROWS", href: "#featured" },
    spotlight: {
      productId: "throw",
      title: "The Hudson Wool Throw",
      subtitle: "Baby Alpaca & Merino Blend",
      price: 108.75,
      origPrice: 145.0,
      rating: 5.0,
      reviews: 73,
      badge: "25% OFF",
      img: promoThrowImg,
    },
    swatches: [
      { name: "Honey Wheat", hex: "#c9a674" },
      { name: "Charcoal Heather", hex: "#3a3937" },
      { name: "Ivory Cloud", hex: "#f7f4ee" },
    ],
  },
];

// 4 Curated Collections Dataset
const clearCollections = [
  {
    id: "bedding",
    title: "LINEN BEDDING",
    btnText: "EXPLORE BEDDING",
    img: collBeddingImg,
    count: "Duvets, Sheet Sets & Pillow Shams",
    tag: "100% French Flax",
  },
  {
    id: "pillows",
    title: "ARTISANAL PILLOWS",
    btnText: "BROWSE PILLOWS",
    img: collPillowsImg,
    count: "Handwoven Mudcloth, Wool & Bouclé",
    tag: "Generational Weaves",
  },
  {
    id: "decor",
    title: "CURATED DECOR",
    btnText: "SHOP DECOR",
    img: collDecorImg,
    count: "Stoneware Vases, Brass Tapers & Trays",
    tag: "Solar Kiln Fired",
  },
  {
    id: "tabletop",
    title: "TABLETOP & DINING",
    btnText: "EXPLORE TABLETOP",
    img: collDiningImg,
    count: "Raw Fringe Napkins & Washed Runners",
    tag: "Heirloom Living",
  },
];

// Product Definition Interface
export interface ProductItem {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  origPrice: number;
  rating: number;
  reviews: number;
  img: string;
  category: "Bedding" | "Pillows & Throws" | "Ceramic Decor" | "Tabletop";
  badge?: string;
  swatches: { name: string; hex: string }[];
  material: string;
  weightGsm?: string;
  dimensions: string;
  care: string;
  description: string;
}

// 8 Curated Products Dataset
const allProducts: ProductItem[] = [
  {
    id: "sheets",
    title: "Organic French Flax Linen Sheet Set",
    subtitle: "Pre-washed with organic pumice for buttery lived-in softness from day one",
    price: 185.0,
    origPrice: 220.0,
    rating: 4.9,
    reviews: 142,
    img: prodSheetsImg,
    category: "Bedding",
    badge: "BESTSELLER",
    swatches: [
      { name: "Oatmeal Natural", hex: "#d8c7b5" },
      { name: "Warm Bone", hex: "#f5f0ea" },
      { name: "Terracotta Rust", hex: "#b57e56" },
      { name: "Eucalyptus Sage", hex: "#8a9a86" },
    ],
    material: "100% Certified Normandy French Flax Linen",
    weightGsm: "175 GSM (Year-round thermoregulating)",
    dimensions: "Queen: Flat (96\"x105\"), Fitted (60\"x80\"x16\" deep pocket), 2 Pillowcases (20\"x30\")",
    care: "Machine wash cold on gentle cycle. Tumble dry low or line dry in shade.",
    description:
      "Crafted from 100% organic French flax harvested along the Normandy coast. Naturally hypoallergenic, breathable, and pre-softened for effortless draping that gets better with every single wash.",
  },
  {
    id: "duvet",
    title: "Cloud Washed Linen Duvet Cover",
    subtitle: "Tailored with coconut-shell button closures and interior corner duvet ties",
    price: 195.0,
    origPrice: 235.0,
    rating: 4.9,
    reviews: 89,
    img: prodDuvetImg,
    category: "Bedding",
    badge: "SIGNATURE",
    swatches: [
      { name: "Terracotta Rust", hex: "#b57e56" },
      { name: "Oatmeal Natural", hex: "#d8c7b5" },
      { name: "Warm Bone", hex: "#f5f0ea" },
    ],
    material: "100% Certified Normandy French Flax Linen",
    weightGsm: "185 GSM (Substantial, cloud-like drape)",
    dimensions: "Full/Queen: 90\" x 92\" with interior corner ties",
    care: "Machine wash cold with gentle detergent. Avoid optical brighteners.",
    description:
      "A serene centerpiece for conscious rest. Airy yet substantial, with invisible corner ties that keep your duvet insert anchored perfectly through the night.",
  },
  {
    id: "pillow",
    title: "Textured African Mudcloth Cushion",
    subtitle: "Authentic hand-dyed Malian mudcloth with cruelty-free down alternative insert",
    price: 78.0,
    origPrice: 95.0,
    rating: 4.8,
    reviews: 98,
    img: prodPillowImg,
    category: "Pillows & Throws",
    badge: "HANDMADE",
    swatches: [
      { name: "Charcoal Tribal", hex: "#2b2a29" },
      { name: "Raw Cream", hex: "#ede7dd" },
      { name: "Earth Umber", hex: "#634735" },
    ],
    material: "Generational handspun organic cotton dyed with river clay",
    dimensions: "20\" x 20\" square with concealed brass zipper",
    care: "Spot clean or dry clean recommended to preserve botanical dyes.",
    description:
      "Handwoven by generational weavers in West Africa using handspun cotton and fermented mineral river mud. Each geometric motif symbolizes ancestral blessings and protective harmony.",
  },
  {
    id: "throw",
    title: "Honeycomb Alpaca Wool Throw",
    subtitle: "Cloud-soft Peruvian alpaca with ribbed border and generous fringe hem",
    price: 145.0,
    origPrice: 175.0,
    rating: 5.0,
    reviews: 73,
    img: prodThrowImg,
    category: "Pillows & Throws",
    badge: "FAIR TRADE",
    swatches: [
      { name: "Honey Wheat", hex: "#c9a674" },
      { name: "Charcoal Heather", hex: "#3a3937" },
      { name: "Ivory Cloud", hex: "#f7f4ee" },
    ],
    material: "70% Baby Alpaca, 30% Fine Merino Wool",
    dimensions: "50\" x 70\" with 3\" twisted fringe",
    care: "Dry clean or hand wash gently in lukewarm water with wool detergent.",
    description:
      "Spun from ethically shorn Peruvian baby alpaca wool. Featherlight yet three times warmer than sheep's wool, offering weightless warmth for cool evenings.",
  },
  {
    id: "vase",
    title: "Hand-Thrown Stoneware Ceramic Vase",
    subtitle: "Artisan wheel-thrown pottery with raw silica sand matte glaze and sculpted body",
    price: 92.0,
    origPrice: 115.0,
    rating: 4.9,
    reviews: 64,
    img: prodVaseImg,
    category: "Ceramic Decor",
    badge: "STUDIO CRAFT",
    swatches: [
      { name: "Sand Matte", hex: "#d1c2b0" },
      { name: "Charcoal Basalt", hex: "#383634" },
      { name: "Terracotta Slip", hex: "#a86847" },
    ],
    material: "Solar-kiln fired local California stoneware clay",
    dimensions: "Height: 9.5\", Diameter: 6.2\", Mouth: 2.8\"",
    care: "Wipe with damp cloth. Watertight for fresh botanical arrangements.",
    description:
      "Thrown individually on a foot-pedal potter's wheel in Ojai, California. Coated in a mineral-rich matte glaze that showcases subtle firing kisses and organic asymmetry.",
  },
  {
    id: "candle",
    title: "Solid Unlacquered Brass Taper Candlestick",
    subtitle: "Heavy architectural cast brass with weighted base, designed to patina naturally",
    price: 54.0,
    origPrice: 68.0,
    rating: 4.8,
    reviews: 112,
    img: prodCandleImg,
    category: "Ceramic Decor",
    swatches: [
      { name: "Natural Brass", hex: "#c59f51" },
      { name: "Aged Bronze", hex: "#524436" },
    ],
    material: "100% Solid Recycled Cast Brass",
    dimensions: "Height: 8.5\", Base Diameter: 3.25\", Holds standard 7/8\" tapers",
    care: "Allow natural patina to develop over time or polish with brass paste.",
    description:
      "Cast in small batches by a Florentine atelier. Its weighted sculptural silhouette grounds dining tables and mantels with timeless warmth.",
  },
  {
    id: "napkins",
    title: "Frayed Edge Linen Napkins (Set of 4)",
    subtitle: "Generously sized pre-washed linen with delicate handmade frayed fringe borders",
    price: 48.0,
    origPrice: 60.0,
    rating: 4.9,
    reviews: 41,
    img: prodNapkinsImg,
    category: "Tabletop",
    swatches: [
      { name: "Botanical Sage", hex: "#7a8976" },
      { name: "Oatmeal Natural", hex: "#d8c7b5" },
      { name: "Warm Terracotta", hex: "#b57e56" },
    ],
    material: "100% Normandy Flax Linen with hand-pulled fringe",
    dimensions: "Set of 4: 18\" x 18\" each",
    care: "Machine wash cold, tumble dry low. Wrinkles celebrated.",
    description:
      "Bring relaxed European elegance to everyday meals. Hand-fringed by artisans and pre-softened so they feel effortless against dinnerware.",
  },
  {
    id: "tray",
    title: "Hand-Carved Solid White Oak Vanity Tray",
    subtitle: "Seamless heirloom joinery treated with organic food-safe beeswax and walnut oil",
    price: 68.0,
    origPrice: 85.0,
    rating: 4.8,
    reviews: 37,
    img: prodTrayImg,
    category: "Ceramic Decor",
    swatches: [
      { name: "Natural White Oak", hex: "#baa081" },
      { name: "Smoked Oak", hex: "#544439" },
    ],
    material: "Sustainably harvested Appalachian White Oak",
    dimensions: "12\" x 7.5\" x 0.85\" with beveled ergonomic handles",
    care: "Wipe with damp cloth. Recondition with wood balm annually.",
    description:
      "Hand-planed and carved from a single piece of kiln-dried white oak. Perfect for organizing perfumes, candlesticks, and bedside essentials.",
  },
];

// Artisan Material Provenance Dataset
const artisanMaterials = [
  {
    id: "linen",
    name: "Normandy French Flax",
    origin: "Normandy, France",
    cert: "European Flax® & OEKO-TEX Standard 100",
    img: artisanLinenImg,
    desc: "Grown in maritime humidity without artificial irrigation or chemical defoliants. Naturally hypoallergenic, antibacterial, and thermoregulating.",
  },
  {
    id: "pottery",
    name: "Solar-Fired Stoneware",
    origin: "Ojai, California",
    cert: "100% Lead-Free Mineral Glazes",
    img: artisanPotteryImg,
    desc: "Formed from locally dug California clay and fired in 100% solar-assisted kilns. Non-toxic, mineral glazes inspired by Mojave Desert minerals.",
  },
  {
    id: "mudcloth",
    name: "Generational Mudcloth",
    origin: "Segou, Mali",
    cert: "Authentic African Heritage Craft Guild",
    img: collPillowsImg,
    desc: "Woven on narrow handlooms from rainfed organic cotton, then hand-painted with fermented river mud rich in natural iron oxides.",
  },
  {
    id: "brass",
    name: "Solid Florentine Brass",
    origin: "Florence, Italy",
    cert: "Recycled Metal Guild & Zero Plastic",
    img: prodCandleImg,
    desc: "Cast in sand molds from recycled architectural brass. Free of synthetic lacquers so it breathes and deepens in golden warmth through the years.",
  },
];

// Customer Reviews Dataset
const customerReviews = [
  {
    id: "rev-1",
    author: "Elena Rostova",
    location: "Sausalito, CA",
    rating: 5,
    date: "Verified Buyer • 2 weeks ago",
    product: "Organic French Flax Linen Sheet Set (Oatmeal)",
    comment:
      "These sheets completely changed my sleep. They have that relaxed, effortless European boutique hotel feel, but with unbelievable softness right out of the box. Absolutely worth every penny.",
  },
  {
    id: "rev-2",
    author: "Marcus Vance",
    location: "Portland, OR",
    rating: 5,
    date: "Verified Buyer • 1 month ago",
    product: "The 4-Layer Bedroom Sanctuary Set",
    comment:
      "The Textile Layering Studio made it so easy to assemble our bedroom retreat. The French flax duvet paired with the mudcloth pillow and wool throw looks like an architectural digest spread.",
  },
  {
    id: "rev-3",
    author: "Camila Thorne",
    location: "Hudson Valley, NY",
    rating: 5,
    date: "Verified Buyer • 3 weeks ago",
    product: "Hand-Thrown Stoneware Ceramic Vase",
    comment:
      "The raw matte sand texture is extraordinary. You can feel the artisan's fingerprints subtly in the clay. It anchors our dining table with such quiet elegance.",
  },
];

// Interactive Room Visualizer Hotspots
const roomHotspots = [
  {
    id: "spot-pillow",
    top: "54%",
    left: "28%",
    productId: "pillow",
    title: "Textured Mudcloth Pillow",
    price: "$78.00",
  },
  {
    id: "spot-sheets",
    top: "66%",
    left: "55%",
    productId: "sheets",
    title: "Organic Linen Sheets",
    price: "$185.00",
  },
  {
    id: "spot-vase",
    top: "42%",
    left: "76%",
    productId: "vase",
    title: "Hand-Thrown Stoneware Vase",
    price: "$92.00",
  },
  {
    id: "spot-throw",
    top: "78%",
    left: "38%",
    productId: "throw",
    title: "Honeycomb Alpaca Throw",
    price: "$145.00",
  },
];

export function HearthLinenLiving() {
  // Shopping Cart & Wishlist State
  const [cart, setCart] = useState<{ [id: string]: number }>({
    sheets: 1,
    pillow: 1,
  });
  const [wishlist, setWishlist] = useState<{ [id: string]: boolean }>({
    vase: true,
  });

  // UI Navigation & Modal State
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [quickViewQty, setQuickViewQty] = useState(1);
  const [selectedColorway, setSelectedColorway] = useState<string>("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeMaterialTab, setActiveMaterialTab] = useState<string>("linen");
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [promoCodeInput, setPromoCodeInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);

  // Hero Interactive Slider State
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [heroAutoPlay, setHeroAutoPlay] = useState(true);
  const [activeHeroSwatch, setActiveHeroSwatch] = useState<string>("Oatmeal Natural");

  // Auto-advance hero slides every 7 seconds when not hovered
  useEffect(() => {
    if (!heroAutoPlay) return;
    const timer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [heroAutoPlay]);

  // Interactive Layering Studio State
  const [studioDuvet, setStudioDuvet] = useState({
    name: "Natural Oatmeal Linen",
    price: 195,
    img: layerOatmealImg,
    hex: "#d8c7b5",
  });
  const [studioSheets, setStudioSheets] = useState({
    name: "Warm Bone Linen",
    price: 185,
    hex: "#f5f0ea",
  });
  const [studioAccent, setStudioAccent] = useState({
    name: "Charcoal Mudcloth Cushion",
    price: 78,
    hex: "#2b2a29",
  });
  const [studioThrow, setStudioThrow] = useState({
    name: "Hudson Ribbed Wool Throw",
    price: 145,
    hex: "#c9a674",
  });

  // Calculations
  const totalCartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const totalWishlistCount = Object.values(wishlist).filter(Boolean).length;

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const handleAddToCart = (productId: string, qty = 1, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCart((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + qty,
    }));
    const prod = allProducts.find((p) => p.id === productId);
    showToast(`Added ${prod ? prod.title : "item"} to bag!`);
  };

  const handleUpdateCartQty = (productId: string, delta: number) => {
    setCart((prev) => {
      const current = prev[productId] || 0;
      const next = current + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: next };
    });
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => {
      const copy = { ...prev };
      delete copy[productId];
      return copy;
    });
  };

  const handleToggleWishlist = (productId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setWishlist((prev) => {
      const state = !prev[productId];
      showToast(state ? "Saved to your design sanctuary wishlist ♡" : "Removed from wishlist");
      return { ...prev, [productId]: state };
    });
  };

  const handleMoveAllWishlistToCart = () => {
    const savedIds = Object.keys(wishlist).filter((id) => wishlist[id]);
    if (savedIds.length === 0) return;
    setCart((prev) => {
      const next = { ...prev };
      savedIds.forEach((id) => {
        next[id] = (next[id] || 0) + 1;
      });
      return next;
    });
    setWishlist({});
    setIsWishlistOpen(false);
    setIsCartOpen(true);
    showToast("Moved all saved sanctuary items into your bag!");
  };

  // Cart subtotal calculation
  const rawSubtotal = Object.entries(cart).reduce((total, [id, qty]) => {
    const prod = allProducts.find((p) => p.id === id);
    if (prod) return total + prod.price * qty;
    if (id === "hudson-throw-promo") return total + 108.75 * qty;
    if (id === "sanctuary-bundle") return total + 512.55 * qty;
    if (id === "room-look-bundle") return total + 425.0 * qty;
    return total;
  }, 0);

  const discountAmount = appliedPromo === "SANCTUARY10" ? rawSubtotal * 0.1 : 0;
  const finalSubtotal = Math.max(0, rawSubtotal - discountAmount);
  const freeShippingThreshold = 150;
  const progressToFreeShipping = Math.min(100, Math.round((finalSubtotal / freeShippingThreshold) * 100));
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - finalSubtotal);

  // Filtered Products
  const filteredProducts = useMemo(() => {
    if (activeCategory === "All") return allProducts;
    return allProducts.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  // Search Results
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return allProducts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Handle Layering Studio Bundle Calculation
  const studioRawTotal = studioDuvet.price + studioSheets.price + studioAccent.price + studioThrow.price;
  const studioBundleSavings = studioRawTotal * 0.15;
  const studioBundleFinal = studioRawTotal - studioBundleSavings;

  // Open Quick View
  const openQuickView = (prod: ProductItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSelectedProduct(prod);
    setQuickViewQty(1);
    setSelectedColorway(prod.swatches[0]?.name || "");
  };

  // Scroll & Escape keys
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCartOpen(false);
        setIsWishlistOpen(false);
        setMobileMenuOpen(false);
        setSearchOpen(false);
        setSelectedProduct(null);
        setActiveHotspot(null);
      }
    };
    if (isCartOpen || isWishlistOpen || mobileMenuOpen || selectedProduct || searchOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isCartOpen, isWishlistOpen, mobileMenuOpen, selectedProduct, searchOpen]);

  return (
    <main className="hl-site" id="top" tabIndex={-1}>
      <style>{pageStyles}</style>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="hl-toast" role="alert">
          <CheckCircle2 size={16} className="text-terracotta" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Announcement Bar */}
      <div className="hl-topbar">
        <div className="hl-wrap hl-topbar-inner">
          <span>
            Complimentary Standard Shipping on US Orders Over $150.{" "}
            <a href="#featured" className="hl-topbar-link">
              Shop Now.
            </a>
          </span>
          <div className="hl-topbar-right">
            <span>Free 100-Night Sleep Trial</span>
            <span className="hl-sep">•</span>
            <span>OEKO-TEX® Certified</span>
          </div>
        </div>
      </div>

      {/* Main Header Navbar */}
      <header className="hl-header">
        <div className="hl-wrap hl-header-inner">
          {/* Mobile Menu Toggle */}
          <button
            className="hl-mobile-toggle"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open mobile menu"
          >
            <Menu size={22} />
          </button>

          {/* Logo */}
          <a href="#top" className="hl-brand" aria-label="Hearth & Linen Living Home">
            <HearthLinenLogo size={26} />
            <span className="hl-brand-title">Hearth & Linen</span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hl-nav-links" aria-label="Main Navigation">
            <a href="#collections" className="hl-nav-link">Collections</a>
            <a href="#featured" className="hl-nav-link">Featured</a>
            <a href="#lookbook" className="hl-nav-link">Shop the Room</a>
            <a href="#layering-studio" className="hl-nav-link">Layering Studio</a>
            <a href="#provenance" className="hl-nav-link">Craft Provenance</a>
            <a href="#journal" className="hl-nav-link">Journal</a>
            <a href="#promo" className="hl-nav-link hl-sale-tag">Event Sale</a>
          </nav>

          {/* Right Utility Actions */}
          <div className="hl-nav-actions">
            <button
              className="hl-icon-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Search textiles and decor"
            >
              <Search size={19} />
            </button>

            <button
              className="hl-icon-btn hl-hide-mobile"
              onClick={() => showToast("Member Sanctuary & Trade Program Portal")}
              aria-label="Account and Trade Portal"
            >
              <User size={19} />
            </button>

            <button
              className="hl-icon-btn"
              onClick={() => setIsWishlistOpen(true)}
              aria-label={`Wishlist with ${totalWishlistCount} saved items`}
            >
              <div className="hl-badge-wrap">
                <Heart size={19} />
                {totalWishlistCount > 0 && <span className="hl-badge">{totalWishlistCount}</span>}
              </div>
            </button>

            <button
              className="hl-icon-btn"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Shopping Bag with ${totalCartCount} items`}
            >
              <div className="hl-badge-wrap">
                <ShoppingBag size={19} />
                <span className="hl-badge">{totalCartCount}</span>
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Off-Canvas Mobile Drawer */}
      <div
        className={`hl-drawer-overlay ${mobileMenuOpen ? "open" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />
      <aside className={`hl-mobile-drawer ${mobileMenuOpen ? "open" : ""}`} aria-label="Mobile Navigation">
        <div className="hl-drawer-head">
          <div className="hl-brand">
            <HearthLinenLogo size={24} />
            <span className="hl-brand-title">Hearth & Linen</span>
          </div>
          <button
            className="hl-close-btn"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <div className="hl-drawer-links">
          {[
            { label: "Curated Collections", href: "#collections" },
            { label: "Featured Products", href: "#featured" },
            { label: "Shop the Room Visualizer", href: "#lookbook" },
            { label: "Textile Layering Studio", href: "#layering-studio" },
            { label: "Ethical Material Provenance", href: "#provenance" },
            { label: "Seasonal Textile Event (25% Off)", href: "#promo" },
            { label: "Design Journal & Guides", href: "#journal" },
            { label: "Customer Sanctuary Reviews", href: "#reviews" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="hl-drawer-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>{item.label}</span>
              <ChevronRight size={16} />
            </a>
          ))}
        </div>

        <div className="hl-drawer-footer">
          <div className="hl-drawer-help">
            <p><strong>Need styling assistance?</strong></p>
            <p className="text-muted">Our interior artisans provide complimentary fabric swatch consultations.</p>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                showToast("Requesting Complimentary Fabric Swatch Kit");
              }}
              className="hl-btn-outline-full mt-2"
            >
              ORDER FREE SWATCH KIT
            </button>
          </div>
        </div>
      </aside>

      {/* Search Modal Drawer */}
      <div
        className={`hl-drawer-overlay ${searchOpen ? "open" : ""}`}
        onClick={() => setSearchOpen(false)}
        aria-hidden="true"
      />
      <div className={`hl-search-drawer ${searchOpen ? "open" : ""}`} role="dialog" aria-label="Search">
        <div className="hl-wrap hl-search-box">
          <div className="hl-search-input-wrap">
            <Search size={22} className="text-muted" />
            <input
              type="text"
              placeholder="Search French flax sheets, mudcloth cushions, stoneware vases..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              className="hl-search-input"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className="hl-clear-search" aria-label="Clear search">
                <X size={18} />
              </button>
            )}
            <button onClick={() => setSearchOpen(false)} className="hl-close-search" aria-label="Close search">
              <X size={24} />
            </button>
          </div>

          {searchQuery && (
            <div className="hl-search-results">
              <h4>Results for "{searchQuery}" ({searchResults.length})</h4>
              {searchResults.length === 0 ? (
                <p className="text-muted">No textiles or decor matched your search. Try searching "linen", "vase", or "mudcloth".</p>
              ) : (
                <div className="hl-search-grid">
                  {searchResults.map((prod) => (
                    <div
                      key={prod.id}
                      className="hl-search-item"
                      onClick={() => {
                        setSearchOpen(false);
                        openQuickView(prod);
                      }}
                    >
                      <img src={prod.img} alt={prod.title} />
                      <div>
                        <h5>{prod.title}</h5>
                        <small className="text-muted">{prod.category} • ${prod.price.toFixed(2)}</small>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Hero Section */}
      <section
        className="hl-hero-section"
        onMouseEnter={() => setHeroAutoPlay(false)}
        onMouseLeave={() => setHeroAutoPlay(true)}
      >
        {/* Background Slides with smooth crossfade */}
        <div className="hl-hero-bg">
          {heroSlides.map((slide, idx) => (
            <div
              key={slide.id}
              className={`hl-hero-slide-layer ${currentHeroSlide === idx ? "active" : ""}`}
            >
              <img
                src={slide.img}
                alt={slide.alt}
                loading={idx === 0 ? "eager" : "lazy"}
              />
            </div>
          ))}
          <div className="hl-hero-overlay" />
        </div>

        <div className="hl-wrap hl-hero-container">
          <div className="hl-hero-content">
            <div className="hl-hero-eyebrow-badge">
              <Sparkles size={13} className="text-terracotta" />
              <span>{heroSlides[currentHeroSlide].eyebrow}</span>
            </div>

            <h1 className="hl-hero-title">
              {heroSlides[currentHeroSlide].titleLead} <br />
              <span className="hl-hero-title-italic">
                {heroSlides[currentHeroSlide].titleAccent}
              </span>
            </h1>

            <p className="hl-hero-sub">
              {heroSlides[currentHeroSlide].sub}
            </p>

            {/* Quick Swatch Bar in Hero */}
            <div className="hl-hero-swatch-picker">
              <span className="hl-hero-swatch-label">PALETTE:</span>
              <div className="hl-hero-swatches">
                {heroSlides[currentHeroSlide].swatches.map((sw) => (
                  <button
                    key={sw.name}
                    className={`hl-hero-swatch-dot ${activeHeroSwatch === sw.name ? "active" : ""}`}
                    style={{ backgroundColor: sw.hex }}
                    onClick={() => {
                      setActiveHeroSwatch(sw.name);
                      showToast(`Selected ${sw.name} tone preview`);
                    }}
                    title={sw.name}
                    aria-label={`Select ${sw.name}`}
                  />
                ))}
                <span className="hl-hero-swatch-name">{activeHeroSwatch}</span>
              </div>
            </div>

            <div className="hl-hero-btns">
              <a
                href={heroSlides[currentHeroSlide].primaryCta.href}
                className="hl-btn-terracotta hl-btn-hero-primary"
              >
                <span>{heroSlides[currentHeroSlide].primaryCta.label}</span>
                <ArrowRight size={16} />
              </a>
              <a
                href={heroSlides[currentHeroSlide].secondaryCta.href}
                className="hl-btn-glass"
              >
                {heroSlides[currentHeroSlide].secondaryCta.label}
              </a>
            </div>

            {/* Slide Navigation Tabs & Controls */}
            <div className="hl-hero-slide-nav-wrapper">
              <div className="hl-hero-slide-nav" role="tablist">
                {heroSlides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    role="tab"
                    aria-selected={currentHeroSlide === idx}
                    className={`hl-slide-nav-btn ${currentHeroSlide === idx ? "active" : ""}`}
                    onClick={() => {
                      setCurrentHeroSlide(idx);
                      setActiveHeroSwatch(slide.swatches[0].name);
                    }}
                  >
                    <span className="hl-nav-num">0{idx + 1}</span>
                    <span className="hl-nav-label">
                      {idx === 0 ? "Bedding Retreat" : idx === 1 ? "Sunlit Room" : "Wool Event"}
                    </span>
                    {currentHeroSlide === idx && <span className="hl-nav-progress" key={`prog-${idx}`} />}
                  </button>
                ))}
              </div>

              <div className="hl-hero-nav-arrows">
                <button
                  className="hl-hero-arrow-btn"
                  onClick={() => {
                    const prevIdx = (currentHeroSlide - 1 + heroSlides.length) % heroSlides.length;
                    setCurrentHeroSlide(prevIdx);
                    setActiveHeroSwatch(heroSlides[prevIdx].swatches[0].name);
                  }}
                  aria-label="Previous Sanctuary Scene"
                  title="Previous Sanctuary"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  className="hl-hero-arrow-btn"
                  onClick={() => {
                    const nextIdx = (currentHeroSlide + 1) % heroSlides.length;
                    setCurrentHeroSlide(nextIdx);
                    setActiveHeroSwatch(heroSlides[nextIdx].swatches[0].name);
                  }}
                  aria-label="Next Sanctuary Scene"
                  title="Next Sanctuary"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Floating Product Spotlight Card */}
          {(() => {
            const spot = heroSlides[currentHeroSlide].spotlight;
            return (
              <div
                className="hl-hero-spotlight-card"
                onClick={() => {
                  const p = allProducts.find((item) => item.id === spot.productId);
                  if (p) openQuickView(p);
                }}
              >
                <span className="hl-spot-eyebrow">IN THIS SANCTUARY</span>
                <div className="hl-spot-content">
                  <div className="hl-spot-thumb">
                    <img src={spot.img} alt={spot.title} />
                    <span className="hl-spot-badge">{spot.badge}</span>
                  </div>
                  <div className="hl-spot-info">
                    <h4>{spot.title}</h4>
                    <p>{spot.subtitle}</p>
                    <div className="hl-spot-meta">
                      <strong className="hl-spot-price">${spot.price.toFixed(2)}</strong>
                      {spot.origPrice > spot.price && (
                        <span className="hl-strike">${spot.origPrice.toFixed(2)}</span>
                      )}
                      <div className="hl-spot-stars">
                        <Star size={12} fill="#b57e56" color="#b57e56" />
                        <span>{spot.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  className="hl-btn-spot-add"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCart(spot.productId);
                  }}
                >
                  <ShoppingBag size={14} />
                  <span>Quick Add to Bag</span>
                </button>
              </div>
            );
          })()}
        </div>

        {/* Bottom Hero Trust Ribbon */}
        <div className="hl-hero-ribbon">
          <div className="hl-wrap hl-ribbon-inner">
            <div className="hl-ribbon-item">
              <Leaf size={15} />
              <span>100% Normandy French Flax</span>
            </div>
            <span className="hl-ribbon-sep">•</span>
            <div className="hl-ribbon-item">
              <ShieldCheck size={15} />
              <span>OEKO-TEX® Non-Toxic</span>
            </div>
            <span className="hl-ribbon-sep">•</span>
            <div className="hl-ribbon-item">
              <Truck size={15} />
              <span>Free US Shipping Over $150</span>
            </div>
            <span className="hl-ribbon-sep">•</span>
            <div className="hl-ribbon-item">
              <RefreshCw size={15} />
              <span>100-Night Risk-Free Sleep Trial</span>
            </div>
          </div>
        </div>
      </section>

      {/* CLEAR COLLECTIONS (4 Grid Visual Cards) */}
      <section className="hl-section hl-collections-section" id="collections">
        <div className="hl-wrap">
          <div className="hl-section-head text-center">
            <span className="hl-eyebrow">TIMELESS FOUNDATIONS</span>
            <h2 className="hl-section-title">CLEAR COLLECTIONS</h2>
            <p className="hl-sub">Organized by room and tactile ritual to make your home styling effortless.</p>
          </div>

          <div className="hl-collections-grid">
            {clearCollections.map((col) => (
              <div
                key={col.id}
                className="hl-collection-card"
                onClick={() => {
                  const targetCat =
                    col.id === "bedding"
                      ? "Bedding"
                      : col.id === "pillows"
                      ? "Pillows & Throws"
                      : col.id === "decor"
                      ? "Ceramic Decor"
                      : "Tabletop";
                  setActiveCategory(targetCat);
                  const el = document.getElementById("featured");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <div className="hl-col-tag">{col.tag}</div>
                <div className="hl-col-img-wrap">
                  <img src={col.img} alt={col.title} loading="lazy" />
                </div>
                <div className="hl-col-footer">
                  <div className="hl-col-text">
                    <h3>{col.title}</h3>
                    <p>{col.count}</p>
                  </div>
                  <button className="hl-btn-col-arrow" aria-label={`Explore ${col.title}`}>
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST CUES (4 Horizontal Quality Commitments) */}
      <section className="hl-trust-section">
        <div className="hl-wrap">
          <div className="hl-trust-grid">
            <div className="hl-trust-card">
              <div className="hl-trust-icon-box">
                <Leaf size={24} />
              </div>
              <div className="hl-trust-info">
                <h3>SUSTAINABLY SOURCED</h3>
                <p>Harvested without irrigation, zero harsh synthetic dyes.</p>
              </div>
            </div>

            <div className="hl-trust-card">
              <div className="hl-trust-icon-box">
                <Award size={24} />
              </div>
              <div className="hl-trust-info">
                <h3>ARTISAN WORKMANSHIP</h3>
                <p>Generational ateliers in France, Mali, and California.</p>
              </div>
            </div>

            <div className="hl-trust-card">
              <div className="hl-trust-icon-box">
                <RefreshCw size={24} />
              </div>
              <div className="hl-trust-info">
                <h3>100-NIGHT GUARANTEE</h3>
                <p>Wash, sleep, and experience. Free returns if not in love.</p>
              </div>
            </div>

            <div className="hl-trust-card">
              <div className="hl-trust-icon-box">
                <Lock size={24} />
              </div>
              <div className="hl-trust-info">
                <h3>ETHICAL & SECURE</h3>
                <p>Carbon-neutral shipping and encrypted checkout.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE ROOM VISUALIZER ("SHOP THE ROOM") */}
      <section className="hl-section hl-lookbook-section" id="lookbook">
        <div className="hl-wrap">
          <div className="hl-section-head text-center">
            <span className="hl-eyebrow">IMMERSIVE INTERIOR INSPIRATION</span>
            <h2 className="hl-section-title">SHOP THE SANCTUARY LOOK</h2>
            <p className="hl-sub">
              Click the glowing pins on this styled bedroom scene to inspect, customize, and add individual pieces to your bag.
            </p>
          </div>

          <div className="hl-lookbook-container">
            <img
              src={lookbookRoomImg}
              alt="Warm styled bedroom sanctuary with pinned hotspots on linen bedding, mudcloth pillow, and ceramic vase"
              className="hl-lookbook-img"
              loading="lazy"
            />

            {/* Interactive Hotspot Pins */}
            {roomHotspots.map((spot) => (
              <div
                key={spot.id}
                className="hl-hotspot"
                style={{ top: spot.top, left: spot.left }}
              >
                <button
                  className={`hl-hotspot-pin ${activeHotspot === spot.id ? "active" : ""}`}
                  onClick={() => setActiveHotspot(activeHotspot === spot.id ? null : spot.id)}
                  aria-label={`Inspect ${spot.title}`}
                >
                  <span className="hl-hotspot-pulse" />
                  <Plus size={14} />
                </button>

                {activeHotspot === spot.id && (
                  <div className="hl-hotspot-card" role="dialog">
                    <button
                      className="hl-hotspot-close"
                      onClick={() => setActiveHotspot(null)}
                      aria-label="Close popup"
                    >
                      <X size={14} />
                    </button>
                    <h4>{spot.title}</h4>
                    <span className="hl-hotspot-price">{spot.price}</span>
                    <div className="hl-hotspot-actions">
                      <button
                        onClick={() => {
                          const p = allProducts.find((item) => item.id === spot.productId);
                          if (p) openQuickView(p);
                        }}
                        className="hl-btn-hotspot-quick"
                      >
                        Quick View
                      </button>
                      <button
                        onClick={() => {
                          handleAddToCart(spot.productId);
                          setActiveHotspot(null);
                        }}
                        className="hl-btn-hotspot-add"
                      >
                        Add to Bag
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Bottom Room Bundle Bar */}
            <div className="hl-lookbook-bar">
              <div className="hl-lookbook-bar-text">
                <strong>The Complete Sanctuary Retreat Bundle</strong>
                <span>Includes Bedding, Mudcloth Accent, Ceramic Vase & Wool Throw</span>
              </div>
              <div className="hl-lookbook-bar-cta">
                <div className="hl-bar-pricing">
                  <span className="hl-strike">$500.00</span>
                  <strong className="hl-price-special">$425.00</strong>
                  <span className="hl-badge-save">SAVE 15%</span>
                </div>
                <button
                  onClick={() => {
                    setCart((prev) => ({
                      ...prev,
                      "room-look-bundle": (prev["room-look-bundle"] || 0) + 1,
                    }));
                    showToast("Added Complete Sanctuary Retreat Look to your bag (15% Bundle Discount applied)!");
                    setIsCartOpen(true);
                  }}
                  className="hl-btn-terracotta"
                >
                  ADD COMPLETE ROOM
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS (8 Artisanal Cards with Swatches & Quick View) */}
      <section className="hl-section hl-featured-section" id="featured">
        <div className="hl-wrap">
          <div className="hl-section-head text-center">
            <span className="hl-eyebrow">MINDFUL HOME CURATION</span>
            <h2 className="hl-section-title">FEATURED ARTISAN PIECES</h2>
            <p className="hl-sub">Crafted in small, unhurried batches using pure fibers and non-toxic earth glazes.</p>
          </div>

          {/* Category Filter Tabs */}
          <div className="hl-category-tabs">
            {["All", "Bedding", "Pillows & Throws", "Ceramic Decor", "Tabletop"].map((cat) => (
              <button
                key={cat}
                className={`hl-cat-tab ${activeCategory === cat ? "active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Cards Grid */}
          <div className="hl-featured-grid">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                className="hl-product-card"
                onClick={() => openQuickView(prod)}
              >
                <div className="hl-prod-img-box">
                  <img src={prod.img} alt={prod.title} loading="lazy" />

                  {prod.badge && <span className="hl-prod-badge">{prod.badge}</span>}

                  <button
                    className={`hl-wish-btn ${wishlist[prod.id] ? "active" : ""}`}
                    onClick={(e) => handleToggleWishlist(prod.id, e)}
                    aria-label={`Wishlist ${prod.title}`}
                  >
                    <Heart
                      size={16}
                      fill={wishlist[prod.id] ? "#b57e56" : "none"}
                      color={wishlist[prod.id] ? "#b57e56" : "#4a4643"}
                    />
                  </button>

                  <button
                    className="hl-quick-view-btn"
                    onClick={(e) => openQuickView(prod, e)}
                    aria-label={`Quick view ${prod.title}`}
                  >
                    <Eye size={15} />
                    <span>Quick View</span>
                  </button>
                </div>

                <div className="hl-prod-body">
                  {/* Swatches Preview */}
                  <div className="hl-swatch-list">
                    {prod.swatches.map((sw) => (
                      <span
                        key={sw.name}
                        className="hl-swatch-dot"
                        style={{ backgroundColor: sw.hex }}
                        title={sw.name}
                      />
                    ))}
                    <span className="hl-swatch-count text-muted">+{prod.swatches.length} colors</span>
                  </div>

                  <div className="hl-prod-rating">
                    <div className="hl-stars">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={13} fill="#b57e56" color="#b57e56" />
                      ))}
                    </div>
                    <span className="hl-review-count">({prod.reviews})</span>
                  </div>

                  <h3 className="hl-prod-title">{prod.title}</h3>
                  <p className="hl-prod-desc">{prod.subtitle}</p>

                  <div className="hl-prod-pricing">
                    <strong className="hl-prod-price">${prod.price.toFixed(2)}</strong>
                    {prod.origPrice > prod.price && (
                      <span className="hl-prod-orig">${prod.origPrice.toFixed(2)}</span>
                    )}
                  </div>

                  <button
                    className="hl-btn-terracotta-add"
                    onClick={(e) => handleAddToCart(prod.id, 1, e)}
                  >
                    <ShoppingBag size={15} />
                    <span>ADD TO BAG</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE TEXTILE LAYERING STUDIO (Visual Bedding Customizer) */}
      <section className="hl-section hl-layering-section" id="layering-studio">
        <div className="hl-wrap">
          <div className="hl-section-head text-center">
            <span className="hl-eyebrow">CUSTOM BEDROOM SANCTUARY</span>
            <h2 className="hl-section-title">THE TEXTILE LAYERING STUDIO</h2>
            <p className="hl-sub">
              Compose tactile weights, earthy pigments, and relaxed weaves for a serene, hotel-grade layered bed.
            </p>
          </div>

          <div className="hl-layering-grid">
            {/* Visual Preview Stage */}
            <div className="hl-layering-stage">
              <div className="hl-stage-visual">
                <img
                  src={studioDuvet.img}
                  alt={`Draped bedroom with ${studioDuvet.name}`}
                  className="hl-stage-img"
                />
                <div className="hl-stage-tag">
                  <Sparkles size={14} className="text-terracotta" />
                  <span>Real-time Tactile Preview</span>
                </div>
              </div>

              {/* Visual Layer Composition Badges */}
              <div className="hl-stage-swatch-bar">
                <div className="hl-swatch-badge">
                  <span className="hl-swatch-circle" style={{ backgroundColor: studioDuvet.hex }} />
                  <div>
                    <small>Duvet Layer</small>
                    <p>{studioDuvet.name}</p>
                  </div>
                </div>
                <div className="hl-swatch-badge">
                  <span className="hl-swatch-circle" style={{ backgroundColor: studioSheets.hex }} />
                  <div>
                    <small>Sheets</small>
                    <p>{studioSheets.name}</p>
                  </div>
                </div>
                <div className="hl-swatch-badge">
                  <span className="hl-swatch-circle" style={{ backgroundColor: studioAccent.hex }} />
                  <div>
                    <small>Accent</small>
                    <p>{studioAccent.name}</p>
                  </div>
                </div>
                <div className="hl-swatch-badge">
                  <span className="hl-swatch-circle" style={{ backgroundColor: studioThrow.hex }} />
                  <div>
                    <small>Throw</small>
                    <p>{studioThrow.name}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Customizer Steps */}
            <div className="hl-layering-controls">
              {/* Layer 1: Duvet */}
              <div className="hl-step-box">
                <div className="hl-step-header">
                  <span className="hl-step-num">1</span>
                  <h4>BASE DUVET COVER</h4>
                  <span className="hl-step-price">${studioDuvet.price}</span>
                </div>
                <div className="hl-step-options">
                  {[
                    { name: "Natural Oatmeal Linen", price: 195, img: layerOatmealImg, hex: "#d8c7b5" },
                    { name: "Crisp Bone White Linen", price: 195, img: layerWhiteImg, hex: "#f5f0ea" },
                    { name: "Terracotta Rust Linen", price: 215, img: layerTerracottaImg, hex: "#b57e56" },
                  ].map((opt) => (
                    <button
                      key={opt.name}
                      className={`hl-step-btn ${studioDuvet.name === opt.name ? "active" : ""}`}
                      onClick={() => setStudioDuvet(opt)}
                    >
                      <span className="hl-opt-dot" style={{ backgroundColor: opt.hex }} />
                      <span className="hl-opt-label">{opt.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Layer 2: Sheets */}
              <div className="hl-step-box">
                <div className="hl-step-header">
                  <span className="hl-step-num">2</span>
                  <h4>FLAX LINEN SHEET SET</h4>
                  <span className="hl-step-price">${studioSheets.price}</span>
                </div>
                <div className="hl-step-options">
                  {[
                    { name: "Warm Bone Linen", price: 185, hex: "#f5f0ea" },
                    { name: "Earthy Sand Linen", price: 185, hex: "#d8c7b5" },
                    { name: "Eucalyptus Sage Linen", price: 195, hex: "#8a9a86" },
                  ].map((opt) => (
                    <button
                      key={opt.name}
                      className={`hl-step-btn ${studioSheets.name === opt.name ? "active" : ""}`}
                      onClick={() => setStudioSheets(opt)}
                    >
                      <span className="hl-opt-dot" style={{ backgroundColor: opt.hex }} />
                      <span className="hl-opt-label">{opt.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Layer 3: Accent Pillow */}
              <div className="hl-step-box">
                <div className="hl-step-header">
                  <span className="hl-step-num">3</span>
                  <h4>TEXTURAL ACCENT CUSHION</h4>
                  <span className="hl-step-price">${studioAccent.price}</span>
                </div>
                <div className="hl-step-options">
                  {[
                    { name: "Charcoal Mudcloth Cushion", price: 78, hex: "#2b2a29" },
                    { name: "Terracotta Bouclé Pillow", price: 78, hex: "#b57e56" },
                    { name: "Ivory Tufted Cushion", price: 84, hex: "#f0ece4" },
                  ].map((opt) => (
                    <button
                      key={opt.name}
                      className={`hl-step-btn ${studioAccent.name === opt.name ? "active" : ""}`}
                      onClick={() => setStudioAccent(opt)}
                    >
                      <span className="hl-opt-dot" style={{ backgroundColor: opt.hex }} />
                      <span className="hl-opt-label">{opt.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Layer 4: Throw */}
              <div className="hl-step-box">
                <div className="hl-step-header">
                  <span className="hl-step-num">4</span>
                  <h4>CHUNKY WOOL THROW</h4>
                  <span className="hl-step-price">${studioThrow.price}</span>
                </div>
                <div className="hl-step-options">
                  {[
                    { name: "Hudson Ribbed Wool Throw", price: 145, hex: "#c9a674" },
                    { name: "Charcoal Ribbed Throw", price: 145, hex: "#3a3937" },
                    { name: "Honey Wheat Alpaca Throw", price: 155, hex: "#c49a62" },
                  ].map((opt) => (
                    <button
                      key={opt.name}
                      className={`hl-step-btn ${studioThrow.name === opt.name ? "active" : ""}`}
                      onClick={() => setStudioThrow(opt)}
                    >
                      <span className="hl-opt-dot" style={{ backgroundColor: opt.hex }} />
                      <span className="hl-opt-label">{opt.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Pricing & 1-Click Bundle */}
              <div className="hl-studio-summary-card">
                <div className="hl-sum-row">
                  <span>Standard 4-Layer Price:</span>
                  <span className="hl-strike">${studioRawTotal.toFixed(2)}</span>
                </div>
                <div className="hl-sum-row highlight">
                  <span>15% Sanctuary Bundle Discount:</span>
                  <span>-${studioBundleSavings.toFixed(2)}</span>
                </div>
                <div className="hl-sum-total">
                  <span>Custom Set Total:</span>
                  <strong>${studioBundleFinal.toFixed(2)}</strong>
                </div>

                <button
                  onClick={() => {
                    setCart((prev) => ({
                      ...prev,
                      "sanctuary-bundle": (prev["sanctuary-bundle"] || 0) + 1,
                    }));
                    showToast("Curated 4-Layer Bedroom Sanctuary Set added to bag!");
                    setIsCartOpen(true);
                  }}
                  className="hl-btn-terracotta-full"
                >
                  <ShoppingBag size={17} />
                  <span>ADD COMPLETE 4-LAYER RETREAT TO BAG</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROMOTIONAL RHYTHM / SEASONAL TEXTILE EVENT (25% Off Banner) */}
      <section className="hl-promo-section" id="promo">
        <div className="hl-wrap">
          <div className="hl-promo-card">
            <div className="hl-promo-copy">
              <span className="hl-promo-eyebrow">SEASONAL TEXTILE EVENT</span>
              <h2 className="hl-promo-heading">THE HUDSON WOOL THROW</h2>
              <div className="hl-promo-offer">
                <strong>25% OFF SELECT WOOL & BOUCLÉ THROWS</strong>
              </div>
              <p className="hl-promo-desc">
                Crafted from ethically sourced high-altitude wool, brushed for a cloudlike hand-feel. Drapes gracefully across linen beds, reading armchairs, and porch benches.
              </p>

              <div className="hl-promo-meta">
                <div className="hl-timer-chip">
                  <Clock size={16} />
                  <span>Ends in 48 Hours</span>
                </div>
                <div className="hl-promo-pricing">
                  <span className="hl-strike">$145.00</span>
                  <strong className="hl-deal-price">$108.75</strong>
                </div>
              </div>

              <button
                onClick={() => {
                  setCart((prev) => ({
                    ...prev,
                    "hudson-throw-promo": (prev["hudson-throw-promo"] || 0) + 1,
                  }));
                  showToast("Applied 25% Hudson Wool Throw Event Deal ($108.75)!");
                  setIsCartOpen(true);
                }}
                className="hl-btn-white-pill"
              >
                CLAIM 25% OFF DEAL
              </button>
            </div>

            <div className="hl-promo-visual">
              <img
                src={promoThrowImg}
                alt="Folded luxurious Hudson wool throw blanket on natural wood"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ARTISAN MATERIAL PROVENANCE (Honest Craftsmanship) */}
      <section className="hl-section hl-provenance-section" id="provenance">
        <div className="hl-wrap">
          <div className="hl-section-head text-center">
            <span className="hl-eyebrow">HONEST CRAFTSMANSHIP</span>
            <h2 className="hl-section-title">ETHICAL MATERIAL PROVENANCE</h2>
            <p className="hl-sub">
              We partner exclusively with generational ateliers, family farms, and solar ceramic studios.
            </p>
          </div>

          {/* Material Tabs */}
          <div className="hl-prov-tabs">
            {artisanMaterials.map((mat) => (
              <button
                key={mat.id}
                className={`hl-prov-tab ${activeMaterialTab === mat.id ? "active" : ""}`}
                onClick={() => setActiveMaterialTab(mat.id)}
              >
                {mat.name}
              </button>
            ))}
          </div>

          {/* Active Material Showcase */}
          {(() => {
            const activeMat = artisanMaterials.find((m) => m.id === activeMaterialTab) || artisanMaterials[0];
            return (
              <div className="hl-prov-showcase">
                <div className="hl-prov-image">
                  <img src={activeMat.img} alt={activeMat.name} loading="lazy" />
                  <div className="hl-prov-badge">
                    <Leaf size={15} />
                    <span>{activeMat.cert}</span>
                  </div>
                </div>

                <div className="hl-prov-content">
                  <small className="hl-prov-origin">Sourced from: {activeMat.origin}</small>
                  <h3>{activeMat.name}</h3>
                  <p>{activeMat.desc}</p>

                  <div className="hl-prov-highlights">
                    <div className="hl-highlight-row">
                      <CheckCircle2 size={18} className="text-terracotta" />
                      <span>Zero synthetic fertilizers, bleached finishes, or PFAS coatings.</span>
                    </div>
                    <div className="hl-highlight-row">
                      <CheckCircle2 size={18} className="text-terracotta" />
                      <span>Closed-loop water conservation recycling in finishing mills.</span>
                    </div>
                    <div className="hl-highlight-row">
                      <CheckCircle2 size={18} className="text-terracotta" />
                      <span>Direct trade premiums paid to weaving cooperatives.</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setActiveCategory(
                        activeMat.id === "linen"
                          ? "Bedding"
                          : activeMat.id === "pottery"
                          ? "Ceramic Decor"
                          : activeMat.id === "mudcloth"
                          ? "Pillows & Throws"
                          : "Ceramic Decor"
                      );
                      const el = document.getElementById("featured");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="hl-btn-outline"
                  >
                    EXPLORE {activeMat.name.toUpperCase()} CREATIONS
                  </button>
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* CUSTOMER SANCTUARY REVIEWS */}
      <section className="hl-section hl-reviews-section" id="reviews">
        <div className="hl-wrap">
          <div className="hl-section-head text-center">
            <span className="hl-eyebrow">VERIFIED HOME EXPERIENCES</span>
            <h2 className="hl-section-title">LIVED-IN SANCTUARIES</h2>
            <div className="hl-reviews-score">
              <div className="hl-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="#b57e56" color="#b57e56" />
                ))}
              </div>
              <strong>4.9 Out of 5.0</strong>
              <span className="text-muted">• Based on 1,420+ Verified Homeowners</span>
            </div>
          </div>

          <div className="hl-reviews-grid">
            {customerReviews.map((rev) => (
              <div key={rev.id} className="hl-review-card">
                <div className="hl-stars">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={15} fill="#b57e56" color="#b57e56" />
                  ))}
                </div>
                <p className="hl-review-quote">"{rev.comment}"</p>
                <div className="hl-review-footer">
                  <div>
                    <strong>{rev.author}</strong>
                    <small className="hl-rev-loc">{rev.location}</small>
                  </div>
                  <small className="hl-rev-prod">{rev.product}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DESIGN JOURNAL (Editorial Guides) */}
      <section className="hl-section hl-journal-section" id="journal">
        <div className="hl-wrap">
          <div className="hl-section-head text-center">
            <span className="hl-eyebrow">EDITORIAL INSPIRATION</span>
            <h2 className="hl-section-title">THE DESIGN JOURNAL</h2>
            <p className="hl-sub">Practical styling essays, fiber care guides, and slow living principles.</p>
          </div>

          <div className="hl-journal-grid">
            <article className="hl-journal-card">
              <div className="hl-journal-img">
                <img
                  src={journalTextilesImg}
                  alt="Layered natural linen bed with textured pillows and warm daylight"
                  loading="lazy"
                />
                <span className="hl-journal-tag">BEDROOM STYLING</span>
              </div>
              <div className="hl-journal-body">
                <h3>THE ART OF LAYERING TEXTILES</h3>
                <p>
                  Mastering the tactile dialogue between pre-washed European flax, handspun African mudcloth, and ribbed baby alpaca wool.
                </p>
                <button
                  onClick={() => showToast("Opening Article: The Art of Layering Textiles")}
                  className="hl-btn-dark-pill"
                >
                  READ ARTICLE
                </button>
              </div>
            </article>

            <article className="hl-journal-card">
              <div className="hl-journal-img">
                <img
                  src={journalShelfImg}
                  alt="Artisanal ceramic vases and candle tapers on oak architectural shelf"
                  loading="lazy"
                />
                <span className="hl-journal-tag">PROPORTION & FORM</span>
              </div>
              <div className="hl-journal-body">
                <h3>HOW TO STYLE AN ARCHITECTURAL SHELF</h3>
                <p>
                  Negative space, stoneware silhouettes, and unlacquered brass reflections curated by our interior design team.
                </p>
                <button
                  onClick={() => showToast("Opening Article: How to Style an Architectural Shelf")}
                  className="hl-btn-dark-pill"
                >
                  READ ARTICLE
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="hl-footer">
        <div className="hl-wrap hl-footer-grid">
          {/* Col 1: Brand & Newsletter */}
          <div className="hl-footer-brand-col">
            <div className="hl-brand">
              <HearthLinenLogo size={24} />
              <span className="hl-brand-title">Hearth & Linen</span>
            </div>
            <p className="hl-footer-mission">
              Conscious home textiles, generational craft, and organic living essentials. Made to age gracefully in your home.
            </p>

            <div className="hl-newsletter-wrap">
              <h4>JOIN OUR SANCTUARY:</h4>
              <p>Receive 10% off your first heirloom order and design journals.</p>
              {newsletterDone ? (
                <div className="hl-newsletter-success">
                  <CheckCircle2 size={16} className="text-terracotta" />
                  <span>Welcome to our sanctuary! Check your inbox for your 10% code.</span>
                </div>
              ) : (
                <form
                  className="hl-news-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (newsletterEmail) {
                      setNewsletterDone(true);
                      showToast("Subscribed to Hearth & Linen Sanctuary Journals!");
                    }
                  }}
                >
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="hl-news-input"
                    aria-label="Email address for newsletter"
                  />
                  <button type="submit" className="hl-btn-terracotta-submit">
                    JOIN
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Col 2: Shop Links */}
          <div className="hl-footer-col">
            <h4>COLLECTIONS</h4>
            <ul>
              <li><a href="#featured">French Flax Linen Sheets</a></li>
              <li><a href="#featured">Cloud Duvet Covers</a></li>
              <li><a href="#featured">Artisanal Mudcloth Pillows</a></li>
              <li><a href="#featured">Alpaca & Wool Throws</a></li>
              <li><a href="#featured">Stoneware Pottery Vases</a></li>
              <li><a href="#featured">Unlacquered Brass Candlesticks</a></li>
              <li><a href="#featured">Fringed Tabletop Linens</a></li>
            </ul>
          </div>

          {/* Col 3: Studio & Services */}
          <div className="hl-footer-col">
            <h4>SERVICES & TRADE</h4>
            <ul>
              <li><a href="#layering-studio">Textile Layering Studio</a></li>
              <li><a href="#lookbook">Shop the Room Look</a></li>
              <li>
                <button
                  onClick={() => showToast("Order Free 5-Piece Linen Swatch Sample Kit")}
                  className="hl-link-btn"
                >
                  Free Linen Swatch Kit
                </button>
              </li>
              <li>
                <button
                  onClick={() => showToast("Interior Design Trade Portal (15% Net Discount)")}
                  className="hl-link-btn"
                >
                  Interior Designers Trade Portal
                </button>
              </li>
              <li><a href="#provenance">Sustainability & Sourcing</a></li>
              <li><a href="#reviews">Verified Client Reviews</a></li>
            </ul>
          </div>

          {/* Col 4: Client Care & Guarantees */}
          <div className="hl-footer-col">
            <h4>SANCTUARY PROMISE</h4>
            <div className="hl-footer-perks">
              <div className="hl-fperk">
                <Truck size={17} />
                <span>Free shipping on all US orders over $150</span>
              </div>
              <div className="hl-fperk">
                <RefreshCw size={17} />
                <span>100-Night risk-free sleep trial with free returns</span>
              </div>
              <div className="hl-fperk">
                <Shield size={17} />
                <span>10-Year artisan craftsmanship guarantee</span>
              </div>
              <div className="hl-fperk">
                <Lock size={17} />
                <span>256-bit encrypted checkout with Apple Pay</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hl-bottom-bar">
          <div className="hl-wrap hl-bottom-inner">
            <p>© {new Date().getFullYear()} Hearth & Linen Living Inc. All rights reserved. Conscious home decor.</p>
            <div className="hl-bottom-links">
              <a href="#top">Privacy Policy</a>
              <span>•</span>
              <a href="#top">Terms of Craft</a>
              <span>•</span>
              <a href="#top">Accessibility Statement</a>
            </div>
          </div>
        </div>
      </footer>

      {/* SLIDING CART DRAWER */}
      <div
        className={`hl-drawer-overlay ${isCartOpen ? "open" : ""}`}
        onClick={() => setIsCartOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={`hl-cart-drawer ${isCartOpen ? "open" : ""}`}
        role="dialog"
        aria-label="Your Shopping Bag"
      >
        <div className="hl-cart-head">
          <div className="hl-cart-head-title">
            <ShoppingBag size={20} />
            <h3>Your Shopping Bag ({totalCartCount})</h3>
          </div>
          <button
            className="hl-close-btn"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
          >
            <X size={22} />
          </button>
        </div>

        {/* Free Shipping Progress Meter */}
        <div className="hl-free-ship-meter">
          <div className="hl-meter-label">
            {amountToFreeShipping > 0 ? (
              <span>
                Add <strong>${amountToFreeShipping.toFixed(2)}</strong> more for <strong>Free Standard Shipping</strong>!
              </span>
            ) : (
              <span className="hl-ship-unlocked">
                <Check size={14} /> You've unlocked <strong>Free Standard Shipping</strong>!
              </span>
            )}
          </div>
          <div className="hl-meter-track">
            <div
              className="hl-meter-bar"
              style={{ width: `${progressToFreeShipping}%` }}
            />
          </div>
        </div>

        {/* Cart Items List */}
        <div className="hl-cart-items">
          {Object.keys(cart).length === 0 ? (
            <div className="hl-empty-cart">
              <ShoppingBag size={48} className="text-muted" />
              <h4>Your bag is currently empty</h4>
              <p className="text-muted">Discover our French flax bedding and handwoven artisanal cushions.</p>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  const el = document.getElementById("featured");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="hl-btn-terracotta mt-2"
              >
                START SHOPPING
              </button>
            </div>
          ) : (
            <>
              {Object.entries(cart).map(([id, qty]) => {
                let title = "Artisanal Home Textile";
                let price = 0;
                let img = prodSheetsImg;
                let desc = "Curated design element";

                const prod = allProducts.find((p) => p.id === id);
                if (prod) {
                  title = prod.title;
                  price = prod.price;
                  img = prod.img;
                  desc = prod.category;
                } else if (id === "hudson-throw-promo") {
                  title = "The Hudson Wool Throw (25% Off Deal)";
                  price = 108.75;
                  img = promoThrowImg;
                  desc = "Seasonal Textile Event";
                } else if (id === "sanctuary-bundle") {
                  title = "4-Layer Bedroom Sanctuary Retreat Set";
                  price = 512.55;
                  img = layerOatmealImg;
                  desc = "Duvet + Sheets + Accent Pillow + Throw (15% Bundle Savings)";
                } else if (id === "room-look-bundle") {
                  title = "Complete Sanctuary Room Look Bundle";
                  price = 425.0;
                  img = lookbookRoomImg;
                  desc = "Bedding + Mudcloth + Ceramic Vase + Throw (15% Off)";
                }

                return (
                  <div key={id} className="hl-cart-item">
                    <img src={img} alt={title} className="hl-cart-item-img" />
                    <div className="hl-cart-item-info">
                      <div className="hl-cart-item-top">
                        <h4>{title}</h4>
                        <button
                          onClick={() => handleRemoveFromCart(id)}
                          className="hl-cart-remove-btn"
                          aria-label={`Remove ${title} from bag`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <small className="text-muted">{desc}</small>
                      <div className="hl-cart-item-bottom">
                        <div className="hl-qty-stepper">
                          <button
                            onClick={() => handleUpdateCartQty(id, -1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={13} />
                          </button>
                          <span>{qty}</span>
                          <button
                            onClick={() => handleUpdateCartQty(id, 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                        <strong className="hl-cart-item-price">
                          ${(price * qty).toFixed(2)}
                        </strong>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Upsell Add-on Recommendation */}
              {!cart["napkins"] && (
                <div className="hl-cart-upsell">
                  <div className="hl-upsell-thumb">
                    <img src={prodNapkinsImg} alt="Frayed Edge Linen Napkins" />
                  </div>
                  <div className="hl-upsell-info">
                    <small>RECOMMENDED COMPANION</small>
                    <h5>Frayed Edge Linen Napkins (Set of 4)</h5>
                    <span>$48.00</span>
                  </div>
                  <button
                    onClick={() => handleAddToCart("napkins")}
                    className="hl-btn-upsell-add"
                  >
                    + ADD
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Cart Drawer Footer */}
        {Object.keys(cart).length > 0 && (
          <div className="hl-cart-foot">
            {/* Promo Code Accordion */}
            <div className="hl-promo-input-row">
              <input
                type="text"
                placeholder="Promo Code (try SANCTUARY10)"
                value={promoCodeInput}
                onChange={(e) => setPromoCodeInput(e.target.value)}
                className="hl-promo-code-input"
              />
              <button
                onClick={() => {
                  if (promoCodeInput.trim().toUpperCase() === "SANCTUARY10") {
                    setAppliedPromo("SANCTUARY10");
                    showToast("Applied 10% Sanctuary Discount!");
                  } else {
                    showToast("Invalid promo code. Use SANCTUARY10 for 10% off.");
                  }
                }}
                className="hl-btn-apply-promo"
              >
                APPLY
              </button>
            </div>

            <div className="hl-cart-summary">
              <div className="hl-cart-sum-row">
                <span>Bag Subtotal:</span>
                <span>${rawSubtotal.toFixed(2)}</span>
              </div>
              {appliedPromo && (
                <div className="hl-cart-sum-row highlight">
                  <span>Promo Discount (10%):</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="hl-cart-sum-row">
                <span>Estimated Shipping:</span>
                <span>{finalSubtotal >= freeShippingThreshold ? "Free" : "$12.00"}</span>
              </div>
              <div className="hl-cart-sum-total">
                <span>Total Due:</span>
                <strong>
                  ${(finalSubtotal + (finalSubtotal >= freeShippingThreshold ? 0 : 12)).toFixed(2)}
                </strong>
              </div>
            </div>

            <button
              onClick={() => {
                showToast("Proceeding to 256-Bit Encrypted Secure Checkout...");
              }}
              className="hl-btn-terracotta-full hl-checkout-btn"
            >
              <Lock size={16} />
              <span>PROCEED TO SECURE CHECKOUT</span>
            </button>

            <div className="hl-cart-guarantees">
              <span>30-Day Easy Returns</span>
              <span>•</span>
              <span>Carbon Neutral Delivery</span>
            </div>
          </div>
        )}
      </aside>

      {/* WISHLIST DRAWER */}
      <div
        className={`hl-drawer-overlay ${isWishlistOpen ? "open" : ""}`}
        onClick={() => setIsWishlistOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={`hl-cart-drawer ${isWishlistOpen ? "open" : ""}`}
        role="dialog"
        aria-label="Your Design Sanctuary Wishlist"
      >
        <div className="hl-cart-head">
          <div className="hl-cart-head-title">
            <Heart size={20} className="text-terracotta" />
            <h3>Your Design Wishlist ({totalWishlistCount})</h3>
          </div>
          <button
            className="hl-close-btn"
            onClick={() => setIsWishlistOpen(false)}
            aria-label="Close wishlist"
          >
            <X size={22} />
          </button>
        </div>

        <div className="hl-cart-items">
          {totalWishlistCount === 0 ? (
            <div className="hl-empty-cart">
              <Heart size={48} className="text-muted" />
              <h4>Your wishlist is empty</h4>
              <p className="text-muted">Tap the heart on any textile or artisanal vessel to save it to your retreat list.</p>
            </div>
          ) : (
            Object.keys(wishlist)
              .filter((id) => wishlist[id])
              .map((id) => {
                const prod = allProducts.find((p) => p.id === id);
                if (!prod) return null;
                return (
                  <div key={id} className="hl-cart-item">
                    <img src={prod.img} alt={prod.title} className="hl-cart-item-img" />
                    <div className="hl-cart-item-info">
                      <div className="hl-cart-item-top">
                        <h4>{prod.title}</h4>
                        <button
                          onClick={() => handleToggleWishlist(id)}
                          className="hl-cart-remove-btn"
                          aria-label="Remove from wishlist"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <small className="text-muted">{prod.category}</small>
                      <div className="hl-cart-item-bottom">
                        <strong>${prod.price.toFixed(2)}</strong>
                        <button
                          onClick={() => {
                            handleAddToCart(id);
                            handleToggleWishlist(id);
                          }}
                          className="hl-btn-wish-move"
                        >
                          Move to Bag
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
          )}
        </div>

        {totalWishlistCount > 0 && (
          <div className="hl-cart-foot">
            <button
              onClick={handleMoveAllWishlistToCart}
              className="hl-btn-terracotta-full"
            >
              MOVE ALL SAVED ITEMS TO BAG
            </button>
          </div>
        )}
      </aside>

      {/* QUICK VIEW PRODUCT MODAL */}
      {selectedProduct && (
        <div
          className="hl-modal-backdrop"
          onClick={() => setSelectedProduct(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="hl-modal-container"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="hl-modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product preview"
            >
              <X size={22} />
            </button>

            <div className="hl-modal-grid">
              <div className="hl-modal-gallery">
                <img
                  src={selectedProduct.img}
                  alt={selectedProduct.title}
                  className="hl-modal-main-img"
                />
                {selectedProduct.badge && (
                  <span className="hl-modal-badge">{selectedProduct.badge}</span>
                )}
              </div>

              <div className="hl-modal-details">
                <small className="hl-modal-cat">{selectedProduct.category}</small>
                <h2>{selectedProduct.title}</h2>

                <div className="hl-modal-rating">
                  <div className="hl-stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill="#b57e56" color="#b57e56" />
                    ))}
                  </div>
                  <span>{selectedProduct.rating} ({selectedProduct.reviews} verified reviews)</span>
                </div>

                <div className="hl-modal-pricing">
                  <strong className="hl-modal-price">${selectedProduct.price.toFixed(2)}</strong>
                  {selectedProduct.origPrice > selectedProduct.price && (
                    <span className="hl-modal-orig">${selectedProduct.origPrice.toFixed(2)}</span>
                  )}
                </div>

                <p className="hl-modal-desc">{selectedProduct.description}</p>

                {/* Swatches */}
                <div className="hl-modal-swatches">
                  <div className="hl-swatch-header">
                    <span>Selected Palette:</span>
                    <strong>{selectedColorway || selectedProduct.swatches[0]?.name}</strong>
                  </div>
                  <div className="hl-swatch-buttons">
                    {selectedProduct.swatches.map((sw) => (
                      <button
                        key={sw.name}
                        className={`hl-swatch-btn ${selectedColorway === sw.name ? "active" : ""}`}
                        onClick={() => setSelectedColorway(sw.name)}
                        style={{ backgroundColor: sw.hex }}
                        title={sw.name}
                        aria-label={`Select ${sw.name}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Specs breakdown */}
                <div className="hl-modal-specs">
                  <div className="hl-spec-row">
                    <span>Material:</span>
                    <strong>{selectedProduct.material}</strong>
                  </div>
                  {selectedProduct.weightGsm && (
                    <div className="hl-spec-row">
                      <span>Fabric Weight:</span>
                      <strong>{selectedProduct.weightGsm}</strong>
                    </div>
                  )}
                  <div className="hl-spec-row">
                    <span>Dimensions:</span>
                    <strong>{selectedProduct.dimensions}</strong>
                  </div>
                  <div className="hl-spec-row">
                    <span>Care:</span>
                    <span>{selectedProduct.care}</span>
                  </div>
                </div>

                {/* Quantity & Add to Cart */}
                <div className="hl-modal-action-row">
                  <div className="hl-qty-stepper hl-qty-large">
                    <button
                      onClick={() => setQuickViewQty(Math.max(1, quickViewQty - 1))}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={15} />
                    </button>
                    <span>{quickViewQty}</span>
                    <button
                      onClick={() => setQuickViewQty(quickViewQty + 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={15} />
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      handleAddToCart(selectedProduct.id, quickViewQty);
                      setSelectedProduct(null);
                      setIsCartOpen(true);
                    }}
                    className="hl-btn-terracotta-full"
                  >
                    <ShoppingBag size={18} />
                    <span>ADD TO BAG • ${(selectedProduct.price * quickViewQty).toFixed(2)}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STICKY MOBILE BOTTOM QUICK ACTION BAR */}
      <div className="hl-mobile-bottom-bar" aria-label="Mobile quick actions">
        <button
          onClick={() => {
            const el = document.getElementById("featured");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          className="hl-mob-bar-btn"
        >
          <Sliders size={18} />
          <span>Shop Catalog</span>
        </button>

        <button
          onClick={() => {
            const el = document.getElementById("layering-studio");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          className="hl-mob-bar-btn"
        >
          <Layers size={18} />
          <span>Bedding Studio</span>
        </button>

        <button
          onClick={() => setIsCartOpen(true)}
          className="hl-mob-bar-cart-btn"
          aria-label={`View bag with ${totalCartCount} items`}
        >
          <ShoppingBag size={18} />
          <span>Bag ({totalCartCount})</span>
        </button>
      </div>
    </main>
  );
}

export default HearthLinenLiving;

const pageStyles = `
/* ==========================================================================
   HEARTH & LINEN LIVING - CURATED HOME TEXTILES & ARTISANAL DECOR
   Design System: Warm French Flax, Terracotta Slip, Oatmeal Sand & Charcoal
   Full Mobile, Tablet & Desktop Responsiveness
   ========================================================================== */

*,
*::before,
*::after {
  box-sizing: border-box;
}

:root {
  --hl-charcoal: #232826;
  --hl-charcoal-dark: #191c1b;
  --hl-slate-dark: #2d3732;
  --hl-terracotta: #b57e56;
  --hl-terracotta-hover: #9c653f;
  --hl-terracotta-light: #f7efe8;
  --hl-sand-light: #faf8f5;
  --hl-sand-card: #f4eee6;
  --hl-sand-footer: #ede6dc;
  --hl-card-bg: #ffffff;
  --hl-border: #e8ded2;
  --hl-border-light: #f0eae1;
  --hl-text-main: #2c2a29;
  --hl-text-muted: #736b63;
  --hl-sage: #7a8976;
  --hl-radius-pill: 9999px;
  --hl-radius-lg: 18px;
  --hl-radius-md: 12px;
  --hl-radius-sm: 6px;
  --hl-font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --hl-font-serif: "Playfair Display", Georgia, "Times New Roman", serif;
  --hl-shadow-sm: 0 2px 8px rgba(44, 42, 41, 0.05);
  --hl-shadow-md: 0 8px 24px rgba(44, 42, 41, 0.08);
  --hl-shadow-lg: 0 16px 40px rgba(44, 42, 41, 0.14);
}

.hl-site {
  background-color: var(--hl-sand-light);
  color: var(--hl-text-main);
  font-family: var(--hl-font-sans);
  min-height: 100vh;
  width: 100%;
  overflow-x: clip;
  position: relative;
  outline: none;
  font-size: 16px;
  line-height: 1.6;
  padding-bottom: 72px; /* clearance for sticky mobile bottom bar */
}

@media (min-width: 769px) {
  .hl-site {
    padding-bottom: 0;
  }
}

.hl-wrap {
  width: min(1240px, calc(100% - 40px));
  margin: 0 auto;
}

@media (max-width: 540px) {
  .hl-wrap {
    width: calc(100% - 28px);
  }
}

.text-terracotta { color: var(--hl-terracotta) !important; }
.text-muted { color: var(--hl-text-muted) !important; }
.text-center { text-align: center; }
.mt-2 { margin-top: 10px !important; }

/* ==========================================================================
   TOAST NOTIFICATION
   ========================================================================== */
.hl-toast {
  position: fixed;
  bottom: 84px;
  right: 20px;
  background: var(--hl-charcoal);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow: var(--hl-shadow-lg);
  padding: 12px 20px;
  border-radius: var(--hl-radius-pill);
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  font-weight: 500;
  z-index: 3000;
  animation: hlSlideUp 0.28s ease;
  max-width: calc(100vw - 40px);
}

@media (min-width: 769px) {
  .hl-toast {
    bottom: 24px;
    right: 24px;
  }
}

@keyframes hlSlideUp {
  from { transform: translateY(16px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* ==========================================================================
   TOP ANNOUNCEMENT BAR
   ========================================================================== */
.hl-topbar {
  background: #f0e9df;
  color: var(--hl-text-main);
  font-size: 13px;
  font-weight: 500;
  padding: 8px 0;
  border-bottom: 1px solid var(--hl-border);
}

.hl-topbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}

.hl-topbar-link {
  color: var(--hl-terracotta);
  font-weight: 600;
  text-decoration: underline;
  margin-left: 4px;
}

.hl-topbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  color: var(--hl-text-muted);
}

.hl-sep {
  opacity: 0.5;
}

@media (max-width: 768px) {
  .hl-topbar-right {
    display: none;
  }
  .hl-topbar {
    text-align: center;
    font-size: 12px;
  }
}

/* ==========================================================================
   MAIN HEADER NAVBAR
   ========================================================================== */
.hl-header {
  background: var(--hl-card-bg);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--hl-border);
  position: sticky;
  top: 0;
  z-index: 1000;
  transition: all 0.2s ease;
}

.hl-header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
}

.hl-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--hl-text-main);
  user-select: none;
}

.hl-brand svg {
  color: var(--hl-terracotta);
}

.hl-brand-title {
  font-family: var(--hl-font-serif);
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.hl-nav-links {
  display: flex;
  align-items: center;
  gap: 26px;
}

.hl-nav-link {
  text-decoration: none;
  color: var(--hl-text-main);
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.02em;
  position: relative;
  transition: color 0.15s ease;
}

.hl-nav-link:hover {
  color: var(--hl-terracotta);
}

.hl-nav-link.hl-sale-tag {
  color: var(--hl-terracotta);
  font-weight: 600;
}

.hl-nav-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.hl-icon-btn {
  background: transparent;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: var(--hl-radius-pill);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--hl-text-main);
  cursor: pointer;
  transition: all 0.15s ease;
}

.hl-icon-btn:hover {
  background: var(--hl-sand-card);
  color: var(--hl-terracotta);
}

.hl-badge-wrap {
  position: relative;
  display: inline-flex;
}

.hl-badge {
  position: absolute;
  top: -7px;
  right: -8px;
  background: var(--hl-terracotta);
  color: #ffffff;
  font-size: 10px;
  font-weight: 700;
  border-radius: var(--hl-radius-pill);
  min-width: 17px;
  height: 17px;
  padding: 0 4px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hl-mobile-toggle {
  display: none;
  background: transparent;
  border: none;
  padding: 8px;
  cursor: pointer;
  color: var(--hl-text-main);
}

@media (max-width: 980px) {
  .hl-nav-links {
    display: none;
  }
  .hl-mobile-toggle {
    display: inline-flex;
  }
  .hl-hide-mobile {
    display: none;
  }
}

/* ==========================================================================
   OFF-CANVAS DRAWERS (Mobile, Cart, Wishlist, Search)
   ========================================================================== */
.hl-drawer-overlay {
  position: fixed;
  inset: 0;
  background: rgba(35, 40, 38, 0.55);
  backdrop-filter: blur(4px);
  z-index: 2000;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
}

.hl-drawer-overlay.open {
  opacity: 1;
  pointer-events: auto;
}

.hl-mobile-drawer {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: min(340px, 86vw);
  background: var(--hl-card-bg);
  z-index: 2005;
  transform: translateX(-100%);
  transition: transform 0.32s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  flex-direction: column;
  box-shadow: var(--hl-shadow-lg);
}

.hl-mobile-drawer.open {
  transform: translateX(0);
}

.hl-drawer-head {
  padding: 20px 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--hl-border);
}

.hl-close-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  color: var(--hl-text-main);
  padding: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--hl-radius-pill);
}

.hl-close-btn:hover {
  background: var(--hl-sand-card);
}

.hl-drawer-links {
  padding: 16px 0;
  flex: 1;
  overflow-y: auto;
}

.hl-drawer-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 24px;
  text-decoration: none;
  color: var(--hl-text-main);
  font-size: 15px;
  font-weight: 500;
  border-bottom: 1px solid var(--hl-border-light);
}

.hl-drawer-link:hover {
  background: var(--hl-sand-light);
  color: var(--hl-terracotta);
}

.hl-drawer-footer {
  padding: 20px 24px;
  border-top: 1px solid var(--hl-border);
  background: var(--hl-sand-light);
}

.hl-drawer-help p {
  font-size: 13px;
  margin: 0;
  line-height: 1.4;
}

.hl-btn-outline-full {
  width: 100%;
  padding: 10px 16px;
  background: transparent;
  border: 1px solid var(--hl-terracotta);
  color: var(--hl-terracotta);
  border-radius: var(--hl-radius-pill);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: all 0.15s ease;
}

.hl-btn-outline-full:hover {
  background: var(--hl-terracotta);
  color: #ffffff;
}

/* ==========================================================================
   SEARCH DRAWER MODAL
   ========================================================================== */
.hl-search-drawer {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: var(--hl-card-bg);
  border-bottom: 1px solid var(--hl-border);
  box-shadow: var(--hl-shadow-lg);
  z-index: 2010;
  transform: translateY(-100%);
  transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
  padding: 24px 0 32px;
}

.hl-search-drawer.open {
  transform: translateY(0);
}

.hl-search-input-wrap {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 10px 0;
  border-bottom: 2px solid var(--hl-terracotta);
}

.hl-search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 18px;
  font-family: var(--hl-font-sans);
  color: var(--hl-text-main);
  background: transparent;
}

.hl-clear-search,
.hl-close-search {
  background: transparent;
  border: none;
  cursor: pointer;
  color: var(--hl-text-muted);
  padding: 4px;
}

.hl-search-results {
  margin-top: 24px;
  max-height: 50vh;
  overflow-y: auto;
}

.hl-search-results h4 {
  font-size: 13px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--hl-text-muted);
  margin-bottom: 14px;
}

.hl-search-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 14px;
}

.hl-search-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px;
  border-radius: var(--hl-radius-md);
  border: 1px solid var(--hl-border);
  cursor: pointer;
  transition: all 0.15s ease;
}

.hl-search-item:hover {
  background: var(--hl-sand-card);
  border-color: var(--hl-terracotta);
}

.hl-search-item img {
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: var(--hl-radius-sm);
}

.hl-search-item h5 {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
}

/* ==========================================================================
   HERO SECTION - LUXURY SANCTUARY EDITORIAL EXPERIENCE
   ========================================================================== */
.hl-hero-section {
  position: relative;
  min-height: 700px;
  height: calc(88vh - 72px);
  max-height: 880px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
  background: #1f1c1a;
}

.hl-hero-bg {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
}

.hl-hero-slide-layer {
  position: absolute;
  inset: 0;
  opacity: 0;
  transform: scale(1);
  transition: opacity 0.9s cubic-bezier(0.4, 0, 0.2, 1), transform 8s ease-out;
}

.hl-hero-slide-layer.active {
  opacity: 1;
  transform: scale(1.035);
}

.hl-hero-slide-layer img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.hl-hero-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(22, 19, 17, 0.90) 0%, rgba(22, 19, 17, 0.65) 52%, rgba(22, 19, 17, 0.25) 100%),
    linear-gradient(180deg, rgba(18, 16, 14, 0.25) 0%, transparent 45%, rgba(18, 16, 14, 0.75) 100%);
}

.hl-hero-container {
  position: relative;
  z-index: 2;
  width: min(1240px, calc(100% - 40px));
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  padding: 40px 0 60px;
}

.hl-hero-content {
  max-width: 630px;
  color: #ffffff;
}

.hl-hero-eyebrow-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 6px 14px;
  border-radius: var(--hl-radius-pill);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #f2d9c7;
  margin-bottom: 18px;
}

.hl-hero-title {
  font-family: var(--hl-font-serif);
  font-size: clamp(38px, 5.2vw, 64px);
  line-height: 1.05;
  font-weight: 700;
  letter-spacing: 0.01em;
  margin: 0 0 18px;
  color: #ffffff;
}

.hl-hero-title-italic {
  font-style: italic;
  font-weight: 400;
  color: #f5cfb5;
}

.hl-hero-sub {
  font-size: clamp(15px, 1.7vw, 18px);
  line-height: 1.6;
  color: #f0eae2;
  margin: 0 0 24px;
  font-weight: 400;
  max-width: 540px;
}

/* Hero Swatch Bar */
.hl-hero-swatch-picker {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(0, 0, 0, 0.38);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.16);
  padding: 8px 16px;
  border-radius: var(--hl-radius-pill);
  width: fit-content;
  margin-bottom: 28px;
}

.hl-hero-swatch-label {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.12em;
  color: #e5bfa5;
  text-transform: uppercase;
}

.hl-hero-swatches {
  display: flex;
  align-items: center;
  gap: 8px;
}

.hl-hero-swatch-dot {
  width: 18px;
  height: 18px;
  border-radius: var(--hl-radius-pill);
  border: 2px solid transparent;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.4);
}

.hl-hero-swatch-dot:hover {
  transform: scale(1.18);
}

.hl-hero-swatch-dot.active {
  transform: scale(1.24);
  box-shadow: 0 0 0 2px #ffffff;
}

.hl-hero-swatch-name {
  font-size: 12px;
  font-weight: 600;
  color: #ffffff;
  margin-left: 6px;
}

/* Hero Buttons */
.hl-hero-btns {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  margin-bottom: 34px;
}

.hl-btn-hero-primary {
  gap: 8px;
}

.hl-btn-hero-primary svg {
  transition: transform 0.2s ease;
}

.hl-btn-hero-primary:hover svg {
  transform: translateX(4px);
}

/* Hero Slide Navigation Tabs & Controls */
.hl-hero-slide-nav-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.hl-hero-slide-nav {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.hl-slide-nav-btn {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #ded8ce;
  padding: 8px 16px;
  border-radius: var(--hl-radius-pill);
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
  transition: all 0.2s ease;
  position: relative;
  overflow: hidden;
}

.hl-slide-nav-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.35);
}

.hl-slide-nav-btn.active {
  background: rgba(255, 255, 255, 0.24);
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.45);
}

.hl-nav-num {
  font-size: 10px;
  font-weight: 800;
  color: #f2b894;
}

.hl-nav-label {
  letter-spacing: 0.02em;
}

.hl-nav-progress {
  display: block;
  position: absolute;
  bottom: 0;
  left: 0;
  height: 2px;
  background: #f2b894;
  width: 0%;
  animation: hlSlideTimer 7s linear forwards;
}

@keyframes hlSlideTimer {
  0% {
    width: 0%;
  }
  100% {
    width: 100%;
  }
}

.hl-hero-nav-arrows {
  display: flex;
  align-items: center;
  gap: 6px;
}

.hl-hero-arrow-btn {
  width: 32px;
  height: 32px;
  border-radius: var(--hl-radius-pill);
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.22);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.hl-hero-arrow-btn:hover {
  background: rgba(255, 255, 255, 0.28);
  border-color: rgba(255, 255, 255, 0.5);
  transform: scale(1.06);
}

/* Floating Product Spotlight Card */
.hl-hero-spotlight-card {
  background: var(--hl-card-bg);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.9);
  border-radius: var(--hl-radius-lg);
  padding: 18px;
  width: 320px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
  color: var(--hl-text-main);
  cursor: pointer;
  transition: all 0.28s cubic-bezier(0.16, 1, 0.3, 1);
  flex-shrink: 0;
  align-self: flex-end;
  margin-bottom: 24px;
}

.hl-hero-spotlight-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 26px 60px rgba(0, 0, 0, 0.38);
  border-color: var(--hl-terracotta);
}

.hl-spot-eyebrow {
  display: block;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.14em;
  color: var(--hl-terracotta);
  margin-bottom: 12px;
  text-transform: uppercase;
}

.hl-spot-content {
  display: flex;
  gap: 14px;
  margin-bottom: 14px;
}

.hl-spot-thumb {
  position: relative;
  width: 72px;
  height: 72px;
  border-radius: var(--hl-radius-md);
  overflow: hidden;
  flex-shrink: 0;
  background: var(--hl-sand-card);
  border: 1px solid var(--hl-border);
}

.hl-spot-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hl-spot-badge {
  position: absolute;
  bottom: 4px;
  left: 4px;
  background: var(--hl-charcoal);
  color: #ffffff;
  font-size: 8px;
  font-weight: 800;
  padding: 2px 5px;
  border-radius: var(--hl-radius-sm);
  letter-spacing: 0.04em;
}

.hl-spot-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.hl-spot-info h4 {
  margin: 0 0 3px;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.25;
  font-family: var(--hl-font-serif);
}

.hl-spot-info p {
  margin: 0 0 6px;
  font-size: 11px;
  color: var(--hl-text-muted);
}

.hl-spot-meta {
  display: flex;
  align-items: center;
  gap: 8px;
}

.hl-spot-price {
  font-size: 15px;
  font-weight: 700;
  color: var(--hl-text-main);
}

.hl-spot-stars {
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 11px;
  font-weight: 700;
  color: var(--hl-text-main);
  margin-left: auto;
}

.hl-btn-spot-add {
  width: 100%;
  padding: 10px;
  background: var(--hl-charcoal);
  color: #ffffff;
  border: none;
  border-radius: var(--hl-radius-pill);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.18s ease;
}

.hl-btn-spot-add:hover {
  background: var(--hl-terracotta);
}

/* Bottom Hero Trust Ribbon */
.hl-hero-ribbon {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(28, 25, 23, 0.76);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  padding: 13px 0;
  z-index: 3;
}

.hl-ribbon-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 13px;
  color: #f0eae2;
}

.hl-ribbon-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 500;
}

.hl-ribbon-item svg {
  color: #e5bfa5;
}

.hl-ribbon-sep {
  opacity: 0.35;
  color: #ffffff;
}

@media (max-width: 1080px) {
  .hl-hero-section {
    height: auto;
    min-height: 640px;
    padding: 60px 0 60px;
  }
  .hl-hero-container {
    flex-direction: column;
    align-items: flex-start;
    gap: 32px;
  }
  .hl-hero-spotlight-card {
    align-self: flex-start;
    margin-bottom: 0;
    width: 100%;
    max-width: 380px;
  }
}

@media (max-width: 768px) {
  .hl-hero-section {
    padding: 40px 0 54px;
    min-height: 560px;
  }
  .hl-hero-title {
    font-size: clamp(32px, 8.5vw, 42px);
    margin-bottom: 14px;
  }
  .hl-hero-sub {
    font-size: 15px;
    line-height: 1.5;
    margin-bottom: 20px;
  }
  .hl-hero-btns {
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    gap: 10px;
    margin-bottom: 24px;
  }
  .hl-btn-hero-primary,
  .hl-btn-glass {
    width: 100%;
    text-align: center;
    justify-content: center;
    padding: 13px 20px;
  }
  .hl-hero-swatch-picker {
    width: 100%;
    justify-content: space-between;
    overflow-x: auto;
  }
  .hl-hero-slide-nav-wrapper {
    width: 100%;
    justify-content: space-between;
  }
  .hl-hero-slide-nav {
    flex: 1;
    gap: 6px;
  }
  .hl-slide-nav-btn {
    flex: 1;
    justify-content: center;
    padding: 7px 8px;
    font-size: 10px;
  }
  .hl-hero-spotlight-card {
    width: 100%;
    max-width: 100%;
    padding: 14px;
    margin-top: 10px;
  }
  /* Mobile Horizontal Scroll for Trust Ribbon */
  .hl-hero-ribbon {
    display: block;
    padding: 10px 0;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }
  .hl-hero-ribbon::-webkit-scrollbar {
    display: none;
  }
  .hl-ribbon-inner {
    width: max-content;
    min-width: 100%;
    padding: 0 16px;
    gap: 14px;
    justify-content: flex-start;
  }
  .hl-ribbon-item {
    font-size: 12px;
    white-space: nowrap;
  }
}

/* ==========================================================================
   SECTION COMMON HEADINGS
   ========================================================================== */
.hl-section {
  padding: 80px 0;
}

.hl-section-head {
  max-width: 680px;
  margin: 0 auto 50px;
}

.hl-eyebrow {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--hl-terracotta);
  margin-bottom: 8px;
}

.hl-section-title {
  font-family: var(--hl-font-serif);
  font-size: clamp(28px, 3.4vw, 42px);
  font-weight: 700;
  letter-spacing: 0.02em;
  margin: 0 0 12px;
  color: var(--hl-text-main);
}

.hl-sub {
  font-size: 16px;
  color: var(--hl-text-muted);
  margin: 0;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .hl-section {
    padding: 56px 0;
  }
  .hl-section-head {
    margin-bottom: 36px;
  }
}

/* ==========================================================================
   COLLECTIONS GRID (4 Cards)
   ========================================================================== */
.hl-collections-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.hl-collection-card {
  background: var(--hl-card-bg);
  border-radius: var(--hl-radius-lg);
  overflow: hidden;
  border: 1px solid var(--hl-border);
  box-shadow: var(--hl-shadow-sm);
  cursor: pointer;
  transition: all 0.28s ease;
  position: relative;
  display: flex;
  flex-direction: column;
}

.hl-collection-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--hl-shadow-md);
  border-color: var(--hl-terracotta);
}

.hl-col-tag {
  position: absolute;
  top: 14px;
  left: 14px;
  background: var(--hl-card-bg);
  backdrop-filter: blur(4px);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--hl-text-main);
  padding: 4px 10px;
  border-radius: var(--hl-radius-pill);
  z-index: 3;
}

.hl-col-img-wrap {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--hl-sand-card);
}

.hl-col-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.hl-collection-card:hover .hl-col-img-wrap img {
  transform: scale(1.05);
}

.hl-col-footer {
  padding: 18px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: var(--hl-card-bg);
  flex: 1;
}

.hl-col-text h3 {
  font-family: var(--hl-font-serif);
  font-size: 17px;
  font-weight: 700;
  margin: 0 0 4px;
  letter-spacing: 0.02em;
}

.hl-col-text p {
  font-size: 12px;
  color: var(--hl-text-muted);
  margin: 0;
}

.hl-btn-col-arrow {
  width: 36px;
  height: 36px;
  border-radius: var(--hl-radius-pill);
  background: var(--hl-sand-card);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--hl-text-main);
  flex-shrink: 0;
  transition: all 0.2s ease;
}

.hl-collection-card:hover .hl-btn-col-arrow {
  background: var(--hl-terracotta);
  color: #ffffff;
  transform: translateX(2px);
}

@media (max-width: 1080px) {
  .hl-collections-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 540px) {
  .hl-collections-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}

/* ==========================================================================
   TRUST SECTION
   ========================================================================== */
.hl-trust-section {
  background: var(--hl-card-bg);
  border-top: 1px solid var(--hl-border);
  border-bottom: 1px solid var(--hl-border);
  padding: 40px 0;
}

.hl-trust-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.hl-trust-card {
  display: flex;
  align-items: center;
  gap: 16px;
}

.hl-trust-icon-box {
  width: 48px;
  height: 48px;
  border-radius: var(--hl-radius-md);
  background: var(--hl-terracotta-light);
  color: var(--hl-terracotta);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.hl-trust-info h3 {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.06em;
  margin: 0 0 3px;
}

.hl-trust-info p {
  font-size: 12px;
  color: var(--hl-text-muted);
  margin: 0;
  line-height: 1.4;
}

@media (max-width: 980px) {
  .hl-trust-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
}

@media (max-width: 540px) {
  .hl-trust-grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }
}

/* ==========================================================================
   INTERACTIVE ROOM VISUALIZER ("SHOP THE ROOM")
   ========================================================================== */
.hl-lookbook-section {
  background: var(--hl-sand-card);
}

.hl-lookbook-container {
  position: relative;
  border-radius: var(--hl-radius-lg);
  overflow: hidden;
  box-shadow: var(--hl-shadow-lg);
  border: 1px solid var(--hl-border);
  background: var(--hl-card-bg);
}

.hl-lookbook-img {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  display: block;
}

.hl-hotspot {
  position: absolute;
  z-index: 10;
  transform: translate(-50%, -50%);
}

.hl-hotspot-pin {
  width: 32px;
  height: 32px;
  border-radius: var(--hl-radius-pill);
  background: var(--hl-card-bg);
  border: 2px solid var(--hl-terracotta);
  color: var(--hl-terracotta);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  position: relative;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  transition: transform 0.2s ease, background 0.2s ease;
}

.hl-hotspot-pin:hover,
.hl-hotspot-pin.active {
  transform: scale(1.15);
  background: var(--hl-terracotta);
  color: #ffffff;
}

.hl-hotspot-pulse {
  position: absolute;
  inset: -6px;
  border-radius: var(--hl-radius-pill);
  border: 2px solid var(--hl-terracotta);
  opacity: 0.7;
  animation: hlPulse 2s infinite ease-out;
}

@keyframes hlPulse {
  0% { transform: scale(0.9); opacity: 0.8; }
  100% { transform: scale(1.6); opacity: 0; }
}

.hl-hotspot-card {
  position: absolute;
  bottom: calc(100% + 12px);
  left: 50%;
  transform: translateX(-50%);
  background: var(--hl-card-bg);
  padding: 14px 16px;
  border-radius: var(--hl-radius-md);
  box-shadow: var(--hl-shadow-lg);
  border: 1px solid var(--hl-border);
  width: 220px;
  z-index: 20;
  animation: hlFadeScale 0.2s ease;
}

@keyframes hlFadeScale {
  from { opacity: 0; transform: translateX(-50%) translateY(8px); }
  to { opacity: 1; transform: translateX(-50%) translateY(0); }
}

.hl-hotspot-close {
  position: absolute;
  top: 8px;
  right: 8px;
  background: transparent;
  border: none;
  cursor: pointer;
  color: var(--hl-text-muted);
  padding: 2px;
}

.hl-hotspot-card h4 {
  font-size: 13px;
  font-weight: 600;
  margin: 0 0 4px;
}

.hl-hotspot-price {
  font-size: 14px;
  font-weight: 700;
  color: var(--hl-terracotta);
  display: block;
  margin-bottom: 10px;
}

.hl-hotspot-actions {
  display: flex;
  gap: 8px;
}

.hl-btn-hotspot-quick,
.hl-btn-hotspot-add {
  flex: 1;
  padding: 6px 10px;
  font-size: 11px;
  font-weight: 700;
  border-radius: var(--hl-radius-sm);
  cursor: pointer;
  border: none;
}

.hl-btn-hotspot-quick {
  background: var(--hl-sand-card);
  color: var(--hl-text-main);
}

.hl-btn-hotspot-add {
  background: var(--hl-terracotta);
  color: #ffffff;
}

/* Lookbook Bottom Bar */
.hl-lookbook-bar {
  background: var(--hl-card-bg);
  padding: 18px 24px;
  border-top: 1px solid var(--hl-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.hl-lookbook-bar-text strong {
  display: block;
  font-family: var(--hl-font-serif);
  font-size: 17px;
}

.hl-lookbook-bar-text span {
  font-size: 13px;
  color: var(--hl-text-muted);
}

.hl-lookbook-bar-cta {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.hl-bar-pricing {
  display: flex;
  align-items: center;
  gap: 8px;
}

.hl-strike {
  text-decoration: line-through;
  color: var(--hl-text-muted);
  font-size: 14px;
}

.hl-price-special {
  font-size: 20px;
  font-weight: 700;
  color: var(--hl-terracotta);
}

.hl-badge-save {
  background: #eaf3ea;
  color: #276749;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: var(--hl-radius-pill);
}

@media (max-width: 768px) {
  .hl-lookbook-bar {
    flex-direction: column;
    align-items: stretch;
  }
  .hl-lookbook-bar-cta {
    justify-content: space-between;
  }
}

/* ==========================================================================
   FEATURED PRODUCTS
   ========================================================================== */
.hl-category-tabs {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-bottom: 40px;
  flex-wrap: wrap;
}

.hl-cat-tab {
  padding: 8px 20px;
  border-radius: var(--hl-radius-pill);
  border: 1px solid var(--hl-border);
  background: var(--hl-card-bg);
  color: var(--hl-text-main);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.hl-cat-tab:hover {
  border-color: var(--hl-terracotta);
}

.hl-cat-tab.active {
  background: var(--hl-charcoal);
  color: #ffffff;
  border-color: var(--hl-charcoal);
}

.hl-featured-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.hl-product-card {
  background: var(--hl-card-bg);
  border-radius: var(--hl-radius-lg);
  border: 1px solid var(--hl-border);
  overflow: hidden;
  box-shadow: var(--hl-shadow-sm);
  display: flex;
  flex-direction: column;
  transition: all 0.25s ease;
  cursor: pointer;
}

.hl-product-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--hl-shadow-md);
  border-color: var(--hl-terracotta);
}

.hl-prod-img-box {
  position: relative;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  background: var(--hl-sand-card);
}

.hl-prod-img-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.hl-product-card:hover .hl-prod-img-box img {
  transform: scale(1.06);
}

.hl-prod-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: var(--hl-charcoal);
  color: #ffffff;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  padding: 4px 8px;
  border-radius: var(--hl-radius-sm);
  z-index: 2;
}

.hl-wish-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 32px;
  height: 32px;
  border-radius: var(--hl-radius-pill);
  background: var(--hl-card-bg);
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.15s ease;
}

.hl-wish-btn:hover {
  transform: scale(1.1);
  background: var(--hl-card-bg);
}

.hl-quick-view-btn {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%) translateY(20px);
  opacity: 0;
  background: var(--hl-card-bg);
  backdrop-filter: blur(4px);
  border: 1px solid var(--hl-border);
  color: var(--hl-text-main);
  font-size: 12px;
  font-weight: 600;
  padding: 8px 16px;
  border-radius: var(--hl-radius-pill);
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: all 0.22s ease;
  z-index: 2;
  white-space: nowrap;
}

.hl-product-card:hover .hl-quick-view-btn {
  transform: translateX(-50%) translateY(0);
  opacity: 1;
}

.hl-prod-body {
  padding: 18px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.hl-swatch-list {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
}

.hl-swatch-dot {
  width: 13px;
  height: 13px;
  border-radius: var(--hl-radius-pill);
  border: 1px solid rgba(0, 0, 0, 0.15);
  display: inline-block;
}

.hl-swatch-count {
  font-size: 11px;
}

.hl-prod-rating {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 6px;
}

.hl-stars {
  display: flex;
  gap: 2px;
}

.hl-review-count {
  font-size: 12px;
  color: var(--hl-text-muted);
}

.hl-prod-title {
  font-family: var(--hl-font-serif);
  font-size: 16px;
  font-weight: 700;
  margin: 0 0 4px;
  line-height: 1.3;
}

.hl-prod-desc {
  font-size: 12px;
  color: var(--hl-text-muted);
  line-height: 1.4;
  margin: 0 0 12px;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.hl-prod-pricing {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
}

.hl-prod-price {
  font-size: 17px;
  font-weight: 700;
  color: var(--hl-text-main);
}

.hl-prod-orig {
  font-size: 13px;
  color: var(--hl-text-muted);
  text-decoration: line-through;
}

.hl-btn-terracotta-add {
  width: 100%;
  padding: 11px;
  background: var(--hl-sand-card);
  color: var(--hl-text-main);
  border: 1px solid var(--hl-border);
  border-radius: var(--hl-radius-pill);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.05em;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.hl-product-card:hover .hl-btn-terracotta-add {
  background: var(--hl-terracotta);
  color: #ffffff;
  border-color: var(--hl-terracotta);
}

@media (max-width: 1120px) {
  .hl-featured-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 780px) {
  .hl-featured-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
}

@media (max-width: 480px) {
  .hl-featured-grid {
    grid-template-columns: 1fr;
  }
}

/* ==========================================================================
   TEXTILE LAYERING STUDIO
   ========================================================================== */
.hl-layering-section {
  background: var(--hl-sand-light);
  border-top: 1px solid var(--hl-border);
}

.hl-layering-grid {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 36px;
  align-items: start;
}

.hl-layering-stage {
  position: sticky;
  top: 100px;
  background: var(--hl-card-bg);
  border-radius: var(--hl-radius-lg);
  overflow: hidden;
  border: 1px solid var(--hl-border);
  box-shadow: var(--hl-shadow-md);
}

.hl-stage-visual {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--hl-sand-card);
}

.hl-stage-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: all 0.4s ease;
}

.hl-stage-tag {
  position: absolute;
  top: 14px;
  left: 14px;
  background: var(--hl-card-bg);
  backdrop-filter: blur(4px);
  padding: 6px 12px;
  border-radius: var(--hl-radius-pill);
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--hl-text-main);
}

.hl-stage-swatch-bar {
  padding: 16px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  border-top: 1px solid var(--hl-border);
  background: var(--hl-card-bg);
}

.hl-swatch-badge {
  display: flex;
  align-items: center;
  gap: 8px;
}

.hl-swatch-circle {
  width: 18px;
  height: 18px;
  border-radius: var(--hl-radius-pill);
  border: 1px solid rgba(0, 0, 0, 0.15);
  flex-shrink: 0;
}

.hl-swatch-badge small {
  display: block;
  font-size: 10px;
  color: var(--hl-text-muted);
  text-transform: uppercase;
}

.hl-swatch-badge p {
  margin: 0;
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Layering Controls */
.hl-layering-controls {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.hl-step-box {
  background: var(--hl-card-bg);
  padding: 20px;
  border-radius: var(--hl-radius-md);
  border: 1px solid var(--hl-border);
}

.hl-step-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

.hl-step-num {
  width: 24px;
  height: 24px;
  border-radius: var(--hl-radius-pill);
  background: var(--hl-terracotta);
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hl-step-header h4 {
  margin: 0;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.06em;
  flex: 1;
}

.hl-step-price {
  font-size: 14px;
  font-weight: 700;
  color: var(--hl-terracotta);
}

.hl-step-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 10px;
}

.hl-step-btn {
  background: var(--hl-sand-light);
  border: 1px solid var(--hl-border);
  padding: 10px 12px;
  border-radius: var(--hl-radius-sm);
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.15s ease;
  text-align: left;
}

.hl-step-btn:hover {
  border-color: var(--hl-terracotta);
}

.hl-step-btn.active {
  background: var(--hl-terracotta-light);
  border-color: var(--hl-terracotta);
  box-shadow: 0 0 0 1px var(--hl-terracotta);
}

.hl-opt-dot {
  width: 14px;
  height: 14px;
  border-radius: var(--hl-radius-pill);
  border: 1px solid rgba(0, 0, 0, 0.2);
  flex-shrink: 0;
}

.hl-opt-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--hl-text-main);
  line-height: 1.3;
}

/* Studio Summary Card */
.hl-studio-summary-card {
  background: var(--hl-charcoal);
  color: #ffffff;
  padding: 24px;
  border-radius: var(--hl-radius-lg);
  box-shadow: var(--hl-shadow-lg);
}

.hl-sum-row {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: #cfcac3;
  margin-bottom: 8px;
}

.hl-sum-row.highlight {
  color: #e5bfa5;
  font-weight: 600;
}

.hl-sum-total {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 16px;
  padding-top: 14px;
  margin-top: 10px;
  border-top: 1px solid rgba(255, 255, 255, 0.18);
  margin-bottom: 20px;
}

.hl-sum-total strong {
  font-size: 26px;
  font-family: var(--hl-font-serif);
  color: #ffffff;
}

.hl-btn-terracotta-full {
  width: 100%;
  padding: 15px 24px;
  background: var(--hl-terracotta);
  color: #ffffff;
  border: none;
  border-radius: var(--hl-radius-pill);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 14px rgba(181, 126, 86, 0.35);
}

.hl-btn-terracotta-full:hover {
  background: var(--hl-terracotta-hover);
  transform: translateY(-1px);
}

@media (max-width: 980px) {
  .hl-layering-grid {
    grid-template-columns: 1fr;
  }
  .hl-layering-stage {
    position: static;
  }
}

/* ==========================================================================
   PROMO BANNER SECTION (Seasonal Event)
   ========================================================================== */
.hl-promo-section {
  padding: 40px 0 80px;
}

.hl-promo-card {
  background: var(--hl-charcoal);
  border-radius: var(--hl-radius-lg);
  overflow: hidden;
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  box-shadow: var(--hl-shadow-lg);
}

.hl-promo-copy {
  padding: 48px;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.hl-promo-eyebrow {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: #e5bfa5;
  text-transform: uppercase;
  margin-bottom: 10px;
}

.hl-promo-heading {
  font-family: var(--hl-font-serif);
  font-size: clamp(28px, 3.2vw, 40px);
  margin: 0 0 10px;
  color: #ffffff;
}

.hl-promo-offer strong {
  display: inline-block;
  font-size: 15px;
  letter-spacing: 0.06em;
  color: #e5bfa5;
  margin-bottom: 14px;
}

.hl-promo-desc {
  font-size: 15px;
  color: #cfcac3;
  line-height: 1.55;
  margin-bottom: 24px;
}

.hl-promo-meta {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 28px;
}

.hl-timer-chip {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #f7efe8;
  background: rgba(255, 255, 255, 0.1);
  padding: 6px 14px;
  border-radius: var(--hl-radius-pill);
}

.hl-deal-price {
  font-size: 24px;
  color: #e5bfa5;
  font-weight: 700;
  margin-left: 8px;
}

.hl-btn-white-pill {
  align-self: flex-start;
  padding: 14px 28px;
  background: var(--hl-card-bg);
  color: var(--hl-charcoal);
  border: none;
  border-radius: var(--hl-radius-pill);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  cursor: pointer;
  transition: all 0.2s ease;
}

.hl-btn-white-pill:hover {
  background: #f4eee6;
  transform: translateY(-1px);
}

.hl-promo-visual {
  background: #1c201e;
  overflow: hidden;
}

.hl-promo-visual img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (max-width: 860px) {
  .hl-promo-card {
    grid-template-columns: 1fr;
  }
  .hl-promo-copy {
    padding: 32px 24px;
  }
  .hl-promo-visual {
    aspect-ratio: 16 / 10;
  }
}

/* ==========================================================================
   PROVENANCE SECTION (Honest Craftsmanship)
   ========================================================================== */
.hl-provenance-section {
  background: var(--hl-card-bg);
  border-top: 1px solid var(--hl-border);
}

.hl-prov-tabs {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 40px;
  flex-wrap: wrap;
}

.hl-prov-tab {
  padding: 10px 22px;
  border-radius: var(--hl-radius-pill);
  border: 1px solid var(--hl-border);
  background: var(--hl-sand-light);
  color: var(--hl-text-main);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.hl-prov-tab.active {
  background: var(--hl-terracotta);
  color: #ffffff;
  border-color: var(--hl-terracotta);
}

.hl-prov-showcase {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
  background: var(--hl-sand-light);
  padding: 36px;
  border-radius: var(--hl-radius-lg);
  border: 1px solid var(--hl-border);
}

.hl-prov-image {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: var(--hl-radius-md);
  overflow: hidden;
  box-shadow: var(--hl-shadow-md);
}

.hl-prov-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hl-prov-badge {
  position: absolute;
  bottom: 14px;
  left: 14px;
  background: var(--hl-card-bg);
  backdrop-filter: blur(6px);
  padding: 6px 14px;
  border-radius: var(--hl-radius-pill);
  font-size: 12px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--hl-text-main);
}

.hl-prov-content {
  display: flex;
  flex-direction: column;
}

.hl-prov-origin {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--hl-terracotta);
  margin-bottom: 6px;
}

.hl-prov-content h3 {
  font-family: var(--hl-font-serif);
  font-size: clamp(24px, 2.5vw, 32px);
  margin: 0 0 14px;
}

.hl-prov-content p {
  font-size: 15px;
  color: var(--hl-text-muted);
  line-height: 1.6;
  margin-bottom: 24px;
}

.hl-prov-highlights {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 28px;
}

.hl-highlight-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 14px;
  color: var(--hl-text-main);
}

.hl-btn-outline {
  align-self: flex-start;
  padding: 12px 24px;
  background: transparent;
  border: 1.5px solid var(--hl-terracotta);
  color: var(--hl-terracotta);
  border-radius: var(--hl-radius-pill);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  cursor: pointer;
  transition: all 0.2s ease;
}

.hl-btn-outline:hover {
  background: var(--hl-terracotta);
  color: #ffffff;
}

@media (max-width: 860px) {
  .hl-prov-showcase {
    grid-template-columns: 1fr;
    padding: 24px;
  }
}

/* ==========================================================================
   CUSTOMER REVIEWS SECTION
   ========================================================================== */
.hl-reviews-section {
  background: var(--hl-sand-card);
}

.hl-reviews-score {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 14px;
  font-size: 14px;
}

.hl-reviews-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.hl-review-card {
  background: var(--hl-card-bg);
  padding: 28px;
  border-radius: var(--hl-radius-lg);
  border: 1px solid var(--hl-border);
  box-shadow: var(--hl-shadow-sm);
  display: flex;
  flex-direction: column;
}

.hl-review-quote {
  font-size: 15px;
  line-height: 1.6;
  color: var(--hl-text-main);
  font-style: italic;
  margin: 14px 0 20px;
  flex: 1;
}

.hl-review-footer {
  display: flex;
  flex-direction: column;
  gap: 4px;
  border-top: 1px solid var(--hl-border-light);
  padding-top: 14px;
}

.hl-rev-loc {
  font-size: 12px;
  color: var(--hl-text-muted);
  display: block;
}

.hl-rev-prod {
  font-size: 11px;
  color: var(--hl-terracotta);
  font-weight: 600;
}

@media (max-width: 980px) {
  .hl-reviews-grid {
    grid-template-columns: 1fr;
  }
}

/* ==========================================================================
   DESIGN JOURNAL SECTION
   ========================================================================== */
.hl-journal-section {
  background: var(--hl-card-bg);
  border-top: 1px solid var(--hl-border);
}

.hl-journal-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
}

.hl-journal-card {
  background: var(--hl-sand-light);
  border-radius: var(--hl-radius-lg);
  overflow: hidden;
  border: 1px solid var(--hl-border);
  display: flex;
  flex-direction: column;
}

.hl-journal-img {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.hl-journal-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.hl-journal-card:hover .hl-journal-img img {
  transform: scale(1.04);
}

.hl-journal-tag {
  position: absolute;
  top: 14px;
  left: 14px;
  background: rgba(35, 40, 38, 0.85);
  backdrop-filter: blur(4px);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  padding: 4px 10px;
  border-radius: var(--hl-radius-pill);
}

.hl-journal-body {
  padding: 28px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.hl-journal-body h3 {
  font-family: var(--hl-font-serif);
  font-size: 20px;
  font-weight: 700;
  margin: 0 0 10px;
}

.hl-journal-body p {
  font-size: 14px;
  color: var(--hl-text-muted);
  line-height: 1.55;
  margin: 0 0 20px;
  flex: 1;
}

.hl-btn-dark-pill {
  align-self: flex-start;
  padding: 10px 22px;
  background: var(--hl-charcoal);
  color: #ffffff;
  border: none;
  border-radius: var(--hl-radius-pill);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  cursor: pointer;
  transition: all 0.2s ease;
}

.hl-btn-dark-pill:hover {
  background: var(--hl-terracotta);
}

@media (max-width: 768px) {
  .hl-journal-grid {
    grid-template-columns: 1fr;
  }
}

/* ==========================================================================
   FOOTER
   ========================================================================== */
.hl-footer {
  background: var(--hl-sand-footer);
  border-top: 1px solid var(--hl-border);
  padding: 72px 0 0;
}

.hl-footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
  gap: 40px;
  padding-bottom: 56px;
}

.hl-footer-brand-col .hl-brand {
  margin-bottom: 14px;
}

.hl-footer-mission {
  font-size: 14px;
  color: var(--hl-text-muted);
  line-height: 1.6;
  margin-bottom: 24px;
  max-width: 320px;
}

.hl-newsletter-wrap h4 {
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin: 0 0 4px;
}

.hl-newsletter-wrap p {
  font-size: 13px;
  color: var(--hl-text-muted);
  margin: 0 0 12px;
}

.hl-news-form {
  display: flex;
  gap: 8px;
  max-width: 340px;
}

.hl-news-input {
  flex: 1;
  padding: 11px 14px;
  border-radius: var(--hl-radius-pill);
  border: 1px solid var(--hl-border);
  background: var(--hl-card-bg);
  font-size: 13px;
  outline: none;
}

.hl-news-input:focus {
  border-color: var(--hl-terracotta);
}

.hl-btn-terracotta-submit {
  padding: 11px 20px;
  background: var(--hl-terracotta);
  color: #ffffff;
  border: none;
  border-radius: var(--hl-radius-pill);
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  letter-spacing: 0.06em;
}

.hl-newsletter-success {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--hl-text-main);
  background: rgba(255, 255, 255, 0.7);
  padding: 10px 14px;
  border-radius: var(--hl-radius-md);
}

.hl-footer-col h4 {
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin: 0 0 18px;
  font-weight: 700;
}

.hl-footer-col ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.hl-footer-col ul a {
  text-decoration: none;
  color: var(--hl-text-muted);
  font-size: 14px;
  transition: color 0.15s ease;
}

.hl-footer-col ul a:hover {
  color: var(--hl-terracotta);
}

.hl-link-btn {
  background: transparent;
  border: none;
  padding: 0;
  font-size: 14px;
  color: var(--hl-text-muted);
  cursor: pointer;
  text-align: left;
}

.hl-link-btn:hover {
  color: var(--hl-terracotta);
}

.hl-footer-perks {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.hl-fperk {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: var(--hl-text-main);
}

.hl-fperk svg {
  color: var(--hl-terracotta);
  flex-shrink: 0;
}

.hl-bottom-bar {
  border-top: 1px solid var(--hl-border);
  padding: 24px 0;
  font-size: 12px;
  color: var(--hl-text-muted);
}

.hl-bottom-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.hl-bottom-links {
  display: flex;
  align-items: center;
  gap: 10px;
}

.hl-bottom-links a {
  color: var(--hl-text-muted);
  text-decoration: none;
}

.hl-bottom-links a:hover {
  color: var(--hl-text-main);
}

@media (max-width: 980px) {
  .hl-footer-grid {
    grid-template-columns: 1fr 1fr;
    gap: 32px;
  }
}

@media (max-width: 580px) {
  .hl-footer-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }
  .hl-bottom-inner {
    flex-direction: column;
    align-items: flex-start;
  }
}

/* ==========================================================================
   CART & WISHLIST SLIDE-OVER DRAWERS
   ========================================================================== */
.hl-cart-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(420px, 92vw);
  background: var(--hl-card-bg);
  z-index: 2005;
  box-shadow: var(--hl-shadow-lg);
  transform: translateX(100%);
  transition: transform 0.32s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  flex-direction: column;
}

.hl-cart-drawer.open {
  transform: translateX(0);
}

.hl-cart-head {
  padding: 20px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--hl-border);
}

.hl-cart-head-title {
  display: flex;
  align-items: center;
  gap: 10px;
}

.hl-cart-head-title h3 {
  margin: 0;
  font-family: var(--hl-font-serif);
  font-size: 18px;
}

/* Free Shipping Meter */
.hl-free-ship-meter {
  padding: 12px 24px;
  background: var(--hl-terracotta-light);
  border-bottom: 1px solid var(--hl-border);
}

.hl-meter-label {
  font-size: 12px;
  margin-bottom: 6px;
  color: var(--hl-text-main);
}

.hl-ship-unlocked {
  color: #276749;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 4px;
}

.hl-meter-track {
  height: 6px;
  background: rgba(0, 0, 0, 0.08);
  border-radius: var(--hl-radius-pill);
  overflow: hidden;
}

.hl-meter-bar {
  height: 100%;
  background: var(--hl-terracotta);
  border-radius: var(--hl-radius-pill);
  transition: width 0.3s ease;
}

.hl-cart-items {
  flex: 1;
  overflow-y: auto;
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.hl-empty-cart {
  padding: 60px 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.hl-empty-cart h4 {
  font-size: 16px;
  margin: 16px 0 6px;
}

.hl-empty-cart p {
  font-size: 13px;
  margin: 0;
}

.hl-cart-item {
  display: flex;
  gap: 14px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--hl-border-light);
}

.hl-cart-item-img {
  width: 72px;
  height: 72px;
  object-fit: cover;
  border-radius: var(--hl-radius-md);
  border: 1px solid var(--hl-border);
}

.hl-cart-item-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.hl-cart-item-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}

.hl-cart-item-top h4 {
  font-size: 14px;
  font-weight: 600;
  margin: 0;
  line-height: 1.3;
}

.hl-cart-remove-btn {
  background: transparent;
  border: none;
  color: var(--hl-text-muted);
  cursor: pointer;
  padding: 2px;
}

.hl-cart-remove-btn:hover {
  color: #dc2626;
}

.hl-cart-item-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 8px;
}

.hl-qty-stepper {
  display: flex;
  align-items: center;
  border: 1px solid var(--hl-border);
  border-radius: var(--hl-radius-pill);
  padding: 2px 6px;
  gap: 8px;
  background: var(--hl-sand-light);
}

.hl-qty-stepper button {
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--hl-text-main);
}

.hl-qty-stepper span {
  font-size: 13px;
  font-weight: 600;
  min-width: 14px;
  text-align: center;
}

.hl-cart-item-price {
  font-size: 14px;
  font-weight: 700;
  color: var(--hl-text-main);
}

/* Upsell Companion */
.hl-cart-upsell {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--hl-sand-card);
  padding: 12px;
  border-radius: var(--hl-radius-md);
  border: 1px dashed var(--hl-border);
}

.hl-upsell-thumb img {
  width: 44px;
  height: 44px;
  object-fit: cover;
  border-radius: var(--hl-radius-sm);
}

.hl-upsell-info {
  flex: 1;
}

.hl-upsell-info small {
  display: block;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--hl-terracotta);
}

.hl-upsell-info h5 {
  margin: 2px 0;
  font-size: 12px;
  font-weight: 600;
}

.hl-upsell-info span {
  font-size: 12px;
  font-weight: 700;
}

.hl-btn-upsell-add {
  padding: 6px 12px;
  background: var(--hl-terracotta);
  color: #ffffff;
  border: none;
  border-radius: var(--hl-radius-pill);
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}

.hl-btn-wish-move {
  background: var(--hl-terracotta-light);
  border: 1px solid var(--hl-terracotta);
  color: var(--hl-terracotta);
  padding: 6px 12px;
  border-radius: var(--hl-radius-pill);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.hl-cart-foot {
  padding: 20px 24px;
  border-top: 1px solid var(--hl-border);
  background: var(--hl-sand-light);
}

.hl-promo-input-row {
  display: flex;
  gap: 8px;
  margin-bottom: 14px;
}

.hl-promo-code-input {
  flex: 1;
  padding: 9px 12px;
  border: 1px solid var(--hl-border);
  border-radius: var(--hl-radius-md);
  font-size: 12px;
  outline: none;
  background: var(--hl-card-bg);
}

.hl-btn-apply-promo {
  padding: 9px 14px;
  background: var(--hl-charcoal);
  color: #ffffff;
  border: none;
  border-radius: var(--hl-radius-md);
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}

.hl-cart-summary {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 16px;
}

.hl-cart-sum-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--hl-text-muted);
}

.hl-cart-sum-row.highlight {
  color: var(--hl-terracotta);
  font-weight: 600;
}

.hl-cart-sum-total {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 15px;
  font-weight: 700;
  padding-top: 8px;
  border-top: 1px solid var(--hl-border);
  color: var(--hl-text-main);
}

.hl-cart-sum-total strong {
  font-size: 20px;
}

.hl-checkout-btn {
  font-size: 14px;
}

.hl-cart-guarantees {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 11px;
  color: var(--hl-text-muted);
  margin-top: 12px;
}

/* ==========================================================================
   QUICK VIEW MODAL
   ========================================================================== */
.hl-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(35, 40, 38, 0.65);
  backdrop-filter: blur(6px);
  z-index: 3000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.hl-modal-container {
  background: var(--hl-card-bg);
  border-radius: var(--hl-radius-lg);
  max-width: 860px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  box-shadow: var(--hl-shadow-lg);
  border: 1px solid var(--hl-border);
}

.hl-modal-close {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 36px;
  height: 36px;
  border-radius: var(--hl-radius-pill);
  background: var(--hl-sand-card);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
}

.hl-modal-grid {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 32px;
  padding: 32px;
}

.hl-modal-gallery {
  position: relative;
  aspect-ratio: 1 / 1;
  background: var(--hl-sand-card);
  border-radius: var(--hl-radius-md);
  overflow: hidden;
}

.hl-modal-main-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hl-modal-badge {
  position: absolute;
  top: 14px;
  left: 14px;
  background: var(--hl-charcoal);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: var(--hl-radius-sm);
}

.hl-modal-details {
  display: flex;
  flex-direction: column;
}

.hl-modal-cat {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--hl-terracotta);
  margin-bottom: 6px;
}

.hl-modal-details h2 {
  font-family: var(--hl-font-serif);
  font-size: 24px;
  margin: 0 0 10px;
}

.hl-modal-rating {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--hl-text-muted);
  margin-bottom: 12px;
}

.hl-modal-pricing {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.hl-modal-price {
  font-size: 22px;
  font-weight: 700;
  color: var(--hl-text-main);
}

.hl-modal-orig {
  font-size: 15px;
  text-decoration: line-through;
  color: var(--hl-text-muted);
}

.hl-modal-desc {
  font-size: 14px;
  color: var(--hl-text-muted);
  line-height: 1.6;
  margin-bottom: 20px;
}

.hl-modal-swatches {
  margin-bottom: 20px;
}

.hl-swatch-header {
  font-size: 13px;
  margin-bottom: 8px;
  display: flex;
  gap: 6px;
}

.hl-swatch-buttons {
  display: flex;
  gap: 10px;
}

.hl-swatch-btn {
  width: 28px;
  height: 28px;
  border-radius: var(--hl-radius-pill);
  border: 2px solid transparent;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.15);
  cursor: pointer;
  transition: all 0.15s ease;
}

.hl-swatch-btn.active {
  box-shadow: 0 0 0 2px var(--hl-terracotta);
  transform: scale(1.15);
}

.hl-modal-specs {
  background: var(--hl-sand-light);
  border-radius: var(--hl-radius-md);
  padding: 14px;
  border: 1px solid var(--hl-border);
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 24px;
}

.hl-spec-row {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  gap: 12px;
}

.hl-spec-row span:first-child {
  color: var(--hl-text-muted);
}

.hl-modal-action-row {
  display: flex;
  gap: 12px;
  align-items: center;
}

.hl-qty-large {
  padding: 8px 12px;
}

.hl-qty-large span {
  font-size: 15px;
  min-width: 20px;
}

@media (max-width: 768px) {
  .hl-modal-grid {
    grid-template-columns: 1fr;
    padding: 20px;
    gap: 20px;
  }
}

/* ==========================================================================
   STICKY MOBILE BOTTOM BAR
   ========================================================================== */
.hl-mobile-bottom-bar {
  display: none;
}

@media (max-width: 768px) {
  .hl-mobile-bottom-bar {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: var(--hl-card-bg);
    backdrop-filter: blur(10px);
    border-top: 1px solid var(--hl-border);
    display: grid;
    grid-template-columns: 1fr 1fr 1.2fr;
    padding: 10px 14px;
    gap: 8px;
    z-index: 1500;
    box-shadow: 0 -4px 16px rgba(0, 0, 0, 0.08);
  }

  .hl-mob-bar-btn {
    background: var(--hl-sand-light);
    border: 1px solid var(--hl-border);
    border-radius: var(--hl-radius-pill);
    padding: 8px 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    font-size: 12px;
    font-weight: 600;
    color: var(--hl-text-main);
    cursor: pointer;
  }

  .hl-mob-bar-cart-btn {
    background: var(--hl-terracotta);
    border: none;
    border-radius: var(--hl-radius-pill);
    padding: 8px 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    font-size: 12px;
    font-weight: 700;
    color: #ffffff;
    cursor: pointer;
  }
}
`;
