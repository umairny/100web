import React, { useState, useEffect, useMemo } from "react";
import {
  ArrowDown,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Droplet,
  Eye,
  Feather,
  Filter,
  Flame,
  Heart,
  HelpCircle,
  Info,
  Layers,
  Leaf,
  MapPin,
  Menu,
  Minus,
  Package,
  Plus,
  RefreshCw,
  Rocket,
  Search,
  Send,
  Share2,
  Shield,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sliders,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Star,
  Tag,
  Trash2,
  Truck,
  User,
  UtensilsCrossed,
  X,
  Zap,
} from "lucide-react";

// Photo Assets (WebP Optimized)
import heroPantryImg from "../../assets/optimized/ecommerce/pantrypilot/hero-pantry.webp";
import collArtisanImg from "../../assets/optimized/ecommerce/pantrypilot/coll-artisan.webp";
import collSpicesImg from "../../assets/optimized/ecommerce/pantrypilot/coll-spices.webp";
import collFreshImg from "../../assets/optimized/ecommerce/pantrypilot/coll-fresh.webp";

import spotlightVinegarImg from "../../assets/optimized/ecommerce/pantrypilot/spotlight-vinegar.webp";
import prodTomatoesImg from "../../assets/optimized/ecommerce/pantrypilot/prod-tomatoes.webp";
import prodCoffeeImg from "../../assets/optimized/ecommerce/pantrypilot/prod-coffee.webp";
import prodCrackersImg from "../../assets/optimized/ecommerce/pantrypilot/prod-crackers.webp";
import prodCarrotsImg from "../../assets/optimized/ecommerce/pantrypilot/prod-carrots.webp";

import recipePastaImg from "../../assets/optimized/ecommerce/pantrypilot/recipe-pasta.webp";
import recipeCheeseImg from "../../assets/optimized/ecommerce/pantrypilot/recipe-cheese.webp";

// Rocket & Fork Logo SVG
function PantryPilotLogo({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M6 26L12 20M12 20C12 14 16 7 26 5C24 15 17 19 12 20ZM12 20L8 24M16 12L20 16"
        stroke="#0f4c5c"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="21" cy="11" r="2.2" fill="#f5b722" />
    </svg>
  );
}

// 3 Curated Collections Dataset
const curatedCollections = [
  {
    id: "artisan",
    title: "ARTISAN PANTRY",
    desc: "Single-estate extra virgin olive oils, 25-year aged balsamic & small-batch finishing vinegars.",
    btnText: "SHOP GOURMET",
    img: collArtisanImg,
    categoryTarget: "Artisan Oils",
  },
  {
    id: "global",
    title: "GLOBAL FLAVORS",
    desc: "Direct-trade whole spices, stone-ground curries & aromatic botanical seasonings.",
    btnText: "EXPLORE WORLD",
    img: collSpicesImg,
    categoryTarget: "Pantry Staples",
  },
  {
    id: "fresh",
    title: "FARM FRESH & LOCAL",
    desc: "Regenerative organic heirloom vegetables, heritage dairy & artisanal fromagerie wedges.",
    btnText: "SHOP LOCAL",
    img: collFreshImg,
    categoryTarget: "Farm Fresh",
  },
];

// Expanded 8 Gourmet Products Dataset
const groceryProducts = [
  {
    id: "tomatoes",
    title: "Small-Batch San Marzano Tomatoes",
    subtitle: "D.O.P. certified whole peeled sun-ripened tomatoes grown in volcanic Campanian soil",
    price: 12.99,
    origPrice: 15.50,
    rating: 4.9,
    reviews: 240,
    img: prodTomatoesImg,
    category: "Pantry Staples",
    origin: "Campania, Italy",
    badge: "Bestseller",
  },
  {
    id: "coffee",
    title: "Single-Origin Ethiopian Coffee Beans",
    subtitle: "Yirgacheffe floral washed roast with notes of wild jasmine, bergamot & mountain honey",
    price: 18.50,
    origPrice: 22.00,
    rating: 4.8,
    reviews: 195,
    img: prodCoffeeImg,
    category: "Coffee & Tea",
    origin: "Yirgacheffe, Ethiopia",
    badge: "Direct Trade",
  },
  {
    id: "crackers",
    title: "Artisanal Seeded Sourdough Boules",
    subtitle: "Slow-fermented wild yeast loaves baked with ancient spelt, sunflower seeds & cracked rye",
    price: 12.99,
    origPrice: 14.50,
    rating: 4.9,
    reviews: 172,
    img: prodCrackersImg,
    category: "Bakery & Grains",
    origin: "Healdsburg, CA",
    badge: "Organic",
  },
  {
    id: "carrots",
    title: "Organic Heirloom Rainbow Carrots",
    subtitle: "Crisp purple, golden and orange bunch harvested daily with lush aromatic green tops",
    price: 8.50,
    origPrice: 10.00,
    rating: 4.8,
    reviews: 130,
    img: prodCarrotsImg,
    category: "Farm Fresh",
    origin: "Watsonville, CA",
    badge: "Farm Fresh",
  },
  {
    id: "balsamic-deal",
    title: "Oak-Aged Modena Balsamic Vinegar",
    subtitle: "25-year cask aged balsamic reserve with sweet fig undertones and rich syrupy density",
    price: 18.40,
    origPrice: 23.00,
    rating: 5.0,
    reviews: 312,
    img: spotlightVinegarImg,
    category: "Artisan Oils",
    origin: "Modena, Italy",
    badge: "20% Off Deal",
  },
  {
    id: "spices",
    title: "Single-Estate Stone Ground Spices",
    subtitle: "Small-batch organic ginger, turmeric root, black peppercorns and aromatic Ceylon cloves",
    price: 14.00,
    origPrice: 16.50,
    rating: 4.9,
    reviews: 88,
    img: collSpicesImg,
    category: "Pantry Staples",
    origin: "Kerala, India",
    badge: "Single Origin",
  },
  {
    id: "olive-oil",
    title: "First Cold-Pressed Extra Virgin Olive Oil",
    subtitle: "Unfiltered Frantoio and Leccino olive press boasting a bright peppery artichoke finish",
    price: 24.50,
    origPrice: 28.00,
    rating: 4.9,
    reviews: 215,
    img: collArtisanImg,
    category: "Artisan Oils",
    origin: "Tuscany, Italy",
    badge: "Estate Bottled",
  },
  {
    id: "cheese-wedge",
    title: "Cave-Aged Farmhouse Gruyère Wedge",
    subtitle: "Raw milk Swiss alpine wheel aged 14 months for crystalline crunch and nutty hazelnut depth",
    price: 16.50,
    origPrice: 19.50,
    rating: 4.9,
    reviews: 142,
    img: recipeCheeseImg,
    category: "Farm Fresh",
    origin: "Fribourg, Switzerland",
    badge: "Raw Milk AOP",
  },
];

// Gourmet Meal Kits Dataset
const mealKits = [
  {
    id: "truffle-pasta",
    title: "Tuscan Black Truffle Bucatini",
    time: "20 Mins",
    servings: "2-3 Servings",
    ingredients: "Bronze-die bucatini, black truffle butter, 24-mo Parmigiano Reggiano, organic purple garlic",
    price: 34.00,
    img: recipePastaImg,
  },
  {
    id: "thai-curry",
    title: "Bangkok Coconut Lemongrass Curry",
    time: "25 Mins",
    servings: "4 Servings",
    ingredients: "Stone-ground red curry paste, organic coconut cream, young bamboo shoots, kaffir lime leaves",
    price: 29.50,
    img: collSpicesImg,
  },
  {
    id: "spanish-paella",
    title: "Valencia Saffron Seafood Paella",
    time: "35 Mins",
    servings: "4-6 Servings",
    ingredients: "Bomba rice, La Mancha saffron threads, smoked pimentón, rich shellfish stock reduction",
    price: 42.00,
    img: spotlightVinegarImg,
  },
];

// Detailed Recipe Inspiration Articles Dataset
const recipeArticles = [
  {
    id: "pasta-guide",
    title: "5 Easy Gourmet Weeknight Dinners",
    eyebrow: "20-MINUTE ELEVATED SUPPERS",
    img: recipePastaImg,
    readTime: "4 min read",
    desc: "Elevate weeknight cooking using bronze-die heirloom pastas, grass-fed truffle butters, and aged hard cheeses.",
    servings: "2-3 Servings",
    prepTime: "20 Mins",
    ingredients: [
      "500g Artisanal Bronze-Die Bucatini Pasta",
      "80g Tuscan Summer Black Truffle Butter",
      "120g 24-Month Aged Parmigiano Reggiano D.O.P.",
      "1 Bulb Organic California Purple Garlic",
      "Coarsely cracked Tellicherry black peppercorns",
    ],
    method: [
      "Bring 4 quarts of spring water to a roaring boil with 2 tablespoons of Mediterranean sea salt. Drop bucatini and cook 9 minutes until perfectly al dente.",
      "In a wide carbon-steel pan over low heat, gently warm the black truffle butter with 3 tablespoons of starchy pasta water to create a creamy glossy emulsion.",
      "Transfer pasta directly into the pan glaze. Toss energetically off heat while showering with freshly grated Parmigiano Reggiano until coated.",
    ],
    bundlePrice: 34.00,
    kitId: "truffle-pasta",
  },
  {
    id: "cheese-guide",
    title: "How to Build the Perfect Artisan Cheese Board",
    eyebrow: "CULINARY ENTERTAINING MASTERCLASS",
    img: recipeCheeseImg,
    readTime: "5 min read",
    desc: "A pairing masterclass combining aged alpine cheeses, single-varietal Greek honeys, and crunchy sourdough crisps.",
    servings: "4-6 Servings",
    prepTime: "15 Mins",
    ingredients: [
      "200g Cave-Aged Swiss Farmhouse Gruyère",
      "150g French Goat Milk Camembert",
      "120g Greek Wild Thyme & Pine Blossom Honey",
      "1 Pack Artisanal Seeded Sourdough Crispbreads",
      "Fresh California Black Mission figs and roasted walnuts",
    ],
    method: [
      "Bring all cheeses out of refrigeration 45 minutes prior to gathering. This relaxes milk proteins to release delicate aroma and luscious texture.",
      "Arrange cheeses from mildest (creamy goat cheese) to most piquant (cave-aged Gruyère) moving clockwise across a solid acacia wood board.",
      "Fill negative space with seeded crisps, drizzling warm thyme honey over the soft cheeses and peppering with toasted walnuts.",
    ],
    bundlePrice: 42.00,
    kitId: "spanish-paella",
  },
];

export function PantryPilotGrocery() {
  // Shopping Cart & Wishlist State
  const [cart, setCart] = useState<{ [id: string]: number }>({
    tomatoes: 2,
    crackers: 1,
    "olive-oil": 1,
  });
  const [wishlist, setWishlist] = useState<{ [id: string]: boolean }>({
    coffee: true,
    "balsamic-deal": true,
  });

  // Category Filtering & Sorting
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState<"featured" | "price-low" | "price-high" | "rating">("featured");

  // Search and Drawer State
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Modals & User Feedback
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [activeRecipeModal, setActiveRecipeModal] = useState<any | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Delivery Zip Checker State
  const [zipInput, setZipInput] = useState("");
  const [zipResult, setZipResult] = useState<string | null>(null);

  // Promo Code State
  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [couponStatus, setCouponStatus] = useState<string | null>(null);

  // Newsletter Email
  const [newsletterEmail, setNewsletterEmail] = useState("");

  // Counts
  const totalCartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const totalWishlistCount = Object.values(wishlist).filter(Boolean).length;

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  };

  const handleAddToCart = (productId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCart((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
    const p = groceryProducts.find((item) => item.id === productId);
    const title = p ? p.title : productId.startsWith("kit-") ? "Gourmet Meal Kit" : "Grocery Item";
    showToast(`Added ${title} to your grocery basket!`);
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
      showToast(state ? "Saved to your kitchen grocery list ♡" : "Removed from list");
      return { ...prev, [productId]: state };
    });
  };

  // Live filtered products
  const filteredProducts = useMemo(() => {
    return groceryProducts
      .filter((p) => {
        const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
        const matchesSearch =
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.origin.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === "price-low") return a.price - b.price;
        if (sortBy === "price-high") return b.price - a.price;
        if (sortBy === "rating") return b.rating - a.rating;
        return 0;
      });
  }, [selectedCategory, searchQuery, sortBy]);

  // Live search results for popup dropdown
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return groceryProducts.filter(
      (p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  // Subtotal calculations
  const rawCartSubtotal = Object.entries(cart).reduce((total, [id, qty]) => {
    const prod = groceryProducts.find((p) => p.id === id);
    if (prod) return total + prod.price * qty;
    const kit = mealKits.find((k) => `kit-${k.id}` === id || k.id === id);
    if (kit) return total + kit.price * qty;
    if (id === "balsamic-deal") return total + 18.40 * qty;
    return total + 12.0 * qty;
  }, 0);

  const discountAmount = (rawCartSubtotal * appliedDiscount) / 100;
  const cartSubtotal = Math.max(0, rawCartSubtotal - discountAmount);

  // Apply Coupon
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (code === "PILOTFIRST") {
      setAppliedDiscount(20);
      setCouponStatus("Code PILOTFIRST applied: 20% OFF!");
      showToast("Coupon PILOTFIRST applied: 20% OFF!");
    } else if (code === "CREW10") {
      setAppliedDiscount(10);
      setCouponStatus("Code CREW10 applied: 10% OFF!");
      showToast("Coupon CREW10 applied: 10% OFF!");
    } else {
      setCouponStatus("Invalid coupon. Try PILOTFIRST or CREW10");
      showToast("Invalid coupon code");
    }
  };

  const handleZipCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!zipInput || zipInput.length < 5) {
      showToast("Please enter a valid 5-digit postal zip code");
      return;
    }
    setZipResult(`🎉 Great news! Climate-controlled refrigerated delivery is available for Zip ${zipInput}. Next morning window: Tomorrow 8:00 AM - 11:00 AM.`);
    showToast(`Verified delivery for ${zipInput}`);
  };

  // Scroll & Escape keys
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCartOpen(false);
        setIsWishlistOpen(false);
        setMobileMenuOpen(false);
        setSelectedProduct(null);
        setActiveRecipeModal(null);
        setIsSearchActive(false);
      }
    };
    if (isCartOpen || isWishlistOpen || mobileMenuOpen || selectedProduct || activeRecipeModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isCartOpen, isWishlistOpen, mobileMenuOpen, selectedProduct, activeRecipeModal]);

  return (
    <main className="pp-site" id="top" tabIndex={-1}>
      <style>{pageStyles}</style>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="pp-toast" role="alert">
          <Rocket size={16} className="text-yellow" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Announcement Bar */}
      <div className="pp-topbar">
        <div className="pp-wrap pp-topbar-inner">
          <div className="pp-topbar-left">
            <span className="pp-badge-pill">SAME-DAY DISPATCH</span>
            <span>FREE Climate-Controlled Refrigerated Delivery on orders over $50!</span>
          </div>
          <div className="pp-topbar-right">
            <span>Use code: <strong>PILOTFIRST</strong> for 20% off</span>
            <span className="pp-dot-sep">•</span>
            <a href="#zip-checker" className="pp-topbar-link">
              <MapPin size={12} className="inline mr-1" /> Check Zip Code
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header Navbar */}
      <header className="pp-header">
        <div className="pp-wrap pp-header-inner">
          {/* Logo */}
          <a href="#top" className="pp-brand" aria-label="PantryPilot Home">
            <div className="pp-brand-logo-group">
              <PantryPilotLogo size={28} />
              <div className="pp-brand-text">
                <span className="pp-brand-title">PantryPilot</span>
                <span className="pp-brand-sub">Curated Groceries</span>
              </div>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="pp-nav-links" aria-label="Primary Navigation">
            <a href="#collections" className="pp-nav-link">Aisles & Collections</a>
            <a href="#featured" className="pp-nav-link">Market Highlights</a>
            <a href="#promo" className="pp-nav-link">Pilot Pick Deal</a>
            <a href="#meal-kits" className="pp-nav-link">Meal Kits</a>
            <a href="#recipes" className="pp-nav-link">Culinary Journal</a>
            <a href="#zip-checker" className="pp-nav-link">Delivery Area</a>
          </nav>

          {/* Right Utilities: Search, Wishlist & Cart */}
          <div className="pp-nav-actions">
            {/* Search Input / Live Popup */}
            <div className="pp-search-container">
              <div className={`pp-search-bar ${isSearchActive ? "active" : ""}`}>
                <Search size={15} className="pp-search-icon" />
                <input
                  type="text"
                  placeholder="Search tomatoes, olive oils, pasta..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsSearchActive(true);
                  }}
                  onFocus={() => setIsSearchActive(true)}
                  aria-label="Search grocery items"
                />
                {searchQuery && (
                  <button
                    className="pp-search-clear"
                    onClick={() => {
                      setSearchQuery("");
                      setIsSearchActive(false);
                    }}
                    aria-label="Clear search"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              {/* Live Search Popup */}
              {isSearchActive && searchResults.length > 0 && (
                <div className="pp-search-dropdown">
                  <div className="pp-search-head">
                    <span>Found {searchResults.length} Grocery Items</span>
                    <button onClick={() => setIsSearchActive(false)} className="pp-text-btn">Close</button>
                  </div>
                  <div className="pp-search-results-list">
                    {searchResults.map((prod) => (
                      <div
                        key={prod.id}
                        className="pp-search-result-item"
                        onClick={() => {
                          setSelectedProduct(prod);
                          setIsSearchActive(false);
                        }}
                      >
                        <img src={prod.img} alt={prod.title} />
                        <div className="pp-search-item-info">
                          <h4>{prod.title}</h4>
                          <span>{prod.category} • ${prod.price.toFixed(2)}</span>
                        </div>
                        <button
                          className="pp-search-add-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToCart(prod.id);
                          }}
                        >
                          Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Desktop Wishlist Button */}
            <button
              className="pp-icon-btn pp-desktop-action"
              onClick={() => setIsWishlistOpen(true)}
              aria-label={`Wishlist with ${totalWishlistCount} items`}
            >
              <div className="pp-badge-wrap">
                <Heart size={19} />
                {totalWishlistCount > 0 && <span className="pp-badge">{totalWishlistCount}</span>}
              </div>
            </button>

            {/* Desktop Cart Button */}
            <button
              className="pp-cart-pill-btn pp-desktop-action"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Shopping basket with ${totalCartCount} items`}
            >
              <ShoppingCart size={18} />
              <span className="pp-cart-pill-text">Basket</span>
              <span className="pp-cart-pill-count">{totalCartCount}</span>
            </button>

            {/* Mobile Search Toggle */}
            <button
              className="pp-mobile-search-toggle"
              onClick={() => {
                const el = document.getElementById("featured");
                if (el) el.scrollIntoView({ behavior: "smooth" });
                setIsSearchActive(true);
              }}
              aria-label="Open search"
            >
              <Search size={20} />
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              className="pp-mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Off-Canvas Mobile Drawer */}
      <div
        className={`pp-drawer-overlay ${mobileMenuOpen ? "open" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
      />
      <div className={`pp-mobile-drawer ${mobileMenuOpen ? "open" : ""}`}>
        <div className="pp-drawer-head">
          <div className="pp-brand">
            <PantryPilotLogo size={24} />
            <span className="pp-brand-title">PantryPilot</span>
          </div>
          <button className="pp-close-btn" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
            <X size={22} />
          </button>
        </div>

        <div className="pp-mobile-promo-banner">
          <span className="pp-badge-pill">PILOTFIRST</span>
          <strong>20% OFF FIRST ORDER</strong>
          <small>Refrigerated delivery straight to your doorstep</small>
        </div>

        <div className="pp-drawer-links">
          {[
            { label: "Curated Aisles & Collections", href: "#collections" },
            { label: "Bestselling Market Highlights", href: "#featured" },
            { label: "Weekly Pilot Pick Deal (20% Off)", href: "#promo" },
            { label: "Chef-Curated Recipe Meal Kits", href: "#meal-kits" },
            { label: "Culinary Journal & Guides", href: "#recipes" },
            { label: "Check Delivery in Your Zip", href: "#zip-checker" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="pp-drawer-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>{item.label}</span>
              <ChevronRight size={16} />
            </a>
          ))}
        </div>

        <div className="pp-drawer-footer">
          <div className="pp-trust-mini">
            <ShieldCheck size={16} className="text-teal" />
            <span>100% Cold-Chain Freshness Guaranteed</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="pp-hero-section">
        <div className="pp-hero-bg">
          <img
            src={heroPantryImg}
            alt="Warm modern gourmet kitchen with fresh lemons, greens, and artisanal culinary ingredients"
            loading="eager"
          />
          <div className="pp-hero-overlay" />
        </div>

        <div className="pp-wrap pp-hero-content">
          <div className="pp-hero-badge">
            <Sparkles size={14} /> FARM-TO-TABLE SPECIALTY GROCERY
          </div>
          <h1 className="pp-hero-title">
            Your Daily Dose of <br />
            Extraordinary Grocery.
          </h1>

          <p className="pp-hero-sub">
            Hand-harvested heirloom produce, estate-pressed olive oils, and small-batch European staples delivered fresh in under 24 hours.
          </p>

          <div className="pp-hero-cta-group">
            <a href="#featured" className="pp-btn-yellow">
              START SHOPPING <ArrowRight size={16} />
            </a>
            <a href="#collections" className="pp-btn-outline-white">
              EXPLORE AISLES
            </a>
          </div>

          <div className="pp-hero-perks">
            <div className="pp-perk-item">
              <CheckCircle2 size={16} className="text-yellow" />
              <span>Zero-Plastic Cold Packaging</span>
            </div>
            <div className="pp-perk-item">
              <CheckCircle2 size={16} className="text-yellow" />
              <span>Same-Day Local Dispatch</span>
            </div>
            <div className="pp-perk-item">
              <CheckCircle2 size={16} className="text-yellow" />
              <span>100% Organic & Non-GMO</span>
            </div>
          </div>
        </div>
      </section>

      {/* CURATED AISLES / COLLECTIONS (3 Rich Cards) */}
      <section className="pp-section pp-collections-section" id="collections">
        <div className="pp-wrap">
          <div className="pp-section-head text-center">
            <span className="pp-eyebrow">CURATED AISLES</span>
            <h2 className="pp-section-title">EXPLORE BY SPECIALTY COLLECTION</h2>
            <p className="pp-sub">Discover artisanal products sourced directly from family farms, heritage mills, and coastal orchards.</p>
          </div>

          <div className="pp-collections-grid">
            {curatedCollections.map((col) => (
              <div key={col.id} className="pp-collection-card">
                <div className="pp-col-img-wrap">
                  <img src={col.img} alt={col.title} loading="lazy" />
                  <div className="pp-col-badge">Hand-Selected</div>
                </div>

                <div className="pp-col-body">
                  <h3>{col.title}</h3>
                  <p>{col.desc}</p>
                  <button
                    onClick={() => {
                      setSelectedCategory(col.categoryTarget);
                      const el = document.getElementById("featured");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                      showToast(`Filtered by ${col.categoryTarget}`);
                    }}
                    className="pp-btn-teal-sm"
                  >
                    {col.btnText} <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST CUES (3 Horizontal Highlights) */}
      <section className="pp-trust-section">
        <div className="pp-wrap">
          <div className="pp-trust-grid">
            <div className="pp-trust-card">
              <div className="pp-trust-icon-box green">
                <CheckCircle2 size={26} />
              </div>
              <div className="pp-trust-info">
                <h3>CURATED QUALITY STANDARDS</h3>
                <p>Every single product is sampled and approved by professional culinary chefs and food specialists.</p>
              </div>
            </div>

            <div className="pp-trust-card">
              <div className="pp-trust-icon-box teal">
                <Rocket size={26} />
              </div>
              <div className="pp-trust-info">
                <h3>FAST & RELIABLE DISPATCH</h3>
                <p>Refrigerated temperature-controlled local vehicles ensure chilled dairy and leafy greens arrive crisp.</p>
              </div>
            </div>

            <div className="pp-trust-card">
              <div className="pp-trust-icon-box yellow">
                <Smile size={26} />
              </div>
              <div className="pp-trust-info">
                <h3>SATISFACTION GUARANTEED</h3>
                <p>Love your fresh groceries or we refund with zero return friction. Our freshness promise is unconditional.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROMOTIONAL RHYTHM / THE WEEKLY PILOT PICK BANNER */}
      <section className="pp-promo-section" id="promo">
        <div className="pp-wrap">
          <div className="pp-promo-card">
            <div className="pp-promo-grid">
              <div className="pp-promo-media">
                <img
                  src={spotlightVinegarImg}
                  alt="Glass bottle of Tuscan extra virgin olive oil and ripe green and black olives"
                  loading="lazy"
                />
                <div className="pp-promo-discount-badge">
                  <span>20% OFF</span>
                </div>
              </div>

              <div className="pp-promo-body">
                <div className="pp-promo-tags-row">
                  <span className="pp-promo-pill">PROMOTIONAL RHYTHM</span>
                  <span className="pp-promo-tag-gold">THE WEEKLY PILOT PICK</span>
                </div>

                <h2>25-Year Oak-Aged Modena Balsamic Vinegar</h2>
                <p className="pp-promo-desc">
                  Slowly concentrated in battery casks of oak, cherry, and chestnut wood in Emilia-Romagna. Delivers luscious viscosity, complex fruit bouquet, and velvet acidity for aged cheeses, fresh strawberries, and grilled steaks.
                </p>

                <div className="pp-promo-pricing-row">
                  <div className="pp-promo-price-group">
                    <span className="pp-promo-price">$18.40</span>
                    <span className="pp-promo-orig">$23.00</span>
                    <span className="pp-promo-save">Save $4.60</span>
                  </div>

                  <button
                    onClick={() => {
                      setCart((prev) => ({ ...prev, "balsamic-deal": (prev["balsamic-deal"] || 0) + 1 }));
                      showToast("Added Oak-Aged Balsamic Deal ($18.40) to basket!");
                      setIsCartOpen(true);
                    }}
                    className="pp-btn-yellow"
                  >
                    ADD DEAL TO BASKET <ShoppingCart size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS & INTERACTIVE CATALOG */}
      <section className="pp-section pp-featured-section" id="featured">
        <div className="pp-wrap">
          <div className="pp-section-head text-center">
            <span className="pp-eyebrow">FARM FRESH & ARTISANAL PANTRY</span>
            <h2 className="pp-section-title">MARKET HIGHLIGHTS & ESSENTIALS</h2>
            <p className="pp-sub">Explore hand-harvested ingredients, single-estate pantry staples, and bakery goods.</p>
          </div>

          {/* Catalog Controls: Categories and Sort */}
          <div className="pp-catalog-controls">
            <div className="pp-category-chips">
              {["All", "Pantry Staples", "Farm Fresh", "Artisan Oils", "Bakery & Grains", "Coffee & Tea"].map((cat) => (
                <button
                  key={cat}
                  className={`pp-category-chip ${selectedCategory === cat ? "active" : ""}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="pp-sort-box">
              <label htmlFor="pp-sort-select">
                <SlidersHorizontal size={14} /> Sort By:
              </label>
              <select
                id="pp-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
              >
                <option value="featured">Featured Picks</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Customer Rating</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          <div className="pp-products-grid">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                className="pp-product-card"
                onClick={() => setSelectedProduct(prod)}
              >
                <div className="pp-prod-img-box">
                  <img src={prod.img} alt={prod.title} loading="lazy" />
                  {prod.badge && <span className="pp-prod-badge">{prod.badge}</span>}

                  <button
                    className={`pp-wish-btn ${wishlist[prod.id] ? "active" : ""}`}
                    onClick={(e) => handleToggleWishlist(prod.id, e)}
                    aria-label={`Save ${prod.title} to wishlist`}
                  >
                    <Heart
                      size={15}
                      fill={wishlist[prod.id] ? "#0f4c5c" : "none"}
                      color={wishlist[prod.id] ? "#0f4c5c" : "#78716c"}
                    />
                  </button>

                  <button
                    className="pp-quick-view-trigger"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProduct(prod);
                    }}
                    aria-label="Quick view product details"
                  >
                    <Eye size={14} /> Quick View
                  </button>
                </div>

                <div className="pp-prod-body">
                  <div className="pp-prod-meta-row">
                    <span className="pp-prod-category">{prod.category}</span>
                    <span className="pp-prod-origin">{prod.origin}</span>
                  </div>

                  <h3 className="pp-prod-title">{prod.title}</h3>
                  <p className="pp-prod-desc">{prod.subtitle}</p>

                  <div className="pp-prod-rating-row">
                    <div className="pp-rating-stars">
                      <Star size={13} fill="#f5b722" color="#f5b722" />
                      <strong>{prod.rating.toFixed(1)}</strong>
                    </div>
                    <span className="pp-reviews-count">({prod.reviews} reviews)</span>
                  </div>

                  <div className="pp-prod-bottom-row">
                    <div className="pp-price-wrap">
                      <strong className="pp-prod-price">${prod.price.toFixed(2)}</strong>
                      {prod.origPrice > prod.price && (
                        <span className="pp-prod-orig">${prod.origPrice.toFixed(2)}</span>
                      )}
                    </div>

                    <button
                      className="pp-btn-teal-add"
                      onClick={(e) => handleAddToCart(prod.id, e)}
                      aria-label={`Add ${prod.title} to basket`}
                    >
                      <Plus size={14} /> ADD
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="pp-empty-filter-state">
              <Package size={48} className="text-muted" />
              <h3>No groceries match your search</h3>
              <p>Try resetting your filters or searching for "tomatoes", "olive oil", or "sourdough".</p>
              <button
                className="pp-btn-teal-sm mt-3"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* GOURMET WEEKNIGHT MEAL KITS STUDIO */}
      <section className="pp-section pp-kits-section" id="meal-kits">
        <div className="pp-wrap">
          <div className="pp-section-head text-center">
            <span className="pp-eyebrow">CHEF-CURATED DINNERS</span>
            <h2 className="pp-section-title">GOURMET WEEKNIGHT RECIPE BOXES</h2>
            <p className="pp-sub">Pre-portioned artisan ingredients with chef instructions delivered straight to your kitchen.</p>
          </div>

          <div className="pp-kits-grid">
            {mealKits.map((kit) => (
              <div key={kit.id} className="pp-kit-card">
                <div className="pp-kit-img-wrap">
                  <img src={kit.img} alt={kit.title} loading="lazy" />
                  <div className="pp-kit-badge-tag">
                    <Clock size={12} className="inline mr-1" /> {kit.time}
                  </div>
                </div>

                <div className="pp-kit-body">
                  <div className="pp-kit-header">
                    <UtensilsCrossed size={18} className="text-teal" />
                    <span className="pp-kit-servings">{kit.servings}</span>
                  </div>

                  <h3>{kit.title}</h3>
                  <p><strong>Includes:</strong> {kit.ingredients}</p>

                  <div className="pp-kit-footer">
                    <strong className="pp-kit-price">${kit.price.toFixed(2)}</strong>
                    <button
                      onClick={() => {
                        setCart((prev) => ({ ...prev, [`kit-${kit.id}`]: (prev[`kit-${kit.id}`] || 0) + 1 }));
                        showToast(`Added ${kit.title} Meal Kit to basket!`);
                        setIsCartOpen(true);
                      }}
                      className="pp-btn-teal-sm"
                    >
                      ADD MEAL KIT <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RECIPE INSPIRATION & CULINARY JOURNAL */}
      <section className="pp-section pp-recipes-section" id="recipes">
        <div className="pp-wrap">
          <div className="pp-section-head text-center">
            <span className="pp-eyebrow">KITCHEN INSPIRATION</span>
            <h2 className="pp-section-title">THE PANTRYPILOT CULINARY JOURNAL</h2>
            <p className="pp-sub">Techniques, pairings, and effortless gourmet recipes designed around seasonal pantry essentials.</p>
          </div>

          <div className="pp-recipes-grid">
            {recipeArticles.map((article) => (
              <div key={article.id} className="pp-recipe-card">
                <div className="pp-recipe-img">
                  <img src={article.img} alt={article.title} loading="lazy" />
                  <span className="pp-recipe-tag">{article.readTime}</span>
                </div>
                <div className="pp-recipe-body">
                  <span className="pp-recipe-eyebrow">{article.eyebrow}</span>
                  <h3>{article.title}</h3>
                  <p>{article.desc}</p>

                  <div className="pp-recipe-meta">
                    <span><Clock size={13} className="inline mr-1 text-teal" /> {article.prepTime}</span>
                    <span><UtensilsCrossed size={13} className="inline mr-1 text-teal" /> {article.servings}</span>
                  </div>

                  <div className="pp-recipe-btn-row">
                    <button
                      onClick={() => setActiveRecipeModal(article)}
                      className="pp-btn-teal-sm"
                    >
                      VIEW RECIPE & METHOD <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DELIVERY ZIP CHECKER (Interactive Feature) */}
      <section className="pp-section pp-zip-section" id="zip-checker">
        <div className="pp-wrap">
          <div className="pp-zip-card">
            <div className="pp-zip-copy">
              <span className="pp-eyebrow">LOCAL DISPATCH NETWORK</span>
              <h2>CHECK REFRIGERATED DELIVERY IN YOUR ZIP</h2>
              <p>We deliver climate-controlled refrigerated groceries with zero plastic packaging in under 24 hours.</p>

              <form className="pp-zip-form" onSubmit={handleZipCheck}>
                <div className="pp-zip-input-wrap">
                  <MapPin size={18} className="pp-zip-pin-icon" />
                  <input
                    type="text"
                    maxLength={5}
                    placeholder="Enter 5-digit Zip Code (e.g. 90210, 10001)"
                    value={zipInput}
                    onChange={(e) => setZipInput(e.target.value)}
                    aria-label="5-digit postal zip code"
                  />
                </div>
                <button type="submit" className="pp-btn-teal-zip">
                  CHECK ZIP DISPATCH
                </button>
              </form>

              {zipResult && (
                <div className="pp-zip-success">
                  <CheckCircle2 size={20} className="text-green flex-shrink-0" />
                  <span>{zipResult}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer (Warm Sand Linen Aesthetic) */}
      <footer className="pp-footer">
        <div className="pp-wrap pp-footer-grid">
          {/* Col 1: Newsletter */}
          <div className="pp-footer-brand-col">
            <div className="pp-brand">
              <PantryPilotLogo size={26} />
              <span className="pp-brand-title">PantryPilot</span>
            </div>
            <h4>JOIN THE PILOT CREW:</h4>
            <p>Receive exclusive weekly harvest drops, chef recipes, and 10% off your next basket.</p>
            <form
              className="pp-news-form"
              onSubmit={(e) => {
                e.preventDefault();
                showToast("Welcome to the Pilot Crew! Use code CREW10 for 10% off.");
                setNewsletterEmail("");
              }}
            >
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                aria-label="Email for culinary newsletter"
              />
              <button type="submit">JOIN</button>
            </form>
          </div>

          {/* Col 2: Customer Service */}
          <div className="pp-footer-col">
            <h4>CUSTOMER SERVICE</h4>
            <a href="#faq" onClick={(e) => { e.preventDefault(); showToast("FAQs & Cold-Chain Guarantee"); }}>FAQs</a>
            <a href="#delivery" onClick={(e) => { e.preventDefault(); showToast("Delivery Areas & Time Slots"); }}>Delivery Areas</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); showToast("Contact Pantry Concierge"); }}>Contact Us</a>
            <a href="#returns" onClick={(e) => { e.preventDefault(); showToast("Zero-Hassle Freshness Returns"); }}>Returns Policy</a>
          </div>

          {/* Col 3: About PantryPilot */}
          <div className="pp-footer-col">
            <h4>ABOUT PANTRYPILOT</h4>
            <a href="#mission" onClick={(e) => { e.preventDefault(); showToast("Our Sustainable Food Mission"); }}>Our Food Mission</a>
            <a href="#farmers" onClick={(e) => { e.preventDefault(); showToast("Regenerative Organic Partner Farms"); }}>Partner Farms</a>
            <a href="#careers" onClick={(e) => { e.preventDefault(); showToast("Careers at PantryPilot"); }}>Careers</a>
            <a href="#blog" onClick={(e) => { e.preventDefault(); showToast("The PantryPilot Culinary Blog"); }}>Culinary Journal</a>
          </div>

          {/* Col 4: Social */}
          <div className="pp-footer-col">
            <h4>CONNECT</h4>
            <p className="pp-footer-muted-text">Follow our daily harvest dispatches:</p>
            <div className="pp-social-icons">
              <a href="#instagram" aria-label="Instagram" onClick={(e) => { e.preventDefault(); showToast("Instagram @pantrypilot"); }}>📷</a>
              <a href="#facebook" aria-label="Facebook" onClick={(e) => { e.preventDefault(); showToast("Facebook @pantrypilot"); }}>f</a>
              <a href="#pinterest" aria-label="Pinterest" onClick={(e) => { e.preventDefault(); showToast("Pinterest @pantrypilot"); }}>📌</a>
            </div>
          </div>
        </div>

        {/* Subfooter */}
        <div className="pp-subfooter">
          <div className="pp-wrap pp-subfooter-inner">
            <p>© {new Date().getFullYear()} PantryPilot Grocery Co. All Rights Reserved.</p>
            <div className="pp-subfooter-links">
              <a href="#privacy" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
              <span>•</span>
              <a href="#terms" onClick={(e) => e.preventDefault()}>Terms of Service</a>
              <span>•</span>
              <a href="#organic" onClick={(e) => e.preventDefault()}>Organic Certification</a>
            </div>
          </div>
        </div>
      </footer>

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <nav className="pp-bottom-nav" aria-label="Mobile Bottom Navigation">
        <button
          className="pp-bottom-nav-item"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Grocery Home"
        >
          <Compass size={20} />
          <span>Explore</span>
        </button>

        <button
          className="pp-bottom-nav-item"
          onClick={() => {
            const el = document.getElementById("collections");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          aria-label="Aisles"
        >
          <Layers size={20} />
          <span>Aisles</span>
        </button>

        <button
          className="pp-bottom-nav-item"
          onClick={() => {
            const el = document.getElementById("meal-kits");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          aria-label="Meal Kits"
        >
          <UtensilsCrossed size={20} />
          <span>Kits</span>
        </button>

        <button
          className="pp-bottom-nav-item"
          onClick={() => setIsWishlistOpen(true)}
          aria-label="Saved Grocery List"
        >
          <div className="pp-badge-wrap">
            <Heart size={20} />
            {totalWishlistCount > 0 && <span className="pp-badge">{totalWishlistCount}</span>}
          </div>
          <span>Saved</span>
        </button>

        <button
          className="pp-bottom-nav-item pp-bottom-basket"
          onClick={() => setIsCartOpen(true)}
          aria-label="Grocery Basket"
        >
          <div className="pp-badge-wrap">
            <ShoppingCart size={20} />
            {totalCartCount > 0 && <span className="pp-badge">{totalCartCount}</span>}
          </div>
          <span>Basket</span>
        </button>
      </nav>

      {/* Slide-out Grocery Basket Cart Drawer */}
      <div
        className={`pp-drawer-overlay ${isCartOpen ? "open" : ""}`}
        onClick={() => setIsCartOpen(false)}
      />
      <div className={`pp-cart-drawer ${isCartOpen ? "open" : ""}`} role="dialog" aria-label="Grocery Basket">
        <div className="pp-cart-head">
          <div className="pp-cart-head-title">
            <ShoppingCart size={20} className="text-teal" />
            <h3>GROCERY BASKET ({totalCartCount})</h3>
          </div>
          <button onClick={() => setIsCartOpen(false)} aria-label="Close basket drawer">
            <X size={20} />
          </button>
        </div>

        {/* Free Shipping Progress Meter */}
        <div className="pp-shipping-meter-box">
          <div className="pp-meter-text">
            {rawCartSubtotal >= 50 ? (
              <span className="text-green">
                <CheckCircle2 size={14} /> You unlocked <strong>FREE Local Refrigerated Delivery!</strong>
              </span>
            ) : (
              <span>
                Add <strong>${(50 - rawCartSubtotal).toFixed(2)}</strong> more for <strong>FREE Delivery</strong>
              </span>
            )}
          </div>
          <div className="pp-meter-track">
            <div
              className="pp-meter-fill"
              style={{ width: `${Math.min(100, (rawCartSubtotal / 50) * 100)}%` }}
            />
          </div>
        </div>

        <div className="pp-cart-body">
          {totalCartCount > 0 ? (
            <div className="pp-cart-list">
              {Object.entries(cart).map(([id, qty]) => {
                const prod = groceryProducts.find((p) => p.id === id);
                const kit = mealKits.find((k) => `kit-${k.id}` === id || k.id === id);

                let title = prod
                  ? prod.title
                  : kit
                  ? `${kit.title} Meal Kit`
                  : id === "balsamic-deal"
                  ? "Oak-Aged Modena Balsamic Vinegar (20% Off)"
                  : "Artisan Pantry Grocery Item";

                let price = prod
                  ? prod.price
                  : kit
                  ? kit.price
                  : id === "balsamic-deal"
                  ? 18.40
                  : 12.00;

                let img = prod
                  ? prod.img
                  : kit
                  ? kit.img
                  : id === "balsamic-deal"
                  ? spotlightVinegarImg
                  : recipePastaImg;

                return (
                  <div key={id} className="pp-cart-item">
                    <img src={img} alt={title} />
                    <div className="pp-cart-item-info">
                      <div className="pp-cart-title-row">
                        <h4>{title}</h4>
                        <button
                          className="pp-trash-link"
                          onClick={() => handleRemoveFromCart(id)}
                          aria-label={`Remove ${title} from basket`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <strong className="pp-cart-item-price">${(price * qty).toFixed(2)}</strong>
                      <div className="pp-cart-qty-row">
                        <button
                          onClick={() => handleUpdateCartQty(id, -1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span>{qty}</span>
                        <button
                          onClick={() => handleUpdateCartQty(id, 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="pp-empty-cart">
              <ShoppingBag size={44} className="text-muted" />
              <h4>Your grocery basket is empty</h4>
              <p>Explore San Marzano tomatoes, artisanal olive oils, and farm fresh vegetables.</p>
              <button
                className="pp-btn-teal-sm mt-3"
                onClick={() => {
                  setIsCartOpen(false);
                  const el = document.getElementById("featured");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Browse Market Highlights
              </button>
            </div>
          )}
        </div>

        {totalCartCount > 0 && (
          <div className="pp-cart-foot">
            <form className="pp-coupon-form" onSubmit={handleApplyCoupon}>
              <input
                type="text"
                placeholder="Promo code (PILOTFIRST / CREW10)"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                aria-label="Discount promo coupon code"
              />
              <button type="submit">Apply</button>
            </form>
            {couponStatus && <span className="pp-coupon-status">{couponStatus}</span>}

            <div className="pp-cart-summary-box">
              <div className="pp-cart-total-row">
                <span>Subtotal:</span>
                <span>${rawCartSubtotal.toFixed(2)}</span>
              </div>
              {appliedDiscount > 0 && (
                <div className="pp-cart-total-row highlight">
                  <span>Discount ({appliedDiscount}%):</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="pp-cart-total-row">
                <span>Refrigerated Delivery:</span>
                <span>{rawCartSubtotal >= 50 ? "FREE" : "$6.95"}</span>
              </div>
              <div className="pp-cart-final-total">
                <span>Total:</span>
                <strong>
                  ${(cartSubtotal + (rawCartSubtotal >= 50 ? 0 : 6.95)).toFixed(2)}
                </strong>
              </div>
            </div>

            <button
              onClick={() => {
                setIsCartOpen(false);
                showToast("Proceeding to Fresh Cold-Chain Checkout...");
              }}
              className="pp-btn-teal-full"
            >
              PROCEED TO CHECKOUT • ${(cartSubtotal + (rawCartSubtotal >= 50 ? 0 : 6.95)).toFixed(2)}
            </button>
          </div>
        )}
      </div>

      {/* Wishlist Drawer */}
      <div
        className={`pp-drawer-overlay ${isWishlistOpen ? "open" : ""}`}
        onClick={() => setIsWishlistOpen(false)}
      />
      <div className={`pp-cart-drawer ${isWishlistOpen ? "open" : ""}`} role="dialog" aria-label="Saved Grocery List">
        <div className="pp-cart-head">
          <div className="pp-cart-head-title">
            <Heart size={20} className="text-teal" />
            <h3>SAVED PANTRY ({totalWishlistCount})</h3>
          </div>
          <button onClick={() => setIsWishlistOpen(false)} aria-label="Close saved pantry drawer">
            <X size={20} />
          </button>
        </div>

        <div className="pp-cart-body">
          {totalWishlistCount > 0 ? (
            <div className="pp-cart-list">
              {Object.entries(wishlist)
                .filter(([_, a]) => a)
                .map(([id]) => {
                  const prod = groceryProducts.find((p) => p.id === id);
                  if (!prod) return null;
                  return (
                    <div key={id} className="pp-cart-item">
                      <img src={prod.img} alt={prod.title} />
                      <div className="pp-cart-item-info">
                        <h4>{prod.title}</h4>
                        <strong className="pp-cart-item-price">${prod.price.toFixed(2)}</strong>
                        <button
                          className="pp-btn-teal-sm mt-2"
                          onClick={() => {
                            handleAddToCart(id);
                            handleToggleWishlist(id);
                          }}
                        >
                          MOVE TO BASKET
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          ) : (
            <div className="pp-empty-cart">
              <Heart size={44} className="text-muted" />
              <h4>No items saved</h4>
              <p>Save items with the heart icon while browsing to build your weekly pantry grocery list.</p>
            </div>
          )}
        </div>
      </div>

      {/* Quick View Product Modal */}
      {selectedProduct && (
        <div className="pp-modal-backdrop" onClick={() => setSelectedProduct(null)}>
          <div className="pp-modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="pp-modal-close" onClick={() => setSelectedProduct(null)} aria-label="Close quick view">
              <X size={20} />
            </button>

            <div className="pp-modal-grid">
              <div className="pp-modal-img">
                <img src={selectedProduct.img} alt={selectedProduct.title} />
              </div>
              <div className="pp-modal-info">
                <span className="pp-pill">{selectedProduct.category}</span>
                <h2>{selectedProduct.title}</h2>
                <p className="pp-modal-origin">Origin: <strong>{selectedProduct.origin}</strong></p>
                <p className="pp-modal-desc">{selectedProduct.subtitle}</p>

                <div className="pp-modal-price-row">
                  <strong>${selectedProduct.price.toFixed(2)}</strong>
                  {selectedProduct.origPrice > selectedProduct.price && (
                    <span>${selectedProduct.origPrice.toFixed(2)}</span>
                  )}
                </div>

                <div className="pp-features-list">
                  <div><Check size={14} className="text-teal" /> 100% Non-GMO & Organic Certified</div>
                  <div><Check size={14} className="text-teal" /> Sourced directly from regenerative family farms</div>
                  <div><Check size={14} className="text-teal" /> 100% Cold-chain freshness guaranteed</div>
                </div>

                <div className="pp-modal-actions">
                  <button
                    className="pp-btn-teal-full"
                    onClick={() => {
                      handleAddToCart(selectedProduct.id);
                      setSelectedProduct(null);
                    }}
                  >
                    ADD TO BASKET • ${selectedProduct.price.toFixed(2)}
                  </button>
                  <button
                    className="pp-modal-wish-btn"
                    onClick={(e) => handleToggleWishlist(selectedProduct.id, e)}
                  >
                    <Heart
                      size={18}
                      fill={wishlist[selectedProduct.id] ? "#0f4c5c" : "none"}
                      color={wishlist[selectedProduct.id] ? "#0f4c5c" : "#0f4c5c"}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recipe Inspiration Detailed Modal */}
      {activeRecipeModal && (
        <div className="pp-modal-backdrop" onClick={() => setActiveRecipeModal(null)}>
          <div className="pp-recipe-modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="pp-modal-close" onClick={() => setActiveRecipeModal(null)} aria-label="Close recipe reader">
              <X size={20} />
            </button>

            <div className="pp-recipe-modal-grid">
              <div className="pp-recipe-modal-img">
                <img src={activeRecipeModal.img} alt={activeRecipeModal.title} />
              </div>

              <div className="pp-recipe-modal-body">
                <span className="pp-pill">{activeRecipeModal.eyebrow}</span>
                <h2>{activeRecipeModal.title}</h2>
                <p className="pp-recipe-modal-desc">{activeRecipeModal.desc}</p>

                <div className="pp-recipe-specs-pills">
                  <span><Clock size={13} className="inline mr-1" /> Prep: {activeRecipeModal.prepTime}</span>
                  <span><UtensilsCrossed size={13} className="inline mr-1" /> Servings: {activeRecipeModal.servings}</span>
                </div>

                <div className="pp-recipe-section-box">
                  <h4>Ingredients Included in Bundle:</h4>
                  <ul className="pp-recipe-ingredients-list">
                    {activeRecipeModal.ingredients.map((ing: string) => (
                      <li key={ing}><Check size={13} className="text-teal flex-shrink-0" /> {ing}</li>
                    ))}
                  </ul>
                </div>

                <div className="pp-recipe-section-box">
                  <h4>Chef Method & Instructions:</h4>
                  <ol className="pp-recipe-method-list">
                    {activeRecipeModal.method.map((step: string, idx: number) => (
                      <li key={idx}><strong>Step {idx + 1}:</strong> {step}</li>
                    ))}
                  </ol>
                </div>

                <div className="pp-recipe-bundle-action">
                  <div className="pp-bundle-price-box">
                    <span className="pp-bundle-label">Full Recipe Box Bundle</span>
                    <strong className="pp-bundle-price">${activeRecipeModal.bundlePrice.toFixed(2)}</strong>
                  </div>
                  <button
                    className="pp-btn-yellow"
                    onClick={() => {
                      setCart((prev) => ({
                        ...prev,
                        [`kit-${activeRecipeModal.kitId}`]: (prev[`kit-${activeRecipeModal.kitId}`] || 0) + 1,
                      }));
                      showToast(`Added ${activeRecipeModal.title} Recipe Bundle to basket!`);
                      setActiveRecipeModal(null);
                      setIsCartOpen(true);
                    }}
                  >
                    ADD RECIPE BUNDLE TO BASKET <ShoppingCart size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default PantryPilotGrocery;

const pageStyles = `
/* ==========================================================================
   PANTRYPILOT - SPECIALTY GROCERY & ARTISANAL PANTRY DESIGN SYSTEM
   Deep Ocean Teal (#0f4c5c), Warm Golden Mustard (#f5b722), & Linen Cream (#faf8f4)
   ========================================================================== */

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

:root {
  --pp-teal: #0f4c5c;
  --pp-teal-dark: #0a3642;
  --pp-teal-light: #e0f2f1;
  --pp-yellow: #f5b722;
  --pp-yellow-hover: #e0a316;
  --pp-yellow-light: #fef7e6;
  --pp-cream-bg: #faf8f4;
  --pp-sand-card: #f4eee6;
  --pp-sand-dark: #e8dfcf;
  --pp-card-bg: #ffffff;
  --pp-border: #e8ded2;
  --pp-border-light: #f1ebd8;
  --pp-text-main: #242927;
  --pp-text-muted: #64748b;
  --pp-text-light: #94a3b8;
  --pp-shadow-sm: 0 2px 8px rgba(15, 76, 92, 0.05);
  --pp-shadow-md: 0 8px 24px rgba(15, 76, 92, 0.08);
  --pp-shadow-lg: 0 16px 36px rgba(15, 76, 92, 0.14);
  --pp-radius-pill: 9999px;
  --pp-radius-lg: 16px;
  --pp-radius-md: 10px;
  --pp-radius-sm: 6px;
  --pp-font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --pp-font-display: "Playfair Display", Georgia, "Times New Roman", serif;
}

.pp-site {
  background-color: var(--pp-cream-bg);
  color: var(--pp-text-main);
  font-family: var(--pp-font-sans);
  min-height: 100vh;
  width: 100%;
  overflow-x: clip;
  position: relative;
  outline: none;
  font-size: 15px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

.pp-wrap {
  width: min(1200px, calc(100% - 40px));
  max-width: 100%;
  margin: 0 auto;
}

/* Helpers */
.text-teal { color: var(--pp-teal) !important; }
.text-yellow { color: var(--pp-yellow) !important; }
.text-green { color: #16a34a !important; }
.text-muted { color: var(--pp-text-muted) !important; }
.mr-1 { margin-right: 4px !important; }
.inline { display: inline !important; }
.mt-2 { margin-top: 8px !important; }
.mt-3 { margin-top: 14px !important; }
.flex-shrink-0 { flex-shrink: 0 !important; }

/* ==========================================================================
   TOAST NOTIFICATION
   ========================================================================== */
.pp-toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  background: var(--pp-teal-dark);
  color: #ffffff;
  border: 1px solid rgba(245, 183, 34, 0.4);
  box-shadow: var(--pp-shadow-lg);
  padding: 12px 22px;
  border-radius: var(--pp-radius-pill);
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13.5px;
  font-weight: 600;
  z-index: 2500;
  animation: ppSlideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes ppSlideUp {
  from { transform: translateY(24px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* ==========================================================================
   TOP ANNOUNCEMENT BAR
   ========================================================================== */
.pp-topbar {
  background: var(--pp-teal);
  color: #ffffff;
  font-size: 12px;
  font-weight: 600;
  padding: 8px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.pp-topbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.pp-topbar-left,
.pp-topbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.pp-badge-pill {
  background: var(--pp-yellow);
  color: var(--pp-text-main);
  font-size: 10px;
  font-weight: 900;
  letter-spacing: 0.6px;
  padding: 2px 8px;
  border-radius: var(--pp-radius-pill);
  text-transform: uppercase;
}

.pp-dot-sep {
  opacity: 0.4;
}

.pp-topbar-link {
  color: #ffffff;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  transition: opacity 0.2s ease;
}

.pp-topbar-link:hover {
  opacity: 0.85;
}

/* ==========================================================================
   STICKY HEADER NAVBAR
   ========================================================================== */
.pp-header {
  background: var(--pp-card-bg);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  position: sticky;
  top: 0;
  z-index: 1000;
  border-bottom: 1px solid var(--pp-border);
  box-shadow: var(--pp-shadow-sm);
}

.pp-header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
  gap: 20px;
}

.pp-brand {
  text-decoration: none;
  flex-shrink: 0;
}

.pp-brand-logo-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.pp-brand-text {
  display: flex;
  flex-direction: column;
}

.pp-brand-title {
  font-family: var(--pp-font-display);
  font-size: 22px;
  font-weight: 800;
  color: var(--pp-teal);
  letter-spacing: -0.4px;
  line-height: 1.1;
}

.pp-brand-sub {
  font-size: 9.5px;
  font-weight: 700;
  color: var(--pp-text-muted);
  letter-spacing: 1px;
  text-transform: uppercase;
}

.pp-nav-links {
  display: flex;
  align-items: center;
  gap: 22px;
}

.pp-nav-link {
  color: var(--pp-text-main);
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 600;
  transition: color 0.2s ease;
  white-space: nowrap;
}

.pp-nav-link:hover {
  color: var(--pp-teal);
}

.pp-nav-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

/* Search bar */
.pp-search-container {
  position: relative;
}

.pp-search-bar {
  display: flex;
  align-items: center;
  background: var(--pp-cream-bg);
  border: 1px solid var(--pp-border);
  border-radius: var(--pp-radius-pill);
  padding: 7px 14px;
  width: 220px;
  transition: all 0.25s ease;
}

.pp-search-bar.active,
.pp-search-bar:focus-within {
  width: 260px;
  background: var(--pp-card-bg);
  border-color: var(--pp-teal);
  box-shadow: 0 0 0 3px rgba(15, 76, 92, 0.12);
}

.pp-search-icon {
  color: var(--pp-text-muted);
  margin-right: 8px;
  flex-shrink: 0;
}

.pp-search-bar input {
  border: none;
  background: transparent;
  outline: none;
  font-size: 13px;
  width: 100%;
  color: var(--pp-text-main);
}

.pp-search-bar input::placeholder {
  color: var(--pp-text-muted);
}

.pp-search-clear {
  background: none;
  border: none;
  color: var(--pp-text-muted);
  cursor: pointer;
  padding: 0;
  display: grid;
  place-items: center;
}

.pp-search-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: 320px;
  background: var(--pp-card-bg);
  border: 1px solid var(--pp-border);
  border-radius: var(--pp-radius-md);
  box-shadow: var(--pp-shadow-lg);
  padding: 14px;
  z-index: 1200;
  animation: ppSlideUp 0.2s ease;
}

.pp-search-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--pp-border-light);
  font-size: 12px;
  font-weight: 700;
  color: var(--pp-text-muted);
}

.pp-text-btn {
  background: none;
  border: none;
  color: var(--pp-teal);
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.pp-search-results-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 10px;
  max-height: 280px;
  overflow-y: auto;
}

.pp-search-result-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 8px;
  border-radius: var(--pp-radius-sm);
  cursor: pointer;
  transition: background 0.15s ease;
}

.pp-search-result-item:hover {
  background: var(--pp-cream-bg);
}

.pp-search-result-item img {
  width: 44px;
  height: 44px;
  object-fit: cover;
  border-radius: 6px;
}

.pp-search-item-info {
  flex: 1;
}

.pp-search-item-info h4 {
  font-size: 12.5px;
  font-weight: 700;
  margin: 0 0 2px;
  color: var(--pp-text-main);
}

.pp-search-item-info span {
  font-size: 11px;
  color: var(--pp-text-muted);
}

.pp-search-add-btn {
  background: var(--pp-teal);
  color: #ffffff;
  border: none;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: var(--pp-radius-pill);
  cursor: pointer;
}

/* Icon Buttons */
.pp-icon-btn {
  background: none;
  border: none;
  color: var(--pp-teal);
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  transition: background 0.2s ease;
}

.pp-icon-btn:hover {
  background: var(--pp-sand-card);
}

.pp-badge-wrap {
  position: relative;
  display: inline-flex;
}

.pp-badge {
  position: absolute;
  top: -6px;
  right: -8px;
  background: var(--pp-yellow);
  color: var(--pp-text-main);
  font-size: 10px;
  font-weight: 900;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  border: 2px solid #ffffff;
}

.pp-cart-pill-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--pp-teal);
  color: #ffffff;
  border: none;
  padding: 8px 16px;
  border-radius: var(--pp-radius-pill);
  cursor: pointer;
  font-size: 13px;
  font-weight: 700;
  transition: all 0.2s ease;
}

.pp-cart-pill-btn:hover {
  background: var(--pp-teal-dark);
  transform: translateY(-1px);
}

.pp-cart-pill-count {
  background: var(--pp-yellow);
  color: var(--pp-text-main);
  font-size: 11px;
  font-weight: 900;
  padding: 1px 7px;
  border-radius: var(--pp-radius-pill);
}

.pp-mobile-search-toggle {
  display: none;
  background: none;
  border: none;
  color: var(--pp-teal);
  cursor: pointer;
  padding: 6px;
}

.pp-mobile-toggle {
  display: none;
  background: none;
  border: none;
  color: var(--pp-teal);
  cursor: pointer;
  padding: 6px;
}

/* Hidden Base for Mobile Bottom Bar */
.pp-bottom-nav {
  display: none;
}

/* ==========================================================================
   OFF-CANVAS MOBILE DRAWER
   ========================================================================== */
.pp-drawer-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 76, 92, 0.4);
  backdrop-filter: blur(4px);
  z-index: 1500;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
}

.pp-drawer-overlay.open {
  opacity: 1;
  visibility: visible;
}

.pp-mobile-drawer {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: min(320px, 85vw);
  background: var(--pp-card-bg);
  z-index: 1600;
  transform: translateX(-100%);
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  flex-direction: column;
  box-shadow: var(--pp-shadow-lg);
}

.pp-mobile-drawer.open {
  transform: translateX(0);
}

.pp-drawer-head {
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--pp-border);
}

.pp-close-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--pp-text-main);
}

.pp-mobile-promo-banner {
  background: var(--pp-teal-light);
  padding: 14px 20px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.pp-mobile-promo-banner strong {
  font-size: 13px;
  color: var(--pp-teal);
}

.pp-mobile-promo-banner small {
  font-size: 11px;
  color: var(--pp-text-muted);
}

.pp-drawer-links {
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  overflow-y: auto;
}

.pp-drawer-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  text-decoration: none;
  color: var(--pp-text-main);
  font-size: 14px;
  font-weight: 600;
  border-bottom: 1px solid var(--pp-border-light);
}

.pp-drawer-footer {
  padding: 16px 20px;
  border-top: 1px solid var(--pp-border);
}

.pp-trust-mini {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11.5px;
  color: var(--pp-text-muted);
  font-weight: 600;
}

/* ==========================================================================
   HERO SECTION
   ========================================================================== */
.pp-hero-section {
  position: relative;
  min-height: 520px;
  display: flex;
  align-items: center;
  overflow: hidden;
  padding: 60px 0;
}

.pp-hero-bg {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.pp-hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
}

.pp-hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(250, 248, 244, 0.96) 0%,
    rgba(250, 248, 244, 0.88) 45%,
    rgba(250, 248, 244, 0.25) 100%
  );
}

.pp-hero-content {
  position: relative;
  z-index: 2;
  max-width: 620px;
}

.pp-hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--pp-yellow-light);
  border: 1px solid rgba(245, 183, 34, 0.5);
  color: #925404;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.8px;
  padding: 6px 14px;
  border-radius: var(--pp-radius-pill);
  margin-bottom: 18px;
}

.pp-hero-title {
  font-family: var(--pp-font-display);
  font-size: clamp(34px, 4.8vw, 54px);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.6px;
  color: var(--pp-teal);
  margin: 0 0 16px;
}

.pp-hero-sub {
  font-size: 16px;
  color: var(--pp-text-muted);
  line-height: 1.65;
  margin: 0 0 32px;
}

.pp-hero-cta-group {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 36px;
}

.pp-btn-yellow {
  background: var(--pp-yellow);
  color: var(--pp-text-main);
  border: none;
  padding: 13px 28px;
  border-radius: var(--pp-radius-pill);
  font-size: 13.5px;
  font-weight: 800;
  letter-spacing: 0.4px;
  text-decoration: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s ease;
  box-shadow: 0 4px 14px rgba(245, 183, 34, 0.4);
}

.pp-btn-yellow:hover {
  background: var(--pp-yellow-hover);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(245, 183, 34, 0.5);
}

.pp-btn-outline-white {
  background: var(--pp-card-bg);
  color: var(--pp-teal);
  border: 1px solid var(--pp-border);
  padding: 13px 26px;
  border-radius: var(--pp-radius-pill);
  font-size: 13.5px;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

.pp-btn-outline-white:hover {
  background: var(--pp-card-bg);
  border-color: var(--pp-teal);
}

.pp-hero-perks {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}

.pp-perk-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--pp-teal);
}

/* ==========================================================================
   SECTIONS COMMON
   ========================================================================== */
.pp-section {
  padding: 68px 0;
}

.pp-section-head {
  margin-bottom: 40px;
}

.pp-section-head.text-center {
  text-align: center;
}

.pp-eyebrow {
  display: block;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.6px;
  color: var(--pp-yellow);
  text-transform: uppercase;
  margin-bottom: 6px;
}

.pp-section-title {
  font-family: var(--pp-font-display);
  font-size: clamp(26px, 3.4vw, 36px);
  font-weight: 800;
  color: var(--pp-teal);
  letter-spacing: -0.4px;
  margin: 0 0 10px;
}

.pp-sub {
  font-size: 15px;
  color: var(--pp-text-muted);
  max-width: 580px;
  margin: 0 auto;
}

/* ==========================================================================
   CURATED AISLES / COLLECTIONS
   ========================================================================== */
.pp-collections-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.pp-collection-card {
  background: var(--pp-card-bg);
  border-radius: var(--pp-radius-lg);
  overflow: hidden;
  border: 1px solid var(--pp-border);
  box-shadow: var(--pp-shadow-sm);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
}

.pp-collection-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--pp-shadow-md);
  border-color: rgba(15, 76, 92, 0.3);
}

.pp-col-img-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--pp-sand-card);
}

.pp-col-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.pp-collection-card:hover .pp-col-img-wrap img {
  transform: scale(1.04);
}

.pp-col-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: var(--pp-card-bg);
  backdrop-filter: blur(8px);
  color: var(--pp-teal);
  font-size: 10.5px;
  font-weight: 800;
  padding: 4px 10px;
  border-radius: var(--pp-radius-pill);
}

.pp-col-body {
  padding: 24px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.pp-col-body h3 {
  font-family: var(--pp-font-display);
  font-size: 19px;
  font-weight: 700;
  color: var(--pp-teal);
  margin: 0 0 8px;
}

.pp-col-body p {
  font-size: 13.5px;
  color: var(--pp-text-muted);
  line-height: 1.5;
  margin: 0 0 20px;
  flex: 1;
}

.pp-btn-teal-sm {
  background: var(--pp-teal);
  color: #ffffff;
  border: none;
  padding: 9px 18px;
  border-radius: var(--pp-radius-pill);
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
}

.pp-btn-teal-sm:hover {
  background: var(--pp-teal-dark);
  transform: translateY(-1px);
}

/* ==========================================================================
   TRUST CUES
   ========================================================================== */
.pp-trust-section {
  padding: 20px 0 60px;
}

.pp-trust-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.pp-trust-card {
  background: var(--pp-card-bg);
  border: 1px solid var(--pp-border);
  border-radius: var(--pp-radius-md);
  padding: 24px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  box-shadow: var(--pp-shadow-sm);
}

.pp-trust-icon-box {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.pp-trust-icon-box.green {
  background: #ecfdf5;
  color: #16a34a;
}

.pp-trust-icon-box.teal {
  background: var(--pp-teal-light);
  color: var(--pp-teal);
}

.pp-trust-icon-box.yellow {
  background: var(--pp-yellow-light);
  color: var(--pp-yellow);
}

.pp-trust-info h3 {
  font-size: 13.5px;
  font-weight: 800;
  letter-spacing: 0.5px;
  color: var(--pp-text-main);
  margin: 0 0 4px;
}

.pp-trust-info p {
  font-size: 12.5px;
  color: var(--pp-text-muted);
  margin: 0;
  line-height: 1.5;
}

/* ==========================================================================
   PROMOTIONAL BANNER / WEEKLY PILOT PICK
   ========================================================================== */
.pp-promo-section {
  padding: 10px 0 60px;
}

.pp-promo-card {
  background: linear-gradient(135deg, var(--pp-teal) 0%, var(--pp-teal-dark) 100%);
  border-radius: var(--pp-radius-lg);
  padding: 40px;
  color: #ffffff;
  box-shadow: var(--pp-shadow-md);
}

.pp-promo-grid {
  display: grid;
  grid-template-columns: 360px 1fr;
  gap: 40px;
  align-items: center;
}

.pp-promo-media {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  border-radius: var(--pp-radius-md);
  overflow: hidden;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.25);
}

.pp-promo-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.pp-promo-discount-badge {
  position: absolute;
  top: 14px;
  right: 14px;
  background: var(--pp-yellow);
  color: var(--pp-text-main);
  font-size: 12px;
  font-weight: 900;
  padding: 6px 12px;
  border-radius: var(--pp-radius-pill);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.pp-promo-tags-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.pp-promo-pill {
  background: rgba(255, 255, 255, 0.15);
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 1px;
  padding: 3px 10px;
  border-radius: var(--pp-radius-pill);
  text-transform: uppercase;
}

.pp-promo-tag-gold {
  color: var(--pp-yellow);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.2px;
  text-transform: uppercase;
}

.pp-promo-body h2 {
  font-family: var(--pp-font-display);
  font-size: clamp(24px, 3.2vw, 36px);
  font-weight: 800;
  margin: 0 0 14px;
  line-height: 1.2;
}

.pp-promo-desc {
  font-size: 14.5px;
  color: #e0f2f1;
  line-height: 1.6;
  margin: 0 0 28px;
  max-width: 600px;
}

.pp-promo-pricing-row {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}

.pp-promo-price-group {
  display: flex;
  align-items: center;
  gap: 12px;
}

.pp-promo-price {
  font-size: 28px;
  font-weight: 900;
  color: var(--pp-yellow);
}

.pp-promo-orig {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.6);
  text-decoration: line-through;
}

.pp-promo-save {
  background: rgba(245, 183, 34, 0.2);
  color: var(--pp-yellow);
  font-size: 11px;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: var(--pp-radius-pill);
}

/* ==========================================================================
   FEATURED PRODUCTS CATALOG
   ========================================================================== */
.pp-catalog-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 32px;
  flex-wrap: wrap;
}

.pp-category-chips {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.pp-category-chip {
  background: var(--pp-card-bg);
  border: 1px solid var(--pp-border);
  color: var(--pp-text-main);
  padding: 8px 16px;
  border-radius: var(--pp-radius-pill);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.pp-category-chip:hover {
  border-color: var(--pp-teal);
  color: var(--pp-teal);
}

.pp-category-chip.active {
  background: var(--pp-teal);
  color: #ffffff;
  border-color: var(--pp-teal);
}

.pp-sort-box {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--pp-card-bg);
  border: 1px solid var(--pp-border);
  padding: 6px 12px;
  border-radius: var(--pp-radius-md);
  font-size: 12.5px;
  font-weight: 600;
  color: var(--pp-text-muted);
}

.pp-sort-box select {
  border: none;
  outline: none;
  background: transparent;
  font-size: 13px;
  font-weight: 700;
  color: var(--pp-text-main);
  cursor: pointer;
}

.pp-products-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.pp-product-card {
  background: var(--pp-card-bg);
  border: 1px solid var(--pp-border);
  border-radius: var(--pp-radius-lg);
  overflow: hidden;
  box-shadow: var(--pp-shadow-sm);
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
  cursor: pointer;
}

.pp-product-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--pp-shadow-md);
  border-color: rgba(15, 76, 92, 0.35);
}

.pp-prod-img-box {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  background: var(--pp-sand-card);
  overflow: hidden;
}

.pp-prod-img-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.pp-product-card:hover .pp-prod-img-box img {
  transform: scale(1.05);
}

.pp-prod-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: var(--pp-teal);
  color: #ffffff;
  font-size: 10px;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: var(--pp-radius-pill);
}

.pp-wish-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--pp-card-bg);
  backdrop-filter: blur(4px);
  border: none;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.pp-wish-btn:hover {
  transform: scale(1.1);
  background: var(--pp-card-bg);
}

.pp-quick-view-trigger {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%) translateY(16px);
  background: var(--pp-card-bg);
  backdrop-filter: blur(8px);
  border: 1px solid var(--pp-border);
  color: var(--pp-teal);
  font-size: 11.5px;
  font-weight: 700;
  padding: 6px 14px;
  border-radius: var(--pp-radius-pill);
  display: flex;
  align-items: center;
  gap: 6px;
  opacity: 0;
  transition: all 0.25s ease;
  cursor: pointer;
  white-space: nowrap;
}

.pp-product-card:hover .pp-quick-view-trigger {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

.pp-prod-body {
  padding: 18px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.pp-prod-meta-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  color: var(--pp-text-muted);
  margin-bottom: 6px;
}

.pp-prod-category {
  font-weight: 700;
  color: var(--pp-teal);
}

.pp-prod-title {
  font-size: 14.5px;
  font-weight: 700;
  color: var(--pp-text-main);
  margin: 0 0 6px;
  line-height: 1.35;
}

.pp-prod-desc {
  font-size: 12px;
  color: var(--pp-text-muted);
  line-height: 1.45;
  margin: 0 0 12px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
}

.pp-prod-rating-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  margin-bottom: 14px;
}

.pp-rating-stars {
  display: flex;
  align-items: center;
  gap: 3px;
  color: var(--pp-text-main);
  font-weight: 800;
}

.pp-reviews-count {
  color: var(--pp-text-muted);
}

.pp-prod-bottom-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid var(--pp-border-light);
}

.pp-price-wrap {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.pp-prod-price {
  font-size: 17px;
  font-weight: 800;
  color: var(--pp-teal);
}

.pp-prod-orig {
  font-size: 12px;
  color: var(--pp-text-muted);
  text-decoration: line-through;
}

.pp-btn-teal-add {
  background: var(--pp-teal);
  color: #ffffff;
  border: none;
  padding: 6px 14px;
  border-radius: var(--pp-radius-pill);
  font-size: 12px;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: all 0.2s ease;
}

.pp-btn-teal-add:hover {
  background: var(--pp-teal-dark);
  transform: translateY(-1px);
}

.pp-empty-filter-state {
  text-align: center;
  padding: 60px 20px;
  background: var(--pp-card-bg);
  border-radius: var(--pp-radius-lg);
  border: 1px solid var(--pp-border);
}

.pp-empty-filter-state h3 {
  font-size: 18px;
  margin: 12px 0 6px;
}

.pp-empty-filter-state p {
  font-size: 14px;
  color: var(--pp-text-muted);
}

/* ==========================================================================
   MEAL KITS STUDIO
   ========================================================================== */
.pp-kits-section {
  background: var(--pp-sand-card);
}

.pp-kits-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.pp-kit-card {
  background: var(--pp-card-bg);
  border-radius: var(--pp-radius-lg);
  overflow: hidden;
  border: 1px solid var(--pp-border);
  box-shadow: var(--pp-shadow-sm);
  display: flex;
  flex-direction: column;
}

.pp-kit-img-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.pp-kit-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.pp-kit-badge-tag {
  position: absolute;
  bottom: 10px;
  left: 10px;
  background: rgba(15, 76, 92, 0.85);
  backdrop-filter: blur(6px);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: var(--pp-radius-pill);
}

.pp-kit-body {
  padding: 24px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.pp-kit-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.pp-kit-servings {
  font-size: 12px;
  font-weight: 700;
  color: var(--pp-text-muted);
}

.pp-kit-body h3 {
  font-family: var(--pp-font-display);
  font-size: 19px;
  font-weight: 700;
  color: var(--pp-teal);
  margin: 0 0 10px;
}

.pp-kit-body p {
  font-size: 13px;
  color: var(--pp-text-muted);
  line-height: 1.5;
  margin: 0 0 20px;
  flex: 1;
}

.pp-kit-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 14px;
  border-top: 1px solid var(--pp-border-light);
}

.pp-kit-price {
  font-size: 20px;
  font-weight: 800;
  color: var(--pp-teal);
}

/* ==========================================================================
   RECIPE JOURNAL CARDS
   ========================================================================== */
.pp-recipes-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 28px;
}

.pp-recipe-card {
  background: var(--pp-card-bg);
  border: 1px solid var(--pp-border);
  border-radius: var(--pp-radius-lg);
  overflow: hidden;
  box-shadow: var(--pp-shadow-sm);
  display: grid;
  grid-template-columns: 220px 1fr;
  transition: all 0.3s ease;
}

.pp-recipe-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--pp-shadow-md);
}

.pp-recipe-img {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 200px;
}

.pp-recipe-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.pp-recipe-tag {
  position: absolute;
  top: 10px;
  left: 10px;
  background: var(--pp-card-bg);
  color: var(--pp-teal);
  font-size: 10px;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: var(--pp-radius-pill);
}

.pp-recipe-body {
  padding: 24px;
  display: flex;
  flex-direction: column;
}

.pp-recipe-eyebrow {
  font-size: 10px;
  font-weight: 800;
  color: var(--pp-yellow);
  letter-spacing: 1px;
  margin-bottom: 4px;
}

.pp-recipe-body h3 {
  font-family: var(--pp-font-display);
  font-size: 18px;
  font-weight: 700;
  color: var(--pp-teal);
  margin: 0 0 8px;
  line-height: 1.3;
}

.pp-recipe-body p {
  font-size: 13px;
  color: var(--pp-text-muted);
  line-height: 1.5;
  margin: 0 0 14px;
  flex: 1;
}

.pp-recipe-meta {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 12px;
  color: var(--pp-text-main);
  font-weight: 600;
  margin-bottom: 16px;
}

.pp-recipe-btn-row {
  margin-top: auto;
}

/* ==========================================================================
   DELIVERY ZIP CHECKER
   ========================================================================== */
.pp-zip-section {
  padding: 20px 0 68px;
}

.pp-zip-card {
  background: linear-gradient(135deg, #ffffff 0%, var(--pp-sand-card) 100%);
  border: 1px solid var(--pp-border);
  border-radius: var(--pp-radius-lg);
  padding: 48px 36px;
  text-align: center;
  box-shadow: var(--pp-shadow-sm);
}

.pp-zip-copy {
  max-width: 600px;
  margin: 0 auto;
}

.pp-zip-copy h2 {
  font-family: var(--pp-font-display);
  font-size: clamp(22px, 3vw, 32px);
  font-weight: 800;
  color: var(--pp-teal);
  margin: 0 0 10px;
}

.pp-zip-copy p {
  font-size: 14.5px;
  color: var(--pp-text-muted);
  margin: 0 0 28px;
}

.pp-zip-form {
  display: flex;
  align-items: center;
  gap: 12px;
  justify-content: center;
}

.pp-zip-input-wrap {
  position: relative;
  width: 320px;
}

.pp-zip-pin-icon {
  position: absolute;
  top: 50%;
  left: 14px;
  transform: translateY(-50%);
  color: var(--pp-teal);
}

.pp-zip-input-wrap input {
  width: 100%;
  padding: 12px 14px 12px 42px;
  border-radius: var(--pp-radius-pill);
  border: 1.5px solid var(--pp-border);
  font-size: 14px;
  outline: none;
  background: var(--pp-card-bg);
  transition: border-color 0.2s ease;
}

.pp-zip-input-wrap input:focus {
  border-color: var(--pp-teal);
}

.pp-btn-teal-zip {
  background: var(--pp-teal);
  color: #ffffff;
  border: none;
  padding: 12px 24px;
  border-radius: var(--pp-radius-pill);
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.pp-btn-teal-zip:hover {
  background: var(--pp-teal-dark);
  transform: translateY(-1px);
}

.pp-zip-success {
  margin-top: 20px;
  background: #ecfdf5;
  border: 1px solid #bbf7d0;
  padding: 14px 20px;
  border-radius: var(--pp-radius-md);
  display: flex;
  align-items: center;
  gap: 10px;
  text-align: left;
  font-size: 13.5px;
  color: #166534;
  font-weight: 600;
}

/* ==========================================================================
   FOOTER
   ========================================================================== */
.pp-footer {
  background: var(--pp-sand-card);
  border-top: 1px solid var(--pp-border);
  padding: 60px 0 0;
}

.pp-footer-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 0.8fr;
  gap: 40px;
  padding-bottom: 48px;
}

.pp-footer-brand-col h4 {
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.8px;
  color: var(--pp-teal);
  margin: 16px 0 6px;
}

.pp-footer-brand-col p {
  font-size: 13px;
  color: var(--pp-text-muted);
  margin: 0 0 16px;
}

.pp-news-form {
  display: flex;
  align-items: center;
  gap: 8px;
}

.pp-news-form input {
  flex: 1;
  padding: 10px 14px;
  border-radius: var(--pp-radius-pill);
  border: 1px solid var(--pp-border);
  font-size: 13px;
  outline: none;
  background: var(--pp-card-bg);
}

.pp-news-form button {
  background: var(--pp-teal);
  color: #ffffff;
  border: none;
  padding: 10px 18px;
  border-radius: var(--pp-radius-pill);
  font-size: 12.5px;
  font-weight: 800;
  cursor: pointer;
  transition: background 0.2s ease;
}

.pp-news-form button:hover {
  background: var(--pp-teal-dark);
}

.pp-footer-col h4 {
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.8px;
  color: var(--pp-teal);
  margin: 0 0 16px;
}

.pp-footer-col a {
  display: block;
  text-decoration: none;
  color: var(--pp-text-muted);
  font-size: 13.5px;
  margin-bottom: 10px;
  transition: color 0.2s ease;
}

.pp-footer-col a:hover {
  color: var(--pp-teal);
}

.pp-footer-muted-text {
  font-size: 12.5px;
  color: var(--pp-text-muted);
  margin: 0 0 12px;
}

.pp-social-icons {
  display: flex;
  align-items: center;
  gap: 12px;
}

.pp-social-icons a {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--pp-card-bg);
  border: 1px solid var(--pp-border);
  display: grid;
  place-items: center;
  font-size: 14px;
  color: var(--pp-teal);
  transition: all 0.2s ease;
}

.pp-social-icons a:hover {
  background: var(--pp-teal);
  color: #ffffff;
}

.pp-subfooter {
  border-top: 1px solid var(--pp-border);
  padding: 20px 0;
  font-size: 12px;
  color: var(--pp-text-muted);
}

.pp-subfooter-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.pp-subfooter p {
  margin: 0;
}

.pp-subfooter-links {
  display: flex;
  align-items: center;
  gap: 12px;
}

.pp-subfooter-links a {
  color: var(--pp-text-muted);
  text-decoration: none;
}

.pp-subfooter-links a:hover {
  color: var(--pp-teal);
}

/* ==========================================================================
   CART & WISHLIST DRAWERS
   ========================================================================== */
.pp-cart-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(420px, 92vw);
  background: var(--pp-card-bg);
  z-index: 1700;
  transform: translateX(100%);
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  flex-direction: column;
  box-shadow: var(--pp-shadow-lg);
}

.pp-cart-drawer.open {
  transform: translateX(0);
}

.pp-cart-head {
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--pp-border);
}

.pp-cart-head-title {
  display: flex;
  align-items: center;
  gap: 10px;
}

.pp-cart-head-title h3 {
  font-size: 14px;
  font-weight: 800;
  color: var(--pp-teal);
  margin: 0;
  letter-spacing: 0.6px;
}

.pp-cart-head button {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--pp-text-muted);
}

.pp-shipping-meter-box {
  background: var(--pp-cream-bg);
  padding: 14px 20px;
  border-bottom: 1px solid var(--pp-border);
}

.pp-meter-text {
  font-size: 12px;
  color: var(--pp-text-main);
  margin-bottom: 6px;
}

.pp-meter-track {
  width: 100%;
  height: 6px;
  background: var(--pp-border);
  border-radius: var(--pp-radius-pill);
  overflow: hidden;
}

.pp-meter-fill {
  height: 100%;
  background: #16a34a;
  border-radius: var(--pp-radius-pill);
  transition: width 0.3s ease;
}

.pp-cart-body {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}

.pp-cart-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.pp-cart-item {
  display: flex;
  gap: 14px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--pp-border-light);
}

.pp-cart-item img {
  width: 64px;
  height: 64px;
  border-radius: var(--pp-radius-sm);
  object-fit: cover;
  flex-shrink: 0;
}

.pp-cart-item-info {
  flex: 1;
}

.pp-cart-title-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
}

.pp-cart-title-row h4 {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--pp-text-main);
  margin: 0 0 4px;
  line-height: 1.3;
}

.pp-trash-link {
  background: none;
  border: none;
  color: var(--pp-text-muted);
  cursor: pointer;
  padding: 2px;
  transition: color 0.15s ease;
}

.pp-trash-link:hover {
  color: #ef4444;
}

.pp-cart-item-price {
  font-size: 13.5px;
  color: var(--pp-teal);
  display: block;
  margin-bottom: 8px;
}

.pp-cart-qty-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: var(--pp-cream-bg);
  border: 1px solid var(--pp-border);
  border-radius: var(--pp-radius-pill);
  padding: 3px 10px;
  font-size: 12px;
  font-weight: 700;
}

.pp-cart-qty-row button {
  background: none;
  border: none;
  cursor: pointer;
  display: grid;
  place-items: center;
  color: var(--pp-teal);
}

.pp-empty-cart {
  text-align: center;
  padding: 48px 10px;
}

.pp-empty-cart h4 {
  font-size: 16px;
  color: var(--pp-text-main);
  margin: 12px 0 6px;
}

.pp-empty-cart p {
  font-size: 13px;
  color: var(--pp-text-muted);
  margin: 0;
}

.pp-cart-foot {
  padding: 20px;
  border-top: 1px solid var(--pp-border);
  background: var(--pp-cream-bg);
}

.pp-coupon-form {
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
}

.pp-coupon-form input {
  flex: 1;
  padding: 8px 12px;
  border-radius: var(--pp-radius-pill);
  border: 1px solid var(--pp-border);
  font-size: 12px;
  outline: none;
  background: var(--pp-card-bg);
}

.pp-coupon-form button {
  background: var(--pp-teal);
  color: #ffffff;
  border: none;
  padding: 8px 16px;
  border-radius: var(--pp-radius-pill);
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.pp-coupon-status {
  display: block;
  font-size: 11.5px;
  color: #16a34a;
  font-weight: 600;
  margin-bottom: 12px;
}

.pp-cart-summary-box {
  background: var(--pp-card-bg);
  border: 1px solid var(--pp-border);
  border-radius: var(--pp-radius-md);
  padding: 12px 16px;
  margin-bottom: 16px;
}

.pp-cart-total-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--pp-text-muted);
  margin-bottom: 6px;
}

.pp-cart-total-row.highlight {
  color: #16a34a;
  font-weight: 700;
}

.pp-cart-final-total {
  display: flex;
  justify-content: space-between;
  font-size: 16px;
  font-weight: 800;
  color: var(--pp-teal);
  padding-top: 8px;
  border-top: 1px solid var(--pp-border-light);
  margin-top: 6px;
}

.pp-btn-teal-full {
  width: 100%;
  background: var(--pp-teal);
  color: #ffffff;
  border: none;
  padding: 13px;
  border-radius: var(--pp-radius-pill);
  font-size: 13.5px;
  font-weight: 800;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.pp-btn-teal-full:hover {
  background: var(--pp-teal-dark);
  transform: translateY(-1px);
}

/* ==========================================================================
   MODALS: QUICK VIEW & RECIPE READER
   ========================================================================== */
.pp-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 76, 92, 0.6);
  backdrop-filter: blur(6px);
  z-index: 2100;
  display: grid;
  place-items: center;
  padding: 20px;
  overflow-y: auto;
}

.pp-modal-card {
  background: var(--pp-card-bg);
  border-radius: var(--pp-radius-lg);
  max-width: 680px;
  width: 100%;
  padding: 32px;
  position: relative;
  box-shadow: var(--pp-shadow-lg);
  animation: ppSlideUp 0.3s ease;
}

.pp-modal-close {
  position: absolute;
  top: 16px;
  right: 16px;
  background: var(--pp-cream-bg);
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  cursor: pointer;
  color: var(--pp-text-main);
}

.pp-modal-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 28px;
  align-items: center;
}

.pp-modal-img img {
  width: 100%;
  border-radius: var(--pp-radius-md);
  aspect-ratio: 1;
  object-fit: cover;
}

.pp-pill {
  display: inline-block;
  background: var(--pp-teal-light);
  color: var(--pp-teal);
  font-size: 11px;
  font-weight: 800;
  padding: 3px 10px;
  border-radius: var(--pp-radius-pill);
  margin-bottom: 8px;
}

.pp-modal-info h2 {
  font-family: var(--pp-font-display);
  font-size: 22px;
  font-weight: 800;
  color: var(--pp-teal);
  margin: 0 0 6px;
}

.pp-modal-origin {
  font-size: 12px;
  color: var(--pp-text-muted);
  margin: 0 0 10px;
}

.pp-modal-desc {
  font-size: 13.5px;
  color: var(--pp-text-muted);
  line-height: 1.5;
  margin-bottom: 16px;
}

.pp-modal-price-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 16px;
}

.pp-modal-price-row strong {
  font-size: 24px;
  font-weight: 900;
  color: var(--pp-teal);
}

.pp-modal-price-row span {
  font-size: 14px;
  color: var(--pp-text-muted);
  text-decoration: line-through;
}

.pp-features-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12.5px;
  margin-bottom: 22px;
  color: var(--pp-text-main);
}

.pp-features-list div {
  display: flex;
  align-items: center;
  gap: 8px;
}

.pp-modal-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.pp-modal-wish-btn {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid var(--pp-border);
  background: var(--pp-card-bg);
  display: grid;
  place-items: center;
  cursor: pointer;
  flex-shrink: 0;
}

/* Recipe Inspiration Modal */
.pp-recipe-modal-card {
  background: var(--pp-card-bg);
  border-radius: var(--pp-radius-lg);
  max-width: 820px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  box-shadow: var(--pp-shadow-lg);
  animation: ppSlideUp 0.3s ease;
}

.pp-recipe-modal-grid {
  display: grid;
  grid-template-columns: 320px 1fr;
}

.pp-recipe-modal-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  min-height: 400px;
}

.pp-recipe-modal-body {
  padding: 32px;
}

.pp-recipe-modal-body h2 {
  font-family: var(--pp-font-display);
  font-size: 24px;
  font-weight: 800;
  color: var(--pp-teal);
  margin: 0 0 10px;
}

.pp-recipe-modal-desc {
  font-size: 14px;
  color: var(--pp-text-muted);
  margin-bottom: 16px;
}

.pp-recipe-specs-pills {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--pp-teal);
}

.pp-recipe-specs-pills span {
  background: var(--pp-teal-light);
  padding: 4px 12px;
  border-radius: var(--pp-radius-pill);
}

.pp-recipe-section-box {
  margin-bottom: 20px;
}

.pp-recipe-section-box h4 {
  font-size: 13.5px;
  font-weight: 800;
  color: var(--pp-teal);
  margin: 0 0 8px;
}

.pp-recipe-ingredients-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  color: var(--pp-text-main);
}

.pp-recipe-ingredients-list li {
  display: flex;
  align-items: center;
  gap: 8px;
}

.pp-recipe-method-list {
  padding-left: 18px;
  margin: 0;
  font-size: 13px;
  color: var(--pp-text-muted);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.pp-recipe-method-list li strong {
  color: var(--pp-teal);
}

.pp-recipe-bundle-action {
  background: var(--pp-sand-card);
  padding: 16px 20px;
  border-radius: var(--pp-radius-md);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 24px;
  flex-wrap: wrap;
}

.pp-bundle-price-box {
  display: flex;
  flex-direction: column;
}

.pp-bundle-label {
  font-size: 11px;
  font-weight: 800;
  color: var(--pp-teal);
  text-transform: uppercase;
}

.pp-bundle-price {
  font-size: 22px;
  font-weight: 900;
  color: var(--pp-teal);
}

/* ==========================================================================
   RESPONSIVE BREAKPOINTS & MOBILE BOTTOM MENU
   ========================================================================== */
@media (max-width: 1100px) {
  .pp-products-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .pp-footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 900px) {
  .pp-collections-grid,
  .pp-trust-grid,
  .pp-recipes-grid {
    grid-template-columns: 1fr;
  }

  .pp-promo-grid {
    grid-template-columns: 1fr;
  }

  .pp-promo-media {
    max-width: 320px;
    margin: 0 auto;
  }

  .pp-promo-body {
    text-align: center;
  }

  .pp-promo-pricing-row {
    justify-content: center;
  }

  .pp-recipe-card {
    grid-template-columns: 1fr;
  }

  .pp-recipe-img {
    height: 180px;
  }

  .pp-recipe-modal-grid {
    grid-template-columns: 1fr;
  }

  .pp-recipe-modal-img img {
    height: 220px;
    min-height: auto;
  }
}

/* 820px: Mobile bottom navigation switch & Header cleanup */
@media (max-width: 820px) {
  .pp-site {
    padding-bottom: 74px; /* Room for bottom navigation bar */
  }

  .pp-toast {
    bottom: 84px; /* Above bottom bar */
  }

  .pp-nav-links {
    display: none;
  }

  .pp-desktop-action {
    display: none !important;
  }

  .pp-search-bar {
    display: none;
  }

  .pp-mobile-search-toggle {
    display: grid;
    place-items: center;
  }

  .pp-mobile-toggle {
    display: block;
  }

  /* FIXED MOBILE BOTTOM MENU BAR */
  .pp-bottom-nav {
    display: flex;
    align-items: center;
    justify-content: space-around;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    height: 62px;
    background: rgba(250, 248, 244, 0.96);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-top: 1px solid var(--pp-border);
    z-index: 1050;
    padding-bottom: max(4px, env(safe-area-inset-bottom));
    box-shadow: 0 -4px 20px rgba(15, 76, 92, 0.12);
  }

  .pp-bottom-nav-item {
    background: none;
    border: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    color: var(--pp-text-muted);
    font-size: 10.5px;
    font-weight: 700;
    cursor: pointer;
    padding: 6px 6px;
    transition: transform 0.15s ease, color 0.15s ease;
    text-decoration: none;
    flex: 1;
    position: relative;
  }

  .pp-bottom-nav-item span {
    font-family: var(--pp-font-sans);
    line-height: 1.1;
  }

  .pp-bottom-nav-item:active {
    transform: scale(0.92);
  }

  .pp-bottom-nav-item svg {
    color: var(--pp-teal);
    transition: transform 0.2s ease;
  }

  .pp-bottom-nav-item:hover,
  .pp-bottom-nav-item:focus {
    color: var(--pp-teal);
  }

  .pp-bottom-nav-item:hover svg {
    transform: translateY(-2px);
  }

  .pp-bottom-basket svg {
    color: var(--pp-teal-dark);
  }

  .pp-bottom-basket span {
    color: var(--pp-teal-dark);
    font-weight: 800;
  }

  .pp-products-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .pp-kits-grid {
    grid-template-columns: 1fr;
  }

  .pp-modal-grid {
    grid-template-columns: 1fr;
  }
}

/* 540px and below */
@media (max-width: 540px) {
  .pp-header-inner {
    height: 64px;
  }

  .pp-brand-sub {
    display: none;
  }

  .pp-hero-section {
    min-height: 460px;
    padding: 40px 0;
  }

  .pp-hero-overlay {
    background: linear-gradient(
      180deg,
      rgba(250, 248, 244, 0.95) 0%,
      rgba(250, 248, 244, 0.88) 60%,
      rgba(250, 248, 244, 0.45) 100%
    );
  }

  .pp-hero-content {
    max-width: 100%;
    text-align: center;
  }

  .pp-hero-cta-group {
    justify-content: center;
  }

  .pp-hero-perks {
    justify-content: center;
  }

  .pp-topbar-right {
    display: none;
  }

  .pp-products-grid {
    grid-template-columns: 1fr;
  }

  .pp-zip-form {
    flex-direction: column;
  }

  .pp-zip-input-wrap {
    width: 100%;
  }

  .pp-btn-teal-zip {
    width: 100%;
  }

  .pp-footer-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .pp-modal-card {
    padding: 24px 18px;
  }

  .pp-recipe-modal-body {
    padding: 20px;
  }
}
`;
