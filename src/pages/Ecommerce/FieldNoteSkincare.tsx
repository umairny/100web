import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Droplet,
  Eye,
  Feather,
  Flower2,
  Heart,
  HelpCircle,
  Home,
  Leaf,
  Layers,
  Menu,
  Minus,
  Package,
  Plus,
  RefreshCw,
  Search,
  Shield,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sliders,
  Sparkles,
  Star,
  Sun,
  Moon,
  Tag,
  Trash2,
  Truck,
  User,
  X,
  Zap,
} from "lucide-react";

// Photo Assets
import heroBotanicalImg from "../../assets/optimized/ecommerce/fieldnote/hero-botanical.webp";
import heroSlide1Img from "../../assets/optimized/ecommerce/fieldnote/hero-slide-1.webp";
import heroSlide2Img from "../../assets/optimized/ecommerce/fieldnote/hero-slide-2.webp";
import heroSlide3Img from "../../assets/optimized/ecommerce/fieldnote/hero-slide-3.webp";
import heroSlide4Img from "../../assets/optimized/ecommerce/fieldnote/hero-slide-4.webp";

import collMorningImg from "../../assets/optimized/ecommerce/fieldnote/coll-morning.webp";
import collEveningImg from "../../assets/optimized/ecommerce/fieldnote/coll-evening.webp";
import collTreatmentsImg from "../../assets/optimized/ecommerce/fieldnote/coll-treatments.webp";

import starterKitImg from "../../assets/optimized/ecommerce/fieldnote/starter-kit.webp";

import prodCleanserImg from "../../assets/optimized/ecommerce/fieldnote/prod-cleanser.webp";
import prodTonerImg from "../../assets/optimized/ecommerce/fieldnote/prod-toner.webp";
import prodSerumImg from "../../assets/optimized/ecommerce/fieldnote/prod-serum.webp";
import prodCreamImg from "../../assets/optimized/ecommerce/fieldnote/prod-cream.webp";

import guideRitualImg from "../../assets/optimized/ecommerce/fieldnote/guide-ritual.webp";
import guideSkinImg from "../../assets/optimized/ecommerce/fieldnote/guide-skin.webp";

// Botanical Leaf Sprout Icon SVG
function FieldNoteLogo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className="fn-logo-svg">
      <path
        d="M16 28V14M16 14C16 9 20 4 27 4C27 11 22 15 16 14ZM16 18C16 14 12 10 5 10C5 17 10 20 16 18Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Hero Carousel Dataset (4 Rich Slides)
const heroSlides = [
  {
    id: 1,
    img: heroSlide1Img,
    badge: "Cold-Pressed Holistic Botanical Formulations",
    title: (
      <>
        FIELDNOTE: BOTANICAL <br />
        DAILY SKINCARE FOR <br />
        YOUR BEST GLOW.
      </>
    ),
    sub: "Thoughtfully crafted rituals using wildcrafted Kakadu Plum, Damask rose hydrosol, and sugarcane squalane. Pure, effective, and biocompatible for radiant skin.",
    primaryCta: "SHOP THE COLLECTION",
    primaryHref: "#featured",
    secondaryCta: "FIND YOUR REGIMEN ➔",
    isQuizCta: true,
    stat1: { val: "98.4%", label: "Bio-Active Botanical" },
    stat2: { val: "100%", label: "Vegan & Cruelty-Free" },
    stat3: { val: "Zero", label: "Synthetic Fragrance" },
  },
  {
    id: 2,
    img: heroSlide2Img,
    badge: "Wildcrafted Australian Kakadu Plum Extract",
    title: (
      <>
        VITAMIN C RADIANCE & <br />
        CELLULAR BARRIER <br />
        ANTIOXIDANT DEFENSE.
      </>
    ),
    sub: "Supercritical CO2 extracted botanical drops providing 55x higher Vitamin C concentration than citrus fruits to instantly revive dullness and fade dark spots.",
    primaryCta: "EXPLORE GLOW SERUM",
    primaryHref: "#featured",
    secondaryCta: "BOTANICAL INGREDIENTS ➔",
    secondaryHref: "#ingredients",
    stat1: { val: "55x", label: "Potent Vitamin C" },
    stat2: { val: "15%", label: "Active Complex" },
    stat3: { val: "14 Days", label: "Visible Radiance" },
  },
  {
    id: 3,
    img: heroSlide3Img,
    badge: "Bulgarian Damask Rose & White Willow Bark",
    title: (
      <>
        DEEP HYDRATION MIST & <br />
        BALANCED CELLULAR <br />
        HYDROSOL REFRESH.
      </>
    ),
    sub: "Pure steam-distilled floral waters rich in anti-inflammatory polyphenols. Restores optimal pH 5.5 balance and primes skin for maximum nutrient absorption.",
    primaryCta: "SHOP HYDRATING MISTS",
    primaryHref: "#collections",
    secondaryCta: "CUSTOM ROUTINE BUILDER ➔",
    secondaryHref: "#routine-studio",
    stat1: { val: "pH 5.5", label: "Acid Mantle Safe" },
    stat2: { val: "100%", label: "Alcohol Free" },
    stat3: { val: "4 fl oz", label: "Ultra-Fine Mist" },
  },
  {
    id: 4,
    img: heroSlide4Img,
    badge: "Sustainably Harvested • Violet UV Glass",
    title: (
      <>
        THE DAILY ESSENTIALS <br />
        MINI KIT DISCOVERY <br />
        TRAVEL EXPERIENCE.
      </>
    ),
    sub: "Our signature 4-step ritual in travel-ready violet glass bottles. Receive 20% off your initial trial kit with complimentary carbon-neutral freight.",
    primaryCta: "CLAIM 20% STARTER OFFER",
    primaryHref: "#promo",
    secondaryCta: "READ SKINCARE GUIDES ➔",
    secondaryHref: "#journal",
    stat1: { val: "4-Piece", label: "Complete Regimen" },
    stat2: { val: "20% Off", label: "Limited Trial" },
    stat3: { val: "30 Days", label: "Supply Guarantee" },
  },
];

// 3 Clear Collections Dataset
const clearCollections = [
  {
    id: "morning",
    title: "THE MORNING RITUAL",
    subtitle: "Awaken cellular hydration & protect against daily oxidative stress",
    btnText: "EXPLORE MORNING RITUAL",
    img: collMorningImg,
    count: "Cleansers, Rose Toners & Vitamin C",
    tagline: "Awaken • Hydrate • Shield",
  },
  {
    id: "evening",
    title: "THE EVENING RITUAL",
    subtitle: "Cellular renewal, barrier restoration & deeply nourishing botanical lipids",
    btnText: "EXPLORE EVENING RITUAL",
    img: collEveningImg,
    count: "Bakuchiol, Retinol Alternative & Night Oils",
    tagline: "Restore • Repair • Smooth",
  },
  {
    id: "treatments",
    title: "TARGETED TREATMENTS",
    subtitle: "Intensive bio-active formulas for hyperpigmentation, texture & calm",
    btnText: "EXPLORE TREATMENTS",
    img: collTreatmentsImg,
    count: "Clay Masks, Exfoliating Peels & Eye Balms",
    tagline: "Refine • Clarify • Soothe",
  },
];

export interface SkincareProduct {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  origPrice: number;
  rating: number;
  reviews: number;
  img: string;
  category: "Cleansers" | "Toners & Mists" | "Serums & Elixirs" | "Moisturizers" | "Sets & Kits";
  tag: string;
  heroBotanical: string;
  volume: string;
  benefits: string[];
}

// Featured Products Dataset
const featuredProducts: SkincareProduct[] = [
  {
    id: "cleanser",
    title: "Botanical Gel Cleanser",
    subtitle: "Antioxidant-rich gentle foaming wash with cold-pressed green tea extract and chamomile.",
    price: 48.0,
    origPrice: 58.0,
    rating: 4.9,
    reviews: 184,
    img: prodCleanserImg,
    category: "Cleansers",
    tag: "Clean & Gentle",
    heroBotanical: "Japanese Green Tea & German Chamomile",
    volume: "150 ml / 5.1 fl. oz.",
    benefits: [
      "Non-stripping pH 5.5 balanced formulation",
      "Dissolves daily pollution and light makeup seamlessly",
      "Soothes reactive redness with bioflavonoids",
      "100% recyclable frosted amber glass pump bottle",
    ],
  },
  {
    id: "toner",
    title: "Hydrating Rose Mist",
    subtitle: "Infused with organic Damask rose hydrosol, aloe vera, and soothing white willow bark.",
    price: 48.0,
    origPrice: 56.0,
    rating: 4.8,
    reviews: 215,
    img: prodTonerImg,
    category: "Toners & Mists",
    tag: "Alcohol-Free",
    heroBotanical: "Bulgarian Damask Rose & White Willow",
    volume: "120 ml / 4.0 fl. oz.",
    benefits: [
      "Instantly quenches surface dehydration",
      "Preps the skin barrier for maximum serum penetration",
      "Natural astringent tannins refine pore appearance",
      "Ultra-fine micro-mist nozzle for refreshing throughout the day",
    ],
  },
  {
    id: "serum",
    title: "Vitamin C Glow Serum",
    subtitle: "Potent 15% wildcrafted Kakadu Plum, Hyaluronic Acid, and Ferulic brightening complex.",
    price: 48.0,
    origPrice: 64.0,
    rating: 4.9,
    reviews: 342,
    img: prodSerumImg,
    category: "Serums & Elixirs",
    tag: "Radiance Boost",
    heroBotanical: "Wildcrafted Australian Kakadu Plum",
    volume: "30 ml / 1.0 fl. oz.",
    benefits: [
      "55x higher concentration of bioavailable Vitamin C than citrus",
      "Fades the look of post-acne dark marks and sunspots",
      "Multi-molecular weight hyaluronic acid cushions epidermis",
      "Stabilized with vitamin E and ferulic acid to prevent oxidation",
    ],
  },
  {
    id: "cream",
    title: "Nourishing Night Cream",
    subtitle: "Replenishing lipid barrier treatment with sugarcane squalane, ceramides, and shea butter.",
    price: 48.0,
    origPrice: 62.0,
    rating: 4.8,
    reviews: 198,
    img: prodCreamImg,
    category: "Moisturizers",
    tag: "Deep Barrier Repair",
    heroBotanical: "Brazilian Sugarcane Squalane & Plant Ceramides",
    volume: "50 ml / 1.7 fl. oz.",
    benefits: [
      "Locks in overnight hydration with biomimetic plant squalane",
      "Supports lipid barrier recovery and reduces transepidermal water loss",
      "Non-comedogenic velvety whipped cream texture",
      "Wakes up skin plump, rested, and visibly radiant",
    ],
  },
  {
    id: "starter-kit",
    title: "The Daily Essentials Mini Kit",
    subtitle: "The complete 4-piece travel ritual: Cleanser, Rose Mist, Vitamin C Serum & Night Cream.",
    price: 68.0,
    origPrice: 85.0,
    rating: 5.0,
    reviews: 112,
    img: starterKitImg,
    category: "Sets & Kits",
    tag: "Travel Essentials",
    heroBotanical: "Complete 4-Step Botanical Discovery",
    volume: "4 x 20 ml Deluxe Miniatures",
    benefits: [
      "TSA-approved luxury amber miniature bottles",
      "Provides 30-day comprehensive glow regimen",
      "Includes organic unbleached linen cosmetic pouch",
      "Ideal gift for holistic clean beauty devotees",
    ],
  },
];

// Botanical Ingredients Glossary Dataset
const botanicalIngredients = [
  {
    id: "kakadu",
    name: "Kakadu Plum",
    scientific: "Terminalia ferdinandiana",
    origin: "Wildcrafted Australian Outback",
    benefit: "World's richest natural source of Vitamin C — 55x more concentrated than Florida oranges for collagen support and radiance.",
    usedIn: "Vitamin C Glow Serum",
  },
  {
    id: "bakuchiol",
    name: "Plant Bakuchiol",
    scientific: "Psoralea corylifolia",
    origin: "Ayurvedic Indian Babchi Seeds",
    benefit: "Clinically validated retinol alternative that visibly firms and smooths fine lines without redness, peeling, or photosensitivity.",
    usedIn: "Evening Renewal Elixir",
  },
  {
    id: "rose",
    name: "Organic Damask Rose",
    scientific: "Rosa damascena",
    origin: "Valley of Roses, Bulgaria",
    benefit: "Pure steam-distilled flower water enriched with antioxidant flavonoids that tone pores, balance sebum, and calm irritation.",
    usedIn: "Hydrating Rose Mist",
  },
  {
    id: "squalane",
    name: "Sugarcane Squalane",
    scientific: "Hydrogenated Ethylhexyl Olivate",
    origin: "Renewable Brazilian Sugarcane",
    benefit: "Biocompatible featherlight lipid that mimics your skin's natural protective sebum to prevent moisture loss without clogging pores.",
    usedIn: "Nourishing Night Cream",
  },
];

export function FieldNoteSkincare() {
  // Shopping Cart & Wishlist State
  const [cart, setCart] = useState<{ [id: string]: number }>({
    cleanser: 1,
    serum: 1,
  });
  const [wishlist, setWishlist] = useState<{ [id: string]: boolean }>({
    serum: true,
  });

  // UI state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<SkincareProduct | null>(null);
  const [isQuizModalOpen, setIsQuizModalOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeGuideArticle, setActiveGuideArticle] = useState<"ritual" | "skin" | null>(null);
  const [selectedIngredient, setSelectedIngredient] = useState<typeof botanicalIngredients[0] | null>(null);

  // Hero Carousel State
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);

  // Auto advance carousel every 5.5s unless paused
  useEffect(() => {
    if (isCarouselPaused) return;
    const interval = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isCarouselPaused]);

  const nextHeroSlide = () => {
    setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevHeroSlide = () => {
    setCurrentHeroSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  // Quiz diagnostic state
  const [quizSkinType, setQuizSkinType] = useState("Dry to Dehydrated");
  const [quizPrimaryGoal, setQuizPrimaryGoal] = useState("Radiance & Brightening");

  // Interactive Routine Builder State
  const [step1Choice, setStep1Choice] = useState<{ name: string; price: number; img: string }>({
    name: "Botanical Gel Cleanser",
    price: 48,
    img: prodCleanserImg,
  });
  const [step2Choice, setStep2Choice] = useState<{ name: string; price: number; img: string }>({
    name: "Hydrating Rose Mist",
    price: 48,
    img: prodTonerImg,
  });
  const [step3Choice, setStep3Choice] = useState<{ name: string; price: number; img: string }>({
    name: "Vitamin C Glow Serum",
    price: 48,
    img: prodSerumImg,
  });
  const [step4Choice, setStep4Choice] = useState<{ name: string; price: number; img: string }>({
    name: "Nourishing Night Cream",
    price: 48,
    img: prodCreamImg,
  });

  // Filtered Products for Featured Catalog
  const filteredProducts = useMemo(() => {
    if (selectedCategory === "All") return featuredProducts.filter((p) => p.id !== "starter-kit");
    return featuredProducts.filter(
      (p) => p.category.toLowerCase().includes(selectedCategory.toLowerCase()) && p.id !== "starter-kit"
    );
  }, [selectedCategory]);

  // Live Search Results
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return featuredProducts;
    return featuredProducts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.heroBotanical.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Calculations
  const totalCartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const totalWishlistCount = Object.values(wishlist).filter(Boolean).length;

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const handleAddToCart = (productId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCart((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
    const p = featuredProducts.find((item) => item.id === productId);
    showToast(`Added ${p ? p.title : "botanical item"} to bag!`);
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
    showToast("Item removed from your bag");
  };

  const handleToggleWishlist = (productId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setWishlist((prev) => {
      const state = !prev[productId];
      showToast(state ? "Added to your botanical wishlist ♡" : "Removed from wishlist");
      return { ...prev, [productId]: state };
    });
  };

  const cartSubtotal = Object.entries(cart).reduce((total, [id, qty]) => {
    const prod = featuredProducts.find((p) => p.id === id);
    if (prod) return total + prod.price * qty;
    if (id === "starter-kit") return total + 68.0 * qty;
    if (id === "custom-routine") return total + 163.2 * qty;
    return total;
  }, 0);

  // Scroll & Escape keys
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCartOpen(false);
        setIsWishlistOpen(false);
        setMobileMenuOpen(false);
        setSelectedProduct(null);
        setIsQuizModalOpen(false);
        setIsSearchOpen(false);
        setActiveGuideArticle(null);
        setSelectedIngredient(null);
      }
    };
    const anyModalOpen =
      isCartOpen ||
      isWishlistOpen ||
      mobileMenuOpen ||
      selectedProduct ||
      isQuizModalOpen ||
      isSearchOpen ||
      activeGuideArticle ||
      selectedIngredient;

    if (anyModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [
    isCartOpen,
    isWishlistOpen,
    mobileMenuOpen,
    selectedProduct,
    isQuizModalOpen,
    isSearchOpen,
    activeGuideArticle,
    selectedIngredient,
  ]);

  const activeSlide = heroSlides[currentHeroSlide];

  return (
    <main className="fn-site" id="top" tabIndex={-1}>
      <style>{pageStyles}</style>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fn-toast" role="alert">
          <CheckCircle2 size={16} className="text-amber" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Global Announcement & Stores Hub Bar */}
      <div className="fn-topbar">
        <div className="fn-wrap fn-topbar-inner">
          <Link to="/ecommerce" className="fn-hub-back-btn" title="Back to All E-Commerce Templates">
            <ArrowLeft size={13} />
            <span>All Stores</span>
          </Link>

          <div className="fn-topbar-promo">
            <span>Complimentary 2-Day Carbon Neutral Shipping on orders over $100</span>
            <span className="fn-sep">•</span>
            <span className="fn-highlight">Use code: <strong>FIELD100</strong></span>
          </div>

          <button
            onClick={() => setIsQuizModalOpen(true)}
            className="fn-topbar-cta"
          >
            <span>Skin Diagnostic Quiz</span>
            <Sparkles size={12} />
          </button>
        </div>
      </div>

      {/* Main Header Navbar */}
      <header className="fn-header">
        <div className="fn-wrap fn-header-inner">
          {/* Logo */}
          <a href="#top" className="fn-brand">
            <FieldNoteLogo size={26} />
            <div className="fn-brand-text">
              <span className="fn-brand-title">FieldNote</span>
              <span className="fn-brand-sub">BOTANICAL SKINCARE</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="fn-nav-links" aria-label="Primary Navigation">
            <a href="#top" className="fn-nav-link active">Home</a>
            <a href="#collections" className="fn-nav-link">Rituals</a>
            <a href="#featured" className="fn-nav-link">Catalog</a>
            <a href="#routine-studio" className="fn-nav-link">Routine Studio</a>
            <a href="#ingredients" className="fn-nav-link">Ingredients</a>
            <a href="#journal" className="fn-nav-link">Journal</a>
            <a href="#promo" className="fn-nav-link fn-sale-nav">Starter Kit Offer</a>
          </nav>

          {/* Right Utility Actions:
              Desktop shows Search, Quiz, Wishlist, Cart.
              Mobile hides them via CSS because they are conveniently placed in the sticky bottom menu! */}
          <div className="fn-nav-actions">
            <button
              className="fn-icon-btn fn-header-search"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search botanical products"
              title="Search catalog"
            >
              <Search size={19} />
            </button>

            <button
              className="fn-icon-btn fn-header-quiz-btn"
              onClick={() => setIsQuizModalOpen(true)}
              aria-label="Find Your Routine"
              title="Skin Routine Quiz"
            >
              <Droplet size={18} />
              <span className="fn-quiz-btn-label">Quiz</span>
            </button>

            <button
              className="fn-icon-btn fn-header-wishlist"
              onClick={() => setIsWishlistOpen(true)}
              aria-label="Saved Botanicals"
              title="Saved Items"
            >
              <div className="fn-badge-wrap">
                <Heart size={19} />
                {totalWishlistCount > 0 && <span className="fn-badge">{totalWishlistCount}</span>}
              </div>
            </button>

            <button
              className="fn-icon-btn fn-header-cart"
              onClick={() => setIsCartOpen(true)}
              aria-label="Shopping Bag"
              title="View Shopping Bag"
            >
              <div className="fn-badge-wrap">
                <ShoppingBag size={19} />
                <span className="fn-badge">{totalCartCount}</span>
              </div>
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              className="fn-mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Off-Canvas Mobile Drawer */}
      <div
        className={`fn-drawer-overlay ${mobileMenuOpen ? "open" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
      />
      <div className={`fn-mobile-drawer ${mobileMenuOpen ? "open" : ""}`} role="dialog" aria-label="Mobile Menu">
        <div className="fn-drawer-head">
          <div className="fn-brand">
            <FieldNoteLogo size={24} />
            <span className="fn-brand-title">FieldNote</span>
          </div>
          <button
            className="fn-close-btn"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <div className="fn-drawer-links">
          {[
            { label: "Home", href: "#top" },
            { label: "Ritual Collections (Morning, Evening, Treatments)", href: "#collections" },
            { label: "Featured Botanical Products", href: "#featured" },
            { label: "Custom 4-Step Routine Studio", href: "#routine-studio" },
            { label: "The Starter Kit Event (20% Off)", href: "#promo" },
            { label: "Conscious Botanical Ingredients", href: "#ingredients" },
            { label: "Skincare Guides & Journal", href: "#journal" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="fn-drawer-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>{item.label}</span>
              <ChevronRight size={16} />
            </a>
          ))}
        </div>

        <div className="fn-drawer-foot">
          <Link to="/ecommerce" className="fn-hub-drawer-btn">
            Return to All Stores Directory
          </Link>
        </div>
      </div>

      {/* Live Search Modal */}
      {isSearchOpen && (
        <div className="fn-modal-backdrop" onClick={() => setIsSearchOpen(false)}>
          <div className="fn-search-modal" onClick={(e) => e.stopPropagation()}>
            <div className="fn-search-head">
              <div className="fn-search-input-wrap">
                <Search size={18} className="text-amber" />
                <input
                  type="text"
                  placeholder="Search botanical cleansers, rose mists, vitamin C, night creams..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
                {searchQuery && (
                  <button className="fn-search-clear" onClick={() => setSearchQuery("")}>
                    <X size={16} />
                  </button>
                )}
              </div>
              <button
                className="fn-modal-close"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
              >
                <X size={20} />
              </button>
            </div>

            {/* Trending Quick Search Pills */}
            <div className="fn-quick-tags">
              <span className="fn-quick-label">Trending Botanicals:</span>
              {["Vitamin C", "Rose Mist", "Bakuchiol", "Night Cream", "Starter Kit"].map(
                (tag) => (
                  <button
                    key={tag}
                    className="fn-quick-tag"
                    onClick={() => setSearchQuery(tag)}
                  >
                    {tag}
                  </button>
                )
              )}
            </div>

            {/* Live Search Results */}
            <div className="fn-search-results">
              <div className="fn-search-count">
                {searchResults.length} {searchResults.length === 1 ? "botanical item found" : "botanical items found"}
              </div>
              <div className="fn-search-grid">
                {searchResults.map((prod) => (
                  <div
                    key={prod.id}
                    className="fn-search-item"
                    onClick={() => {
                      setSelectedProduct(prod);
                      setIsSearchOpen(false);
                    }}
                  >
                    <img src={prod.img} alt={prod.title} />
                    <div className="fn-search-info">
                      <span className="fn-search-cat">{prod.category}</span>
                      <h4>{prod.title}</h4>
                      <p>{prod.subtitle.substring(0, 65)}...</p>
                      <strong className="fn-search-price">${prod.price.toFixed(2)}</strong>
                    </div>
                    <button
                      className="fn-btn-amber-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(prod.id);
                      }}
                    >
                      Add to Bag
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero Carousel Section (4 Dynamic Slides with Controls & Micro-Stats) */}
      <section
        className="fn-hero-carousel-section"
        onMouseEnter={() => setIsCarouselPaused(true)}
        onMouseLeave={() => setIsCarouselPaused(false)}
        aria-label="Hero Showcase Carousel"
      >
        {/* Slides Track */}
        <div className="fn-carousel-track">
          {heroSlides.map((slide, idx) => (
            <div
              key={slide.id}
              className={`fn-carousel-slide ${idx === currentHeroSlide ? "active" : ""}`}
              style={{
                opacity: idx === currentHeroSlide ? 1 : 0,
                pointerEvents: idx === currentHeroSlide ? "auto" : "none",
              }}
            >
              <div className="fn-hero-bg">
                <img
                  src={slide.img}
                  alt={slide.badge}
                  className="fn-hero-slide-img"
                  loading={idx === 0 ? "eager" : "lazy"}
                />
                <div className="fn-hero-overlay" />
              </div>

              <div className="fn-wrap fn-hero-content">
                <div className="fn-hero-badge">
                  <Leaf size={14} className="text-amber" />
                  <span>{slide.badge}</span>
                </div>

                <h1 className="fn-hero-title">{slide.title}</h1>

                <p className="fn-hero-sub">{slide.sub}</p>

                <div className="fn-hero-actions">
                  <a href={slide.primaryHref} className="fn-btn-amber">
                    {slide.primaryCta}
                  </a>
                  {slide.isQuizCta ? (
                    <button
                      onClick={() => setIsQuizModalOpen(true)}
                      className="fn-btn-hero-ghost"
                    >
                      {slide.secondaryCta}
                    </button>
                  ) : (
                    <a href={slide.secondaryHref} className="fn-btn-hero-ghost">
                      {slide.secondaryCta}
                    </a>
                  )}
                </div>

                <div className="fn-hero-stats">
                  <div className="fn-stat-box">
                    <strong>{slide.stat1.val}</strong>
                    <span>{slide.stat1.label}</span>
                  </div>
                  <div className="fn-stat-divider" />
                  <div className="fn-stat-box">
                    <strong>{slide.stat2.val}</strong>
                    <span>{slide.stat2.label}</span>
                  </div>
                  <div className="fn-stat-divider" />
                  <div className="fn-stat-box">
                    <strong>{slide.stat3.val}</strong>
                    <span>{slide.stat3.label}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Floating Nav Arrows */}
        <button
          className="fn-carousel-arrow left"
          onClick={prevHeroSlide}
          aria-label="Previous Slide"
        >
          <ChevronLeft size={22} />
        </button>

        <button
          className="fn-carousel-arrow right"
          onClick={nextHeroSlide}
          aria-label="Next Slide"
        >
          <ChevronRight size={22} />
        </button>

        {/* Slide Pagination Dots / Progress Bars */}
        <div className="fn-carousel-pagination" role="tablist">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              className={`fn-carousel-dot ${i === currentHeroSlide ? "active" : ""}`}
              onClick={() => setCurrentHeroSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
              role="tab"
              aria-selected={i === currentHeroSlide}
            >
              <span className="fn-dot-bar" />
            </button>
          ))}
        </div>
      </section>

      {/* CLEAR COLLECTIONS (3 Large Visual Cards) */}
      <section className="fn-section fn-collections-section" id="collections">
        <div className="fn-wrap">
          <div className="fn-section-head text-center">
            <span className="fn-eyebrow">CURATED RITUALS</span>
            <h2 className="fn-section-title">CLEAR COLLECTIONS</h2>
            <p className="fn-sub">
              Formulated to work in synergy with your skin's natural circadian rhythms from dawn to twilight.
            </p>
          </div>

          <div className="fn-collections-grid">
            {clearCollections.map((col) => (
              <div key={col.id} className="fn-collection-card">
                <div className="fn-col-header-banner">
                  <span className="fn-col-micro-tag">{col.tagline}</span>
                  <h3>{col.title}</h3>
                </div>

                <div className="fn-col-img-wrap">
                  <img src={col.img} alt={col.title} loading="lazy" />
                  <div className="fn-col-overlay" />
                  <span className="fn-col-count-pill">{col.count}</span>
                </div>

                <div className="fn-col-footer">
                  <p className="fn-col-sub">{col.subtitle}</p>
                  <button
                    onClick={() => {
                      showToast(`Opening ${col.title}`);
                      const feat = document.getElementById("featured");
                      if (feat) feat.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="fn-btn-amber-sm"
                  >
                    <span>{col.btnText}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST CUES (3 Horizontal Cards) */}
      <section className="fn-trust-section">
        <div className="fn-wrap fn-trust-grid">
          <div className="fn-trust-card">
            <div className="fn-trust-icon-box">
              <Leaf size={26} />
            </div>
            <div className="fn-trust-text">
              <h3>PLANT-BASED POTENCY</h3>
              <p>98.4% naturally-derived cold-pressed botanical essences. Certified Leaping Bunny Cruelty-Free.</p>
            </div>
          </div>

          <div className="fn-trust-card">
            <div className="fn-trust-icon-box">
              <Droplet size={26} />
            </div>
            <div className="fn-trust-text">
              <h3>DERMATOLOGIST VERIFIED</h3>
              <p>Non-comedogenic, hypoallergenic, and clinically tested on sensitive and reactive barrier types.</p>
            </div>
          </div>

          <div className="fn-trust-card">
            <div className="fn-trust-icon-box">
              <Flower2 size={26} />
            </div>
            <div className="fn-trust-text">
              <h3>SUSTAINABLY HARVESTED</h3>
              <p>Fair-trade ethical wildcrafting, sugarcane bioplastic seals, and recyclable violet UV glass.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROMOTIONAL RHYTHM / STARTER KIT BANNER (Forest Green Spotlight) */}
      <section className="fn-promo-section" id="promo">
        <div className="fn-wrap">
          <div className="fn-promo-card">
            <div className="fn-promo-col-left">
              <span className="fn-promo-badge-tag">LIMITED RELEASE</span>
              <h3>THE STARTER KIT EVENT</h3>
              <div className="fn-mini-kit-img">
                <img src={starterKitImg} alt="The Daily Essentials Mini Kit 4-Piece Set" loading="lazy" />
              </div>
            </div>

            <div className="fn-promo-col-center">
              <small className="fn-promo-tag">CURATED BOTANICAL DISCOVERY</small>
              <h2>THE DAILY ESSENTIALS 4-PIECE MINI KIT</h2>
              <p className="fn-promo-text">
                Experience our core 4-step ritual: Cleanser, Rose Hydration Mist, Vitamin C Serum, and Nourishing Dew Cream in travel-ready amber glass.
              </p>
              <div className="fn-promo-features">
                <span>✓ 30-Day Glow Supply</span>
                <span>✓ Includes Organic Linen Pouch</span>
                <span>✓ Free Carbon-Neutral Shipping</span>
              </div>
            </div>

            <div className="fn-promo-col-right">
              <div className="fn-promo-price-box">
                <div className="fn-price-orig">$85.00 Value</div>
                <div className="fn-price-curr">$68.00</div>
                <span className="fn-discount-pill">20% OFF FIRST KIT</span>
              </div>
              <button
                onClick={() => {
                  setCart((prev) => ({ ...prev, "starter-kit": (prev["starter-kit"] || 0) + 1 }));
                  showToast("Added Daily Essentials Starter Kit ($68.00) to bag!");
                  setIsCartOpen(true);
                }}
                className="fn-btn-white-pill"
              >
                <ShoppingBag size={15} />
                <span>CLAIM STARTER OFFER</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS (4 Cards Grid with Filter Tabs) */}
      <section className="fn-section fn-featured-section" id="featured">
        <div className="fn-wrap">
          <div className="fn-section-head text-center">
            <span className="fn-eyebrow">CLEAN BOTANICAL ACTIVES</span>
            <h2 className="fn-section-title">FEATURED PRODUCTS</h2>
            <p className="fn-sub">
              Pure botanical formulas free of synthetic fragrances, parabens, silicones, and drying alcohols.
            </p>

            {/* Category Filter Tabs */}
            <div className="fn-filter-tabs">
              {["All", "Cleansers", "Toners & Mists", "Serums & Elixirs", "Moisturizers"].map((category) => (
                <button
                  key={category}
                  className={`fn-filter-tab ${selectedCategory === category ? "active" : ""}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="fn-featured-grid">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                className="fn-product-card"
                onClick={() => setSelectedProduct(prod)}
              >
                <div className="fn-prod-img-box">
                  <img src={prod.img} alt={prod.title} loading="lazy" />
                  <span className="fn-prod-badge">{prod.tag}</span>
                  <button
                    className={`fn-wish-btn ${wishlist[prod.id] ? "active" : ""}`}
                    onClick={(e) => handleToggleWishlist(prod.id, e)}
                    aria-label={`Save ${prod.title} to wishlist`}
                    title="Save to wishlist"
                  >
                    <Heart
                      size={16}
                      fill={wishlist[prod.id] ? "var(--fn-amber, #c9823b)" : "none"}
                      color={wishlist[prod.id] ? "var(--fn-amber, #c9823b)" : "var(--fn-text-light, #78716c)"}
                    />
                  </button>
                  <div className="fn-quick-view-overlay">
                    <span>
                      <Eye size={14} /> Quick View
                    </span>
                  </div>
                </div>

                <div className="fn-prod-body">
                  <div className="fn-prod-meta">
                    <span className="fn-prod-cat">{prod.category}</span>
                    <div className="fn-prod-rating">
                      <Star size={13} fill="var(--fn-amber, #c9823b)" color="var(--fn-amber, #c9823b)" />
                      <span>{prod.rating}</span>
                      <small>({prod.reviews})</small>
                    </div>
                  </div>

                  <h3 className="fn-prod-title">{prod.title}</h3>
                  <p className="fn-prod-desc">{prod.subtitle}</p>
                  <span className="fn-prod-hero-botanical">{prod.heroBotanical}</span>

                  <div className="fn-prod-price-row">
                    <strong className="fn-prod-price">${prod.price.toFixed(2)}</strong>
                    <span className="fn-prod-orig">${prod.origPrice.toFixed(2)}</span>
                  </div>

                  <button
                    className="fn-btn-amber-add"
                    onClick={(e) => handleAddToCart(prod.id, e)}
                  >
                    <ShoppingBag size={14} />
                    <span>ADD TO BAG</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE ROUTINE BUILDER (4-Step Glowing Ritual Studio) */}
      <section className="fn-section fn-routine-section" id="routine-studio">
        <div className="fn-wrap">
          <div className="fn-section-head text-center">
            <span className="fn-eyebrow">CUSTOM BOTANICAL REGIMEN</span>
            <h2 className="fn-section-title">BUILD YOUR 4-STEP GLOW RITUAL</h2>
            <p className="fn-sub">
              Personalize each layer of your morning and evening skincare regimen. Bundle all 4 steps to receive an instant 15% discount.
            </p>
          </div>

          <div className="fn-routine-grid">
            {/* Step Selection Controls */}
            <div className="fn-routine-steps">
              {/* Step 1 Cleanse */}
              <div className="fn-step-box">
                <div className="fn-step-badge">
                  <span>STEP 1</span> • CLEANSE & PURIFY
                </div>
                <div className="fn-step-options">
                  {[
                    { name: "Botanical Gel Cleanser", price: 48, img: prodCleanserImg, desc: "Gentle green tea antioxidant foaming wash" },
                    { name: "Nourishing Oil-Milk Cleanser", price: 48, img: prodCleanserImg, desc: "Rich sweet almond & jojoba melt" },
                  ].map((opt) => (
                    <button
                      key={opt.name}
                      className={`fn-step-btn ${step1Choice.name === opt.name ? "active" : ""}`}
                      onClick={() => setStep1Choice(opt)}
                    >
                      <div className="fn-step-btn-info">
                        <strong>{opt.name}</strong>
                        <small>{opt.desc}</small>
                      </div>
                      <span className="fn-step-price">${opt.price}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2 Tone */}
              <div className="fn-step-box">
                <div className="fn-step-badge">
                  <span>STEP 2</span> • TONE & PREP
                </div>
                <div className="fn-step-options">
                  {[
                    { name: "Hydrating Rose Mist", price: 48, img: prodTonerImg, desc: "Damask rosewater & willow bark pore refiner" },
                    { name: "Clarifying Green Tea Essence", price: 48, img: prodTonerImg, desc: "Balancing probiotic ferment & zinc" },
                  ].map((opt) => (
                    <button
                      key={opt.name}
                      className={`fn-step-btn ${step2Choice.name === opt.name ? "active" : ""}`}
                      onClick={() => setStep2Choice(opt)}
                    >
                      <div className="fn-step-btn-info">
                        <strong>{opt.name}</strong>
                        <small>{opt.desc}</small>
                      </div>
                      <span className="fn-step-price">${opt.price}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3 Treat */}
              <div className="fn-step-box">
                <div className="fn-step-badge">
                  <span>STEP 3</span> • TARGET & TREAT
                </div>
                <div className="fn-step-options">
                  {[
                    { name: "Vitamin C Glow Serum", price: 48, img: prodSerumImg, desc: "Kakadu plum & ferulic acid radiance booster" },
                    { name: "Bakuchiol Botanical Renewal Elixir", price: 48, img: prodSerumImg, desc: "Ayurvedic plant retinol alternative" },
                  ].map((opt) => (
                    <button
                      key={opt.name}
                      className={`fn-step-btn ${step3Choice.name === opt.name ? "active" : ""}`}
                      onClick={() => setStep3Choice(opt)}
                    >
                      <div className="fn-step-btn-info">
                        <strong>{opt.name}</strong>
                        <small>{opt.desc}</small>
                      </div>
                      <span className="fn-step-price">${opt.price}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 4 Seal */}
              <div className="fn-step-box">
                <div className="fn-step-badge">
                  <span>STEP 4</span> • MOISTURIZE & SEAL
                </div>
                <div className="fn-step-options">
                  {[
                    { name: "Nourishing Night Cream", price: 48, img: prodCreamImg, desc: "Squalane & ceramide rich lipid restoration" },
                    { name: "Daily Barrier Whipped Dew Cream", price: 48, img: prodCreamImg, desc: "Ultralight water-cream with tremella mushroom" },
                  ].map((opt) => (
                    <button
                      key={opt.name}
                      className={`fn-step-btn ${step4Choice.name === opt.name ? "active" : ""}`}
                      onClick={() => setStep4Choice(opt)}
                    >
                      <div className="fn-step-btn-info">
                        <strong>{opt.name}</strong>
                        <small>{opt.desc}</small>
                      </div>
                      <span className="fn-step-price">${opt.price}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Live Visual Summary Card */}
            <div className="fn-routine-summary">
              <span className="fn-summary-tag">CUSTOM BUNDLE SUMMARY</span>
              <h3>YOUR 4-STEP GLOW SPEC</h3>

              {/* Miniature Product Previews */}
              <div className="fn-routine-visual-tray">
                <div className="fn-vis-slot">
                  <img src={step1Choice.img} alt={step1Choice.name} />
                  <span>1. Cleanse</span>
                </div>
                <div className="fn-vis-slot">
                  <img src={step2Choice.img} alt={step2Choice.name} />
                  <span>2. Tone</span>
                </div>
                <div className="fn-vis-slot">
                  <img src={step3Choice.img} alt={step3Choice.name} />
                  <span>3. Treat</span>
                </div>
                <div className="fn-vis-slot">
                  <img src={step4Choice.img} alt={step4Choice.name} />
                  <span>4. Seal</span>
                </div>
              </div>

              <div className="fn-summary-list">
                <div className="fn-sum-item">
                  <span>1. Cleanse:</span>
                  <strong>{step1Choice.name}</strong>
                </div>
                <div className="fn-sum-item">
                  <span>2. Tone:</span>
                  <strong>{step2Choice.name}</strong>
                </div>
                <div className="fn-sum-item">
                  <span>3. Treat:</span>
                  <strong>{step3Choice.name}</strong>
                </div>
                <div className="fn-sum-item">
                  <span>4. Seal:</span>
                  <strong>{step4Choice.name}</strong>
                </div>
              </div>

              <div className="fn-sum-pricing">
                <div className="fn-sum-row">
                  <span>Regular Total (4 Items):</span>
                  <span className="fn-strike">$192.00</span>
                </div>
                <div className="fn-sum-row highlight">
                  <span>15% Bundle Savings:</span>
                  <span>-$28.80</span>
                </div>
                <div className="fn-sum-total-row">
                  <span>Ritual Bundle Price:</span>
                  <strong>$163.20</strong>
                </div>

                <button
                  onClick={() => {
                    setCart((prev) => ({
                      ...prev,
                      "custom-routine": (prev["custom-routine"] || 0) + 1,
                    }));
                    showToast("Custom 4-Step Botanical Ritual added to your bag!");
                    setIsCartOpen(true);
                  }}
                  className="fn-btn-amber-full"
                >
                  <ShoppingBag size={16} />
                  <span>ADD 4-STEP RITUAL • $163.20</span>
                </button>

                <div className="fn-summary-guarantee">
                  <ShieldCheck size={14} className="text-amber" />
                  <span>60-Day Radiance & Skin Barrier Guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOTANICAL INGREDIENTS GLOSSARY */}
      <section className="fn-section fn-ingredients-section" id="ingredients">
        <div className="fn-wrap">
          <div className="fn-section-head text-center">
            <span className="fn-eyebrow">CONSCIOUS SOURCING</span>
            <h2 className="fn-section-title">OUR POTENT BOTANICALS</h2>
            <p className="fn-sub">
              Every formulation is cold-extracted to preserve delicate plant antioxidants, volatile terpenes, and active lipids.
            </p>
          </div>

          <div className="fn-ingredients-grid">
            {botanicalIngredients.map((ing) => (
              <div
                key={ing.id}
                className="fn-ing-card"
                onClick={() => setSelectedIngredient(ing)}
              >
                <div className="fn-ing-header">
                  <Leaf size={18} className="text-amber" />
                  <h4>{ing.name}</h4>
                </div>
                <span className="fn-ing-scientific">{ing.scientific}</span>
                <small className="fn-ing-origin">Ethically Sourced: {ing.origin}</small>
                <p>{ing.benefit}</p>
                <div className="fn-ing-footer">
                  <span>Found in: <strong>{ing.usedIn}</strong></span>
                  <span className="fn-ing-learn">Learn More ➔</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKINCARE GUIDES (2 Rich Editorial Cards) */}
      <section className="fn-section fn-guides-section" id="journal">
        <div className="fn-wrap">
          <div className="fn-section-head text-center">
            <span className="fn-eyebrow">BOTANICAL WISDOM</span>
            <h2 className="fn-section-title">THE FIELDNOTE JOURNAL</h2>
            <p className="fn-sub">
              Dermatologist insights on layer chemistry, seasonal barrier protection, and holistic botanical skin health.
            </p>
          </div>

          <div className="fn-guides-grid">
            {/* Guide 1 */}
            <div className="fn-guide-card">
              <div className="fn-guide-img">
                <img src={guideRitualImg} alt="Flatlay of botanical skincare bottles and herbs" loading="lazy" />
                <span className="fn-guide-badge">Layering Rituals</span>
              </div>
              <div className="fn-guide-body">
                <div className="fn-guide-meta">6 Min Read • Botanical Practice</div>
                <h3>BUILDING YOUR DAILY RITUAL: A STEP-BY-STEP</h3>
                <p>
                  How to properly layer light flower hydrosols, antioxidant water serums, and lipid-rich oils so every molecule absorbs without barrier occlusion.
                </p>
                <button
                  onClick={() => setActiveGuideArticle("ritual")}
                  className="fn-guide-link"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Guide 2 */}
            <div className="fn-guide-card">
              <div className="fn-guide-img">
                <img src={guideSkinImg} alt="Woman applying botanical serum with dropper pipette" loading="lazy" />
                <span className="fn-guide-badge">Barrier Health</span>
              </div>
              <div className="fn-guide-body">
                <div className="fn-guide-meta">8 Min Read • Skin Biology</div>
                <h3>UNDERSTANDING YOUR SKIN'S NEEDS: A BOTANICAL APPROACH</h3>
                <p>
                  Discover how adaptogenic bio-ferments, plant squalane, and chamomile polyphenols calm cellular inflammation and restore lipid balance.
                </p>
                <button
                  onClick={() => setActiveGuideArticle("skin")}
                  className="fn-guide-link"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer (Deep Forest Green) */}
      <footer className="fn-footer">
        <div className="fn-wrap fn-footer-grid">
          {/* Col 1: Brand & Newsletter */}
          <div className="fn-footer-brand-col">
            <div className="fn-footer-brand">
              <FieldNoteLogo size={26} />
              <span className="fn-brand-title">FieldNote</span>
            </div>
            <h4>JOIN THE FIELDNOTE COMMUNITY:</h4>
            <p>Subscribe for early botanical harvest drops, skincare wisdom, and $15 off your first order.</p>
            <form
              className="fn-news-form"
              onSubmit={(e) => {
                e.preventDefault();
                showToast("Subscribed! Use code GLOW15 for $15 off your ritual.");
                setNewsletterEmail("");
              }}
            >
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
              />
              <button type="submit">JOIN</button>
            </form>
          </div>

          {/* Col 2: Customer Service */}
          <div className="fn-footer-col">
            <h4>CUSTOMER SERVICE</h4>
            <a href="#shipping" onClick={(e) => { e.preventDefault(); showToast("Free 2-Day Shipping on orders over $100"); }}>
              Free Carbon-Neutral Shipping
            </a>
            <a href="#trial" onClick={(e) => { e.preventDefault(); showToast("60-Day Radiance Trial Guarantee"); }}>
              60-Day Skin Happiness Trial
            </a>
            <a href="#quiz" onClick={(e) => { e.preventDefault(); setIsQuizModalOpen(true); }}>
              Skin Diagnostic Quiz
            </a>
            <a href="#faq" onClick={(e) => { e.preventDefault(); showToast("Recycling & Violet Glass Care FAQ"); }}>
              Packaging Recycling Program
            </a>
          </div>

          {/* Col 3: Collections */}
          <div className="fn-footer-col">
            <h4>RITUALS & GUIDES</h4>
            <a href="#collections">The Morning Awakening</a>
            <a href="#collections">The Evening Restoration</a>
            <a href="#collections">Targeted Bio-Treatments</a>
            <a href="#routine-studio">4-Step Custom Regimen Studio</a>
            <Link to="/ecommerce" className="fn-hub-footer-link">
              ← Return to All Stores
            </Link>
          </div>

          {/* Col 4: Social */}
          <div className="fn-footer-col">
            <h4>CONNECT</h4>
            <div className="fn-social-icons">
              <a href="#instagram" aria-label="Instagram" onClick={(e) => { e.preventDefault(); showToast("Instagram @FieldNoteSkincare"); }}>
                Instagram
              </a>
              <a href="#pinterest" aria-label="Pinterest" onClick={(e) => { e.preventDefault(); showToast("Pinterest @FieldNoteBotanicals"); }}>
                Pinterest
              </a>
              <a href="#youtube" aria-label="YouTube" onClick={(e) => { e.preventDefault(); showToast("YouTube @FieldNoteSkincare"); }}>
                YouTube
              </a>
            </div>
            <p className="fn-social-sub">Made with cold-pressed botanical essences.</p>
          </div>
        </div>

        {/* Subfooter */}
        <div className="fn-subfooter">
          <div className="fn-wrap fn-subfooter-inner">
            <p>© 2024 FieldNote Skincare Co. All Rights Reserved. 100% Vegan & Leaping Bunny Certified.</p>
            <div className="fn-subfooter-links">
              <a href="#privacy" onClick={(e) => { e.preventDefault(); showToast("Privacy Policy"); }}>Privacy</a>
              <a href="#terms" onClick={(e) => { e.preventDefault(); showToast("Terms of Service"); }}>Terms</a>
              <a href="#accessibility" onClick={(e) => { e.preventDefault(); showToast("Accessibility Statement"); }}>Accessibility</a>
            </div>
          </div>
        </div>
      </footer>

      {/* MOBILE VERSION STICKY BOTTOM MENU (Shop, Search, Quiz, Wishlist, Bag) */}
      <nav className="fn-mobile-bottom-nav" aria-label="Mobile Bottom Navigation">
        <a href="#featured" className="fn-bottom-btn" title="Shop Catalog">
          <Compass size={20} />
          <span>Shop</span>
        </a>

        <button
          className="fn-bottom-btn"
          onClick={() => setIsSearchOpen(true)}
          title="Search"
        >
          <Search size={20} />
          <span>Search</span>
        </button>

        <button
          className="fn-bottom-btn fn-bottom-highlight"
          onClick={() => setIsQuizModalOpen(true)}
          title="Skin Quiz"
        >
          <div className="fn-bottom-icon-wrap">
            <Droplet size={20} />
          </div>
          <span>Quiz</span>
        </button>

        <button
          className="fn-bottom-btn"
          onClick={() => setIsWishlistOpen(true)}
          title="Wishlist"
        >
          <div className="fn-badge-wrap">
            <Heart size={20} />
            {totalWishlistCount > 0 && <span className="fn-badge">{totalWishlistCount}</span>}
          </div>
          <span>Saved</span>
        </button>

        <button
          className="fn-bottom-btn"
          onClick={() => setIsCartOpen(true)}
          title="Shopping Bag"
        >
          <div className="fn-badge-wrap">
            <ShoppingBag size={20} />
            {totalCartCount > 0 && <span className="fn-badge">{totalCartCount}</span>}
          </div>
          <span>Bag</span>
        </button>
      </nav>

      {/* Slide-out Cart Drawer */}
      <div
        className={`fn-drawer-overlay ${isCartOpen ? "open" : ""}`}
        onClick={() => setIsCartOpen(false)}
      />
      <div className={`fn-cart-drawer ${isCartOpen ? "open" : ""}`} role="dialog" aria-label="Shopping Bag">
        <div className="fn-cart-head">
          <h3>SHOPPING BAG ({totalCartCount})</h3>
          <button onClick={() => setIsCartOpen(false)} aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        <div className="fn-cart-body">
          {totalCartCount > 0 ? (
            <div className="fn-cart-list">
              {Object.entries(cart).map(([id, qty]) => {
                const prod = featuredProducts.find((p) => p.id === id);
                let title = prod
                  ? prod.title
                  : id === "starter-kit"
                  ? "The Daily Essentials Mini Kit"
                  : "Custom 4-Step Glow Ritual";
                let price = prod ? prod.price : id === "starter-kit" ? 68.0 : 163.2;
                let img = prod ? prod.img : id === "starter-kit" ? starterKitImg : heroBotanicalImg;

                return (
                  <div key={id} className="fn-cart-item">
                    <img src={img} alt={title} />
                    <div className="fn-cart-item-info">
                      <h4>{title}</h4>
                      <strong className="fn-cart-item-price">${(price * qty).toFixed(2)}</strong>
                      <div className="fn-cart-qty-row">
                        <button onClick={() => handleUpdateCartQty(id, -1)} aria-label="Decrease quantity">
                          <Minus size={12} />
                        </button>
                        <span>{qty}</span>
                        <button onClick={() => handleUpdateCartQty(id, 1)} aria-label="Increase quantity">
                          <Plus size={12} />
                        </button>
                        <button
                          className="fn-trash-link"
                          onClick={() => handleRemoveFromCart(id)}
                          aria-label="Remove item"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="fn-empty-cart">
              <ShoppingBag size={42} className="text-muted" />
              <h4>Your bag is empty</h4>
              <p>Explore botanically active cleansers, toners, and antioxidant serums.</p>
              <button
                className="fn-btn-amber-sm mt-2"
                onClick={() => {
                  setIsCartOpen(false);
                  const feat = document.getElementById("featured");
                  if (feat) feat.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Explore Bestsellers
              </button>
            </div>
          )}
        </div>

        {totalCartCount > 0 && (
          <div className="fn-cart-foot">
            <div className="fn-cart-total-row">
              <span>Subtotal:</span>
              <strong>${cartSubtotal.toFixed(2)}</strong>
            </div>
            <p className="fn-shipping-calc">
              {cartSubtotal >= 100 ? (
                <span className="text-green">✓ Free 2-Day Carbon-Neutral Shipping Unlocked!</span>
              ) : (
                `Add $${(100 - cartSubtotal).toFixed(2)} more for Free Shipping!`
              )}
            </p>
            <button
              onClick={() => {
                setIsCartOpen(false);
                showToast("Proceeding to Secure Botanical Checkout...");
              }}
              className="fn-btn-amber-full"
            >
              PROCEED TO CHECKOUT • ${cartSubtotal.toFixed(2)}
            </button>
          </div>
        )}
      </div>

      {/* Wishlist Drawer */}
      <div
        className={`fn-drawer-overlay ${isWishlistOpen ? "open" : ""}`}
        onClick={() => setIsWishlistOpen(false)}
      />
      <div className={`fn-cart-drawer ${isWishlistOpen ? "open" : ""}`} role="dialog" aria-label="Saved Botanicals">
        <div className="fn-cart-head">
          <h3>SAVED BOTANICALS ({totalWishlistCount})</h3>
          <button onClick={() => setIsWishlistOpen(false)} aria-label="Close wishlist">
            <X size={20} />
          </button>
        </div>

        <div className="fn-cart-body">
          {totalWishlistCount > 0 ? (
            <div className="fn-cart-list">
              {Object.entries(wishlist)
                .filter(([_, a]) => a)
                .map(([id]) => {
                  const prod = featuredProducts.find((p) => p.id === id);
                  if (!prod) return null;
                  return (
                    <div key={id} className="fn-cart-item">
                      <img src={prod.img} alt={prod.title} />
                      <div className="fn-cart-item-info">
                        <h4>{prod.title}</h4>
                        <strong>${prod.price.toFixed(2)}</strong>
                        <div className="fn-wish-actions">
                          <button
                            className="fn-btn-amber-sm"
                            onClick={() => {
                              handleAddToCart(id);
                              handleToggleWishlist(id);
                            }}
                          >
                            Move to Bag
                          </button>
                          <button
                            className="fn-trash-link"
                            onClick={() => handleToggleWishlist(id)}
                            aria-label="Remove from wishlist"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          ) : (
            <div className="fn-empty-cart">
              <Heart size={42} className="text-muted" />
              <h4>No items saved</h4>
              <p>Tap the heart icon on any botanical to add it to your wishlist.</p>
            </div>
          )}
        </div>
      </div>

      {/* Quick View Product Modal */}
      {selectedProduct && (
        <div className="fn-modal-backdrop" onClick={() => setSelectedProduct(null)}>
          <div className="fn-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              className="fn-modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close view"
            >
              <X size={20} />
            </button>

            <div className="fn-modal-grid">
              <div className="fn-modal-img">
                <img src={selectedProduct.img} alt={selectedProduct.title} />
              </div>
              <div className="fn-modal-info">
                <span className="fn-pill">{selectedProduct.category}</span>
                <h2>{selectedProduct.title}</h2>
                <div className="fn-modal-rating-row">
                  <Star size={14} fill="var(--fn-amber, #c9823b)" color="var(--fn-amber, #c9823b)" />
                  <strong>{selectedProduct.rating}</strong>
                  <span>({selectedProduct.reviews} verified reviews)</span>
                </div>
                <p className="fn-modal-desc">{selectedProduct.subtitle}</p>

                <div className="fn-modal-botanical-tag">
                  <Leaf size={14} className="text-amber" />
                  <span>Key Botanical: <strong>{selectedProduct.heroBotanical}</strong></span>
                </div>

                <div className="fn-modal-price-row">
                  <strong>${selectedProduct.price.toFixed(2)}</strong>
                  <span>${selectedProduct.origPrice.toFixed(2)}</span>
                  <small className="fn-volume-tag">{selectedProduct.volume}</small>
                </div>

                <div className="fn-features-list">
                  {selectedProduct.benefits.map((b, i) => (
                    <div key={i}>
                      <Check size={14} className="text-amber" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>

                <div className="fn-modal-actions">
                  <button
                    className="fn-btn-amber-full"
                    onClick={() => {
                      handleAddToCart(selectedProduct.id);
                      setSelectedProduct(null);
                    }}
                  >
                    <ShoppingBag size={15} />
                    <span>ADD TO BAG • ${selectedProduct.price.toFixed(2)}</span>
                  </button>
                  <button
                    className="fn-btn-outline-pill full-w"
                    onClick={() => handleToggleWishlist(selectedProduct.id)}
                  >
                    <Heart size={14} />
                    <span>{wishlist[selectedProduct.id] ? "Saved in Wishlist" : "Save to Wishlist"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Skin Diagnostic & Regimen Quiz Modal */}
      {isQuizModalOpen && (
        <div className="fn-modal-backdrop" onClick={() => setIsQuizModalOpen(false)}>
          <div className="fn-modal-card fn-quiz-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="fn-modal-close"
              onClick={() => setIsQuizModalOpen(false)}
              aria-label="Close quiz"
            >
              <X size={20} />
            </button>

            <div className="fn-quiz-content">
              <span className="fn-eyebrow">FIELDNOTE BOTANICAL LABS</span>
              <h2>FIND YOUR PERSONALIZED GLOW RITUAL</h2>
              <p>
                Answer two quick questions to discover the herbal extracts and biocompatible lipids tailored for your unique skin barrier.
              </p>

              <div className="fn-quiz-form">
                <div className="fn-form-group">
                  <label>1. What is your current skin type?</label>
                  <div className="fn-quiz-pill-group">
                    {["Dry to Dehydrated", "Normal / Balanced", "Combination", "Oily & Congested", "Sensitive & Reactive"].map(
                      (type) => (
                        <button
                          key={type}
                          type="button"
                          className={`fn-quiz-pill ${quizSkinType === type ? "active" : ""}`}
                          onClick={() => setQuizSkinType(type)}
                        >
                          {type}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="fn-form-group">
                  <label>2. What is your primary botanical goal?</label>
                  <div className="fn-quiz-pill-group">
                    {[
                      "Radiance & Brightening",
                      "Deep Barrier Repair",
                      "Redness & Calming",
                      "Firmness & Elasticity",
                    ].map((goal) => (
                      <button
                        key={goal}
                        type="button"
                        className={`fn-quiz-pill ${quizPrimaryGoal === goal ? "active" : ""}`}
                        onClick={() => setQuizPrimaryGoal(goal)}
                      >
                        {goal}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="fn-quiz-result-box">
                  <h4>Recommended Botanical Match:</h4>
                  <div className="fn-matched-pair">
                    <img src={prodSerumImg} alt="Serum" />
                    <div>
                      <strong>Vitamin C Glow Serum + Hydrating Rose Mist</strong>
                      <p>
                        High-potency Kakadu Plum with soothing Damask rosewater to brighten {quizSkinType.toLowerCase()} skin while protecting moisture barriers.
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  className="fn-btn-amber-full"
                  onClick={() => {
                    handleAddToCart("serum");
                    handleAddToCart("toner");
                    setIsQuizModalOpen(false);
                    showToast("Matched & added Vitamin C Serum + Rose Mist duo to bag!");
                    setIsCartOpen(true);
                  }}
                >
                  ADD RECOMMENDED DUO TO BAG ($96.00)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Ingredient Detail Modal */}
      {selectedIngredient && (
        <div className="fn-modal-backdrop" onClick={() => setSelectedIngredient(null)}>
          <div className="fn-modal-card fn-ingredient-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="fn-modal-close"
              onClick={() => setSelectedIngredient(null)}
              aria-label="Close ingredient view"
            >
              <X size={20} />
            </button>

            <div className="fn-ing-modal-content">
              <span className="fn-eyebrow">BOTANICAL MONOGRAPH</span>
              <h2>{selectedIngredient.name}</h2>
              <span className="fn-ing-modal-scientific">{selectedIngredient.scientific}</span>

              <div className="fn-ing-modal-grid">
                <div className="fn-ing-stat-box">
                  <strong>Harvest Origin</strong>
                  <span>{selectedIngredient.origin}</span>
                </div>
                <div className="fn-ing-stat-box">
                  <strong>Key Extraction</strong>
                  <span>Cold-Pressed Supercritical CO2</span>
                </div>
              </div>

              <p className="fn-ing-modal-body">{selectedIngredient.benefit}</p>

              <div className="fn-ing-modal-product">
                <span>Featured In Our Flagship Formula:</span>
                <strong>{selectedIngredient.usedIn}</strong>
              </div>

              <button
                className="fn-btn-amber-full"
                onClick={() => {
                  setSelectedIngredient(null);
                  const prod = featuredProducts.find((p) => p.title.includes(selectedIngredient.usedIn.split(" ")[0]));
                  if (prod) setSelectedProduct(prod);
                }}
              >
                View Formula Details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rich Skincare Guide Reader Modal */}
      {activeGuideArticle && (
        <div className="fn-modal-backdrop" onClick={() => setActiveGuideArticle(null)}>
          <div className="fn-modal-card fn-guide-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="fn-modal-close"
              onClick={() => setActiveGuideArticle(null)}
              aria-label="Close guide"
            >
              <X size={20} />
            </button>

            {activeGuideArticle === "ritual" ? (
              <article className="fn-article-content">
                <span className="fn-eyebrow">RITUAL DISCIPLINE</span>
                <h2>BUILDING YOUR DAILY RITUAL: A STEP-BY-STEP</h2>
                <div className="fn-article-meta">
                  <span>By Dr. Maya Lin, Botanical Chemist</span>
                  <span className="fn-sep">•</span>
                  <span>Published in The FieldNote Journal</span>
                </div>

                <img
                  src={guideRitualImg}
                  alt="Skincare layering ritual flatlay"
                  className="fn-article-hero-img"
                />

                <div className="fn-article-body">
                  <p className="fn-lead">
                    In holistic botanical skincare, sequence matters just as much as formulation.
                    Layering by molecular density ensures each active penetrates without evaporating or causing pilling.
                  </p>

                  <h3>Step 1: Cleanse with Low-Foam Surfactants</h3>
                  <p>
                    Harsh foaming cleansers with alkaline sulfates strip the acid mantle, leading to compensatory oil production.
                    Our Botanical Gel Cleanser operates at pH 5.5, respecting your natural microbiome.
                  </p>

                  <h3>Step 2: Hydrosol Drenching (Never Skip Tone)</h3>
                  <p>
                    Dry skin acts like a dehydrated sponge — serums sit on top rather than absorbing.
                    Dampen skin with 3–4 pumps of Damask Rose Mist before applying antioxidant serums.
                  </p>

                  <h3>Step 3: High-Potency Vitamin C Drops</h3>
                  <p>
                    Apply 3 to 4 drops of Kakadu Plum Vitamin C Serum directly to damp skin. Pat gently with fingertips;
                    avoid aggressive rubbing which can inflame capillaries.
                  </p>

                  <h3>Step 4: Lipid Barrier Sealing</h3>
                  <p>
                    Warm a pea-sized amount of Nourishing Night Cream between clean palms and press onto face, neck,
                    and décolletage to seal in moisture all night long.
                  </p>
                </div>

                <div className="fn-article-foot">
                  <button
                    className="fn-btn-amber-full"
                    onClick={() => {
                      setActiveGuideArticle(null);
                      handleAddToCart("starter-kit");
                    }}
                  >
                    Get The 4-Piece Daily Essentials Kit ($68.00)
                  </button>
                </div>
              </article>
            ) : (
              <article className="fn-article-content">
                <span className="fn-eyebrow">BARRIER RESTORATION</span>
                <h2>UNDERSTANDING YOUR SKIN'S NEEDS: A BOTANICAL APPROACH</h2>
                <div className="fn-article-meta">
                  <span>By Elena Rostova, Holistic Esthetician</span>
                  <span className="fn-sep">•</span>
                  <span>Published in The FieldNote Journal</span>
                </div>

                <img
                  src={guideSkinImg}
                  alt="Dewy skin with leaf shadow"
                  className="fn-article-hero-img"
                />

                <div className="fn-article-body">
                  <p className="fn-lead">
                    Modern skin concerns — chronic sensitivity, dryness, and breakouts — are frequently symptoms
                    of a compromised stratum corneum rather than inherent skin flaws.
                  </p>

                  <h3>The Power of Biocompatible Lipids</h3>
                  <p>
                    Sugarcane squalane closely mimics the chemical structure of human sebum. When applied,
                    it integrates into the lipid matrix seamlessly, calming redness without triggering congestion.
                  </p>

                  <h3>Adaptogenic Calming</h3>
                  <p>
                    Botanicals like wild chamomile and German blue tansy contain chamazulene and bisabolol,
                    which soothe inflammation caused by environmental pollutants and screen light stress.
                  </p>
                </div>

                <div className="fn-article-foot">
                  <button
                    className="fn-btn-amber-full"
                    onClick={() => {
                      setActiveGuideArticle(null);
                      handleAddToCart("cream");
                    }}
                  >
                    Add Squalane Night Cream to Bag ($48.00)
                  </button>
                </div>
              </article>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

export default FieldNoteSkincare;

const pageStyles = `
/* ==========================================================================
   FIELDNOTE SKINCARE - BOTANICAL HOLISTIC CLEAN BEAUTY DESIGN SYSTEM
   Rich Forest Green (#1a3b2b), Warm Amber (#c9823b), Parchment (#faf8f5)
   Header Carousel, Mobile Bottom Menu, Clean Top Header on Mobile
   ========================================================================== */

.fn-site,
.fn-site *,
.fn-site *::before,
.fn-site *::after {
  box-sizing: border-box;
}

.fn-site {
  --fn-forest: #1a3b2b;
  --fn-forest-dark: #11261c;
  --fn-forest-light: #244e39;
  --fn-amber: #c9823b;
  --fn-amber-hover: #b8732e;
  --fn-amber-ink: #a2611f;
  --fn-amber-light: #fef8f0;
  --fn-amber-glow: rgba(201, 130, 59, 0.25);
  --fn-green: #16a34a;
  --fn-btn-contrast: #ffffff;
  --fn-cream-bg: #faf8f5;
  --fn-card-bg: #ffffff;
  --fn-surface-alt: #f7f5f0;
  --fn-border: #e6e0d5;
  --fn-border-light: #f0ece3;
  --fn-text-main: #18221c;
  --fn-text-muted: #536257;
  --fn-text-light: #7c8b81;
  --fn-radius-pill: 9999px;
  --fn-radius-lg: 16px;
  --fn-radius-md: 12px;
  --fn-radius-sm: 8px;
  --fn-font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --fn-font-serif: "Playfair Display", Georgia, "Times New Roman", serif;
  --fn-shadow-sm: 0 2px 8px rgba(26, 59, 43, 0.05);
  --fn-shadow-md: 0 10px 26px rgba(26, 59, 43, 0.08);
  --fn-shadow-lg: 0 18px 44px rgba(26, 59, 43, 0.16);
  background-color: var(--fn-cream-bg);
  color: var(--fn-text-main);
  color-scheme: light;
  font-family: var(--fn-font-sans);
  min-height: 100vh;
  width: 100%;
  overflow-x: clip;
  position: relative;
  outline: none;
  font-size: 16px;
  line-height: 1.6;
  padding-bottom: 0;
}

/* On Mobile, add bottom padding so content is not obscured by the sticky bottom nav */
@media (max-width: 768px) {
  .fn-site {
    padding-bottom: 74px;
  }
}

.fn-wrap {
  width: min(1200px, calc(100% - 40px));
  max-width: 100%;
  margin: 0 auto;
}

/* Utilities */
.fn-site .text-amber { color: var(--fn-amber) !important; }
.fn-site .text-green { color: var(--fn-green, #16a34a) !important; }
.fn-site .text-muted { color: var(--fn-text-muted) !important; }
.fn-site .mt-2 { margin-top: 8px !important; }
.fn-site .full-w { width: 100% !important; }
.fn-site .text-center { text-align: center; }

/* ==========================================================================
   TOP GLOBAL ANNOUNCEMENT & STORES HUB BAR
   ========================================================================== */
.fn-topbar {
  background: var(--fn-forest-dark);
  color: #e5ede8;
  font-size: 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  position: relative;
  z-index: 1001;
}

.fn-topbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 0;
  gap: 12px;
}

.fn-hub-back-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--fn-amber);
  text-decoration: none;
  font-weight: 700;
  font-size: 11.5px;
  padding: 3px 10px;
  background: rgba(201, 130, 59, 0.15);
  border-radius: var(--fn-radius-pill);
  transition: all 0.2s ease;
  white-space: nowrap;
}

.fn-hub-back-btn:hover {
  background: var(--fn-amber);
  color: #ffffff;
}

.fn-topbar-promo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.fn-topbar-promo .fn-sep {
  color: rgba(255, 255, 255, 0.3);
}

.fn-topbar-promo .fn-highlight {
  color: var(--fn-amber);
}

.fn-topbar-cta {
  background: none;
  border: none;
  color: #ffffff;
  font-size: 11.5px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  padding: 0;
  text-decoration: underline;
  text-underline-offset: 3px;
  white-space: nowrap;
}

.fn-topbar-cta:hover {
  color: var(--fn-amber);
}

/* ==========================================================================
   TOAST NOTIFICATION
   ========================================================================== */
.fn-toast {
  position: fixed;
  bottom: 84px; /* above mobile bottom nav */
  right: 24px;
  background: var(--fn-forest-dark);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow: var(--fn-shadow-lg);
  padding: 12px 22px;
  border-radius: var(--fn-radius-pill);
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13.5px;
  font-weight: 600;
  z-index: 2100;
  animation: fnSlideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes fnSlideUp {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* ==========================================================================
   MAIN HEADER NAVBAR
   ========================================================================== */
.fn-header {
  background: var(--fn-card-bg);
  color: var(--fn-forest);
  position: sticky;
  top: 0;
  z-index: 1000;
  border-bottom: 1px solid var(--fn-border);
  box-shadow: 0 4px 18px rgba(26, 59, 43, 0.04);
}

.fn-header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 68px;
  gap: 20px;
}

.fn-brand {
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--fn-forest);
}

.fn-logo-svg {
  color: var(--fn-forest);
  flex-shrink: 0;
}

.fn-brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1;
}

.fn-brand-title {
  font-family: var(--fn-font-serif);
  font-size: 24px;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: var(--fn-forest);
}

.fn-brand-sub {
  font-size: 8px;
  letter-spacing: 2px;
  font-weight: 800;
  color: var(--fn-amber);
  margin-top: 3px;
}

.fn-nav-links {
  display: flex;
  align-items: center;
  gap: 26px;
}

.fn-nav-link {
  color: var(--fn-text-main);
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 600;
  transition: color 0.2s ease;
  position: relative;
  padding: 4px 0;
}

.fn-nav-link:hover,
.fn-nav-link.active {
  color: var(--fn-amber);
}

.fn-nav-link.active::after {
  content: "";
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--fn-amber);
  border-radius: 2px;
}

.fn-sale-nav {
  color: var(--fn-amber) !important;
  font-weight: 700;
}

.fn-nav-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.fn-icon-btn {
  background: none;
  border: none;
  color: var(--fn-forest);
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  transition: all 0.2s ease;
}

.fn-icon-btn:hover {
  background: var(--fn-amber-light);
  color: var(--fn-amber);
}

.fn-header-quiz-btn {
  border-radius: var(--fn-radius-pill);
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 12px;
  background: rgba(201, 130, 59, 0.12);
  color: var(--fn-amber);
  font-size: 12px;
  font-weight: 700;
}

.fn-header-quiz-btn:hover {
  background: var(--fn-amber);
  color: #ffffff;
}

.fn-badge-wrap {
  position: relative;
  display: inline-flex;
}

.fn-badge {
  position: absolute;
  top: -7px;
  right: -9px;
  background: var(--fn-amber);
  color: #ffffff;
  font-size: 10px;
  font-weight: 900;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  display: grid;
  place-items: center;
}

.fn-mobile-toggle {
  display: none;
  background: none;
  border: none;
  color: var(--fn-forest);
  cursor: pointer;
  padding: 6px;
  border-radius: 6px;
}

/* ==========================================================================
   MOBILE VERSION STICKY BOTTOM MENU (Shop, Search, Quiz, Wishlist, Bag)
   ========================================================================== */
.fn-mobile-bottom-nav {
  display: none;
}

@media (max-width: 768px) {
  /* HIDE redundant top-menu actions on mobile because they are in the bottom menu */
  .fn-nav-actions .fn-header-search,
  .fn-nav-actions .fn-header-quiz-btn,
  .fn-nav-actions .fn-header-wishlist,
  .fn-nav-actions .fn-header-cart {
    display: none !important;
  }

  .fn-mobile-bottom-nav {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(26, 59, 43, 0.96);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border-top: 1px solid rgba(255, 255, 255, 0.15);
    z-index: 1400;
    padding: 8px 4px max(8px, env(safe-area-inset-bottom));
    box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.2);
  }

  .fn-bottom-btn {
    background: none;
    border: none;
    color: #e5ede8;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    padding: 6px 2px;
    cursor: pointer;
    text-decoration: none;
    font-size: 10.5px;
    font-weight: 700;
    transition: all 0.2s ease;
    -webkit-tap-highlight-color: transparent;
  }

  .fn-bottom-btn:hover,
  .fn-bottom-btn:active {
    color: var(--fn-amber);
  }

  .fn-bottom-highlight {
    color: var(--fn-amber);
  }

  .fn-bottom-highlight .fn-bottom-icon-wrap {
    width: 32px;
    height: 32px;
    background: rgba(201, 130, 59, 0.25);
    border-radius: 50%;
    display: grid;
    place-items: center;
    border: 1px solid rgba(201, 130, 59, 0.4);
  }
}

/* ==========================================================================
   OFF-CANVAS MOBILE DRAWER
   ========================================================================== */
.fn-drawer-overlay {
  position: fixed;
  inset: 0;
  background: rgba(18, 38, 28, 0.65);
  backdrop-filter: blur(4px);
  z-index: 1500;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
}

.fn-drawer-overlay.open {
  opacity: 1;
  pointer-events: auto;
}

.fn-mobile-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(340px, 85vw);
  background: var(--fn-card-bg);
  color: var(--fn-forest);
  z-index: 1600;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: -10px 0 30px rgba(0, 0, 0, 0.2);
  overflow-y: auto;
}

.fn-mobile-drawer.open {
  transform: translateX(0);
}

.fn-drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid var(--fn-border);
}

.fn-close-btn {
  background: none;
  border: none;
  color: var(--fn-forest);
  cursor: pointer;
  padding: 4px;
}

.fn-drawer-links {
  display: flex;
  flex-direction: column;
  padding: 16px 0;
  flex: 1;
}

.fn-drawer-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 24px;
  color: var(--fn-text-main);
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  border-bottom: 1px solid var(--fn-border-light);
  transition: background 0.2s ease, color 0.2s ease;
}

.fn-drawer-link:hover {
  background: var(--fn-amber-light);
  color: var(--fn-amber);
}

.fn-drawer-foot {
  padding: 20px 24px 32px;
  border-top: 1px solid var(--fn-border);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.fn-hub-drawer-btn {
  background: #faf8f5;
  color: var(--fn-forest);
  border: 1px solid var(--fn-border);
  padding: 10px 20px;
  border-radius: var(--fn-radius-pill);
  font-size: 12px;
  font-weight: 700;
  text-align: center;
  text-decoration: none;
  transition: all 0.2s ease;
}

.fn-hub-drawer-btn:hover {
  background: var(--fn-forest);
  color: #ffffff;
}

/* ==========================================================================
   LIVE SEARCH MODAL
   ========================================================================== */
.fn-search-modal {
  background: var(--fn-card-bg);
  border-radius: var(--fn-radius-md);
  max-width: 680px;
  width: 100%;
  max-height: 85vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: var(--fn-shadow-lg);
  animation: fnModalScale 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.fn-search-head {
  padding: 20px 24px;
  border-bottom: 1px solid var(--fn-border);
  display: flex;
  align-items: center;
  gap: 14px;
}

.fn-search-input-wrap {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
  background: #f7f5f0;
  padding: 10px 16px;
  border-radius: var(--fn-radius-pill);
  border: 1.5px solid transparent;
  transition: border-color 0.2s ease;
}

.fn-search-input-wrap:focus-within {
  border-color: var(--fn-forest);
  background: var(--fn-card-bg);
}

.fn-search-input-wrap input {
  flex: 1;
  background: none;
  border: none;
  outline: none;
  font-size: 14.5px;
  color: var(--fn-text-main);
  font-family: inherit;
}

.fn-search-clear {
  background: none;
  border: none;
  color: #a8a29e;
  cursor: pointer;
  padding: 2px;
}

.fn-quick-tags {
  padding: 12px 24px;
  background: #faf8f5;
  border-bottom: 1px solid var(--fn-border-light);
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.fn-quick-label {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--fn-text-muted);
}

.fn-quick-tag {
  background: var(--fn-card-bg);
  border: 1px solid var(--fn-border);
  color: var(--fn-forest);
  padding: 4px 10px;
  border-radius: var(--fn-radius-pill);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.fn-quick-tag:hover {
  border-color: var(--fn-forest);
  background: var(--fn-forest);
  color: #ffffff;
}

.fn-search-results {
  padding: 20px 24px;
  overflow-y: auto;
  max-height: 55vh;
}

.fn-search-count {
  font-size: 12px;
  color: var(--fn-text-muted);
  font-weight: 600;
  margin-bottom: 14px;
}

.fn-search-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.fn-search-item {
  display: grid;
  grid-template-columns: 70px 1fr auto;
  align-items: center;
  gap: 16px;
  padding: 10px;
  border-radius: var(--fn-radius-sm);
  border: 1px solid var(--fn-border-light);
  cursor: pointer;
  transition: all 0.2s ease;
}

.fn-search-item:hover {
  border-color: var(--fn-amber);
  background: var(--fn-amber-light);
}

.fn-search-item img {
  width: 70px;
  height: 70px;
  object-fit: cover;
  border-radius: 6px;
}

.fn-search-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.fn-search-cat {
  font-size: 10px;
  text-transform: uppercase;
  font-weight: 800;
  letter-spacing: 0.5px;
  color: var(--fn-amber);
}

.fn-search-info h4 {
  font-size: 14px;
  font-weight: 700;
  margin: 0;
}

.fn-search-info p {
  font-size: 11.5px;
  color: var(--fn-text-muted);
  margin: 0;
  line-height: 1.3;
}

.fn-search-price {
  font-size: 13px;
  font-weight: 800;
  margin-top: 2px;
}

/* ==========================================================================
   HEADER CAROUSEL SECTION (4 DYNAMIC SLIDES)
   ========================================================================== */
.fn-hero-carousel-section {
  position: relative;
  min-height: clamp(540px, 80vh, 760px);
  overflow: hidden;
  color: #ffffff;
  background: var(--fn-forest-dark);
}

.fn-carousel-track {
  position: relative;
  width: 100%;
  min-height: clamp(540px, 80vh, 760px);
}

.fn-carousel-slide {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  transition: opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1);
}

.fn-hero-bg {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.fn-hero-slide-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 30%;
  transform: scale(1.02);
  transition: transform 10s ease-out;
}

.fn-carousel-slide.active .fn-hero-slide-img {
  transform: scale(1.06);
}

.fn-hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(17, 38, 28, 0.92) 0%,
    rgba(17, 38, 28, 0.78) 45%,
    rgba(17, 38, 28, 0.35) 100%
  );
}

.fn-hero-content {
  position: relative;
  z-index: 2;
  max-width: 680px;
  padding: 60px 0;
}

.fn-hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.22);
  padding: 6px 14px;
  border-radius: var(--fn-radius-pill);
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 22px;
}

.fn-hero-title {
  font-family: var(--fn-font-serif);
  font-size: clamp(2.1rem, 5vw, 3.6rem);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.5px;
  margin: 0 0 20px;
  text-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
}

.fn-hero-sub {
  font-size: clamp(14px, 1.8vw, 17px);
  color: #e2ede6;
  line-height: 1.6;
  margin: 0 0 32px;
  max-width: 540px;
}

.fn-hero-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 40px;
}

.fn-btn-amber {
  background: var(--fn-amber);
  color: #ffffff;
  text-decoration: none;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.5px;
  padding: 14px 28px;
  border-radius: var(--fn-radius-pill);
  transition: all 0.25s ease;
  box-shadow: 0 4px 16px rgba(201, 130, 59, 0.35);
  display: inline-block;
}

.fn-btn-amber:hover {
  background: var(--fn-amber-hover);
  transform: translateY(-2px);
  box-shadow: 0 6px 22px rgba(201, 130, 59, 0.5);
}

.fn-btn-hero-ghost {
  color: #ffffff;
  background: transparent;
  font-size: 13px;
  font-weight: 700;
  padding: 14px 24px;
  border-radius: var(--fn-radius-pill);
  border: 1px solid rgba(255, 255, 255, 0.35);
  backdrop-filter: blur(4px);
  cursor: pointer;
  transition: all 0.25s ease;
  display: inline-block;
  text-decoration: none;
}

.fn-btn-hero-ghost:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: #ffffff;
  transform: translateY(-2px);
}

.fn-hero-stats {
  display: flex;
  align-items: center;
  gap: 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  padding-top: 24px;
}

.fn-stat-box {
  display: flex;
  flex-direction: column;
}

.fn-stat-box strong {
  font-size: 20px;
  font-weight: 800;
  color: var(--fn-amber);
  line-height: 1.1;
}

.fn-stat-box span {
  font-size: 11px;
  color: #d1dfd6;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.fn-stat-divider {
  width: 1px;
  height: 28px;
  background: rgba(255, 255, 255, 0.2);
}

/* CAROUSEL FLOATING ARROWS */
.fn-carousel-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: #ffffff;
  display: grid;
  place-items: center;
  cursor: pointer;
  z-index: 10;
  transition: all 0.25s ease;
}

.fn-carousel-arrow:hover {
  background: var(--fn-amber);
  border-color: var(--fn-amber);
  transform: translateY(-50%) scale(1.1);
}

.fn-carousel-arrow.left {
  left: 24px;
}

.fn-carousel-arrow.right {
  right: 24px;
}

/* CAROUSEL PROGRESS INDICATOR DOTS */
.fn-carousel-pagination {
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 10px;
  z-index: 10;
}

.fn-carousel-dot {
  background: none;
  border: none;
  padding: 6px;
  cursor: pointer;
}

.fn-dot-bar {
  display: block;
  width: 24px;
  height: 4px;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.35);
  transition: all 0.3s ease;
}

.fn-carousel-dot.active .fn-dot-bar {
  width: 44px;
  background: var(--fn-amber);
}

/* ==========================================================================
   CLEAR COLLECTIONS GRID (3 Ritual Suites)
   ========================================================================== */
.fn-section {
  padding: clamp(56px, 8vw, 96px) 0;
}

.fn-section-head {
  margin-bottom: clamp(36px, 5vw, 56px);
}

.fn-eyebrow {
  display: block;
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--fn-amber);
  margin-bottom: 8px;
}

.fn-section-title {
  font-family: var(--fn-font-serif);
  font-size: clamp(1.6rem, 3.5vw, 2.4rem);
  font-weight: 700;
  letter-spacing: 0.5px;
  margin: 0 0 12px;
  color: var(--fn-forest);
}

.fn-sub {
  font-size: clamp(13.5px, 1.6vw, 16px);
  color: var(--fn-text-muted);
  max-width: 620px;
  margin: 0 auto;
  line-height: 1.6;
}

.fn-collections-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.fn-collection-card {
  background: var(--fn-card-bg);
  border-radius: var(--fn-radius-md);
  overflow: hidden;
  border: 1px solid var(--fn-border);
  box-shadow: var(--fn-shadow-sm);
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
}

.fn-collection-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--fn-shadow-md);
  border-color: var(--fn-amber);
}

.fn-col-header-banner {
  padding: 16px 20px;
  background: #f7f5f0;
  border-bottom: 1px solid var(--fn-border-light);
}

.fn-col-micro-tag {
  display: block;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 1px;
  color: var(--fn-amber);
  text-transform: uppercase;
  margin-bottom: 4px;
}

.fn-col-header-banner h3 {
  font-family: var(--fn-font-serif);
  font-size: 17px;
  font-weight: 700;
  color: var(--fn-forest);
  margin: 0;
}

.fn-col-img-wrap {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: #ede8df;
}

.fn-col-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.fn-collection-card:hover .fn-col-img-wrap img {
  transform: scale(1.06);
}

.fn-col-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(26,59,43,0.4) 100%);
}

.fn-col-count-pill {
  position: absolute;
  bottom: 12px;
  left: 14px;
  background: rgba(26, 59, 43, 0.85);
  backdrop-filter: blur(4px);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: var(--fn-radius-pill);
}

.fn-col-footer {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.fn-col-sub {
  font-size: 13px;
  color: var(--fn-text-muted);
  line-height: 1.5;
  margin: 0 0 16px;
  flex: 1;
}

/* ==========================================================================
   TRUST CUES
   ========================================================================== */
.fn-trust-section {
  background: var(--fn-card-bg);
  border-top: 1px solid var(--fn-border);
  border-bottom: 1px solid var(--fn-border);
  padding: 44px 0;
}

.fn-trust-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
}

.fn-trust-card {
  display: flex;
  align-items: center;
  gap: 18px;
}

.fn-trust-icon-box {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  background: var(--fn-amber-light);
  border: 1px solid rgba(201, 130, 59, 0.25);
  display: grid;
  place-items: center;
  color: var(--fn-amber);
  flex-shrink: 0;
}

.fn-trust-text h3 {
  font-size: 13.5px;
  font-weight: 800;
  letter-spacing: 0.5px;
  color: var(--fn-forest);
  margin: 0 0 4px;
}

.fn-trust-text p {
  font-size: 12.5px;
  color: var(--fn-text-muted);
  margin: 0;
  line-height: 1.4;
}

/* ==========================================================================
   PROMOTIONAL RHYTHM (STARTER KIT BANNER)
   ========================================================================== */
.fn-promo-section {
  padding: 20px 0 50px;
}

.fn-promo-card {
  background: linear-gradient(135deg, var(--fn-forest) 0%, var(--fn-forest-dark) 100%);
  color: #ffffff;
  border-radius: var(--fn-radius-lg);
  padding: clamp(32px, 5vw, 48px);
  display: grid;
  grid-template-columns: 0.85fr 1.3fr 0.85fr;
  gap: 32px;
  align-items: center;
  box-shadow: var(--fn-shadow-md);
  position: relative;
  overflow: hidden;
}

.fn-promo-card::before {
  content: "";
  position: absolute;
  top: -40%;
  left: -20%;
  width: 140%;
  height: 180%;
  background: radial-gradient(circle, rgba(201, 130, 59, 0.15) 0%, rgba(201, 130, 59, 0) 65%);
  pointer-events: none;
}

.fn-promo-badge-tag {
  display: inline-block;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.5px;
  color: var(--fn-amber);
  margin-bottom: 6px;
}

.fn-promo-col-left h3 {
  font-family: var(--fn-font-serif);
  font-size: 18px;
  font-weight: 700;
  margin: 0 0 14px;
}

.fn-mini-kit-img {
  aspect-ratio: 4 / 3;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.3);
}

.fn-mini-kit-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.fn-promo-tag {
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--fn-amber);
  margin-bottom: 6px;
  display: block;
}

.fn-promo-col-center h2 {
  font-family: var(--fn-font-serif);
  font-size: clamp(22px, 2.5vw, 30px);
  font-weight: 700;
  margin: 0 0 12px;
  line-height: 1.25;
}

.fn-promo-text {
  font-size: 13.5px;
  color: #e2ede6;
  line-height: 1.55;
  margin: 0 0 18px;
}

.fn-promo-features {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12.5px;
  color: #c4d7cb;
}

.fn-promo-col-right {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}

.fn-promo-price-box {
  display: flex;
  flex-direction: column;
}

.fn-price-orig {
  font-size: 14px;
  color: #9cb1a5;
  text-decoration: line-through;
}

.fn-price-curr {
  font-size: 32px;
  font-weight: 900;
  color: #ffffff;
  line-height: 1;
}

.fn-discount-pill {
  display: inline-block;
  background: var(--fn-amber);
  color: #ffffff;
  font-size: 10.5px;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: var(--fn-radius-pill);
  margin-top: 6px;
}

.fn-btn-white-pill {
  background: var(--fn-card-bg);
  color: var(--fn-forest);
  border: none;
  padding: 12px 24px;
  border-radius: var(--fn-radius-pill);
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.5px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s ease;
}

.fn-btn-white-pill:hover {
  background: var(--fn-amber);
  color: #ffffff;
  transform: translateY(-2px);
}

/* ==========================================================================
   FEATURED PRODUCTS & FILTER TABS
   ========================================================================== */
.fn-filter-tabs {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 24px;
  flex-wrap: wrap;
}

.fn-filter-tab {
  background: var(--fn-card-bg);
  border: 1px solid var(--fn-border);
  color: var(--fn-text-muted);
  padding: 8px 18px;
  border-radius: var(--fn-radius-pill);
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.fn-filter-tab:hover {
  border-color: var(--fn-forest);
  color: var(--fn-forest);
}

.fn-filter-tab.active {
  background: var(--fn-forest);
  color: #ffffff;
  border-color: var(--fn-forest);
}

.fn-featured-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.fn-product-card {
  background: var(--fn-card-bg);
  border: 1px solid var(--fn-border);
  border-radius: var(--fn-radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: var(--fn-shadow-sm);
  transition: all 0.25s ease;
  cursor: pointer;
}

.fn-product-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--fn-shadow-md);
  border-color: var(--fn-amber);
}

.fn-prod-img-box {
  position: relative;
  aspect-ratio: 1;
  background: #f7f4ed;
  overflow: hidden;
}

.fn-prod-img-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.fn-product-card:hover .fn-prod-img-box img {
  transform: scale(1.05);
}

.fn-prod-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: var(--fn-card-bg);
  border: 1px solid var(--fn-border);
  color: var(--fn-forest);
  font-size: 10px;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: var(--fn-radius-pill);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
}

.fn-wish-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  background: var(--fn-card-bg);
  border: 1px solid var(--fn-border);
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: all 0.2s ease;
  z-index: 2;
}

.fn-wish-btn:hover {
  background: var(--fn-card-bg);
  transform: scale(1.1);
}

.fn-quick-view-overlay {
  position: absolute;
  inset: 0;
  background: rgba(18, 38, 28, 0.25);
  display: grid;
  place-items: center;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.fn-quick-view-overlay span {
  background: var(--fn-card-bg);
  color: var(--fn-forest);
  font-size: 11.5px;
  font-weight: 800;
  padding: 6px 14px;
  border-radius: var(--fn-radius-pill);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.fn-product-card:hover .fn-quick-view-overlay {
  opacity: 1;
}

.fn-prod-body {
  padding: 18px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.fn-prod-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}

.fn-prod-cat {
  font-size: 10.5px;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--fn-amber);
}

.fn-prod-rating {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11.5px;
  font-weight: 700;
}

.fn-prod-rating small {
  color: var(--fn-text-light);
}

.fn-prod-title {
  font-size: 15.5px;
  font-weight: 700;
  margin: 0 0 6px;
  line-height: 1.3;
}

.fn-prod-desc {
  font-size: 12px;
  color: var(--fn-text-muted);
  line-height: 1.4;
  margin: 0 0 8px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.fn-prod-hero-botanical {
  display: block;
  font-size: 11px;
  color: var(--fn-forest);
  font-weight: 700;
  margin-bottom: 12px;
}

.fn-prod-price-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 14px;
  margin-top: auto;
}

.fn-prod-price {
  font-size: 18px;
  font-weight: 900;
  color: var(--fn-forest);
}

.fn-prod-orig {
  font-size: 13px;
  color: var(--fn-text-light);
  text-decoration: line-through;
}

.fn-btn-amber-add {
  background: var(--fn-forest);
  color: #ffffff;
  border: none;
  padding: 10px 16px;
  border-radius: var(--fn-radius-pill);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.5px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: all 0.2s ease;
}

.fn-btn-amber-add:hover {
  background: var(--fn-amber);
  color: #ffffff;
}

.fn-btn-amber-sm {
  background: var(--fn-amber);
  color: #ffffff;
  border: none;
  padding: 8px 16px;
  border-radius: var(--fn-radius-pill);
  font-size: 11.5px;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
}

.fn-btn-amber-sm:hover {
  background: var(--fn-amber-hover);
}

/* ==========================================================================
   INTERACTIVE 4-STEP GLOW RITUAL BUILDER STUDIO
   ========================================================================== */
.fn-routine-section {
  background: #f4efe6;
  border-top: 1px solid var(--fn-border);
  border-bottom: 1px solid var(--fn-border);
}

.fn-routine-grid {
  display: grid;
  grid-template-columns: 1.35fr 0.65fr;
  gap: 28px;
  align-items: start;
}

.fn-routine-steps {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.fn-step-box {
  background: var(--fn-card-bg);
  border: 1px solid var(--fn-border);
  border-radius: var(--fn-radius-md);
  padding: 20px 24px;
  box-shadow: var(--fn-shadow-sm);
}

.fn-step-badge {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1px;
  color: var(--fn-amber);
  margin-bottom: 12px;
}

.fn-step-badge span {
  background: var(--fn-forest);
  color: #ffffff;
  padding: 2px 8px;
  border-radius: var(--fn-radius-pill);
  margin-right: 6px;
}

.fn-step-options {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.fn-step-btn {
  background: #faf8f5;
  border: 1.5px solid var(--fn-border);
  border-radius: var(--fn-radius-sm);
  padding: 12px 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  text-align: left;
  transition: all 0.2s ease;
}

.fn-step-btn:hover {
  border-color: var(--fn-forest);
}

.fn-step-btn.active {
  border-color: var(--fn-forest);
  background: var(--fn-card-bg);
  box-shadow: 0 4px 14px rgba(26, 59, 43, 0.08);
}

.fn-step-btn-info strong {
  display: block;
  font-size: 13px;
  color: var(--fn-text-main);
  line-height: 1.3;
}

.fn-step-btn-info small {
  font-size: 11px;
  color: var(--fn-text-muted);
}

.fn-step-price {
  font-size: 13px;
  font-weight: 800;
  color: var(--fn-forest);
  margin-left: 8px;
}

/* ROUTINE SUMMARY CARD */
.fn-routine-summary {
  background: var(--fn-card-bg);
  border: 1px solid var(--fn-border);
  border-radius: var(--fn-radius-md);
  padding: 28px;
  box-shadow: var(--fn-shadow-md);
  position: sticky;
  top: 90px;
}

.fn-summary-tag {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.5px;
  color: var(--fn-amber);
  margin-bottom: 4px;
  display: block;
}

.fn-routine-summary h3 {
  font-family: var(--fn-font-serif);
  font-size: 20px;
  font-weight: 700;
  color: var(--fn-forest);
  margin: 0 0 18px;
  border-bottom: 1px solid var(--fn-border);
  padding-bottom: 12px;
}

.fn-routine-visual-tray {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-bottom: 20px;
}

.fn-vis-slot {
  background: #faf8f5;
  border: 1px solid var(--fn-border);
  border-radius: 6px;
  padding: 6px;
  text-align: center;
}

.fn-vis-slot img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 4px;
}

.fn-vis-slot span {
  display: block;
  font-size: 9px;
  font-weight: 700;
  color: var(--fn-text-muted);
  margin-top: 4px;
}

.fn-summary-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
}

.fn-sum-item {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 12.5px;
  border-bottom: 1px dashed var(--fn-border-light);
  padding-bottom: 6px;
}

.fn-sum-item span {
  color: var(--fn-text-muted);
}

.fn-sum-item strong {
  text-align: right;
  color: var(--fn-forest);
}

.fn-sum-pricing {
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: #faf8f5;
  padding: 16px;
  border-radius: 8px;
}

.fn-sum-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--fn-text-muted);
}

.fn-sum-row.highlight {
  color: #16a34a;
  font-weight: 700;
}

.fn-strike {
  text-decoration: line-through;
}

.fn-sum-total-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  border-top: 1px solid var(--fn-border);
  padding-top: 10px;
}

.fn-sum-total-row span {
  font-size: 13px;
  font-weight: 700;
}

.fn-sum-total-row strong {
  font-size: 24px;
  font-weight: 900;
  color: var(--fn-forest);
}

.fn-btn-amber-full {
  background: var(--fn-amber);
  color: #ffffff;
  border: none;
  padding: 12px 24px;
  border-radius: var(--fn-radius-pill);
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.5px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  transition: all 0.2s ease;
  text-decoration: none;
}

.fn-btn-amber-full:hover {
  background: var(--fn-amber-hover);
  transform: translateY(-1px);
}

.fn-summary-guarantee {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 11px;
  color: var(--fn-text-muted);
  font-weight: 600;
  margin-top: 4px;
}

/* ==========================================================================
   BOTANICAL INGREDIENTS GLOSSARY
   ========================================================================== */
.fn-ingredients-section {
  background: var(--fn-cream-bg);
}

.fn-ingredients-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 22px;
}

.fn-ing-card {
  background: var(--fn-card-bg);
  border: 1px solid var(--fn-border);
  border-radius: var(--fn-radius-md);
  padding: 24px 20px;
  display: flex;
  flex-direction: column;
  box-shadow: var(--fn-shadow-sm);
  transition: all 0.25s ease;
  cursor: pointer;
}

.fn-ing-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--fn-shadow-md);
  border-color: var(--fn-amber);
}

.fn-ing-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.fn-ing-header h4 {
  font-family: var(--fn-font-serif);
  font-size: 18px;
  font-weight: 700;
  color: var(--fn-forest);
  margin: 0;
}

.fn-ing-scientific {
  font-style: italic;
  font-size: 11.5px;
  color: var(--fn-text-light);
  margin-bottom: 8px;
}

.fn-ing-origin {
  font-size: 11px;
  font-weight: 700;
  color: var(--fn-amber);
  margin-bottom: 10px;
}

.fn-ing-card p {
  font-size: 12.5px;
  color: var(--fn-text-muted);
  line-height: 1.55;
  margin: 0 0 16px;
  flex: 1;
}

.fn-ing-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid var(--fn-border-light);
  padding-top: 12px;
  font-size: 11px;
}

.fn-ing-footer strong {
  color: var(--fn-forest);
}

.fn-ing-learn {
  color: var(--fn-amber);
  font-weight: 700;
}

/* ==========================================================================
   SKINCARE GUIDES & JOURNAL
   ========================================================================== */
.fn-guides-section {
  background: var(--fn-card-bg);
  border-top: 1px solid var(--fn-border);
}

.fn-guides-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 36px;
}

.fn-guide-card {
  background: #faf8f5;
  border: 1px solid var(--fn-border);
  border-radius: var(--fn-radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: var(--fn-shadow-sm);
  transition: all 0.25s ease;
}

.fn-guide-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--fn-shadow-md);
}

.fn-guide-img {
  position: relative;
  aspect-ratio: 16 / 9;
  background: #ede8df;
  overflow: hidden;
}

.fn-guide-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.fn-guide-card:hover .fn-guide-img img {
  transform: scale(1.05);
}

.fn-guide-badge {
  position: absolute;
  top: 14px;
  left: 14px;
  background: rgba(26, 59, 43, 0.85);
  backdrop-filter: blur(4px);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: var(--fn-radius-pill);
}

.fn-guide-body {
  padding: 24px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.fn-guide-meta {
  font-size: 11.5px;
  color: var(--fn-text-light);
  font-weight: 600;
  margin-bottom: 8px;
}

.fn-guide-body h3 {
  font-family: var(--fn-font-serif);
  font-size: 19px;
  font-weight: 700;
  color: var(--fn-forest);
  margin: 0 0 10px;
  line-height: 1.35;
}

.fn-guide-body p {
  font-size: 13.5px;
  color: var(--fn-text-muted);
  line-height: 1.6;
  margin: 0 0 20px;
  flex: 1;
}

.fn-guide-link {
  background: none;
  border: none;
  color: var(--fn-amber);
  font-size: 13px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  padding: 0;
  transition: gap 0.2s ease;
  align-self: flex-start;
}

.fn-guide-link:hover {
  gap: 10px;
}

/* ==========================================================================
   FOOTER (FOREST GREEN)
   ========================================================================== */
.fn-footer {
  background: var(--fn-forest-dark);
  color: #ffffff;
  padding: 60px 0 0;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.fn-footer-grid {
  display: grid;
  grid-template-columns: 1.4fr 0.8fr 0.8fr 0.8fr;
  gap: 40px;
  padding-bottom: 50px;
}

.fn-footer-brand-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.fn-footer-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #ffffff;
}

.fn-footer-brand .fn-brand-title {
  color: #ffffff;
}

.fn-footer-brand-col h4 {
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.5px;
  margin: 6px 0 0;
}

.fn-footer-brand-col p {
  font-size: 13px;
  color: #b0c2b7;
  line-height: 1.5;
  margin: 0;
}

.fn-news-form {
  display: flex;
  gap: 8px;
  max-width: 360px;
  margin-top: 6px;
}

.fn-news-form input {
  flex: 1;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #ffffff;
  padding: 10px 16px;
  border-radius: var(--fn-radius-pill);
  font-size: 13px;
  outline: none;
}

.fn-news-form input:focus {
  border-color: var(--fn-amber);
}

.fn-news-form button {
  background: var(--fn-amber);
  color: #ffffff;
  border: none;
  padding: 10px 20px;
  border-radius: var(--fn-radius-pill);
  font-size: 12px;
  font-weight: 800;
  cursor: pointer;
}

.fn-footer-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.fn-footer-col h4 {
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 1px;
  text-transform: uppercase;
  margin: 0 0 6px;
  color: #ffffff;
}

.fn-footer-col a {
  color: #b0c2b7;
  font-size: 13.5px;
  text-decoration: none;
  transition: color 0.2s ease;
}

.fn-footer-col a:hover {
  color: var(--fn-amber);
}

.fn-hub-footer-link {
  color: var(--fn-amber) !important;
  font-weight: 700;
  margin-top: 8px;
}

.fn-social-icons {
  display: flex;
  gap: 14px;
}

.fn-social-icons a {
  color: #b0c2b7;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
}

.fn-social-icons a:hover {
  color: var(--fn-amber);
}

.fn-social-sub {
  font-size: 11.5px;
  color: #8fa597;
  margin: 0;
}

.fn-subfooter {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 22px 0;
  font-size: 12px;
  color: #8fa597;
}

.fn-subfooter-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.fn-subfooter-inner p {
  margin: 0;
}

.fn-subfooter-links {
  display: flex;
  gap: 18px;
}

.fn-subfooter-links a {
  color: #8fa597;
  text-decoration: none;
}

.fn-subfooter-links a:hover {
  color: #ffffff;
}

/* ==========================================================================
   CART & WISHLIST DRAWERS
   ========================================================================== */
.fn-cart-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(400px, 92vw);
  background: var(--fn-card-bg);
  color: var(--fn-text-main);
  z-index: 1600;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: -10px 0 30px rgba(0, 0, 0, 0.2);
}

.fn-cart-drawer.open {
  transform: translateX(0);
}

.fn-cart-head {
  padding: 20px 24px;
  border-bottom: 1px solid var(--fn-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.fn-cart-head h3 {
  font-family: var(--fn-font-serif);
  font-size: 18px;
  font-weight: 700;
  color: var(--fn-forest);
  margin: 0;
}

.fn-cart-head button {
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
}

.fn-cart-body {
  padding: 20px 24px;
  overflow-y: auto;
  flex: 1;
}

.fn-cart-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.fn-cart-item {
  display: grid;
  grid-template-columns: 64px 1fr;
  gap: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--fn-border-light);
}

.fn-cart-item img {
  width: 64px;
  height: 64px;
  border-radius: 6px;
  object-fit: cover;
  background: #f5f2eb;
}

.fn-cart-item-info h4 {
  font-size: 14px;
  font-weight: 700;
  margin: 0 0 4px;
}

.fn-cart-item-price {
  font-size: 13.5px;
  font-weight: 800;
  color: var(--fn-forest);
  margin-bottom: 8px;
  display: block;
}

.fn-cart-qty-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.fn-cart-qty-row button {
  background: #faf8f5;
  border: 1px solid var(--fn-border);
  width: 24px;
  height: 24px;
  border-radius: 4px;
  display: grid;
  place-items: center;
  cursor: pointer;
}

.fn-cart-qty-row span {
  font-size: 12px;
  font-weight: 800;
  min-width: 18px;
  text-align: center;
}

.fn-trash-link {
  background: none !important;
  border: none !important;
  color: #ef4444;
  cursor: pointer;
  margin-left: 8px;
  padding: 2px;
}

.fn-cart-foot {
  padding: 20px 24px;
  background: #faf8f5;
  border-top: 1px solid var(--fn-border);
}

.fn-cart-total-row {
  display: flex;
  justify-content: space-between;
  font-size: 16px;
  font-weight: 900;
  color: var(--fn-forest);
  margin-bottom: 6px;
}

.fn-shipping-calc {
  font-size: 12px;
  color: var(--fn-text-muted);
  margin: 0 0 16px;
}

.fn-empty-cart {
  text-align: center;
  padding: 48px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.fn-empty-cart h4 {
  font-size: 16px;
  margin: 14px 0 6px;
}

.fn-empty-cart p {
  font-size: 13px;
  color: var(--fn-text-muted);
  max-width: 260px;
  line-height: 1.5;
  margin: 0 0 16px;
}

.fn-wish-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 8px;
}

/* ==========================================================================
   MODALS (Quick View, Quiz, Ingredient Monograph, Guides)
   ========================================================================== */
.fn-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(17, 38, 28, 0.72);
  backdrop-filter: blur(5px);
  z-index: 1700;
  display: grid;
  place-items: center;
  padding: 20px;
  overflow-y: auto;
}

.fn-modal-card {
  background: var(--fn-card-bg);
  border-radius: var(--fn-radius-md);
  max-width: 640px;
  width: 100%;
  padding: 32px;
  position: relative;
  box-shadow: var(--fn-shadow-lg);
  max-height: 90vh;
  overflow-y: auto;
  animation: fnModalScale 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes fnModalScale {
  from { transform: scale(0.95); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.fn-modal-close {
  position: absolute;
  top: 16px;
  right: 16px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: var(--fn-text-muted);
  transition: color 0.2s ease;
  z-index: 5;
}

.fn-modal-close:hover {
  color: var(--fn-text-main);
}

/* QUICK VIEW MODAL */
.fn-modal-grid {
  display: grid;
  grid-template-columns: 1fr 1.25fr;
  gap: 28px;
  align-items: start;
}

.fn-modal-img img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: var(--fn-radius-sm);
  background: #f5f2eb;
}

.fn-pill {
  display: inline-block;
  background: var(--fn-amber-light);
  border: 1px solid rgba(201, 130, 59, 0.3);
  color: var(--fn-amber);
  font-size: 10.5px;
  font-weight: 800;
  text-transform: uppercase;
  padding: 2px 8px;
  border-radius: var(--fn-radius-pill);
  margin-bottom: 6px;
}

.fn-modal-info h2 {
  font-family: var(--fn-font-serif);
  font-size: 22px;
  font-weight: 700;
  color: var(--fn-forest);
  margin: 0 0 6px;
}

.fn-modal-rating-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  margin-bottom: 12px;
}

.fn-modal-rating-row strong {
  color: var(--fn-forest);
}

.fn-modal-rating-row span {
  color: var(--fn-text-light);
}

.fn-modal-desc {
  font-size: 13px;
  color: var(--fn-text-muted);
  line-height: 1.55;
  margin-bottom: 12px;
}

.fn-modal-botanical-tag {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--fn-forest);
  background: #faf8f5;
  padding: 6px 10px;
  border-radius: 6px;
  margin-bottom: 14px;
}

.fn-modal-price-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 16px;
}

.fn-modal-price-row strong {
  font-size: 22px;
  font-weight: 900;
  color: var(--fn-forest);
}

.fn-modal-price-row span {
  font-size: 14px;
  color: var(--fn-text-light);
  text-decoration: line-through;
}

.fn-volume-tag {
  font-size: 11.5px;
  color: var(--fn-text-muted);
  margin-left: auto;
}

.fn-features-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12px;
  margin-bottom: 24px;
  background: #faf8f5;
  padding: 12px;
  border-radius: 6px;
}

.fn-features-list div {
  display: flex;
  align-items: center;
  gap: 8px;
}

.fn-modal-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.fn-btn-outline-pill {
  background: transparent;
  color: var(--fn-forest);
  border: 1px solid var(--fn-border);
  padding: 10px 20px;
  border-radius: var(--fn-radius-pill);
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: all 0.2s ease;
}

.fn-btn-outline-pill:hover {
  border-color: var(--fn-forest);
  background: #faf8f5;
}

/* SKIN QUIZ MODAL */
.fn-quiz-modal {
  max-width: 580px;
}

.fn-quiz-content h2 {
  font-family: var(--fn-font-serif);
  font-size: 22px;
  font-weight: 700;
  color: var(--fn-forest);
  margin: 6px 0 8px;
}

.fn-quiz-content p {
  font-size: 13.5px;
  color: var(--fn-text-muted);
  margin: 0 0 20px;
  line-height: 1.5;
}

.fn-quiz-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.fn-form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.fn-form-group label {
  font-size: 13px;
  font-weight: 800;
  color: var(--fn-forest);
}

.fn-quiz-pill-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.fn-quiz-pill {
  background: #faf8f5;
  border: 1.5px solid var(--fn-border);
  border-radius: var(--fn-radius-pill);
  padding: 8px 14px;
  font-size: 12px;
  font-weight: 600;
  color: var(--fn-text-main);
  cursor: pointer;
  transition: all 0.2s ease;
}

.fn-quiz-pill:hover {
  border-color: var(--fn-forest);
}

.fn-quiz-pill.active {
  background: var(--fn-forest);
  color: #ffffff;
  border-color: var(--fn-forest);
}

.fn-quiz-result-box {
  background: #faf8f5;
  border: 1.5px solid rgba(201, 130, 59, 0.3);
  border-radius: var(--fn-radius-sm);
  padding: 16px;
}

.fn-quiz-result-box h4 {
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--fn-amber);
  margin: 0 0 10px;
}

.fn-matched-pair {
  display: grid;
  grid-template-columns: 56px 1fr;
  gap: 14px;
  align-items: center;
}

.fn-matched-pair img {
  width: 56px;
  height: 56px;
  border-radius: 6px;
  object-fit: cover;
}

.fn-matched-pair strong {
  display: block;
  font-size: 13.5px;
  color: var(--fn-forest);
  margin-bottom: 2px;
}

.fn-matched-pair p {
  font-size: 12px;
  color: var(--fn-text-muted);
  margin: 0;
  line-height: 1.4;
}

/* INGREDIENT MONOGRAPH MODAL */
.fn-ingredient-modal {
  max-width: 520px;
}

.fn-ing-modal-content h2 {
  font-family: var(--fn-font-serif);
  font-size: 24px;
  font-weight: 700;
  color: var(--fn-forest);
  margin: 4px 0 2px;
}

.fn-ing-modal-scientific {
  font-style: italic;
  font-size: 12.5px;
  color: var(--fn-text-light);
  display: block;
  margin-bottom: 18px;
}

.fn-ing-modal-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 18px;
}

.fn-ing-stat-box {
  background: #faf8f5;
  border: 1px solid var(--fn-border);
  padding: 10px 14px;
  border-radius: 6px;
  display: flex;
  flex-direction: column;
}

.fn-ing-stat-box strong {
  font-size: 10.5px;
  font-weight: 800;
  text-transform: uppercase;
  color: var(--fn-amber);
}

.fn-ing-stat-box span {
  font-size: 12.5px;
  color: var(--fn-forest);
  font-weight: 600;
}

.fn-ing-modal-body {
  font-size: 14px;
  color: var(--fn-text-muted);
  line-height: 1.6;
  margin-bottom: 20px;
}

.fn-ing-modal-product {
  background: var(--fn-amber-light);
  border: 1px solid rgba(201, 130, 59, 0.3);
  padding: 12px 16px;
  border-radius: 6px;
  font-size: 12.5px;
  margin-bottom: 22px;
}

.fn-ing-modal-product span {
  display: block;
  font-size: 11px;
  color: var(--fn-text-muted);
}

.fn-ing-modal-product strong {
  color: var(--fn-forest);
  font-size: 13.5px;
}

/* EDITORIAL GUIDE MODAL */
.fn-guide-modal {
  max-width: 720px;
  padding: 36px;
}

.fn-article-content h2 {
  font-family: var(--fn-font-serif);
  font-size: clamp(22px, 3.5vw, 30px);
  font-weight: 700;
  color: var(--fn-forest);
  margin: 6px 0 10px;
  line-height: 1.25;
}

.fn-article-meta {
  font-size: 12px;
  color: var(--fn-text-light);
  font-weight: 600;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.fn-article-hero-img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: var(--fn-radius-sm);
  margin-bottom: 24px;
}

.fn-article-body {
  font-size: 14.5px;
  line-height: 1.7;
  color: #374151;
}

.fn-article-body .fn-lead {
  font-size: 16px;
  font-weight: 500;
  color: var(--fn-forest);
  margin-bottom: 20px;
}

.fn-article-body h3 {
  font-family: var(--fn-font-serif);
  font-size: 18px;
  font-weight: 700;
  color: var(--fn-forest);
  margin: 24px 0 8px;
}

.fn-article-body p {
  margin: 0 0 16px;
}

.fn-article-foot {
  margin-top: 28px;
  padding-top: 20px;
  border-top: 1px solid var(--fn-border);
  text-align: center;
}

/* ==========================================================================
   RESPONSIVE MEDIA QUERIES
   ========================================================================== */
@media (max-width: 1100px) {
  .fn-featured-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .fn-ingredients-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .fn-routine-grid {
    grid-template-columns: 1fr;
  }

  .fn-routine-summary {
    position: static;
  }
}

@media (max-width: 900px) {
  .fn-collections-grid,
  .fn-trust-grid,
  .fn-guides-grid,
  .fn-footer-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .fn-promo-card {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .fn-promo-col-right {
    align-items: center;
  }

  .fn-hero-content {
    padding: 40px 0;
  }
}

@media (max-width: 768px) {
  .fn-nav-links {
    display: none;
  }

  .fn-mobile-toggle {
    display: block;
  }

  .fn-topbar-promo .fn-sep,
  .fn-topbar-promo .fn-highlight {
    display: none;
  }

  .fn-modal-grid {
    grid-template-columns: 1fr;
  }

  .fn-step-options {
    grid-template-columns: 1fr;
  }

  .fn-search-item {
    grid-template-columns: 60px 1fr;
  }

  .fn-search-item .fn-btn-amber-sm {
    grid-column: 1 / -1;
  }

  .fn-carousel-arrow {
    width: 38px;
    height: 38px;
  }

  .fn-carousel-arrow.left {
    left: 12px;
  }

  .fn-carousel-arrow.right {
    right: 12px;
  }
}

@media (max-width: 580px) {
  .fn-wrap {
    width: calc(100% - 28px);
  }

  .fn-hero-title {
    font-size: 26px;
  }

  .fn-featured-grid {
    grid-template-columns: 1fr;
  }

  .fn-ingredients-grid {
    grid-template-columns: 1fr;
  }

  .fn-modal-card {
    padding: 24px 18px;
  }

  .fn-hero-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .fn-btn-amber,
  .fn-btn-hero-ghost {
    text-align: center;
  }

  .fn-hero-stats {
    flex-wrap: wrap;
    gap: 16px;
  }

  .fn-stat-divider {
    display: none;
  }

  .fn-topbar-cta {
    display: none;
  }
}

@media (max-width: 360px) {
  .fn-brand-title {
    font-size: 20px;
  }
}

/* ==========================================================================
   FLOATING TOOLBAR CLEARANCE
   ========================================================================== */
.fn-site .fn-subfooter {
  padding-bottom: 92px;
}

@media (max-width: 768px) {
  .fn-site .fn-subfooter {
    padding-bottom: 112px;
  }
}

/* ==========================================================================
   LIGHT MOOD POLISH & EXPLICIT DAYLIGHT TOKENS
   ========================================================================== */
:root[data-theme-mood="light"] .fn-site,
:root[data-theme-mood="light"] .demo-canvas .fn-site,
html.light .fn-site,
html.light .demo-canvas .fn-site {
  --fn-forest: #1a3b2b;
  --fn-forest-dark: #11261c;
  --fn-forest-light: #244e39;
  --fn-amber: #c9823b;
  --fn-amber-hover: #b8732e;
  --fn-amber-ink: #a2611f;
  --fn-amber-light: #fef8f0;
  --fn-amber-glow: rgba(201, 130, 59, 0.25);
  --fn-green: #15803d;
  --fn-btn-contrast: #ffffff;
  --fn-cream-bg: var(--theme-bg-base, #faf8f5);
  --fn-card-bg: var(--theme-bg-card, #ffffff);
  --fn-surface-alt: var(--theme-bg-surface, #f7f5f0);
  --fn-border: var(--theme-border, #e5dfd3);
  --fn-border-light: #efeae0;
  --fn-text-main: var(--theme-text-primary, #18221c);
  --fn-text-muted: var(--theme-text-secondary, #4a5a4f);
  --fn-text-light: var(--theme-text-muted, #69796e);
  color-scheme: light;
  background-color: var(--fn-cream-bg);
  color: var(--fn-text-main);
}

:root[data-theme-mood="light"] .fn-site .fn-header,
:root[data-theme-mood="light"] .demo-canvas .fn-site .fn-header,
html.light .fn-site .fn-header {
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(10px);
}

:root[data-theme-mood="light"] .fn-site .fn-eyebrow,
:root[data-theme-mood="light"] .demo-canvas .fn-site .fn-eyebrow,
:root[data-theme-mood="light"] .fn-site .fn-col-micro-tag,
:root[data-theme-mood="light"] .demo-canvas .fn-site .fn-col-micro-tag,
:root[data-theme-mood="light"] .fn-site .fn-prod-cat,
:root[data-theme-mood="light"] .demo-canvas .fn-site .fn-prod-cat,
:root[data-theme-mood="light"] .fn-site .fn-ing-origin,
:root[data-theme-mood="light"] .demo-canvas .fn-site .fn-ing-origin,
:root[data-theme-mood="light"] .fn-site .fn-ing-learn,
:root[data-theme-mood="light"] .demo-canvas .fn-site .fn-ing-learn,
:root[data-theme-mood="light"] .fn-site .fn-summary-tag,
:root[data-theme-mood="light"] .demo-canvas .fn-site .fn-summary-tag,
:root[data-theme-mood="light"] .fn-site .fn-search-cat,
:root[data-theme-mood="light"] .demo-canvas .fn-site .fn-search-cat,
html.light .fn-site .fn-eyebrow,
html.light .fn-site .fn-col-micro-tag,
html.light .fn-site .fn-prod-cat,
html.light .fn-site .fn-ing-origin,
html.light .fn-site .fn-ing-learn,
html.light .fn-site .fn-summary-tag,
html.light .fn-site .fn-search-cat {
  color: var(--fn-amber-ink);
}

:root[data-theme-mood="light"] .fn-site .fn-search-input-wrap input,
:root[data-theme-mood="light"] .demo-canvas .fn-site .fn-search-input-wrap input,
html.light .fn-site .fn-search-input-wrap input {
  background: transparent;
  color: var(--fn-text-main);
}

/* ==========================================================================
   DARK MOOD SUPPORT (DEEP BOTANICAL FOREST & WARM AMBER)
   ========================================================================== */
:root[data-theme-mood="dark"] .fn-site,
:root[data-theme-mood="dark"] .demo-canvas .fn-site,
html.dark .fn-site,
html.dark .demo-canvas .fn-site {
  --fn-forest: var(--theme-text-primary, #f2f5f2);
  --fn-forest-dark: #070c09;
  --fn-forest-light: #1e3b2c;
  --fn-amber: #e29d54;
  --fn-amber-hover: #c9823b;
  --fn-amber-ink: #e29d54;
  --fn-amber-light: rgba(226, 157, 84, 0.14);
  --fn-amber-glow: rgba(226, 157, 84, 0.32);
  --fn-green: #4ade80;
  --fn-btn-contrast: #0b110d;
  --fn-cream-bg: var(--theme-bg-base, #0b110d);
  --fn-card-bg: var(--theme-bg-surface, #121c16);
  --fn-surface-alt: var(--theme-bg-card, #18251d);
  --fn-border: var(--theme-border, rgba(255, 255, 255, 0.12));
  --fn-border-light: rgba(255, 255, 255, 0.08);
  --fn-text-main: var(--theme-text-primary, #f2f5f2);
  --fn-text-muted: var(--theme-text-secondary, #b9c7bd);
  --fn-text-light: var(--theme-text-muted, #8ea194);
  --fn-shadow-sm: 0 4px 14px rgba(0, 0, 0, 0.3);
  --fn-shadow-md: 0 12px 28px rgba(0, 0, 0, 0.42);
  --fn-shadow-lg: 0 22px 54px rgba(0, 0, 0, 0.58);
  color-scheme: dark;
  background-color: var(--fn-cream-bg);
  color: var(--fn-text-main);
}

/* Dark Header, Topbar & Navigation */
:root[data-theme-mood="dark"] .fn-site .fn-header,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-header,
html.dark .fn-site .fn-header {
  background: color-mix(in srgb, var(--fn-card-bg) 94%, transparent);
  backdrop-filter: blur(12px);
  border-bottom-color: var(--fn-border);
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.4);
}

:root[data-theme-mood="dark"] .fn-site .fn-header-quiz-btn:hover,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-header-quiz-btn:hover,
:root[data-theme-mood="dark"] .fn-site .fn-hub-back-btn:hover,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-hub-back-btn:hover,
:root[data-theme-mood="dark"] .fn-site .fn-badge,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-badge,
:root[data-theme-mood="dark"] .fn-site .fn-btn-amber,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-btn-amber,
:root[data-theme-mood="dark"] .fn-site .fn-btn-amber-sm,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-btn-amber-sm,
:root[data-theme-mood="dark"] .fn-site .fn-btn-amber-full,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-btn-amber-full,
:root[data-theme-mood="dark"] .fn-site .fn-discount-pill,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-discount-pill,
:root[data-theme-mood="dark"] .fn-site .fn-news-form button,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-news-form button,
html.dark .fn-site .fn-badge,
html.dark .fn-site .fn-btn-amber,
html.dark .fn-site .fn-btn-amber-sm,
html.dark .fn-site .fn-btn-amber-full,
html.dark .fn-site .fn-discount-pill,
html.dark .fn-site .fn-news-form button {
  color: var(--fn-btn-contrast, #0b110d);
}

/* Dark Forest surfaces that previously used --fn-forest as dark background */
:root[data-theme-mood="dark"] .fn-site .fn-promo-card,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-promo-card,
html.dark .fn-site .fn-promo-card {
  background: linear-gradient(135deg, #173426 0%, #0d1f16 100%);
  border: 1px solid color-mix(in srgb, var(--fn-amber) 30%, transparent);
}

:root[data-theme-mood="dark"] .fn-site .fn-btn-white-pill,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-btn-white-pill,
html.dark .fn-site .fn-btn-white-pill {
  background: #ffffff;
  color: #11261c;
}

:root[data-theme-mood="dark"] .fn-site .fn-btn-white-pill:hover,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-btn-white-pill:hover,
html.dark .fn-site .fn-btn-white-pill:hover {
  background: var(--fn-amber);
  color: var(--fn-btn-contrast, #0b110d);
}

:root[data-theme-mood="dark"] .fn-site .fn-btn-amber-add,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-btn-amber-add,
html.dark .fn-site .fn-btn-amber-add {
  background: #1d3b2c;
  color: #f2f5f2;
  border: 1px solid rgba(255, 255, 255, 0.14);
}

:root[data-theme-mood="dark"] .fn-site .fn-btn-amber-add:hover,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-btn-amber-add:hover,
html.dark .fn-site .fn-btn-amber-add:hover {
  background: var(--fn-amber);
  border-color: var(--fn-amber);
  color: var(--fn-btn-contrast, #0b110d);
}

:root[data-theme-mood="dark"] .fn-site .fn-filter-tab.active,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-filter-tab.active,
:root[data-theme-mood="dark"] .fn-site .fn-quiz-pill.active,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-quiz-pill.active,
:root[data-theme-mood="dark"] .fn-site .fn-step-badge span,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-step-badge span,
:root[data-theme-mood="dark"] .fn-site .fn-quick-tag:hover,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-quick-tag:hover,
:root[data-theme-mood="dark"] .fn-site .fn-hub-drawer-btn:hover,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-hub-drawer-btn:hover,
html.dark .fn-site .fn-filter-tab.active,
html.dark .fn-site .fn-quiz-pill.active,
html.dark .fn-site .fn-step-badge span,
html.dark .fn-site .fn-quick-tag:hover,
html.dark .fn-site .fn-hub-drawer-btn:hover {
  background: var(--fn-amber);
  border-color: var(--fn-amber);
  color: var(--fn-btn-contrast, #0b110d);
}

/* Replace hardcoded cream/parchment surfaces in Dark Mood */
:root[data-theme-mood="dark"] .fn-site .fn-routine-section,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-routine-section,
html.dark .fn-site .fn-routine-section {
  background: color-mix(in srgb, var(--fn-card-bg) 55%, var(--fn-cream-bg));
  border-color: var(--fn-border);
}

:root[data-theme-mood="dark"] .fn-site .fn-col-header-banner,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-col-header-banner,
:root[data-theme-mood="dark"] .fn-site .fn-col-img-wrap,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-col-img-wrap,
:root[data-theme-mood="dark"] .fn-site .fn-prod-img-box,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-prod-img-box,
:root[data-theme-mood="dark"] .fn-site .fn-guide-img,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-guide-img,
:root[data-theme-mood="dark"] .fn-site .fn-cart-item img,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-cart-item img,
:root[data-theme-mood="dark"] .fn-site .fn-modal-img img,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-modal-img img,
:root[data-theme-mood="dark"] .fn-site .fn-step-btn,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-step-btn,
:root[data-theme-mood="dark"] .fn-site .fn-vis-slot,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-vis-slot,
:root[data-theme-mood="dark"] .fn-site .fn-sum-pricing,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-sum-pricing,
:root[data-theme-mood="dark"] .fn-site .fn-guide-card,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-guide-card,
:root[data-theme-mood="dark"] .fn-site .fn-hub-drawer-btn,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-hub-drawer-btn,
:root[data-theme-mood="dark"] .fn-site .fn-search-input-wrap,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-search-input-wrap,
:root[data-theme-mood="dark"] .fn-site .fn-quick-tags,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-quick-tags,
:root[data-theme-mood="dark"] .fn-site .fn-cart-qty-row button,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-cart-qty-row button,
:root[data-theme-mood="dark"] .fn-site .fn-cart-foot,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-cart-foot,
:root[data-theme-mood="dark"] .fn-site .fn-modal-botanical-tag,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-modal-botanical-tag,
:root[data-theme-mood="dark"] .fn-site .fn-features-list,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-features-list,
:root[data-theme-mood="dark"] .fn-site .fn-btn-outline-pill:hover,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-btn-outline-pill:hover,
:root[data-theme-mood="dark"] .fn-site .fn-quiz-pill,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-quiz-pill,
:root[data-theme-mood="dark"] .fn-site .fn-quiz-result-box,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-quiz-result-box,
:root[data-theme-mood="dark"] .fn-site .fn-ing-stat-box,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-ing-stat-box,
html.dark .fn-site .fn-col-header-banner,
html.dark .fn-site .fn-step-btn,
html.dark .fn-site .fn-vis-slot,
html.dark .fn-site .fn-sum-pricing,
html.dark .fn-site .fn-guide-card,
html.dark .fn-site .fn-hub-drawer-btn,
html.dark .fn-site .fn-search-input-wrap,
html.dark .fn-site .fn-quick-tags,
html.dark .fn-site .fn-cart-qty-row button,
html.dark .fn-site .fn-cart-foot,
html.dark .fn-site .fn-modal-botanical-tag,
html.dark .fn-site .fn-features-list,
html.dark .fn-site .fn-quiz-pill,
html.dark .fn-site .fn-quiz-result-box,
html.dark .fn-site .fn-ing-stat-box {
  background: var(--fn-surface-alt);
  border-color: var(--fn-border);
}

:root[data-theme-mood="dark"] .fn-site .fn-step-btn:hover,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-step-btn:hover,
:root[data-theme-mood="dark"] .fn-site .fn-step-btn.active,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-step-btn.active,
html.dark .fn-site .fn-step-btn.active {
  border-color: var(--fn-amber);
  background: color-mix(in srgb, var(--fn-amber) 12%, var(--fn-card-bg));
}

:root[data-theme-mood="dark"] .fn-site .fn-search-input-wrap input,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-search-input-wrap input,
html.dark .fn-site .fn-search-input-wrap input {
  background: transparent !important;
  border: none !important;
  color: var(--fn-text-main);
}

:root[data-theme-mood="dark"] .fn-site .fn-search-modal,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-search-modal,
:root[data-theme-mood="dark"] .fn-site .fn-modal-card,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-modal-card,
:root[data-theme-mood="dark"] .fn-site .fn-cart-drawer,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-cart-drawer,
:root[data-theme-mood="dark"] .fn-site .fn-mobile-drawer,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-mobile-drawer,
html.dark .fn-site .fn-search-modal,
html.dark .fn-site .fn-modal-card,
html.dark .fn-site .fn-cart-drawer,
html.dark .fn-site .fn-mobile-drawer {
  background: var(--fn-card-bg);
  border: 1px solid var(--fn-border);
}

:root[data-theme-mood="dark"] .fn-site .fn-cart-head button,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-cart-head button,
:root[data-theme-mood="dark"] .fn-site .fn-cart-qty-row button,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-cart-qty-row button,
:root[data-theme-mood="dark"] .fn-site .fn-cart-qty-row span,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-cart-qty-row span,
:root[data-theme-mood="dark"] .fn-site .fn-quick-view-overlay span,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-quick-view-overlay span,
html.dark .fn-site .fn-cart-head button,
html.dark .fn-site .fn-cart-qty-row button,
html.dark .fn-site .fn-cart-qty-row span,
html.dark .fn-site .fn-quick-view-overlay span {
  color: var(--fn-text-main);
}

:root[data-theme-mood="dark"] .fn-site .fn-article-body,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-article-body,
html.dark .fn-site .fn-article-body {
  color: var(--fn-text-muted);
}

:root[data-theme-mood="dark"] .fn-site .fn-sum-row.highlight,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-sum-row.highlight,
html.dark .fn-site .fn-sum-row.highlight {
  color: #4ade80;
}

:root[data-theme-mood="dark"] .fn-site .fn-footer,
:root[data-theme-mood="dark"] .demo-canvas .fn-site .fn-footer,
html.dark .fn-site .fn-footer {
  background: #070c09;
  border-top-color: var(--fn-border);
}

/* ==========================================================================
   THEME SELECTOR (PRESETS, QUICK BRAND COLORS & CUSTOM ACCENTS)
   ========================================================================== */
:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site,
:root[data-theme-preset]:not([data-theme-preset="original"]) .demo-canvas .fn-site {
  --fn-amber: var(--theme-accent-primary, #c9823b);
  --fn-amber-hover: var(--theme-accent-primary-hover, #b8732e);
  --fn-amber-ink: var(--theme-accent-primary, #a2611f);
  --fn-amber-light: color-mix(in srgb, var(--theme-accent-primary, #c9823b) 12%, transparent);
  --fn-amber-glow: var(--theme-accent-glow, rgba(201, 130, 59, 0.3));
  --fn-btn-contrast: var(--theme-accent-contrast, #ffffff);
}

:root[data-theme-mood="dark"][data-theme-preset]:not([data-theme-preset="original"]) .fn-site,
:root[data-theme-mood="dark"][data-theme-preset]:not([data-theme-preset="original"]) .demo-canvas .fn-site {
  --fn-amber: var(--theme-accent-primary-light, var(--theme-accent-primary, #e29d54));
  --fn-amber-ink: var(--theme-accent-primary-light, var(--theme-accent-primary, #e29d54));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-btn-amber,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-btn-amber-sm,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-btn-amber-full,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-badge,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-discount-pill,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-news-form button,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-filter-tab.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-quiz-pill.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-step-badge span {
  background: var(--theme-accent-gradient, var(--theme-accent-primary));
  border-color: var(--theme-accent-primary);
  color: var(--fn-btn-contrast, #ffffff);
  box-shadow: 0 4px 16px var(--fn-amber-glow);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-btn-amber:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-btn-amber-sm:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-btn-amber-full:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-btn-amber-add:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-btn-white-pill:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-header-quiz-btn:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-hub-back-btn:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-carousel-arrow:hover {
  background: var(--theme-accent-primary-hover, var(--theme-accent-primary));
  border-color: var(--theme-accent-primary);
  color: var(--fn-btn-contrast, #ffffff);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-hub-back-btn,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-header-quiz-btn,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-trust-icon-box,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-pill,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-ing-modal-product,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-bottom-highlight .fn-bottom-icon-wrap {
  background: color-mix(in srgb, var(--theme-accent-primary) 13%, transparent);
  border-color: color-mix(in srgb, var(--theme-accent-primary) 32%, transparent);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-quiz-result-box,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-step-btn.active {
  border-color: var(--theme-accent-primary);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-promo-card {
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--theme-accent-primary, #1a3b2b) 34%, #0f1712) 0%,
    color-mix(in srgb, var(--theme-accent-secondary, #11261c) 26%, #080d0a) 100%
  );
  border: 1px solid color-mix(in srgb, var(--theme-accent-primary) 34%, transparent);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .fn-site .fn-promo-card::before {
  background: radial-gradient(circle, color-mix(in srgb, var(--theme-accent-primary) 22%, transparent) 0%, transparent 65%);
}

/* ==========================================================================
   CUSTOM / IMMERSIVE BACKGROUND SUPPORT
   ========================================================================== */
:root[data-theme-bg-mode="custom"] .fn-site,
:root[data-theme-bg-mode="custom"] .demo-canvas .fn-site,
:root[data-theme-bg-immersive="true"] .fn-site,
:root[data-theme-bg-immersive="true"] .demo-canvas .fn-site {
  --fn-cream-bg: var(--theme-bg-base, var(--fn-cream-bg));
  --fn-card-bg: var(--theme-bg-card, var(--fn-card-bg));
  --fn-surface-alt: var(--theme-bg-surface, var(--fn-surface-alt));
  --fn-border: var(--theme-border, var(--fn-border));
  background-color: var(--fn-cream-bg);
}

:root[data-theme-bg-mode="custom"] .fn-site .fn-routine-section,
:root[data-theme-bg-immersive="true"] .fn-site .fn-routine-section {
  background: var(--fn-surface-alt);
}
`;
