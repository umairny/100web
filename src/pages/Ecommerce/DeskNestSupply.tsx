import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ChevronRight,
  Eye,
  Heart,
  HelpCircle,
  Laptop,
  Layers,
  Lightbulb,
  Maximize2,
  Menu,
  Minus,
  Monitor,
  Package,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Share2,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Sparkles,
  Star,
  Sun,
  Moon,
  Flame,
  Tag,
  Trash2,
  Truck,
  User,
  Volume2,
  X,
  Zap,
  BookOpen,
  Camera,
} from "lucide-react";

// Photo Assets
import heroDeskImg from "../../assets/optimized/ecommerce/desknest/hero-desk.webp";
import collScandiImg from "../../assets/optimized/ecommerce/desknest/coll-scandi.webp";
import collTechImg from "../../assets/optimized/ecommerce/desknest/coll-tech.webp";
import collBohoImg from "../../assets/optimized/ecommerce/desknest/coll-boho.webp";

import prodChairImg from "../../assets/optimized/ecommerce/desknest/prod-chair.webp";
import prodStandImg from "../../assets/optimized/ecommerce/desknest/prod-stand.webp";
import prodCableImg from "../../assets/optimized/ecommerce/desknest/prod-cable.webp";
import prodMatImg from "../../assets/optimized/ecommerce/desknest/prod-mat.webp";

import auraLampImg from "../../assets/optimized/ecommerce/desknest/aura-lamp.webp";
import journalErgoImg from "../../assets/optimized/ecommerce/desknest/journal-ergo.webp";
import journalCableImg from "../../assets/optimized/ecommerce/desknest/journal-cable.webp";

// 3 Desk Collections Dataset
const deskCollections = [
  {
    id: "scandi",
    title: "Scandi Flow",
    subtitle: "Light natural oak, clean lines & peaceful greenery",
    img: collScandiImg,
    itemCount: "24 items",
    tagline: "Natural White Oak • Airy Lighting • Organic Textures",
  },
  {
    id: "tech",
    title: "Tech Executive",
    subtitle: "Solid dark walnut, dual screens & precision cable control",
    img: collTechImg,
    itemCount: "32 items",
    tagline: "Dark Walnut • Cable Raceways • Multi-Monitor Architecture",
  },
  {
    id: "boho",
    title: "Boho WFH",
    subtitle: "Warm earthy tones, soft lighting & textured cozy accents",
    img: collBohoImg,
    itemCount: "18 items",
    tagline: "Warm Amber Glow • Merino Felt • Rattan Organization",
  },
];

export interface ProductItem {
  id: string;
  title: string;
  category: "Ergonomics" | "Accessories" | "Organization" | "Desk Accessories" | "Lighting";
  price: number;
  origPrice: number;
  rating: number;
  reviews: number;
  img: string;
  badge: string;
  description: string;
  features: string[];
}

// Customer Favorites Dataset
const customerFavorites: ProductItem[] = [
  {
    id: "chair",
    title: "ErgoChair Pro",
    category: "Ergonomics",
    price: 299.0,
    origPrice: 389.0,
    rating: 4.9,
    reviews: 248,
    img: prodChairImg,
    badge: "Bestseller",
    description:
      "Breathable Italian mesh task chair with adaptive lumbar support, 4D armrests, and 135° sync-tilt recline lock.",
    features: [
      "Adaptive dynamic lumbar support pillow",
      "Korean high-tension breathable mesh",
      "Class-4 heavy duty hydraulic gas lift",
      "10-year structural frame warranty",
    ],
  },
  {
    id: "stand",
    title: "Walnut Monitor Stand",
    category: "Accessories",
    price: 85.0,
    origPrice: 110.0,
    rating: 4.8,
    reviews: 184,
    img: prodStandImg,
    badge: "Solid American Walnut",
    description:
      "Hand-finished solid hardwood dual-monitor riser with soft Portuguese cork feet and keyboard clearance channel.",
    features: [
      "FSC®-Certified American Walnut hardwood",
      "Non-slip natural Portuguese cork base feet",
      "Supports dual 27-inch or single 49-inch ultrawide",
      "Integrated 2.5'' keyboard slide-in recess",
    ],
  },
  {
    id: "cable",
    title: "Cable Management Box",
    category: "Organization",
    price: 38.0,
    origPrice: 48.0,
    rating: 4.7,
    reviews: 142,
    img: prodCableImg,
    badge: "Eco Timber Lid",
    description:
      "Fire-retardant ABS cable organizer box with solid walnut magnetic lid to conceal power bricks and cords.",
    features: [
      "Heavy flame-retardant matte ABS body",
      "Magnetic quick-snap solid timber top lid",
      "Dual directional side slots for power cords",
      "Internal silicone ties and cable wrap clips",
    ],
  },
  {
    id: "mat",
    title: "Dual-Sided Desk Mat",
    category: "Desk Accessories",
    price: 39.0,
    origPrice: 52.0,
    rating: 4.9,
    reviews: 310,
    img: prodMatImg,
    badge: "Vegan Leather & Felt",
    description:
      "Waterproof vegan leather on one side and premium Merino wool felt on the other for ultra-smooth mouse tracking.",
    features: [
      "Hydrophobic spill-resistant vegan leather",
      "Premium heat-insulating Merino wool felt",
      "Precision laser-beveled anti-fray edges",
      "Generous 36'' x 16'' layout for full desktop",
    ],
  },
  {
    id: "lamp",
    title: "Aura Smart Halo Lamp",
    category: "Lighting",
    price: 149.99,
    origPrice: 189.99,
    rating: 5.0,
    reviews: 96,
    img: auraLampImg,
    badge: "Wireless Charging",
    description:
      "Architectural ring lamp with 15W Qi wireless fast-charging base, Ra98 color accuracy, and circadian warmth tracking.",
    features: [
      "Ra98 True-Color anti-glare ring illumination",
      "15W MagSafe / Qi fast charging desktop base",
      "Circadian 2700K–6500K touch color shift",
      "Solid aluminum matte sandblasted finish",
    ],
  },
];

// Configurator Options
const woodFinishOptions = [
  {
    id: "walnut",
    name: "Solid American Walnut",
    extra: 0,
    color: "#4a3525",
    gradient: "linear-gradient(135deg, #4a3525 0%, #302015 100%)",
    grain: "Deep rich chocolate grain with natural amber sapwood highlights",
  },
  {
    id: "oak",
    name: "Natural White Oak",
    extra: -20,
    color: "#d2b48c",
    gradient: "linear-gradient(135deg, #d8bc98 0%, #b8986d 100%)",
    grain: "Scandinavian golden honey tone with subtle radial ray flecks",
  },
  {
    id: "ash",
    name: "Midnight Matte Ash",
    extra: 30,
    color: "#1c1917",
    gradient: "linear-gradient(135deg, #2a2725 0%, #171514 100%)",
    grain: "Ebonized black architectural grain with satin anti-fingerprint seal",
  },
];

const deskSizes = [
  { id: "compact", name: '48" x 27" Compact Studio', price: 420, widthPct: "72%" },
  { id: "standard", name: '60" x 30" Standard Executive', price: 560, widthPct: "86%" },
  { id: "expansive", name: '72" x 30" Dual Creator Rig', price: 690, widthPct: "100%" },
];

// Community Desk Setups Dataset
const communitySetups = [
  {
    id: "setup-1",
    author: "@minimalnordic",
    location: "Stockholm, SE",
    title: "Light Oak Sunlight Studio",
    img: collScandiImg,
    gear: "Scandi Desk + Dual-Sided Felt Mat",
  },
  {
    id: "setup-2",
    author: "@dev_alexander",
    location: "Austin, TX",
    title: "Walnut Dual-Display Coding Rig",
    img: collTechImg,
    gear: "60'' Walnut Desk + Monitor Riser + Aura Lamp",
  },
  {
    id: "setup-3",
    author: "@maya_designs",
    location: "Portland, OR",
    title: "Earthy Ceramic Sanctuary",
    img: collBohoImg,
    gear: "Boho WFH Collection + Cable Organizer Box",
  },
  {
    id: "setup-4",
    author: "@steven_craft",
    location: "Tokyo, JP",
    title: "Midnight Executive Suite",
    img: heroDeskImg,
    gear: "Full Custom Walnut Studio Bundle",
  },
];

export function DeskNestSupply() {
  // Cart & Wishlist state
  const [cart, setCart] = useState<{ [id: string]: number }>({
    stand: 1,
    mat: 1,
  });
  const [wishlist, setWishlist] = useState<{ [id: string]: boolean }>({
    chair: true,
  });

  // UI state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isErgoModalOpen, setIsErgoModalOpen] = useState(false);
  const [activeJournalArticle, setActiveJournalArticle] = useState<"ergo" | "cable" | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState("");

  // Search Modal State
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryTab, setSelectedCategoryTab] = useState<string>("All");

  // Lamp Light Mode State
  const [lampMode, setLampMode] = useState<"warm" | "neutral" | "cool">("warm");

  // Setup Configurator State
  const [selectedWood, setSelectedWood] = useState(woodFinishOptions[0]);
  const [selectedSize, setSelectedSize] = useState(deskSizes[1]);
  const [includeStand, setIncludeStand] = useState(true);
  const [includeLamp, setIncludeLamp] = useState(true);
  const [includeMat, setIncludeMat] = useState(true);

  // Filtered Products for Customer Favorites
  const filteredProducts = useMemo(() => {
    if (selectedCategoryTab === "All") return customerFavorites.filter((p) => p.id !== "lamp");
    return customerFavorites.filter(
      (p) => p.category.toLowerCase().includes(selectedCategoryTab.toLowerCase()) && p.id !== "lamp"
    );
  }, [selectedCategoryTab]);

  // Search Results
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return customerFavorites;
    return customerFavorites.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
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
    const p = customerFavorites.find((item) => item.id === productId);
    showToast(`Added ${p ? p.title : "item"} to your shopping bag!`);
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
    showToast("Item removed from bag");
  };

  const handleToggleWishlist = (productId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setWishlist((prev) => {
      const state = !prev[productId];
      showToast(state ? "Added to saved workspace ♡" : "Removed from saved workspace");
      return { ...prev, [productId]: state };
    });
  };

  const cartSubtotal = Object.entries(cart).reduce((total, [id, qty]) => {
    const prod = customerFavorites.find((p) => p.id === id);
    if (prod) return total + prod.price * qty;
    if (id === "lamp") return total + 149.99 * qty;
    if (id === "custom-desk") return total + 795.0 * qty;
    return total;
  }, 0);

  // Configurator total
  const configuratorTotal =
    selectedSize.price +
    selectedWood.extra +
    (includeStand ? 85 : 0) +
    (includeLamp ? 149.99 : 0) +
    (includeMat ? 39 : 0);

  // Scroll & Escape keys
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCartOpen(false);
        setIsWishlistOpen(false);
        setMobileMenuOpen(false);
        setSelectedProduct(null);
        setIsErgoModalOpen(false);
        setIsSearchOpen(false);
        setActiveJournalArticle(null);
      }
    };
    const anyModalOpen =
      isCartOpen ||
      isWishlistOpen ||
      mobileMenuOpen ||
      selectedProduct ||
      isErgoModalOpen ||
      isSearchOpen ||
      activeJournalArticle;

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
    isErgoModalOpen,
    isSearchOpen,
    activeJournalArticle,
  ]);

  return (
    <main className="dn-site" id="top" tabIndex={-1}>
      <style>{pageStyles}</style>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="dn-toast" role="alert">
          <CheckCircle2 size={16} className="text-sand" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Global Brand Announcement & Hub Navigation Bar */}
      <div className="dn-announcement-bar">
        <div className="dn-wrap dn-announcement-inner">
          <Link to="/ecommerce" className="dn-hub-back-btn" title="Back to All E-Commerce Templates">
            <ArrowLeft size={13} />
            <span>All Stores</span>
          </Link>
          <div className="dn-announcement-text">
            <span>Complimentary Carbon-Neutral Shipping on all orders over $75</span>
            <span className="dn-sep">•</span>
            <span className="dn-highlight">Summer Refresh Event: Use code <strong>REFRESH20</strong> for 20% off</span>
          </div>
          <button
            onClick={() => setIsErgoModalOpen(true)}
            className="dn-announcement-action"
          >
            Ergonomics Calculator ↗
          </button>
        </div>
      </div>

      {/* Main Header Navbar */}
      <header className="dn-header">
        <div className="dn-wrap dn-header-top">
          <div className="dn-header-side">
            <span className="dn-tagline-micro">Architectural Home Workspace</span>
          </div>

          {/* Centered Brand Logo */}
          <a href="#top" className="dn-brand">
            <span className="dn-brand-title">DeskNest</span>
            <span className="dn-brand-sub">SUPPLY</span>
          </a>

          {/* Right Utility Actions */}
          <div className="dn-nav-actions">
            <button
              className="dn-icon-btn"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search catalog"
              title="Search catalog"
            >
              <Search size={19} />
            </button>

            <button
              className="dn-icon-btn"
              onClick={() => showToast("Customer account & orders portal")}
              aria-label="Account"
              title="Customer Account"
            >
              <User size={19} />
            </button>

            <button
              className="dn-icon-btn"
              onClick={() => setIsWishlistOpen(true)}
              aria-label="Wishlist"
              title="Saved Items"
            >
              <div className="dn-badge-wrap">
                <Heart size={19} />
                {totalWishlistCount > 0 && <span className="dn-badge">{totalWishlistCount}</span>}
              </div>
            </button>

            <button
              className="dn-icon-btn dn-cart-trigger"
              onClick={() => setIsCartOpen(true)}
              aria-label="Shopping Bag"
              title="Open Shopping Bag"
            >
              <div className="dn-badge-wrap">
                <ShoppingBag size={19} />
                <span className="dn-badge">{totalCartCount}</span>
              </div>
            </button>

            <button
              className="dn-mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Subnavigation Category Links */}
        <nav className="dn-subnav" aria-label="Secondary navigation">
          <div className="dn-wrap dn-subnav-inner">
            <a href="#top" className="dn-sublink active">Home</a>
            <a href="#collections" className="dn-sublink">Desk Collections</a>
            <a href="#configurator" className="dn-sublink">Custom Studio</a>
            <a href="#favorites" className="dn-sublink">Accessories</a>
            <a href="#lamp-innovation" className="dn-sublink">Aura Lamp</a>
            <a href="#journal" className="dn-sublink">The Journal</a>
            <a href="#community" className="dn-sublink">#DeskNestSpaces</a>
            <a href="#promo" className="dn-sublink dn-sale-link">Sale (20% Off)</a>
          </div>
        </nav>
      </header>

      {/* Off-Canvas Mobile Drawer */}
      <div
        className={`dn-drawer-overlay ${mobileMenuOpen ? "open" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
      />
      <div className={`dn-mobile-drawer ${mobileMenuOpen ? "open" : ""}`}>
        <div className="dn-drawer-head">
          <div>
            <span className="dn-brand-title">DeskNest</span>
            <span className="dn-brand-sub">SUPPLY</span>
          </div>
          <button
            className="dn-close-btn"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <div className="dn-drawer-links">
          {[
            { label: "Home", href: "#top" },
            { label: "Desk Collections (Scandi, Tech, Boho)", href: "#collections" },
            { label: "Custom Desk Studio Configurator", href: "#configurator" },
            { label: "Customer Favorites & Accessories", href: "#favorites" },
            { label: "Aura Smart Halo Lamp", href: "#lamp-innovation" },
            { label: "The DeskNest Journal & Guides", href: "#journal" },
            { label: "Community Spaces (#DeskNestSpaces)", href: "#community" },
            { label: "Summer Refresh Sale (Code: REFRESH20)", href: "#promo" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="dn-drawer-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>{item.label}</span>
              <ChevronRight size={16} />
            </a>
          ))}
        </div>

        <div className="dn-drawer-foot">
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              setIsErgoModalOpen(true);
            }}
            className="dn-btn-outline-pill full-w"
          >
            Open Posture Calculator
          </button>
          <Link to="/ecommerce" className="dn-btn-hub-link full-w">
            Return to All Stores Directory
          </Link>
        </div>
      </div>

      {/* Live Search Modal */}
      {isSearchOpen && (
        <div className="dn-modal-backdrop" onClick={() => setIsSearchOpen(false)}>
          <div className="dn-search-modal" onClick={(e) => e.stopPropagation()}>
            <div className="dn-search-head">
              <div className="dn-search-input-wrap">
                <Search size={20} className="text-sand" />
                <input
                  type="text"
                  placeholder="Search desks, ergonomic chairs, monitor risers, desk pads..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
                {searchQuery && (
                  <button className="dn-search-clear" onClick={() => setSearchQuery("")}>
                    <X size={16} />
                  </button>
                )}
              </div>
              <button className="dn-modal-close" onClick={() => setIsSearchOpen(false)}>
                <X size={20} />
              </button>
            </div>

            {/* Quick Search Suggestions */}
            <div className="dn-quick-tags">
              <span className="dn-quick-label">Trending Searches:</span>
              {["Ergonomic Chair", "Monitor Riser", "Desk Mat", "Aura Lamp", "Cable Box"].map(
                (tag) => (
                  <button
                    key={tag}
                    className="dn-quick-tag"
                    onClick={() => setSearchQuery(tag)}
                  >
                    {tag}
                  </button>
                )
              )}
            </div>

            {/* Search Results List */}
            <div className="dn-search-results">
              <div className="dn-search-count">
                {searchResults.length} {searchResults.length === 1 ? "product found" : "products found"}
              </div>
              <div className="dn-search-grid">
                {searchResults.map((prod) => (
                  <div
                    key={prod.id}
                    className="dn-search-item"
                    onClick={() => {
                      setSelectedProduct(prod);
                      setIsSearchOpen(false);
                    }}
                  >
                    <img src={prod.img} alt={prod.title} />
                    <div className="dn-search-info">
                      <span className="dn-search-cat">{prod.category}</span>
                      <h4>{prod.title}</h4>
                      <p>{prod.description.substring(0, 70)}...</p>
                      <strong className="dn-search-price">${prod.price.toFixed(2)}</strong>
                    </div>
                    <button
                      className="dn-btn-quick-add"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(prod.id);
                        showToast(`Added ${prod.title} to bag!`);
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

      {/* Hero Section */}
      <section className="dn-hero-section">
        <div className="dn-hero-bg">
          <img
            src={heroDeskImg}
            alt="Warm walnut modern workspace setup with curved ultrawide monitor and brass ambient lighting"
          />
          <div className="dn-hero-overlay" />
        </div>

        <div className="dn-wrap dn-hero-content">
          <span className="dn-hero-badge">
            <Sparkles size={14} className="text-sand" />
            <span>2024 Design Guild Award Winner</span>
          </span>

          <h1 className="dn-hero-title">
            CREATE YOUR PERFECT <br />
            WORKSPACE AT HOME.
          </h1>

          <p className="dn-hero-sub">
            Elevate deep focus and comfort with sustainably sourced hardwood desks,
            precision monitor stands, and ergonomic studio accessories.
          </p>

          <div className="dn-hero-buttons">
            <a href="#collections" className="dn-btn-white">
              EXPLORE COLLECTIONS
            </a>
            <a href="#configurator" className="dn-btn-hero-ghost">
              CUSTOM STUDIO CONFIGURATOR ➔
            </a>
          </div>

          <div className="dn-hero-stats">
            <div className="dn-stat-item">
              <strong>100%</strong>
              <span>FSC® Hardwood</span>
            </div>
            <div className="dn-stat-divider" />
            <div className="dn-stat-item">
              <strong>30-Day</strong>
              <span>At-Home Trial</span>
            </div>
            <div className="dn-stat-divider" />
            <div className="dn-stat-item">
              <strong>14,000+</strong>
              <span>Desks Curated</span>
            </div>
          </div>
        </div>
      </section>

      {/* DESIGNED FOR FOCUS: DESK COLLECTIONS (3 Large Visual Cards) */}
      <section className="dn-section dn-collections-section" id="collections">
        <div className="dn-wrap">
          <div className="dn-section-head text-center">
            <span className="dn-eyebrow">CURATED SUITES</span>
            <h2 className="dn-section-title">DESIGNED FOR FOCUS: DESK COLLECTIONS</h2>
            <p className="dn-sub">
              Three harmonious design languages crafted to complement your personal creative rhythm and room aesthetic.
            </p>
          </div>

          <div className="dn-collections-grid">
            {deskCollections.map((col) => (
              <div key={col.id} className="dn-collection-card">
                <div className="dn-col-img-wrap">
                  <img src={col.img} alt={col.title} loading="lazy" />
                  <div className="dn-col-gradient-overlay" />
                  <span className="dn-col-badge">{col.itemCount}</span>
                </div>

                <div className="dn-col-content">
                  <small className="dn-col-tagline">{col.tagline}</small>
                  <h3>{col.title}</h3>
                  <p className="dn-col-sub">{col.subtitle}</p>
                  <button
                    onClick={() => {
                      showToast(`Viewing ${col.title} collection`);
                      const configuratorElem = document.getElementById("configurator");
                      if (configuratorElem) configuratorElem.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="dn-col-btn"
                  >
                    <span>EXPLORE COLLECTION</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST CUES (3 Horizontal Cards) */}
      <section className="dn-trust-section">
        <div className="dn-wrap dn-trust-grid">
          <div className="dn-trust-card">
            <div className="dn-trust-icon-box">
              <Truck size={26} />
            </div>
            <div className="dn-trust-text">
              <h3>FREE CARBON-NEUTRAL SHIPPING</h3>
              <p>Complimentary white-glove packaging on all orders over $75 nationwide.</p>
            </div>
          </div>

          <div className="dn-trust-card">
            <div className="dn-trust-icon-box">
              <div className="dn-return-30-badge">
                <RotateCcw size={24} />
                <span className="dn-num-30">30</span>
              </div>
            </div>
            <div className="dn-trust-text">
              <h3>30-DAY IN-HOME TRIAL</h3>
              <p>Experience the ergonomic difference in your daily workflow risk-free.</p>
            </div>
          </div>

          <div className="dn-trust-card">
            <div className="dn-trust-icon-box">
              <ShieldCheck size={26} />
            </div>
            <div className="dn-trust-text">
              <h3>5-YEAR STRUCTURAL WARRANTY</h3>
              <p>Solid Appalachian hardwood and cold-rolled aircraft aluminum construction.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOMER FAVORITES (Filtered Product Cards) */}
      <section className="dn-section dn-favorites-section" id="favorites">
        <div className="dn-wrap">
          <div className="dn-section-head text-center">
            <span className="dn-eyebrow">ESSENTIAL PIECES</span>
            <h2 className="dn-section-title">CUSTOMER FAVORITES</h2>
            <p className="dn-sub">
              Precision engineered accessories designed to harmonize with your desktop and eliminate daily clutter.
            </p>

            {/* Interactive Category Filter Pills */}
            <div className="dn-filter-tabs">
              {["All", "Ergonomics", "Accessories", "Organization"].map((category) => (
                <button
                  key={category}
                  className={`dn-filter-tab ${selectedCategoryTab === category ? "active" : ""}`}
                  onClick={() => setSelectedCategoryTab(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="dn-favorites-grid">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                className="dn-product-card"
                onClick={() => setSelectedProduct(prod)}
              >
                <div className="dn-prod-img-box">
                  <img src={prod.img} alt={prod.title} loading="lazy" />
                  <span className="dn-prod-badge">{prod.badge}</span>
                  <button
                    className={`dn-wish-btn ${wishlist[prod.id] ? "active" : ""}`}
                    onClick={(e) => handleToggleWishlist(prod.id, e)}
                    aria-label={`Save ${prod.title} to wishlist`}
                    title="Save to wishlist"
                  >
                    <Heart
                      size={17}
                      fill={wishlist[prod.id] ? "var(--dn-heart-active, #1c1917)" : "none"}
                      color={wishlist[prod.id] ? "var(--dn-heart-active, #1c1917)" : "var(--dn-text-light, #78716c)"}
                    />
                  </button>

                  <div className="dn-quick-view-overlay">
                    <span>
                      <Eye size={14} /> Quick View
                    </span>
                  </div>
                </div>

                <div className="dn-prod-body">
                  <div className="dn-prod-meta">
                    <span className="dn-prod-cat">{prod.category}</span>
                    <div className="dn-prod-rating">
                      <Star size={13} fill="var(--dn-sand, #d4a373)" color="var(--dn-sand, #d4a373)" />
                      <span>{prod.rating}</span>
                      <small>({prod.reviews})</small>
                    </div>
                  </div>

                  <h3 className="dn-prod-title">{prod.title}</h3>
                  <p className="dn-prod-summary">{prod.description}</p>

                  <div className="dn-prod-price-row">
                    <strong className="dn-prod-price">${prod.price.toFixed(2)}</strong>
                    <span className="dn-prod-orig">${prod.origPrice.toFixed(2)}</span>
                  </div>

                  <button
                    className="dn-btn-quick-add"
                    onClick={(e) => handleAddToCart(prod.id, e)}
                  >
                    <ShoppingBag size={14} />
                    <span>QUICK ADD</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROMOTIONAL RHYTHM / SUMMER REFRESH EVENT BANNER */}
      <section className="dn-promo-section" id="promo">
        <div className="dn-wrap">
          <div className="dn-promo-card">
            <div className="dn-promo-badge-tag">
              <Sparkles size={14} /> LIMITED TIME PROMOTIONAL RHYTHM
            </div>
            <h2>SUMMER REFRESH WORKSPACE EVENT</h2>
            <h3 className="dn-promo-headline">20% OFF ALL DESKS & ACCESSORIES</h3>
            <p className="dn-promo-desc">
              Upgrade your home office with handcrafted hardwood surfaces and posture-perfect accessories.
            </p>
            <div className="dn-promo-code-box">
              <span>Use Checkout Code:</span>
              <strong className="dn-promo-code-val">REFRESH20</strong>
            </div>
            <div className="dn-promo-action-row">
              <button
                onClick={() => {
                  showToast("Coupon REFRESH20 copied & applied to your bag!");
                  handleAddToCart("mat");
                  setIsCartOpen(true);
                }}
                className="dn-btn-dark-pill"
              >
                APPLY CODE & CLAIM 20% OFF
              </button>
              <button
                onClick={() => setIsErgoModalOpen(true)}
                className="dn-btn-promo-secondary"
              >
                Calculate Desk Dimensions
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED INNOVATION (Spotlight Product Card with Interactive Aura Light Mode) */}
      <section className="dn-section dn-innovation-section" id="lamp-innovation">
        <div className="dn-wrap">
          <div className="dn-section-head text-center">
            <span className="dn-eyebrow">LIGHTING ARCHITECTURE</span>
            <h2 className="dn-section-title">FEATURED INNOVATION</h2>
            <p className="dn-sub">
              Experience the patented Aura Smart Halo Lamp with synchronized circadian temperature control and wireless charging.
            </p>
          </div>

          <div className="dn-innovation-card">
            <div className={`dn-innov-img mode-${lampMode}`}>
              <img
                src={auraLampImg}
                alt="Aura Smart Desk Lamp with wireless charging base"
                loading="lazy"
              />
              <div className={`dn-lamp-ambient-glow glow-${lampMode}`} />
              <div className="dn-lamp-mode-badge">
                {lampMode === "warm" && "2700K Warm Candle"}
                {lampMode === "neutral" && "4000K Focus Daylight"}
                {lampMode === "cool" && "6500K High-Energy Circadian"}
              </div>
            </div>

            <div className="dn-innov-body">
              <div className="dn-innov-badge">PATENTED CIRCADIAN TECH</div>
              <h3 className="dn-innov-title">Aura Smart Halo Lamp</h3>
              <p className="dn-innov-description">
                Engineered specifically for computer screen glare reduction. Casts soft, asymmetrical ambient halo light
                across your entire desk mat without creating reflections on monitor glass.
              </p>

              {/* Interactive Color Temperature Selector */}
              <div className="dn-lamp-controls">
                <span className="dn-control-label">Interactive Color Temperature:</span>
                <div className="dn-temp-selector">
                  <button
                    className={`dn-temp-btn ${lampMode === "warm" ? "active" : ""}`}
                    onClick={() => {
                      setLampMode("warm");
                      showToast("Switched Aura Lamp to 2700K Warm Candle mode");
                    }}
                  >
                    <Flame size={14} className="text-sand" />
                    <span>2700K Warm</span>
                  </button>

                  <button
                    className={`dn-temp-btn ${lampMode === "neutral" ? "active" : ""}`}
                    onClick={() => {
                      setLampMode("neutral");
                      showToast("Switched Aura Lamp to 4000K Focus mode");
                    }}
                  >
                    <Sun size={14} />
                    <span>4000K Neutral</span>
                  </button>

                  <button
                    className={`dn-temp-btn ${lampMode === "cool" ? "active" : ""}`}
                    onClick={() => {
                      setLampMode("cool");
                      showToast("Switched Aura Lamp to 6500K Circadian Daylight mode");
                    }}
                  >
                    <Moon size={14} />
                    <span>6500K Daylight</span>
                  </button>
                </div>
              </div>

              <ul className="dn-innov-features">
                <li>
                  <Check size={16} className="text-sand" />
                  <span>Ra98 True-Color LED Array with zero blue-spike flicker</span>
                </li>
                <li>
                  <Check size={16} className="text-sand" />
                  <span>15W Qi Fast-Charging solid aluminum CNC machined base</span>
                </li>
                <li>
                  <Check size={16} className="text-sand" />
                  <span>Automatic ambient daylight sensor & gentle wake timer</span>
                </li>
              </ul>

              <div className="dn-innov-price-row">
                <div>
                  <strong className="dn-innov-price">$149.99</strong>
                  <span className="dn-innov-orig">$189.99</span>
                </div>
                <button
                  onClick={() => {
                    setCart((prev) => ({ ...prev, lamp: (prev.lamp || 0) + 1 }));
                    showToast("Added Aura Smart Halo Lamp to your bag!");
                    setIsCartOpen(true);
                  }}
                  className="dn-btn-dark-pill"
                >
                  <ShoppingBag size={15} />
                  <span>ADD TO BAG • $149.99</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE WORKSPACE CONFIGURATOR (Live Graphic Visualizer & Studio Controls) */}
      <section className="dn-section dn-configurator-section" id="configurator">
        <div className="dn-wrap">
          <div className="dn-section-head text-center">
            <span className="dn-eyebrow">CUSTOM WORKSPACE STUDIO</span>
            <h2 className="dn-section-title">BUILD YOUR DREAM DESK SETUP</h2>
            <p className="dn-sub">
              Select your solid hardwood desktop surface, dimensions, monitor riser tier, and smart accessories
              with real-time interactive preview.
            </p>
          </div>

          {/* Interactive Live Desk Schematic Visualizer */}
          <div className="dn-visualizer-container">
            <div className="dn-visualizer-header">
              <div className="dn-visualizer-title">
                <Sliders size={16} className="text-sand" />
                <span>Live Custom Desk Schematic</span>
              </div>
              <div className="dn-visualizer-spec-tag">
                {selectedWood.name} • {selectedSize.name.split(" ")[0]}
              </div>
            </div>

            <div className="dn-visualizer-stage">
              {/* Desk Top Surface */}
              <div
                className="dn-vis-tabletop"
                style={{
                  width: selectedSize.widthPct,
                  background: selectedWood.gradient,
                  boxShadow: `0 20px 40px rgba(0,0,0,0.18), inset 0 1px 1px rgba(255,255,255,0.2)`,
                }}
              >
                {/* Desk Width Indicator */}
                <div className="dn-vis-dimension-ruler">
                  <span>◀ {selectedSize.name.split(" ")[0]} Hardwood Surface ▶</span>
                </div>

                {/* Desk Accessory Visual Overlays */}
                <div className="dn-vis-items-layout">
                  {/* Left: Cable Box */}
                  <div className="dn-vis-item dn-vis-cable">
                    <span className="dn-vis-label">Cable Conceal</span>
                  </div>

                  {/* Center: Desk Mat */}
                  {includeMat && (
                    <div className="dn-vis-item dn-vis-mat">
                      <span className="dn-vis-label">Vegan Leather & Felt Mat</span>
                    </div>
                  )}

                  {/* Center-Top: Monitor Stand */}
                  {includeStand && (
                    <div className="dn-vis-item dn-vis-stand">
                      <span className="dn-vis-label">Solid Walnut Dual-Screen Riser</span>
                    </div>
                  )}

                  {/* Right: Aura Lamp */}
                  {includeLamp && (
                    <div className={`dn-vis-item dn-vis-lamp mode-${lampMode}`}>
                      <span className="dn-vis-glow-ring" />
                      <span className="dn-vis-label">Aura Halo Lamp</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Desk Legs / Frame */}
              <div className="dn-vis-legs" style={{ width: selectedSize.widthPct }}>
                <div className="dn-vis-leg left" />
                <div className="dn-vis-beam" />
                <div className="dn-vis-leg right" />
              </div>
            </div>

            <div className="dn-vis-caption">
              <span>Selected Finish: <strong>{selectedWood.name}</strong></span>
              <span className="dn-sep">•</span>
              <span>{selectedWood.grain}</span>
            </div>
          </div>

          <div className="dn-configurator-grid">
            {/* Left Options Controls */}
            <div className="dn-config-controls">
              {/* Step 1: Wood Finish */}
              <div className="dn-config-box">
                <div className="dn-config-step-head">
                  <span className="dn-step-num">1</span>
                  <h4>Select Solid Hardwood Finish</h4>
                </div>
                <div className="dn-wood-options">
                  {woodFinishOptions.map((w) => (
                    <div
                      key={w.id}
                      className={`dn-wood-card ${selectedWood.id === w.id ? "active" : ""}`}
                      onClick={() => setSelectedWood(w)}
                    >
                      <span
                        className="dn-wood-swatch"
                        style={{ background: w.gradient }}
                      />
                      <div className="dn-wood-info">
                        <strong>{w.name}</strong>
                        <small>
                          {w.extra === 0
                            ? "Included Base"
                            : w.extra > 0
                            ? `+$${w.extra}`
                            : `-$${Math.abs(w.extra)}`}
                        </small>
                      </div>
                      {selectedWood.id === w.id && (
                        <span className="dn-check-badge">
                          <Check size={12} />
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 2: Desk Size */}
              <div className="dn-config-box">
                <div className="dn-config-step-head">
                  <span className="dn-step-num">2</span>
                  <h4>Choose Desktop Dimensions</h4>
                </div>
                <div className="dn-size-options">
                  {deskSizes.map((s) => (
                    <div
                      key={s.id}
                      className={`dn-size-card ${selectedSize.id === s.id ? "active" : ""}`}
                      onClick={() => setSelectedSize(s)}
                    >
                      <div className="dn-size-title-row">
                        <span className="dn-radio-indicator">
                          {selectedSize.id === s.id && <span className="dn-radio-dot" />}
                        </span>
                        <div>
                          <strong>{s.name}</strong>
                          <p className="dn-size-note">
                            {s.id === "compact"
                              ? "Ideal for bedrooms and cozy apartment home offices"
                              : s.id === "standard"
                              ? "Our most popular size for dual 27-inch setups"
                              : "Maximum real estate for audio interfaces & triple monitors"}
                          </p>
                        </div>
                      </div>
                      <strong className="dn-size-price">${s.price}</strong>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 3: Add-ons Checklist */}
              <div className="dn-config-box">
                <div className="dn-config-step-head">
                  <span className="dn-step-num">3</span>
                  <h4>Bundled Ergonomic Accessories (Save 15%)</h4>
                </div>
                <div className="dn-addons-list">
                  <label className={`dn-addon-row ${includeStand ? "selected" : ""}`}>
                    <input
                      type="checkbox"
                      checked={includeStand}
                      onChange={(e) => setIncludeStand(e.target.checked)}
                    />
                    <div className="dn-addon-details">
                      <strong>Solid Walnut Dual-Monitor Stand</strong>
                      <small>Elevates displays to eye-level to prevent neck strain</small>
                    </div>
                    <strong className="dn-addon-price">+$85.00</strong>
                  </label>

                  <label className={`dn-addon-row ${includeLamp ? "selected" : ""}`}>
                    <input
                      type="checkbox"
                      checked={includeLamp}
                      onChange={(e) => setIncludeLamp(e.target.checked)}
                    />
                    <div className="dn-addon-details">
                      <strong>Aura Smart Wireless-Charging Halo Lamp</strong>
                      <small>Circadian eye-care lighting with 15W Qi charging base</small>
                    </div>
                    <strong className="dn-addon-price">+$149.99</strong>
                  </label>

                  <label className={`dn-addon-row ${includeMat ? "selected" : ""}`}>
                    <input
                      type="checkbox"
                      checked={includeMat}
                      onChange={(e) => setIncludeMat(e.target.checked)}
                    />
                    <div className="dn-addon-details">
                      <strong>Dual-Sided Vegan Leather & Merino Desk Mat</strong>
                      <small>Reversible waterproof leather / warm wool felt pad</small>
                    </div>
                    <strong className="dn-addon-price">+$39.00</strong>
                  </label>
                </div>
              </div>
            </div>

            {/* Right Summary Card */}
            <div className="dn-config-summary">
              <div className="dn-summary-badge">STUDIO BUILD SPEC</div>
              <h3>YOUR CUSTOM SETUP SPEC</h3>
              <div className="dn-summary-spec">
                <div className="dn-spec-item">
                  <span>Surface Hardwood:</span>
                  <strong>{selectedWood.name}</strong>
                </div>
                <div className="dn-spec-item">
                  <span>Desktop Dimensions:</span>
                  <strong>{selectedSize.name.split(" ")[0]}</strong>
                </div>
                <div className="dn-spec-item">
                  <span>Monitor Shelf:</span>
                  <strong>{includeStand ? "Walnut Dual-Screen Stand (+$85)" : "None"}</strong>
                </div>
                <div className="dn-spec-item">
                  <span>Lighting:</span>
                  <strong>{includeLamp ? "Aura Smart Lamp (+$149.99)" : "None"}</strong>
                </div>
                <div className="dn-spec-item">
                  <span>Surface Desk Mat:</span>
                  <strong>{includeMat ? "Dual-Sided Mat (+$39)" : "None"}</strong>
                </div>
                <div className="dn-spec-item">
                  <span>Assembly & Delivery:</span>
                  <strong className="text-sand">FREE White-Glove ($120 Value)</strong>
                </div>
              </div>

              <div className="dn-summary-foot">
                <div className="dn-summary-total">
                  <small>Integrated Bundle Total</small>
                  <strong>${configuratorTotal.toFixed(2)}</strong>
                </div>
                <button
                  onClick={() => {
                    setCart((prev) => ({
                      ...prev,
                      "custom-desk": (prev["custom-desk"] || 0) + 1,
                    }));
                    showToast("Custom Workspace bundle added to your bag!");
                    setIsCartOpen(true);
                  }}
                  className="dn-btn-dark-pill full-w"
                >
                  <ShoppingBag size={16} />
                  <span>ADD WORKSPACE BUNDLE • ${configuratorTotal.toFixed(2)}</span>
                </button>
                <div className="dn-summary-guarantee">
                  <ShieldCheck size={14} className="text-sand" />
                  <span>Backed by our 30-Day Risk-Free In-Home Trial</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMMUNITY DESK SHOWCASE (#DeskNestSpaces) */}
      <section className="dn-section dn-community-section" id="community">
        <div className="dn-wrap">
          <div className="dn-section-head text-center">
            <span className="dn-eyebrow">COMMUNITY CURATIONS</span>
            <h2 className="dn-section-title">REAL SPACES. REAL FOCUS.</h2>
            <p className="dn-sub">
              Tag <strong>#DeskNestSpaces</strong> on Instagram to be featured in our monthly design anthology.
            </p>
          </div>

          <div className="dn-community-grid">
            {communitySetups.map((item) => (
              <div key={item.id} className="dn-community-card">
                <div className="dn-community-img-wrap">
                  <img src={item.img} alt={item.title} loading="lazy" />
                  <div className="dn-community-overlay">
                    <div className="dn-community-meta">
                      <span className="dn-author">{item.author}</span>
                      <small className="dn-loc">{item.location}</small>
                      <h4>{item.title}</h4>
                      <p className="dn-gear-tag">{item.gear}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE DESKNEST JOURNAL (Rich Editorial Articles) */}
      <section className="dn-section dn-journal-section" id="journal">
        <div className="dn-wrap">
          <div className="dn-section-head text-center">
            <span className="dn-eyebrow">EDITORIAL & ADVICE</span>
            <h2 className="dn-section-title">THE DESKNEST JOURNAL</h2>
            <p className="dn-sub">
              Deep dives into ergonomic science, workspace psychology, and cable routing strategies.
            </p>
          </div>

          <div className="dn-journal-grid">
            {/* Article 1 */}
            <div className="dn-journal-card">
              <div className="dn-journal-img">
                <img src={journalErgoImg} alt="Ergonomic desk setup posture tips" loading="lazy" />
                <span className="dn-journal-badge">Ergonomics Guide</span>
              </div>
              <div className="dn-journal-body">
                <div className="dn-journal-date">7 Min Read • Physical Well-being</div>
                <h3>5 Tips for an Ergonomic Workspace Setup</h3>
                <p>
                  How adjusting your monitor height by just two inches and aligning elbow resting angles
                  can eliminate cervical spine fatigue and boost afternoon focus.
                </p>
                <button
                  onClick={() => setActiveJournalArticle("ergo")}
                  className="dn-journal-link"
                >
                  <span>Read Article</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Article 2 */}
            <div className="dn-journal-card">
              <div className="dn-journal-img">
                <img src={journalCableImg} alt="Cable management organization guide" loading="lazy" />
                <span className="dn-journal-badge">Workspace Optimization</span>
              </div>
              <div className="dn-journal-body">
                <div className="dn-journal-date">5 Min Read • Studio Organization</div>
                <h3>Cable Management 101: The Zero-Wire Desk Guide</h3>
                <p>
                  A step-by-step masterclass on concealing heavy power bricks, routing braided cords
                  under-desk, and creating an ultra-clean visual field for cognitive clarity.
                </p>
                <button
                  onClick={() => setActiveJournalArticle("cable")}
                  className="dn-journal-link"
                >
                  <span>Read Article</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Graphite Footer */}
      <footer className="dn-footer">
        <div className="dn-wrap dn-footer-grid">
          {/* Col 1: Brand & Newsletter */}
          <div className="dn-footer-brand-col">
            <span className="dn-brand-title">DeskNest</span>
            <span className="dn-brand-sub">SUPPLY</span>
            <p className="dn-footer-lead">
              Crafting premium, sustainable home workspace furniture and desktop architecture for creators,
              developers, and design purists.
            </p>
            <form
              className="dn-news-form"
              onSubmit={(e) => {
                e.preventDefault();
                showToast("Subscribed to DeskNest drops! Enjoy $15 off your first order.");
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
            <div className="dn-social-icons">
              <a href="#instagram" aria-label="Instagram" onClick={(e) => { e.preventDefault(); showToast("Instagram @DeskNestSupply"); }}>
                Instagram
              </a>
              <a href="#pinterest" aria-label="Pinterest" onClick={(e) => { e.preventDefault(); showToast("Pinterest @DeskNest"); }}>
                Pinterest
              </a>
              <a href="#twitter" aria-label="Twitter" onClick={(e) => { e.preventDefault(); showToast("X @DeskNestSupply"); }}>
                𝕏
              </a>
              <a href="#youtube" aria-label="YouTube" onClick={(e) => { e.preventDefault(); showToast("YouTube @DeskNestStudio"); }}>
                YouTube
              </a>
            </div>
          </div>

          {/* Col 2: Customer Care */}
          <div className="dn-footer-col">
            <h4>CUSTOMER SERVICE</h4>
            <a href="#shipping" onClick={(e) => { e.preventDefault(); showToast("Shipping & Global Freight info"); }}>
              Free Carbon-Neutral Shipping
            </a>
            <a href="#returns" onClick={(e) => { e.preventDefault(); showToast("30-Day In-Home Trial Policy"); }}>
              30-Day Return Guarantee
            </a>
            <a href="#warranty" onClick={(e) => { e.preventDefault(); showToast("5-Year Structural Hardwood Warranty"); }}>
              5-Year Warranty
            </a>
            <a href="#calculator" onClick={(e) => { e.preventDefault(); setIsErgoModalOpen(true); }}>
              Ergonomic Height Calculator
            </a>
            <a href="#faq" onClick={(e) => { e.preventDefault(); showToast("Frequently Asked Questions"); }}>
              Care & Oiling Guide
            </a>
          </div>

          {/* Col 3: Quick Links */}
          <div className="dn-footer-col">
            <h4>COLLECTIONS</h4>
            <a href="#collections">Scandi Flow Suite</a>
            <a href="#collections">Tech Executive Suite</a>
            <a href="#collections">Boho WFH Studio</a>
            <a href="#configurator">Custom Studio Desk</a>
            <a href="#lamp-innovation">Aura Smart Halo Lamp</a>
            <Link to="/ecommerce" className="dn-hub-footer-link">
              ← Return to All Stores
            </Link>
          </div>
        </div>

        {/* Subfooter */}
        <div className="dn-subfooter">
          <div className="dn-wrap dn-subfooter-inner">
            <p>© 2024 DeskNest Supply Co. All Rights Reserved. Sustainably made with FSC® Certified Hardwood.</p>
            <div className="dn-subfooter-links">
              <a href="#privacy" onClick={(e) => { e.preventDefault(); showToast("Privacy Policy"); }}>Privacy</a>
              <a href="#terms" onClick={(e) => { e.preventDefault(); showToast("Terms of Service"); }}>Terms</a>
              <a href="#accessibility" onClick={(e) => { e.preventDefault(); showToast("Accessibility statement"); }}>Accessibility</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Slide-out Cart Drawer */}
      <div
        className={`dn-drawer-overlay ${isCartOpen ? "open" : ""}`}
        onClick={() => setIsCartOpen(false)}
      />
      <div className={`dn-cart-drawer ${isCartOpen ? "open" : ""}`} role="dialog" aria-label="Shopping Bag">
        <div className="dn-cart-head">
          <h3>YOUR SHOPPING BAG ({totalCartCount})</h3>
          <button onClick={() => setIsCartOpen(false)} aria-label="Close Cart">
            <X size={20} />
          </button>
        </div>

        <div className="dn-cart-body">
          {totalCartCount > 0 ? (
            <div className="dn-cart-list">
              {Object.entries(cart).map(([id, qty]) => {
                const prod = customerFavorites.find((p) => p.id === id);
                let title = prod
                  ? prod.title
                  : id === "lamp"
                  ? "Aura Smart Halo Lamp"
                  : "Custom Workspace Studio Bundle";
                let price = prod ? prod.price : id === "lamp" ? 149.99 : 795.0;
                let img = prod ? prod.img : id === "lamp" ? auraLampImg : heroDeskImg;

                return (
                  <div key={id} className="dn-cart-item">
                    <img src={img} alt={title} />
                    <div className="dn-cart-item-info">
                      <h4>{title}</h4>
                      <div className="dn-cart-item-price">${(price * qty).toFixed(2)}</div>
                      <div className="dn-cart-qty-row">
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
                        <button
                          className="dn-trash-link"
                          onClick={() => handleRemoveFromCart(id)}
                          aria-label="Remove item"
                          title="Remove item"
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
            <div className="dn-empty-cart">
              <ShoppingBag size={44} className="text-muted" />
              <h4>Your shopping bag is empty</h4>
              <p>Explore our solid American walnut monitor risers, desk mats, and ergonomic chairs.</p>
              <button
                className="dn-btn-dark-pill mt-2"
                onClick={() => {
                  setIsCartOpen(false);
                  const favs = document.getElementById("favorites");
                  if (favs) favs.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Shop Customer Favorites
              </button>
            </div>
          )}
        </div>

        {totalCartCount > 0 && (
          <div className="dn-cart-foot">
            <div className="dn-cart-total-row">
              <span>Subtotal:</span>
              <strong>${cartSubtotal.toFixed(2)}</strong>
            </div>
            <p className="dn-shipping-calc">
              {cartSubtotal >= 75 ? (
                <span className="text-green">✓ Free Carbon-Neutral Shipping Unlocked!</span>
              ) : (
                `Add $${(75 - cartSubtotal).toFixed(2)} more for Free Shipping!`
              )}
            </p>
            <button
              onClick={() => {
                setIsCartOpen(false);
                showToast("Proceeding to Secure 256-Bit Checkout...");
              }}
              className="dn-btn-dark-pill full-w"
            >
              PROCEED TO CHECKOUT • ${cartSubtotal.toFixed(2)}
            </button>
          </div>
        )}
      </div>

      {/* Wishlist Drawer */}
      <div
        className={`dn-drawer-overlay ${isWishlistOpen ? "open" : ""}`}
        onClick={() => setIsWishlistOpen(false)}
      />
      <div className={`dn-cart-drawer ${isWishlistOpen ? "open" : ""}`} role="dialog" aria-label="Saved Items">
        <div className="dn-cart-head">
          <h3>SAVED WORKSPACE GEAR ({totalWishlistCount})</h3>
          <button onClick={() => setIsWishlistOpen(false)} aria-label="Close Wishlist">
            <X size={20} />
          </button>
        </div>

        <div className="dn-cart-body">
          {totalWishlistCount > 0 ? (
            <div className="dn-cart-list">
              {Object.entries(wishlist)
                .filter(([_, a]) => a)
                .map(([id]) => {
                  const prod = customerFavorites.find((p) => p.id === id);
                  if (!prod) return null;
                  return (
                    <div key={id} className="dn-cart-item">
                      <img src={prod.img} alt={prod.title} />
                      <div className="dn-cart-item-info">
                        <h4>{prod.title}</h4>
                        <strong>${prod.price.toFixed(2)}</strong>
                        <div className="dn-wish-action-row">
                          <button
                            className="dn-btn-dark-pill dn-btn-sm"
                            onClick={() => {
                              handleAddToCart(id);
                              handleToggleWishlist(id);
                            }}
                          >
                            Move to Bag
                          </button>
                          <button
                            className="dn-trash-link"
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
            <div className="dn-empty-cart">
              <Heart size={44} className="text-muted" />
              <h4>No items saved yet</h4>
              <p>Click the heart icon on any desk accessory to save it to your workspace blueprint.</p>
            </div>
          )}
        </div>
      </div>

      {/* Quick View Product Modal */}
      {selectedProduct && (
        <div className="dn-modal-backdrop" onClick={() => setSelectedProduct(null)}>
          <div className="dn-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              className="dn-modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product view"
            >
              <X size={20} />
            </button>

            <div className="dn-modal-grid">
              <div className="dn-modal-img">
                <img src={selectedProduct.img} alt={selectedProduct.title} />
              </div>
              <div className="dn-modal-info">
                <span className="dn-pill">{selectedProduct.category}</span>
                <h2>{selectedProduct.title}</h2>
                <div className="dn-modal-rating-row">
                  <Star size={14} fill="var(--dn-sand, #d4a373)" color="var(--dn-sand, #d4a373)" />
                  <strong>{selectedProduct.rating}</strong>
                  <span>({selectedProduct.reviews} customer reviews)</span>
                </div>
                <p className="dn-modal-desc">{selectedProduct.description}</p>

                <div className="dn-modal-price-row">
                  <strong>${selectedProduct.price.toFixed(2)}</strong>
                  <span>${selectedProduct.origPrice.toFixed(2)}</span>
                  <span className="dn-modal-save">
                    Save ${(selectedProduct.origPrice - selectedProduct.price).toFixed(2)}
                  </span>
                </div>

                <div className="dn-features-list">
                  {selectedProduct.features.map((feat, idx) => (
                    <div key={idx}>
                      <Check size={14} className="text-sand" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="dn-modal-buttons">
                  <button
                    className="dn-btn-dark-pill full-w"
                    onClick={() => {
                      handleAddToCart(selectedProduct.id);
                      setSelectedProduct(null);
                    }}
                  >
                    <ShoppingBag size={16} />
                    <span>ADD TO BAG • ${selectedProduct.price.toFixed(2)}</span>
                  </button>
                  <button
                    className="dn-btn-outline-pill full-w"
                    onClick={() => {
                      handleToggleWishlist(selectedProduct.id);
                    }}
                  >
                    <Heart size={15} />
                    <span>
                      {wishlist[selectedProduct.id] ? "Saved in Wishlist" : "Save to Wishlist"}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Ergonomics Calculator Modal */}
      {isErgoModalOpen && (
        <div className="dn-modal-backdrop" onClick={() => setIsErgoModalOpen(false)}>
          <div className="dn-modal-card dn-modal-ergo" onClick={(e) => e.stopPropagation()}>
            <button
              className="dn-modal-close"
              onClick={() => setIsErgoModalOpen(false)}
              aria-label="Close calculator"
            >
              <X size={20} />
            </button>

            <div className="dn-ergo-content">
              <span className="dn-eyebrow">DESKNEST ERGONOMIC LABS</span>
              <h2>WORKSPACE HEIGHT & POSTURE CALCULATOR</h2>
              <p>
                Achieve neutral spine alignment and reduce neck strain with personalized desk height,
                armrest clearance, and monitor riser height recommendations.
              </p>

              <div className="dn-ergo-form">
                <div className="dn-form-group">
                  <label>Select Your Height</label>
                  <select className="dn-select">
                    <option>5'2" – 5'5" (157 – 165 cm) ➔ 26.0" Desk Height + 3.0" Monitor Riser</option>
                    <option>5'6" – 5'9" (168 – 175 cm) ➔ 28.0" Desk Height + 4.0" Monitor Riser</option>
                    <option defaultValue="default">5'10" – 6'1" (178 – 185 cm) ➔ 29.5" Desk Height + 4.5" Monitor Riser</option>
                    <option>6'2"+ (188 cm+) ➔ 31.0" Desk Height + 5.0" Monitor Riser</option>
                  </select>
                </div>

                <div className="dn-posture-tips-box">
                  <h4>Key Ergonomic Alignment Rules:</h4>
                  <ul>
                    <li>• <strong>Elbow Angle:</strong> Keep elbows bent at 90° to 100° with forearms parallel to floor.</li>
                    <li>• <strong>Eye Level:</strong> Top third of your monitor screen should sit level with horizontal gaze.</li>
                    <li>• <strong>Distance:</strong> Screen should be an arm's length (20''–28'') from your eyes.</li>
                  </ul>
                </div>

                <button
                  className="dn-btn-dark-pill full-w"
                  onClick={() => {
                    setIsErgoModalOpen(false);
                    showToast("Matched your posture spec: 4.5'' Walnut Monitor Stand recommended!");
                    const favs = document.getElementById("favorites");
                    if (favs) favs.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  APPLY ERGONOMIC SPEC TO BROWSER
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Rich Editorial Reader Modal for The DeskNest Journal */}
      {activeJournalArticle && (
        <div className="dn-modal-backdrop" onClick={() => setActiveJournalArticle(null)}>
          <div className="dn-modal-card dn-journal-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="dn-modal-close"
              onClick={() => setActiveJournalArticle(null)}
              aria-label="Close article"
            >
              <X size={20} />
            </button>

            {activeJournalArticle === "ergo" ? (
              <article className="dn-article-content">
                <span className="dn-eyebrow">PHYSICAL ERGONOMICS & HEALTH</span>
                <h2>5 Tips for an Ergonomic Workspace Setup</h2>
                <div className="dn-article-meta">
                  <span>By Dr. Clara Vance, Ergonomic Specialist</span>
                  <span className="dn-sep">•</span>
                  <span>Published in DeskNest Studio Journal</span>
                </div>

                <img
                  src={journalErgoImg}
                  alt="Ergonomic desk posture"
                  className="dn-article-hero-img"
                />

                <div className="dn-article-body">
                  <p className="dn-lead">
                    Prolonged sedentary knowledge work places cumulative micro-strain on the cervical spine and
                    lumbar vertebrae. By implementing these five evidence-backed adjustments, you can eliminate end-of-day
                    tension headaches and significantly heighten focus endurance.
                  </p>

                  <h3>1. Set Your Screen Height to the 1/3 Horizon</h3>
                  <p>
                    The most common workstation pitfall is placing monitors too low on flat desks, forcing the head
                    to pitch forward. Every inch of forward head tilt adds 10 pounds of gravitational pressure to your neck muscles.
                    Using a solid monitor stand to elevate the top third of the glass to natural eye level returns the cervical spine to neutral.
                  </p>

                  <h3>2. Respect the 90-Degree Forearm Rule</h3>
                  <p>
                    Adjust your chair armrests so your shoulders remain fully relaxed and your elbows rest at roughly 90 degrees.
                    Your wrists should hover flat over your keyboard and mouse without upward flexion.
                  </p>

                  <h3>3. The 20-20-20 Circadian Eye Relief</h3>
                  <p>
                    Every 20 minutes, focus on an object at least 20 feet away for 20 seconds. Pair this with our Aura Lamp's
                    circadian color shift to reduce digital eye strain throughout late afternoon sprints.
                  </p>

                  <h3>4. Dynamic Sit-to-Stand Intervals</h3>
                  <p>
                    Rather than standing all day, adopt a 45/15 rhythm: 45 minutes seated with proper lumbar support,
                    followed by 15 minutes standing to stimulate circulation and metabolic energy.
                  </p>
                </div>

                <div className="dn-article-foot">
                  <button
                    className="dn-btn-dark-pill"
                    onClick={() => {
                      setActiveJournalArticle(null);
                      handleAddToCart("stand");
                    }}
                  >
                    Get the Recommended Walnut Monitor Riser ($85.00)
                  </button>
                </div>
              </article>
            ) : (
              <article className="dn-article-content">
                <span className="dn-eyebrow">STUDIO OPTIMIZATION & CRAFT</span>
                <h2>Cable Management 101: The Zero-Wire Desk Guide</h2>
                <div className="dn-article-meta">
                  <span>By Marcus Trent, Senior Hardware Architect</span>
                  <span className="dn-sep">•</span>
                  <span>Published in DeskNest Studio Journal</span>
                </div>

                <img
                  src={journalCableImg}
                  alt="Cable management guide"
                  className="dn-article-hero-img"
                />

                <div className="dn-article-body">
                  <p className="dn-lead">
                    Visual clutter triggers subconscious low-grade cognitive distraction. A workspace free of tangled
                    cables allows the mind to enter flow states with minimal friction.
                  </p>

                  <h3>Step 1: Consolidate Power Strips Under-Desk</h3>
                  <p>
                    Never place multiple wall adapters on top of the desktop. Mount a heavy-duty power strip
                    into an under-desk wire raceway or house it in a discrete timber-lid Cable Management Box.
                  </p>

                  <h3>Step 2: Single-Point Cable Routing</h3>
                  <p>
                    Combine your monitor display cords and power cables into a single braided sleeve,
                    running neatly down one desk leg rather than dangling across open air.
                  </p>

                  <h3>Step 3: Wireless Power Drops</h3>
                  <p>
                    Replace scattered phone and accessory charging cords with integrated wireless charging pads,
                    such as the Qi base built into the Aura Smart Halo Lamp.
                  </p>
                </div>

                <div className="dn-article-foot">
                  <button
                    className="dn-btn-dark-pill"
                    onClick={() => {
                      setActiveJournalArticle(null);
                      handleAddToCart("cable");
                    }}
                  >
                    Add Cable Management Box to Bag ($38.00)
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

export default DeskNestSupply;

const pageStyles = `
/* ==========================================================================
   DESKNEST SUPPLY - PREMIUM HOME WORKSPACE & OFFICE ARCHITECTURE
   Warm Walnut, Natural Oak, Sandstone Tones & Deep Graphite Header
   Fully Responsive (320px Mobile to 4K Ultrawide Displays)
   ========================================================================== */

.dn-site,
.dn-site *,
.dn-site *::before,
.dn-site *::after {
  box-sizing: border-box;
}

.dn-site {
  --dn-dark: #181a1b;
  --dn-dark-header: #1c2024;
  --dn-walnut: #4a3525;
  --dn-walnut-dark: #302015;
  --dn-oak: #d2b48c;
  --dn-ash: #1c1917;
  --dn-sand: #d4a373;
  --dn-sand-hover: #c49262;
  --dn-sand-ink: #9c6634;
  --dn-sand-light: #fdfaf5;
  --dn-green: #16a34a;
  --dn-heart-active: #1c1917;
  --dn-btn-contrast: #181a1b;
  --dn-cream-bg: #faf8f5;
  --dn-card-bg: #ffffff;
  --dn-border: #e8e2d8;
  --dn-border-light: #f0ece3;
  --dn-text-main: #1c1917;
  --dn-text-muted: #57534e;
  --dn-text-light: #78716c;
  --dn-radius-pill: 9999px;
  --dn-radius-lg: 16px;
  --dn-radius-md: 12px;
  --dn-radius-sm: 8px;
  --dn-font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --dn-font-serif: "Playfair Display", Georgia, "Times New Roman", serif;
  --dn-shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.04);
  --dn-shadow-md: 0 8px 24px rgba(0, 0, 0, 0.07);
  --dn-shadow-lg: 0 16px 40px rgba(0, 0, 0, 0.12);
  background-color: var(--dn-cream-bg);
  color: var(--dn-text-main);
  color-scheme: light;
  font-family: var(--dn-font-sans);
  min-height: 100vh;
  width: 100%;
  overflow-x: clip;
  position: relative;
  outline: none;
  font-size: 16px;
  line-height: 1.6;
}

.dn-wrap {
  width: min(1200px, calc(100% - 40px));
  max-width: 100%;
  margin: 0 auto;
}

/* Utilities */
.dn-site .text-sand { color: var(--dn-sand) !important; }
.dn-site .text-green { color: var(--dn-green, #16a34a) !important; }
.dn-site .text-muted { color: var(--dn-text-muted) !important; }
.dn-site .mt-2 { margin-top: 8px !important; }
.dn-site .full-w { width: 100% !important; }
.dn-site .text-center { text-align: center; }

/* ==========================================================================
   GLOBAL ANNOUNCEMENT & HUB RETURN BAR
   ========================================================================== */
.dn-announcement-bar {
  background: #14171a;
  color: #e2e8f0;
  font-size: 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  position: relative;
  z-index: 1001;
}

.dn-announcement-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 0;
  gap: 12px;
}

.dn-hub-back-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #d4a373;
  text-decoration: none;
  font-weight: 700;
  font-size: 11.5px;
  padding: 3px 8px;
  background: rgba(212, 163, 115, 0.12);
  border-radius: var(--dn-radius-pill);
  transition: all 0.2s ease;
  white-space: nowrap;
}

.dn-hub-back-btn:hover {
  background: rgba(212, 163, 115, 0.22);
  color: #ffffff;
}

.dn-announcement-text {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  text-align: center;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dn-announcement-text .dn-sep {
  color: rgba(255, 255, 255, 0.3);
}

.dn-announcement-text .dn-highlight {
  color: #d4a373;
}

.dn-announcement-action {
  background: none;
  border: none;
  color: #f1f5f9;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 3px;
  white-space: nowrap;
  padding: 0;
}

.dn-announcement-action:hover {
  color: var(--dn-sand);
}

/* ==========================================================================
   TOAST NOTIFICATION
   ========================================================================== */
.dn-toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  background: var(--dn-dark);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow: var(--dn-shadow-lg);
  padding: 12px 22px;
  border-radius: var(--dn-radius-pill);
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13.5px;
  font-weight: 600;
  z-index: 2100;
  animation: dnSlideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes dnSlideUp {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* ==========================================================================
   HEADER NAVBAR
   ========================================================================== */
.dn-header {
  background: var(--dn-dark-header);
  color: #ffffff;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.dn-header-top {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  height: 64px;
}

.dn-tagline-micro {
  font-size: 11px;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: #a8a29e;
  font-weight: 600;
}

.dn-brand {
  text-decoration: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1;
}

.dn-brand-title {
  font-family: var(--dn-font-serif);
  font-size: 26px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: 0.5px;
}

.dn-brand-sub {
  font-size: 8px;
  letter-spacing: 3px;
  color: var(--dn-sand);
  font-weight: 800;
  margin-top: 2px;
}

.dn-nav-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
}

.dn-icon-btn {
  background: none;
  border: none;
  color: #e7e5e4;
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  transition: all 0.2s ease;
}

.dn-icon-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
}

.dn-badge-wrap {
  position: relative;
  display: inline-flex;
}

.dn-badge {
  position: absolute;
  top: -7px;
  right: -9px;
  background: var(--dn-sand);
  color: var(--dn-dark);
  font-size: 10px;
  font-weight: 900;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  display: grid;
  place-items: center;
}

.dn-mobile-toggle {
  display: none;
  background: none;
  border: none;
  color: #ffffff;
  cursor: pointer;
  padding: 8px;
  border-radius: 6px;
}

/* SUBNAV CATEGORIES */
.dn-subnav {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 8px 0 10px;
  background: rgba(24, 26, 27, 0.95);
}

.dn-subnav-inner {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
  padding: 0 4px;
}

.dn-subnav-inner::-webkit-scrollbar {
  display: none;
}

.dn-sublink {
  color: #d6d3d1;
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  transition: color 0.2s ease;
  position: relative;
  padding: 3px 0;
}

.dn-sublink:hover,
.dn-sublink.active {
  color: #ffffff;
}

.dn-sublink.active::after {
  content: "";
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--dn-sand);
  border-radius: 2px;
}

.dn-sale-link {
  color: var(--dn-sand) !important;
  font-weight: 700;
}

/* ==========================================================================
   MOBILE OFF-CANVAS DRAWER
   ========================================================================== */
.dn-drawer-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(4px);
  z-index: 1500;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
}

.dn-drawer-overlay.open {
  opacity: 1;
  pointer-events: auto;
}

.dn-mobile-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(340px, 85vw);
  background: #181a1b;
  color: #ffffff;
  z-index: 1600;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: -10px 0 30px rgba(0, 0, 0, 0.35);
  overflow-y: auto;
}

.dn-mobile-drawer.open {
  transform: translateX(0);
}

.dn-drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 22px 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.dn-close-btn {
  background: none;
  border: none;
  color: #ffffff;
  cursor: pointer;
  padding: 6px;
  border-radius: 6px;
}

.dn-drawer-links {
  display: flex;
  flex-direction: column;
  padding: 16px 0;
  flex: 1;
}

.dn-drawer-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 13px 24px;
  color: #e2e8f0;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);
  transition: background 0.2s ease, color 0.2s ease;
}

.dn-drawer-link:hover {
  background: rgba(255, 255, 255, 0.05);
  color: var(--dn-sand);
}

.dn-drawer-foot {
  padding: 20px 24px 32px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dn-btn-outline-pill {
  background: transparent;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.25);
  padding: 10px 20px;
  border-radius: var(--dn-radius-pill);
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: center;
  text-decoration: none;
}

.dn-btn-outline-pill:hover {
  background: var(--dn-card-bg);
  color: var(--dn-dark);
}

.dn-btn-hub-link {
  background: rgba(212, 163, 115, 0.15);
  color: var(--dn-sand);
  border: 1px solid rgba(212, 163, 115, 0.3);
  padding: 10px 20px;
  border-radius: var(--dn-radius-pill);
  font-size: 12px;
  font-weight: 700;
  text-align: center;
  text-decoration: none;
  transition: all 0.2s ease;
}

.dn-btn-hub-link:hover {
  background: var(--dn-sand);
  color: var(--dn-dark);
}

/* ==========================================================================
   LIVE SEARCH MODAL
   ========================================================================== */
.dn-search-modal {
  background: var(--dn-card-bg);
  border-radius: var(--dn-radius-md);
  max-width: 680px;
  width: 100%;
  max-height: 85vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: var(--dn-shadow-lg);
  animation: dnModalScale 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.dn-search-head {
  padding: 20px 24px;
  border-bottom: 1px solid var(--dn-border);
  display: flex;
  align-items: center;
  gap: 14px;
}

.dn-search-input-wrap {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
  background: #f7f5f0;
  padding: 10px 16px;
  border-radius: var(--dn-radius-pill);
  border: 1.5px solid transparent;
  transition: border-color 0.2s ease;
}

.dn-search-input-wrap:focus-within {
  border-color: var(--dn-walnut);
  background: var(--dn-card-bg);
}

.dn-search-input-wrap input {
  flex: 1;
  background: none;
  border: none;
  outline: none;
  font-size: 14.5px;
  color: var(--dn-text-main);
  font-family: inherit;
}

.dn-search-clear {
  background: none;
  border: none;
  color: #a8a29e;
  cursor: pointer;
  padding: 2px;
}

.dn-quick-tags {
  padding: 12px 24px;
  background: #faf8f5;
  border-bottom: 1px solid var(--dn-border-light);
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.dn-quick-label {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--dn-text-muted);
}

.dn-quick-tag {
  background: var(--dn-card-bg);
  border: 1px solid var(--dn-border);
  color: var(--dn-text-main);
  padding: 4px 10px;
  border-radius: var(--dn-radius-pill);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.dn-quick-tag:hover {
  border-color: var(--dn-dark);
  background: var(--dn-dark);
  color: #ffffff;
}

.dn-search-results {
  padding: 20px 24px;
  overflow-y: auto;
  max-height: 55vh;
}

.dn-search-count {
  font-size: 12px;
  color: var(--dn-text-muted);
  font-weight: 600;
  margin-bottom: 14px;
}

.dn-search-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dn-search-item {
  display: grid;
  grid-template-columns: 70px 1fr auto;
  align-items: center;
  gap: 16px;
  padding: 10px;
  border-radius: var(--dn-radius-sm);
  border: 1px solid var(--dn-border-light);
  cursor: pointer;
  transition: all 0.2s ease;
}

.dn-search-item:hover {
  border-color: var(--dn-sand);
  background: #fdfbf8;
  transform: translateY(-1px);
}

.dn-search-item img {
  width: 70px;
  height: 70px;
  object-fit: cover;
  border-radius: 6px;
}

.dn-search-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dn-search-cat {
  font-size: 10px;
  text-transform: uppercase;
  font-weight: 800;
  letter-spacing: 0.5px;
  color: var(--dn-sand);
}

.dn-search-info h4 {
  font-size: 14px;
  font-weight: 700;
  margin: 0;
}

.dn-search-info p {
  font-size: 11.5px;
  color: var(--dn-text-muted);
  margin: 0;
  line-height: 1.3;
}

.dn-search-price {
  font-size: 13px;
  font-weight: 800;
  margin-top: 2px;
}

/* ==========================================================================
   HERO SECTION
   ========================================================================== */
.dn-hero-section {
  position: relative;
  min-height: clamp(520px, 80vh, 760px);
  display: flex;
  align-items: center;
  overflow: hidden;
  color: #ffffff;
}

.dn-hero-bg {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.dn-hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transform: scale(1.02);
  transition: transform 12s ease-out;
}

.dn-hero-section:hover .dn-hero-bg img {
  transform: scale(1.06);
}

.dn-hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(18, 20, 22, 0.9) 0%,
    rgba(18, 20, 22, 0.72) 45%,
    rgba(18, 20, 22, 0.35) 100%
  );
}

.dn-hero-content {
  position: relative;
  z-index: 2;
  max-width: 680px;
  padding: 60px 0;
}

.dn-hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 6px 14px;
  border-radius: var(--dn-radius-pill);
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 20px;
}

.dn-hero-title {
  font-family: var(--dn-font-serif);
  font-size: clamp(2rem, 5.2vw, 3.8rem);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.5px;
  margin: 0 0 20px;
  text-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
}

.dn-hero-sub {
  font-size: clamp(14px, 2vw, 17px);
  color: #e2e8f0;
  line-height: 1.6;
  margin: 0 0 32px;
  max-width: 540px;
}

.dn-hero-buttons {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 40px;
}

.dn-btn-white {
  background: var(--dn-card-bg);
  color: var(--dn-dark);
  text-decoration: none;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.5px;
  padding: 14px 28px;
  border-radius: var(--dn-radius-pill);
  transition: all 0.25s ease;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2);
  display: inline-block;
}

.dn-btn-white:hover {
  background: var(--dn-sand);
  color: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(212, 163, 115, 0.4);
}

.dn-btn-hero-ghost {
  color: #ffffff;
  text-decoration: none;
  font-size: 13px;
  font-weight: 700;
  padding: 14px 24px;
  border-radius: var(--dn-radius-pill);
  border: 1px solid rgba(255, 255, 255, 0.35);
  backdrop-filter: blur(4px);
  transition: all 0.25s ease;
  display: inline-block;
}

.dn-btn-hero-ghost:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: #ffffff;
  transform: translateY(-2px);
}

.dn-hero-stats {
  display: flex;
  align-items: center;
  gap: 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  padding-top: 24px;
}

.dn-stat-item {
  display: flex;
  flex-direction: column;
}

.dn-stat-item strong {
  font-size: 20px;
  font-weight: 800;
  color: var(--dn-sand);
  line-height: 1.1;
}

.dn-stat-item span {
  font-size: 11px;
  color: #cbd5e1;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.dn-stat-divider {
  width: 1px;
  height: 28px;
  background: rgba(255, 255, 255, 0.2);
}

/* ==========================================================================
   SECTION COMMON STYLES
   ========================================================================== */
.dn-section {
  padding: clamp(56px, 8vw, 96px) 0;
}

.dn-section-head {
  margin-bottom: clamp(36px, 5vw, 56px);
}

.dn-eyebrow {
  display: block;
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--dn-sand);
  margin-bottom: 8px;
}

.dn-section-title {
  font-family: var(--dn-font-serif);
  font-size: clamp(1.6rem, 3.5vw, 2.4rem);
  font-weight: 700;
  letter-spacing: 0.5px;
  margin: 0 0 12px;
  color: var(--dn-text-main);
}

.dn-sub {
  font-size: clamp(13.5px, 1.6vw, 16px);
  color: var(--dn-text-muted);
  max-width: 620px;
  margin: 0 auto;
  line-height: 1.6;
}

/* ==========================================================================
   COLLECTIONS GRID (3 Suites)
   ========================================================================== */
.dn-collections-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.dn-collection-card {
  background: var(--dn-card-bg);
  border-radius: var(--dn-radius-md);
  overflow: hidden;
  border: 1px solid var(--dn-border);
  box-shadow: var(--dn-shadow-sm);
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
}

.dn-collection-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--dn-shadow-md);
  border-color: var(--dn-sand);
}

.dn-col-img-wrap {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: #ede8df;
}

.dn-col-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.dn-collection-card:hover .dn-col-img-wrap img {
  transform: scale(1.06);
}

.dn-col-gradient-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.5) 100%);
}

.dn-col-badge {
  position: absolute;
  top: 14px;
  right: 14px;
  background: rgba(24, 26, 27, 0.75);
  backdrop-filter: blur(4px);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: var(--dn-radius-pill);
}

.dn-col-content {
  padding: 24px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.dn-col-tagline {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--dn-sand);
  letter-spacing: 0.5px;
  margin-bottom: 6px;
}

.dn-col-content h3 {
  font-family: var(--dn-font-serif);
  font-size: 22px;
  font-weight: 700;
  margin: 0 0 8px;
}

.dn-col-sub {
  font-size: 13.5px;
  color: var(--dn-text-muted);
  line-height: 1.5;
  margin: 0 0 20px;
  flex: 1;
}

.dn-col-btn {
  background: none;
  border: 1px solid var(--dn-dark);
  color: var(--dn-dark);
  padding: 10px 18px;
  border-radius: var(--dn-radius-pill);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.5px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.25s ease;
  align-self: flex-start;
}

.dn-col-btn:hover {
  background: var(--dn-dark);
  color: #ffffff;
}

/* ==========================================================================
   TRUST CUES SECTION
   ========================================================================== */
.dn-trust-section {
  background: var(--dn-card-bg);
  border-top: 1px solid var(--dn-border);
  border-bottom: 1px solid var(--dn-border);
  padding: 44px 0;
}

.dn-trust-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
}

.dn-trust-card {
  display: flex;
  align-items: center;
  gap: 18px;
}

.dn-trust-icon-box {
  width: 58px;
  height: 58px;
  border-radius: 12px;
  background: #faf8f5;
  border: 1px solid var(--dn-border);
  display: grid;
  place-items: center;
  color: var(--dn-walnut);
  flex-shrink: 0;
}

.dn-return-30-badge {
  position: relative;
  display: grid;
  place-items: center;
}

.dn-num-30 {
  position: absolute;
  font-size: 10px;
  font-weight: 900;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.dn-trust-text h3 {
  font-size: 13.5px;
  font-weight: 800;
  letter-spacing: 0.5px;
  margin: 0 0 4px;
}

.dn-trust-text p {
  font-size: 12.5px;
  color: var(--dn-text-muted);
  margin: 0;
  line-height: 1.4;
}

/* ==========================================================================
   CUSTOMER FAVORITES & FILTER TABS
   ========================================================================== */
.dn-filter-tabs {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 24px;
  flex-wrap: wrap;
}

.dn-filter-tab {
  background: var(--dn-card-bg);
  border: 1px solid var(--dn-border);
  color: var(--dn-text-muted);
  padding: 8px 18px;
  border-radius: var(--dn-radius-pill);
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.dn-filter-tab:hover {
  border-color: var(--dn-dark);
  color: var(--dn-text-main);
}

.dn-filter-tab.active {
  background: var(--dn-dark);
  color: #ffffff;
  border-color: var(--dn-dark);
}

.dn-favorites-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.dn-product-card {
  background: var(--dn-card-bg);
  border: 1px solid var(--dn-border);
  border-radius: var(--dn-radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: var(--dn-shadow-sm);
  transition: all 0.25s ease;
  cursor: pointer;
}

.dn-product-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--dn-shadow-md);
  border-color: var(--dn-sand);
}

.dn-prod-img-box {
  position: relative;
  aspect-ratio: 1;
  background: #f7f4ed;
  overflow: hidden;
}

.dn-prod-img-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.dn-product-card:hover .dn-prod-img-box img {
  transform: scale(1.05);
}

.dn-prod-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: var(--dn-card-bg);
  border: 1px solid var(--dn-border);
  color: var(--dn-text-main);
  font-size: 10px;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: var(--dn-radius-pill);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
}

.dn-wish-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  background: var(--dn-card-bg);
  border: 1px solid var(--dn-border);
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: all 0.2s ease;
  z-index: 2;
}

.dn-wish-btn:hover {
  background: var(--dn-card-bg);
  transform: scale(1.1);
}

.dn-quick-view-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.25);
  display: grid;
  place-items: center;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.dn-quick-view-overlay span {
  background: var(--dn-card-bg);
  color: var(--dn-dark);
  font-size: 11.5px;
  font-weight: 800;
  padding: 6px 14px;
  border-radius: var(--dn-radius-pill);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.dn-product-card:hover .dn-quick-view-overlay {
  opacity: 1;
}

.dn-prod-body {
  padding: 18px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.dn-prod-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}

.dn-prod-cat {
  font-size: 10.5px;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--dn-sand);
}

.dn-prod-rating {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11.5px;
  font-weight: 700;
}

.dn-prod-rating small {
  color: var(--dn-text-light);
}

.dn-prod-title {
  font-size: 15.5px;
  font-weight: 700;
  margin: 0 0 6px;
  line-height: 1.3;
}

.dn-prod-summary {
  font-size: 12px;
  color: var(--dn-text-muted);
  line-height: 1.4;
  margin: 0 0 14px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
}

.dn-prod-price-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 14px;
}

.dn-prod-price {
  font-size: 18px;
  font-weight: 900;
  color: var(--dn-text-main);
}

.dn-prod-orig {
  font-size: 13px;
  color: var(--dn-text-light);
  text-decoration: line-through;
}

.dn-btn-quick-add {
  background: var(--dn-dark);
  color: #ffffff;
  border: none;
  padding: 10px 16px;
  border-radius: var(--dn-radius-pill);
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

.dn-btn-quick-add:hover {
  background: var(--dn-sand);
  color: #ffffff;
}

/* ==========================================================================
   PROMOTIONAL EVENT BANNER
   ========================================================================== */
.dn-promo-section {
  padding: 20px 0 50px;
}

.dn-promo-card {
  background: linear-gradient(135deg, #ede6d9 0%, #ded3c0 100%);
  border: 1px solid var(--dn-border);
  border-radius: var(--dn-radius-lg);
  padding: clamp(32px, 6vw, 56px) 32px;
  text-align: center;
  box-shadow: var(--dn-shadow-md);
  position: relative;
  overflow: hidden;
}

.dn-promo-card::before {
  content: "";
  position: absolute;
  top: -50%;
  left: -20%;
  width: 140%;
  height: 200%;
  background: radial-gradient(circle, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 60%);
  pointer-events: none;
}

.dn-promo-badge-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--dn-walnut);
  background: rgba(255, 255, 255, 0.6);
  padding: 4px 12px;
  border-radius: var(--dn-radius-pill);
  margin-bottom: 12px;
}

.dn-promo-card h2 {
  font-size: clamp(14px, 2vw, 17px);
  font-weight: 800;
  letter-spacing: 1px;
  color: var(--dn-text-muted);
  margin: 0 0 6px;
}

.dn-promo-headline {
  font-family: var(--dn-font-serif);
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  font-weight: 800;
  color: var(--dn-text-main);
  margin: 0 0 12px;
}

.dn-promo-desc {
  font-size: clamp(13px, 1.5vw, 15px);
  color: var(--dn-text-muted);
  max-width: 500px;
  margin: 0 auto 20px;
}

.dn-promo-code-box {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--dn-card-bg);
  border: 1.5px dashed var(--dn-sand);
  padding: 6px 16px;
  border-radius: var(--dn-radius-pill);
  font-size: 13px;
  margin-bottom: 24px;
}

.dn-promo-code-val {
  color: var(--dn-walnut);
  letter-spacing: 1px;
}

.dn-promo-action-row {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
}

.dn-btn-promo-secondary {
  background: transparent;
  color: var(--dn-text-main);
  border: 1px solid var(--dn-text-main);
  padding: 11px 22px;
  border-radius: var(--dn-radius-pill);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.dn-btn-promo-secondary:hover {
  background: rgba(24, 26, 27, 0.08);
}

/* ==========================================================================
   FEATURED INNOVATION: AURA LAMP
   ========================================================================== */
.dn-innovation-card {
  background: var(--dn-card-bg);
  border: 1px solid var(--dn-border);
  border-radius: var(--dn-radius-md);
  padding: clamp(24px, 4vw, 44px);
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: clamp(24px, 4vw, 48px);
  align-items: center;
  box-shadow: var(--dn-shadow-md);
}

.dn-innov-img {
  position: relative;
  background: #f5f2eb;
  border-radius: var(--dn-radius-sm);
  overflow: hidden;
  aspect-ratio: 16 / 11;
  box-shadow: var(--dn-shadow-sm);
}

.dn-innov-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: filter 0.4s ease;
}

.dn-lamp-ambient-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  mix-blend-mode: color-dodge;
  transition: background 0.5s ease, opacity 0.5s ease;
}

.glow-warm {
  background: radial-gradient(circle at 60% 35%, rgba(245, 158, 11, 0.35) 0%, rgba(245, 158, 11, 0) 70%);
}

.glow-neutral {
  background: radial-gradient(circle at 60% 35%, rgba(254, 240, 138, 0.25) 0%, rgba(254, 240, 138, 0) 70%);
}

.glow-cool {
  background: radial-gradient(circle at 60% 35%, rgba(186, 230, 253, 0.3) 0%, rgba(186, 230, 253, 0) 70%);
}

.dn-lamp-mode-badge {
  position: absolute;
  bottom: 14px;
  left: 14px;
  background: rgba(24, 26, 27, 0.8);
  backdrop-filter: blur(6px);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 12px;
  border-radius: var(--dn-radius-pill);
}

.dn-innov-badge {
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 1.5px;
  color: var(--dn-sand);
  margin-bottom: 6px;
}

.dn-innov-title {
  font-family: var(--dn-font-serif);
  font-size: clamp(24px, 3vw, 32px);
  font-weight: 700;
  margin: 0 0 12px;
}

.dn-innov-description {
  font-size: 14px;
  color: var(--dn-text-muted);
  line-height: 1.55;
  margin: 0 0 20px;
}

.dn-lamp-controls {
  margin-bottom: 20px;
  background: #faf8f5;
  border: 1px solid var(--dn-border);
  padding: 14px;
  border-radius: var(--dn-radius-sm);
}

.dn-control-label {
  display: block;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--dn-text-muted);
  margin-bottom: 8px;
}

.dn-temp-selector {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.dn-temp-btn {
  background: var(--dn-card-bg);
  border: 1.5px solid var(--dn-border);
  padding: 8px 6px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.dn-temp-btn.active {
  border-color: var(--dn-dark);
  background: var(--dn-dark);
  color: #ffffff;
}

.dn-innov-features {
  list-style: none;
  padding: 0;
  margin: 0 0 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 13px;
  color: var(--dn-text-muted);
}

.dn-innov-features li {
  display: flex;
  align-items: center;
  gap: 10px;
}

.dn-innov-price-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
  width: 100%;
}

.dn-innov-price {
  font-size: 24px;
  font-weight: 900;
  color: var(--dn-text-main);
  margin-right: 8px;
}

.dn-innov-orig {
  font-size: 14px;
  color: var(--dn-text-light);
  text-decoration: line-through;
}

/* ==========================================================================
   INTERACTIVE WORKSPACE CONFIGURATOR STUDIO
   ========================================================================== */
.dn-configurator-section {
  background: #f4efe6;
  border-top: 1px solid var(--dn-border);
  border-bottom: 1px solid var(--dn-border);
}

/* LIVE DESK SCHEMATIC VISUALIZER STAGE */
.dn-visualizer-container {
  background: var(--dn-card-bg);
  border: 1px solid var(--dn-border);
  border-radius: var(--dn-radius-md);
  padding: 24px;
  margin-bottom: 32px;
  box-shadow: var(--dn-shadow-sm);
}

.dn-visualizer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--dn-border-light);
  padding-bottom: 12px;
  margin-bottom: 24px;
}

.dn-visualizer-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.dn-visualizer-spec-tag {
  background: #faf8f5;
  border: 1px solid var(--dn-border);
  font-size: 12px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: var(--dn-radius-pill);
  color: var(--dn-walnut);
}

.dn-visualizer-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px 0 10px;
  min-height: 220px;
}

.dn-vis-tabletop {
  height: 96px;
  border-radius: 8px;
  position: relative;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1), background 0.4s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px 16px;
  border: 2px solid rgba(0, 0, 0, 0.15);
}

.dn-vis-dimension-ruler {
  position: absolute;
  top: -24px;
  left: 0;
  width: 100%;
  text-align: center;
  font-size: 11px;
  font-weight: 800;
  color: var(--dn-text-muted);
}

.dn-vis-items-layout {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.dn-vis-item {
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 700;
  text-align: center;
  padding: 4px;
  transition: all 0.3s ease;
}

.dn-vis-cable {
  width: 44px;
  height: 38px;
  background: #262626;
  color: #a3a3a3;
  border: 1px solid rgba(255,255,255,0.2);
}

.dn-vis-stand {
  position: absolute;
  top: -6px;
  left: 50%;
  transform: translateX(-50%);
  width: min(240px, 55%);
  height: 28px;
  background: #4a3525;
  color: #f5f5f4;
  border-radius: 4px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.15);
  z-index: 2;
}

.dn-vis-mat {
  position: absolute;
  bottom: 6px;
  left: 50%;
  transform: translateX(-50%);
  width: min(280px, 65%);
  height: 44px;
  background: #78716c;
  color: #fafaf9;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  z-index: 1;
}

.dn-vis-lamp {
  position: relative;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #181a1b;
  color: #ffffff;
  border: 2px solid var(--dn-sand);
}

.dn-vis-glow-ring {
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  pointer-events: none;
}

.dn-vis-lamp.mode-warm .dn-vis-glow-ring {
  box-shadow: 0 0 16px 4px rgba(245, 158, 11, 0.6);
}

.dn-vis-lamp.mode-neutral .dn-vis-glow-ring {
  box-shadow: 0 0 16px 4px rgba(254, 240, 138, 0.5);
}

.dn-vis-lamp.mode-cool .dn-vis-glow-ring {
  box-shadow: 0 0 16px 4px rgba(186, 230, 253, 0.6);
}

.dn-vis-label {
  font-size: 9px;
  letter-spacing: 0.2px;
  line-height: 1;
}

.dn-vis-legs {
  display: flex;
  justify-content: space-between;
  height: 60px;
  position: relative;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.dn-vis-leg {
  width: 14px;
  height: 100%;
  background: #1f2937;
  border-radius: 0 0 4px 4px;
}

.dn-vis-beam {
  position: absolute;
  top: 10px;
  left: 14px;
  right: 14px;
  height: 6px;
  background: #374151;
}

.dn-vis-caption {
  text-align: center;
  font-size: 12px;
  color: var(--dn-text-muted);
  border-top: 1px solid var(--dn-border-light);
  padding-top: 14px;
  margin-top: 10px;
}

.dn-vis-caption .dn-sep {
  margin: 0 8px;
  color: var(--dn-border);
}

/* CONFIGURATOR CONTROLS & SUMMARY */
.dn-configurator-grid {
  display: grid;
  grid-template-columns: 1.35fr 0.65fr;
  gap: 28px;
  align-items: start;
}

.dn-config-controls {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.dn-config-box {
  background: var(--dn-card-bg);
  border: 1px solid var(--dn-border);
  border-radius: var(--dn-radius-md);
  padding: 24px;
  box-shadow: var(--dn-shadow-sm);
}

.dn-config-step-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}

.dn-step-num {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--dn-dark);
  color: #ffffff;
  display: grid;
  place-items: center;
  font-size: 12px;
  font-weight: 900;
  flex-shrink: 0;
}

.dn-config-step-head h4 {
  font-size: 15px;
  font-weight: 800;
  margin: 0;
}

.dn-wood-options {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.dn-wood-card {
  background: #faf8f5;
  border: 1.5px solid var(--dn-border);
  border-radius: var(--dn-radius-sm);
  padding: 12px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: all 0.2s ease;
  position: relative;
}

.dn-wood-card:hover {
  border-color: var(--dn-dark);
}

.dn-wood-card.active {
  border-color: var(--dn-dark);
  background: var(--dn-card-bg);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
}

.dn-wood-swatch {
  width: 100%;
  height: 36px;
  border-radius: 6px;
  box-shadow: inset 0 0 0 1px rgba(0,0,0,0.15);
}

.dn-wood-info strong {
  display: block;
  font-size: 12.5px;
  line-height: 1.25;
}

.dn-wood-info small {
  font-size: 11.5px;
  color: var(--dn-text-muted);
  font-weight: 600;
}

.dn-check-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--dn-dark);
  color: #ffffff;
  display: grid;
  place-items: center;
}

.dn-size-options {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dn-size-card {
  background: #faf8f5;
  border: 1.5px solid var(--dn-border);
  border-radius: var(--dn-radius-sm);
  padding: 14px 18px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.dn-size-card:hover {
  border-color: var(--dn-dark);
}

.dn-size-card.active {
  border-color: var(--dn-dark);
  background: var(--dn-card-bg);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
}

.dn-size-title-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.dn-radio-indicator {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid var(--dn-border);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.dn-size-card.active .dn-radio-indicator {
  border-color: var(--dn-dark);
}

.dn-radio-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--dn-dark);
}

.dn-size-title-row strong {
  font-size: 13.5px;
}

.dn-size-note {
  font-size: 11.5px;
  color: var(--dn-text-muted);
  margin: 2px 0 0;
}

.dn-size-price {
  font-size: 15px;
  font-weight: 900;
}

.dn-addons-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dn-addon-row {
  background: #faf8f5;
  border: 1.5px solid var(--dn-border);
  border-radius: var(--dn-radius-sm);
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.dn-addon-row:hover {
  border-color: var(--dn-dark);
}

.dn-addon-row.selected {
  border-color: var(--dn-dark);
  background: var(--dn-card-bg);
}

.dn-addon-row input[type="checkbox"] {
  width: 18px;
  height: 18px;
  accent-color: var(--dn-dark);
  cursor: pointer;
}

.dn-addon-details {
  flex: 1;
}

.dn-addon-details strong {
  display: block;
  font-size: 13px;
  color: var(--dn-text-main);
}

.dn-addon-details small {
  font-size: 11.5px;
  color: var(--dn-text-muted);
}

.dn-addon-price {
  font-size: 13.5px;
  font-weight: 800;
}

/* CONFIGURATOR SUMMARY */
.dn-config-summary {
  background: var(--dn-card-bg);
  border: 1px solid var(--dn-border);
  border-radius: var(--dn-radius-md);
  padding: 28px;
  box-shadow: var(--dn-shadow-md);
  position: sticky;
  top: 90px;
}

.dn-summary-badge {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.5px;
  color: var(--dn-sand);
  margin-bottom: 4px;
}

.dn-config-summary h3 {
  font-family: var(--dn-font-serif);
  font-size: 20px;
  font-weight: 700;
  margin: 0 0 20px;
  border-bottom: 1px solid var(--dn-border);
  padding-bottom: 12px;
}

.dn-summary-spec {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
}

.dn-spec-item {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 12.5px;
  line-height: 1.4;
  border-bottom: 1px dashed var(--dn-border-light);
  padding-bottom: 6px;
}

.dn-spec-item span {
  color: var(--dn-text-muted);
}

.dn-spec-item strong {
  text-align: right;
}

.dn-summary-foot {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dn-summary-total {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.dn-summary-total small {
  font-size: 13px;
  color: var(--dn-text-muted);
  font-weight: 600;
}

.dn-summary-total strong {
  font-size: 26px;
  font-weight: 900;
  color: var(--dn-text-main);
}

.dn-summary-guarantee {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 11.5px;
  color: var(--dn-text-muted);
  font-weight: 600;
}

/* ==========================================================================
   COMMUNITY DESK SHOWCASE (#DeskNestSpaces)
   ========================================================================== */
.dn-community-section {
  background: var(--dn-cream-bg);
}

.dn-community-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.dn-community-card {
  border-radius: var(--dn-radius-md);
  overflow: hidden;
  box-shadow: var(--dn-shadow-sm);
  position: relative;
  background: #e5e0d8;
}

.dn-community-img-wrap {
  aspect-ratio: 1;
  position: relative;
  overflow: hidden;
}

.dn-community-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.dn-community-card:hover .dn-community-img-wrap img {
  transform: scale(1.08);
}

.dn-community-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0) 30%, rgba(24, 26, 27, 0.85) 100%);
  display: flex;
  align-items: flex-end;
  padding: 16px;
  opacity: 0.95;
}

.dn-community-meta {
  color: #ffffff;
}

.dn-community-meta .dn-author {
  display: block;
  font-size: 12px;
  font-weight: 700;
  color: var(--dn-sand);
}

.dn-community-meta .dn-loc {
  font-size: 10px;
  color: #cbd5e1;
  margin-bottom: 4px;
  display: block;
}

.dn-community-meta h4 {
  font-size: 14px;
  font-weight: 700;
  margin: 0 0 4px;
}

.dn-gear-tag {
  font-size: 11px;
  color: #e2e8f0;
  margin: 0;
  line-height: 1.3;
}

/* ==========================================================================
   THE DESKNEST JOURNAL (EDITORIAL CARDS)
   ========================================================================== */
.dn-journal-section {
  background: var(--dn-card-bg);
  border-top: 1px solid var(--dn-border);
}

.dn-journal-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 36px;
}

.dn-journal-card {
  background: #faf8f5;
  border: 1px solid var(--dn-border);
  border-radius: var(--dn-radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: var(--dn-shadow-sm);
  transition: all 0.25s ease;
}

.dn-journal-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--dn-shadow-md);
}

.dn-journal-img {
  position: relative;
  aspect-ratio: 16 / 9;
  background: #ebe6dc;
  overflow: hidden;
}

.dn-journal-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.dn-journal-card:hover .dn-journal-img img {
  transform: scale(1.05);
}

.dn-journal-badge {
  position: absolute;
  top: 14px;
  left: 14px;
  background: rgba(24, 26, 27, 0.85);
  backdrop-filter: blur(4px);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: var(--dn-radius-pill);
}

.dn-journal-body {
  padding: 24px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.dn-journal-date {
  font-size: 11.5px;
  color: var(--dn-text-light);
  font-weight: 600;
  margin-bottom: 8px;
}

.dn-journal-body h3 {
  font-family: var(--dn-font-serif);
  font-size: 20px;
  font-weight: 700;
  margin: 0 0 10px;
  line-height: 1.35;
}

.dn-journal-body p {
  font-size: 13.5px;
  color: var(--dn-text-muted);
  line-height: 1.6;
  margin: 0 0 20px;
  flex: 1;
}

.dn-journal-link {
  background: none;
  border: none;
  color: var(--dn-walnut);
  font-size: 13px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  padding: 0;
  transition: gap 0.2s ease;
}

.dn-journal-link:hover {
  color: var(--dn-sand);
  gap: 10px;
}

/* ==========================================================================
   FOOTER (GRAPHITE & TIMBER ACCENTS)
   ========================================================================== */
.dn-footer {
  background: #181a1b;
  color: #ffffff;
  padding: 60px 0 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.dn-footer-grid {
  display: grid;
  grid-template-columns: 1.4fr 0.8fr 0.8fr;
  gap: 48px;
  padding-bottom: 50px;
}

.dn-footer-brand-col {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dn-footer-lead {
  font-size: 13.5px;
  color: #a8a29e;
  line-height: 1.6;
  max-width: 380px;
  margin: 0;
}

.dn-news-form {
  display: flex;
  gap: 8px;
  max-width: 380px;
}

.dn-news-form input {
  flex: 1;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #ffffff;
  padding: 10px 16px;
  border-radius: var(--dn-radius-pill);
  font-size: 13px;
  outline: none;
}

.dn-news-form input:focus {
  border-color: var(--dn-sand);
}

.dn-news-form button {
  background: var(--dn-sand);
  color: var(--dn-dark);
  border: none;
  padding: 10px 20px;
  border-radius: var(--dn-radius-pill);
  font-size: 12.5px;
  font-weight: 800;
  cursor: pointer;
  transition: background 0.2s ease;
}

.dn-news-form button:hover {
  background: var(--dn-card-bg);
}

.dn-social-icons {
  display: flex;
  gap: 14px;
}

.dn-social-icons a {
  color: #a8a29e;
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s ease;
}

.dn-social-icons a:hover {
  color: var(--dn-sand);
}

.dn-footer-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dn-footer-col h4 {
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 1px;
  text-transform: uppercase;
  margin: 0 0 6px;
  color: #f5f5f4;
}

.dn-footer-col a {
  color: #a8a29e;
  font-size: 13.5px;
  text-decoration: none;
  transition: color 0.2s ease;
}

.dn-footer-col a:hover {
  color: #ffffff;
}

.dn-hub-footer-link {
  color: var(--dn-sand) !important;
  font-weight: 700;
  margin-top: 8px;
}

.dn-subfooter {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 22px 0;
  font-size: 12px;
  color: #78716c;
}

.dn-subfooter-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.dn-subfooter-inner p {
  margin: 0;
}

.dn-subfooter-links {
  display: flex;
  gap: 18px;
}

.dn-subfooter-links a {
  color: #78716c;
  text-decoration: none;
}

.dn-subfooter-links a:hover {
  color: #ffffff;
}

/* ==========================================================================
   CART & WISHLIST DRAWERS
   ========================================================================== */
.dn-cart-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(400px, 92vw);
  background: var(--dn-card-bg);
  color: var(--dn-text-main);
  z-index: 1600;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: -10px 0 30px rgba(0, 0, 0, 0.2);
}

.dn-cart-drawer.open {
  transform: translateX(0);
}

.dn-cart-head {
  padding: 20px 24px;
  border-bottom: 1px solid var(--dn-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.dn-cart-head h3 {
  font-family: var(--dn-font-serif);
  font-size: 18px;
  font-weight: 700;
  margin: 0;
}

.dn-cart-head button {
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
}

.dn-cart-body {
  padding: 20px 24px;
  overflow-y: auto;
  flex: 1;
}

.dn-cart-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.dn-cart-item {
  display: grid;
  grid-template-columns: 64px 1fr;
  gap: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--dn-border-light);
}

.dn-cart-item img {
  width: 64px;
  height: 64px;
  border-radius: 6px;
  object-fit: cover;
  background: #f5f2eb;
}

.dn-cart-item-info h4 {
  font-size: 14px;
  font-weight: 700;
  margin: 0 0 4px;
}

.dn-cart-item-price {
  font-size: 13.5px;
  font-weight: 800;
  margin-bottom: 8px;
}

.dn-cart-qty-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dn-cart-qty-row button {
  background: #faf8f5;
  border: 1px solid var(--dn-border);
  width: 24px;
  height: 24px;
  border-radius: 4px;
  display: grid;
  place-items: center;
  cursor: pointer;
}

.dn-cart-qty-row span {
  font-size: 12px;
  font-weight: 800;
  min-width: 18px;
  text-align: center;
}

.dn-trash-link {
  background: none !important;
  border: none !important;
  color: #ef4444;
  cursor: pointer;
  margin-left: 8px;
  padding: 2px;
}

.dn-cart-foot {
  padding: 20px 24px;
  background: #faf8f5;
  border-top: 1px solid var(--dn-border);
}

.dn-cart-total-row {
  display: flex;
  justify-content: space-between;
  font-size: 16px;
  font-weight: 900;
  margin-bottom: 6px;
}

.dn-shipping-calc {
  font-size: 12px;
  color: var(--dn-text-muted);
  margin: 0 0 16px;
}

.dn-empty-cart {
  text-align: center;
  padding: 48px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.dn-empty-cart h4 {
  font-size: 16px;
  margin: 14px 0 6px;
}

.dn-empty-cart p {
  font-size: 13px;
  color: var(--dn-text-muted);
  max-width: 260px;
  line-height: 1.5;
  margin: 0 0 16px;
}

.dn-wish-action-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 8px;
}

/* ==========================================================================
   BUTTONS & COMMON MODAL STYLES
   ========================================================================== */
.dn-btn-dark-pill {
  background: var(--dn-dark);
  color: #ffffff;
  border: none;
  padding: 12px 26px;
  border-radius: var(--dn-radius-pill);
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.5px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s ease;
  text-decoration: none;
}

.dn-btn-dark-pill:hover {
  background: var(--dn-sand);
  color: #ffffff;
  transform: translateY(-1px);
}

.dn-btn-dark-pill.dn-btn-sm {
  padding: 6px 14px;
  font-size: 11.5px;
}

.dn-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.72);
  backdrop-filter: blur(5px);
  z-index: 1700;
  display: grid;
  place-items: center;
  padding: 20px;
  overflow-y: auto;
}

.dn-modal-card {
  background: var(--dn-card-bg);
  border-radius: var(--dn-radius-md);
  max-width: 640px;
  width: 100%;
  padding: 32px;
  position: relative;
  box-shadow: var(--dn-shadow-lg);
  max-height: 90vh;
  overflow-y: auto;
  animation: dnModalScale 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes dnModalScale {
  from { transform: scale(0.95); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.dn-modal-close {
  position: absolute;
  top: 16px;
  right: 16px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: var(--dn-text-muted);
  transition: color 0.2s ease;
  z-index: 5;
}

.dn-modal-close:hover {
  color: var(--dn-text-main);
}

/* QUICK VIEW MODAL */
.dn-modal-grid {
  display: grid;
  grid-template-columns: 1fr 1.25fr;
  gap: 28px;
  align-items: start;
}

.dn-modal-img img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: var(--dn-radius-sm);
  background: #f5f2eb;
}

.dn-pill {
  display: inline-block;
  background: #faf8f5;
  border: 1px solid var(--dn-border);
  color: var(--dn-text-main);
  font-size: 10.5px;
  font-weight: 800;
  text-transform: uppercase;
  padding: 2px 8px;
  border-radius: var(--dn-radius-pill);
  margin-bottom: 6px;
}

.dn-modal-info h2 {
  font-family: var(--dn-font-serif);
  font-size: 22px;
  font-weight: 700;
  margin: 0 0 6px;
}

.dn-modal-rating-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  margin-bottom: 12px;
}

.dn-modal-rating-row strong {
  color: var(--dn-text-main);
}

.dn-modal-rating-row span {
  color: var(--dn-text-light);
}

.dn-modal-desc {
  font-size: 13px;
  color: var(--dn-text-muted);
  line-height: 1.55;
  margin-bottom: 16px;
}

.dn-modal-price-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.dn-modal-price-row strong {
  font-size: 22px;
  font-weight: 900;
}

.dn-modal-price-row span {
  font-size: 14px;
  color: var(--dn-text-light);
  text-decoration: line-through;
}

.dn-modal-save {
  background: #ecfdf5;
  color: #059669;
  font-size: 11px;
  font-weight: 800;
  padding: 2px 8px;
  border-radius: var(--dn-radius-pill);
  text-decoration: none !important;
}

.dn-features-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12px;
  margin-bottom: 24px;
  background: #faf8f5;
  padding: 12px;
  border-radius: 6px;
}

.dn-features-list div {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dn-modal-buttons {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* ERGONOMICS MODAL */
.dn-modal-ergo {
  max-width: 580px;
}

.dn-ergo-content h2 {
  font-family: var(--dn-font-serif);
  font-size: 22px;
  font-weight: 700;
  margin: 6px 0 10px;
}

.dn-ergo-content p {
  font-size: 13.5px;
  color: var(--dn-text-muted);
  line-height: 1.55;
  margin: 0 0 20px;
}

.dn-ergo-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.dn-form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dn-form-group label {
  font-size: 12.5px;
  font-weight: 800;
}

.dn-select {
  background: #faf8f5;
  border: 1.5px solid var(--dn-border);
  padding: 12px 14px;
  border-radius: 8px;
  font-size: 13.5px;
  outline: none;
  font-family: inherit;
  color: var(--dn-text-main);
  cursor: pointer;
}

.dn-select:focus {
  border-color: var(--dn-dark);
}

.dn-posture-tips-box {
  background: #faf8f5;
  border: 1px solid var(--dn-border);
  border-radius: 8px;
  padding: 14px 18px;
}

.dn-posture-tips-box h4 {
  font-size: 13px;
  font-weight: 800;
  margin: 0 0 8px;
}

.dn-posture-tips-box ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12.5px;
  color: var(--dn-text-muted);
}

/* EDITORIAL JOURNAL MODAL */
.dn-journal-modal {
  max-width: 720px;
  padding: 36px;
}

.dn-article-content h2 {
  font-family: var(--dn-font-serif);
  font-size: clamp(22px, 3.5vw, 30px);
  font-weight: 700;
  margin: 6px 0 10px;
  line-height: 1.25;
}

.dn-article-meta {
  font-size: 12px;
  color: var(--dn-text-light);
  font-weight: 600;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.dn-article-hero-img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: var(--dn-radius-sm);
  margin-bottom: 24px;
}

.dn-article-body {
  font-size: 14.5px;
  line-height: 1.7;
  color: #374151;
}

.dn-article-body .dn-lead {
  font-size: 16px;
  font-weight: 500;
  color: var(--dn-text-main);
  margin-bottom: 20px;
}

.dn-article-body h3 {
  font-family: var(--dn-font-serif);
  font-size: 18px;
  font-weight: 700;
  color: var(--dn-text-main);
  margin: 24px 0 8px;
}

.dn-article-body p {
  margin: 0 0 16px;
}

.dn-article-foot {
  margin-top: 28px;
  padding-top: 20px;
  border-top: 1px solid var(--dn-border);
  text-align: center;
}

/* ==========================================================================
   RESPONSIVE MEDIA QUERIES
   ========================================================================== */
@media (max-width: 1100px) {
  .dn-favorites-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .dn-community-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .dn-configurator-grid {
    grid-template-columns: 1fr;
  }

  .dn-config-summary {
    position: static;
  }
}

@media (max-width: 900px) {
  .dn-collections-grid,
  .dn-trust-grid,
  .dn-journal-grid,
  .dn-footer-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .dn-innovation-card {
    grid-template-columns: 1fr;
  }

  .dn-hero-content {
    padding: 40px 0;
  }
}

@media (max-width: 768px) {
  .dn-subnav {
    display: none;
  }

  .dn-mobile-toggle {
    display: block;
  }

  .dn-header-side {
    display: none;
  }

  .dn-header-top {
    grid-template-columns: auto 1fr;
  }

  .dn-announcement-text .dn-sep,
  .dn-announcement-text .dn-highlight {
    display: none;
  }

  .dn-modal-grid {
    grid-template-columns: 1fr;
  }

  .dn-search-item {
    grid-template-columns: 60px 1fr;
  }

  .dn-search-item .dn-btn-quick-add {
    grid-column: 1 / -1;
  }
}

@media (max-width: 580px) {
  .dn-wrap {
    width: calc(100% - 28px);
  }

  .dn-hero-title {
    font-size: 26px;
  }

  .dn-wood-options {
    grid-template-columns: 1fr;
  }

  .dn-temp-selector {
    grid-template-columns: 1fr;
  }

  .dn-favorites-grid {
    grid-template-columns: 1fr;
  }

  .dn-community-grid {
    grid-template-columns: 1fr;
  }

  .dn-modal-card {
    padding: 24px 18px;
  }

  .dn-hero-buttons {
    flex-direction: column;
    align-items: stretch;
  }

  .dn-btn-white,
  .dn-btn-hero-ghost {
    text-align: center;
  }

  .dn-hero-stats {
    flex-wrap: wrap;
    gap: 16px;
  }

  .dn-stat-divider {
    display: none;
  }

  .dn-announcement-action {
    display: none;
  }
}

@media (max-width: 360px) {
  .dn-brand-title {
    font-size: 22px;
  }

  .dn-innov-price-row {
    flex-direction: column;
    align-items: flex-start;
  }

  .dn-btn-dark-pill {
    width: 100%;
  }
}

/* ==========================================================================
   BASE FORM OPTIONS & FLOATING TOOLBAR CLEARANCE
   ========================================================================== */
.dn-site .dn-select option {
  background: var(--dn-card-bg);
  color: var(--dn-text-main);
}

.dn-site .dn-subfooter {
  padding-bottom: 92px;
}

.dn-site .dn-toast {
  bottom: 84px;
}

@media (max-width: 768px) {
  .dn-site .dn-subfooter {
    padding-bottom: 100px;
  }
}

/* ==========================================================================
   LIGHT MOOD POLISH & EXPLICIT DAYLIGHT TOKENS
   ========================================================================== */
:root[data-theme-mood="light"] .dn-site,
:root[data-theme-mood="light"] .demo-canvas .dn-site,
html.light .dn-site,
html.light .demo-canvas .dn-site {
  --dn-dark: #181a1b;
  --dn-dark-header: #1c2024;
  --dn-walnut: #4a3525;
  --dn-sand: #d4a373;
  --dn-sand-hover: #c49262;
  --dn-sand-ink: #9c6634;
  --dn-green: #15803d;
  --dn-heart-active: #1c1917;
  --dn-btn-contrast: #181a1b;
  --dn-cream-bg: var(--theme-bg-base, #faf8f5);
  --dn-card-bg: var(--theme-bg-card, #ffffff);
  --dn-sand-light: var(--theme-bg-surface, #f7f4ee);
  --dn-border: var(--theme-border, #e5dfd4);
  --dn-border-light: #efeae0;
  --dn-text-main: var(--theme-text-primary, #1c1917);
  --dn-text-muted: var(--theme-text-secondary, #4b4742);
  --dn-text-light: var(--theme-text-muted, #68625c);
  color-scheme: light;
  background-color: var(--dn-cream-bg);
  color: var(--dn-text-main);
}

/* Sharper AA contrast for warm sand eyebrows/categories on light cards */
:root[data-theme-mood="light"] .dn-site .dn-eyebrow,
:root[data-theme-mood="light"] .demo-canvas .dn-site .dn-eyebrow,
:root[data-theme-mood="light"] .dn-site .dn-col-tagline,
:root[data-theme-mood="light"] .demo-canvas .dn-site .dn-col-tagline,
:root[data-theme-mood="light"] .dn-site .dn-prod-cat,
:root[data-theme-mood="light"] .demo-canvas .dn-site .dn-prod-cat,
:root[data-theme-mood="light"] .dn-site .dn-innov-badge,
:root[data-theme-mood="light"] .demo-canvas .dn-site .dn-innov-badge,
:root[data-theme-mood="light"] .dn-site .dn-summary-badge,
:root[data-theme-mood="light"] .demo-canvas .dn-site .dn-summary-badge,
:root[data-theme-mood="light"] .dn-site .dn-search-cat,
:root[data-theme-mood="light"] .demo-canvas .dn-site .dn-search-cat,
html.light .dn-site .dn-eyebrow,
html.light .dn-site .dn-col-tagline,
html.light .dn-site .dn-prod-cat,
html.light .dn-site .dn-innov-badge,
html.light .dn-site .dn-summary-badge,
html.light .dn-site .dn-search-cat {
  color: var(--dn-sand-ink);
}

:root[data-theme-mood="light"] .dn-site .dn-search-input-wrap input,
:root[data-theme-mood="light"] .demo-canvas .dn-site .dn-search-input-wrap input,
html.light .dn-site .dn-search-input-wrap input {
  background: transparent;
  color: var(--dn-text-main);
}

/* ==========================================================================
   DARK MOOD SUPPORT (EXECUTIVE WALNUT & GRAPHITE STUDIO)
   ========================================================================== */
:root[data-theme-mood="dark"] .dn-site,
:root[data-theme-mood="dark"] .demo-canvas .dn-site,
html.dark .dn-site,
html.dark .demo-canvas .dn-site {
  --dn-dark: #181a1b;
  --dn-dark-header: #12100f;
  --dn-walnut: #e2b88d;
  --dn-sand: #d4a373;
  --dn-sand-hover: #e2b88d;
  --dn-sand-ink: #e2b88d;
  --dn-green: #4ade80;
  --dn-heart-active: var(--dn-sand);
  --dn-btn-contrast: #14110f;
  --dn-cream-bg: var(--theme-bg-base, #0f0d0c);
  --dn-card-bg: var(--theme-bg-surface, #181513);
  --dn-sand-light: var(--theme-bg-card, #211d1a);
  --dn-border: var(--theme-border, rgba(255, 255, 255, 0.12));
  --dn-border-light: rgba(255, 255, 255, 0.08);
  --dn-text-main: var(--theme-text-primary, #f7f4f0);
  --dn-text-muted: var(--theme-text-secondary, #c7bfb6);
  --dn-text-light: var(--theme-text-muted, #9b9187);
  --dn-shadow-sm: 0 4px 14px rgba(0, 0, 0, 0.3);
  --dn-shadow-md: 0 12px 28px rgba(0, 0, 0, 0.42);
  --dn-shadow-lg: 0 22px 54px rgba(0, 0, 0, 0.58);
  color-scheme: dark;
  background-color: var(--dn-cream-bg);
  color: var(--dn-text-main);
}

/* Dark Header, Announcement, Hero & Drawers */
:root[data-theme-mood="dark"] .dn-site .dn-announcement-bar,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-announcement-bar,
html.dark .dn-site .dn-announcement-bar {
  background: #0a0908;
  border-bottom-color: var(--dn-border-light);
}

:root[data-theme-mood="dark"] .dn-site .dn-header,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-header,
html.dark .dn-site .dn-header {
  background: color-mix(in srgb, var(--dn-dark-header) 95%, transparent);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--dn-border-light);
}

:root[data-theme-mood="dark"] .dn-site .dn-subnav,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-subnav,
html.dark .dn-site .dn-subnav {
  background: color-mix(in srgb, var(--dn-cream-bg) 96%, transparent);
  border-top-color: var(--dn-border-light);
}

:root[data-theme-mood="dark"] .dn-site .dn-btn-white,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-btn-white,
html.dark .dn-site .dn-btn-white {
  background: #ffffff;
  color: #14110f;
}

:root[data-theme-mood="dark"] .dn-site .dn-btn-white:hover,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-btn-white:hover,
html.dark .dn-site .dn-btn-white:hover {
  background: var(--dn-sand);
  color: var(--dn-btn-contrast, #14110f);
}

:root[data-theme-mood="dark"] .dn-site .dn-btn-outline-pill:hover,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-btn-outline-pill:hover,
:root[data-theme-mood="dark"] .dn-site .dn-news-form button:hover,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-news-form button:hover,
html.dark .dn-site .dn-btn-outline-pill:hover,
html.dark .dn-site .dn-news-form button:hover {
  background: #f7f4f0;
  color: #14110f;
}

/* Dark Collections, Trust, Favorites & Buttons */
:root[data-theme-mood="dark"] .dn-site .dn-col-img-wrap,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-col-img-wrap,
:root[data-theme-mood="dark"] .dn-site .dn-prod-img-box,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-prod-img-box,
:root[data-theme-mood="dark"] .dn-site .dn-innov-img,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-innov-img,
:root[data-theme-mood="dark"] .dn-site .dn-journal-img,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-journal-img,
:root[data-theme-mood="dark"] .dn-site .dn-community-card,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-community-card,
:root[data-theme-mood="dark"] .dn-site .dn-cart-item img,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-cart-item img,
:root[data-theme-mood="dark"] .dn-site .dn-modal-img img,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-modal-img img,
html.dark .dn-site .dn-col-img-wrap,
html.dark .dn-site .dn-prod-img-box,
html.dark .dn-site .dn-innov-img,
html.dark .dn-site .dn-journal-img,
html.dark .dn-site .dn-community-card,
html.dark .dn-site .dn-cart-item img,
html.dark .dn-site .dn-modal-img img {
  background: var(--dn-sand-light);
}

:root[data-theme-mood="dark"] .dn-site .dn-col-btn,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-col-btn,
html.dark .dn-site .dn-col-btn {
  border-color: rgba(255, 255, 255, 0.24);
  color: var(--dn-text-main);
}

:root[data-theme-mood="dark"] .dn-site .dn-col-btn:hover,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-col-btn:hover,
html.dark .dn-site .dn-col-btn:hover {
  background: var(--dn-sand);
  border-color: var(--dn-sand);
  color: var(--dn-btn-contrast, #14110f);
}

:root[data-theme-mood="dark"] .dn-site .dn-trust-icon-box,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-trust-icon-box,
html.dark .dn-site .dn-trust-icon-box {
  background: var(--dn-sand-light);
  border-color: var(--dn-border);
  color: var(--dn-sand);
}

:root[data-theme-mood="dark"] .dn-site .dn-filter-tab:hover,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-filter-tab:hover,
html.dark .dn-site .dn-filter-tab:hover {
  border-color: var(--dn-sand);
  color: var(--dn-text-main);
}

:root[data-theme-mood="dark"] .dn-site .dn-filter-tab.active,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-filter-tab.active,
:root[data-theme-mood="dark"] .dn-site .dn-temp-btn.active,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-temp-btn.active,
:root[data-theme-mood="dark"] .dn-site .dn-step-num,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-step-num,
:root[data-theme-mood="dark"] .dn-site .dn-check-badge,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-check-badge,
:root[data-theme-mood="dark"] .dn-site .dn-radio-dot,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-radio-dot,
:root[data-theme-mood="dark"] .dn-site .dn-quick-tag:hover,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-quick-tag:hover,
html.dark .dn-site .dn-filter-tab.active,
html.dark .dn-site .dn-temp-btn.active,
html.dark .dn-site .dn-step-num,
html.dark .dn-site .dn-check-badge,
html.dark .dn-site .dn-radio-dot,
html.dark .dn-site .dn-quick-tag:hover {
  background: var(--dn-sand);
  border-color: var(--dn-sand);
  color: var(--dn-btn-contrast, #14110f);
}

:root[data-theme-mood="dark"] .dn-site .dn-btn-quick-add,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-btn-quick-add,
:root[data-theme-mood="dark"] .dn-site .dn-btn-dark-pill,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-btn-dark-pill,
html.dark .dn-site .dn-btn-quick-add,
html.dark .dn-site .dn-btn-dark-pill {
  background: #2a2522;
  color: #f7f4f0;
  border: 1px solid rgba(255, 255, 255, 0.16);
}

:root[data-theme-mood="dark"] .dn-site .dn-btn-quick-add:hover,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-btn-quick-add:hover,
:root[data-theme-mood="dark"] .dn-site .dn-btn-dark-pill:hover,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-btn-dark-pill:hover,
html.dark .dn-site .dn-btn-quick-add:hover,
html.dark .dn-site .dn-btn-dark-pill:hover {
  background: var(--dn-sand);
  border-color: var(--dn-sand);
  color: var(--dn-btn-contrast, #14110f);
}

:root[data-theme-mood="dark"] .dn-site .dn-quick-view-overlay span,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-quick-view-overlay span,
:root[data-theme-mood="dark"] .dn-site .dn-temp-btn,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-temp-btn,
:root[data-theme-mood="dark"] .dn-site .dn-cart-head button,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-cart-head button,
:root[data-theme-mood="dark"] .dn-site .dn-cart-qty-row button,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-cart-qty-row button,
html.dark .dn-site .dn-quick-view-overlay span,
html.dark .dn-site .dn-temp-btn,
html.dark .dn-site .dn-cart-head button,
html.dark .dn-site .dn-cart-qty-row button {
  color: var(--dn-text-main);
}

/* Dark Promo Card, Aura Lamp & Workspace Configurator */
:root[data-theme-mood="dark"] .dn-site .dn-promo-card,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-promo-card,
html.dark .dn-site .dn-promo-card {
  background: linear-gradient(135deg, #211c17 0%, #161310 100%);
  border-color: color-mix(in srgb, var(--dn-sand) 32%, transparent);
}

:root[data-theme-mood="dark"] .dn-site .dn-promo-card::before,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-promo-card::before,
html.dark .dn-site .dn-promo-card::before {
  background: radial-gradient(circle, color-mix(in srgb, var(--dn-sand) 14%, transparent) 0%, transparent 60%);
}

:root[data-theme-mood="dark"] .dn-site .dn-promo-badge-tag,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-promo-badge-tag,
html.dark .dn-site .dn-promo-badge-tag {
  background: color-mix(in srgb, var(--dn-sand) 14%, transparent);
  color: var(--dn-sand);
  border: 1px solid color-mix(in srgb, var(--dn-sand) 30%, transparent);
}

:root[data-theme-mood="dark"] .dn-site .dn-promo-code-val,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-promo-code-val,
html.dark .dn-site .dn-promo-code-val {
  color: var(--dn-sand);
}

:root[data-theme-mood="dark"] .dn-site .dn-btn-promo-secondary,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-btn-promo-secondary,
html.dark .dn-site .dn-btn-promo-secondary {
  border-color: rgba(255, 255, 255, 0.28);
  color: var(--dn-text-main);
}

:root[data-theme-mood="dark"] .dn-site .dn-btn-promo-secondary:hover,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-btn-promo-secondary:hover,
html.dark .dn-site .dn-btn-promo-secondary:hover {
  background: rgba(255, 255, 255, 0.1);
}

:root[data-theme-mood="dark"] .dn-site .dn-configurator-section,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-configurator-section,
html.dark .dn-site .dn-configurator-section {
  background: color-mix(in srgb, var(--dn-card-bg) 55%, var(--dn-cream-bg));
  border-color: var(--dn-border);
}

:root[data-theme-mood="dark"] .dn-site .dn-lamp-controls,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-lamp-controls,
:root[data-theme-mood="dark"] .dn-site .dn-visualizer-spec-tag,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-visualizer-spec-tag,
:root[data-theme-mood="dark"] .dn-site .dn-wood-card,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-wood-card,
:root[data-theme-mood="dark"] .dn-site .dn-size-card,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-size-card,
:root[data-theme-mood="dark"] .dn-site .dn-addon-row,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-addon-row,
:root[data-theme-mood="dark"] .dn-site .dn-journal-card,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-journal-card,
:root[data-theme-mood="dark"] .dn-site .dn-search-input-wrap,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-search-input-wrap,
:root[data-theme-mood="dark"] .dn-site .dn-quick-tags,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-quick-tags,
:root[data-theme-mood="dark"] .dn-site .dn-search-item:hover,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-search-item:hover,
:root[data-theme-mood="dark"] .dn-site .dn-cart-qty-row button,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-cart-qty-row button,
:root[data-theme-mood="dark"] .dn-site .dn-cart-foot,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-cart-foot,
:root[data-theme-mood="dark"] .dn-site .dn-pill,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-pill,
:root[data-theme-mood="dark"] .dn-site .dn-features-list,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-features-list,
:root[data-theme-mood="dark"] .dn-site .dn-posture-tips-box,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-posture-tips-box,
:root[data-theme-mood="dark"] .dn-site .dn-select,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-select,
html.dark .dn-site .dn-lamp-controls,
html.dark .dn-site .dn-visualizer-spec-tag,
html.dark .dn-site .dn-wood-card,
html.dark .dn-site .dn-size-card,
html.dark .dn-site .dn-addon-row,
html.dark .dn-site .dn-journal-card,
html.dark .dn-site .dn-search-input-wrap,
html.dark .dn-site .dn-quick-tags,
html.dark .dn-site .dn-search-item:hover,
html.dark .dn-site .dn-cart-qty-row button,
html.dark .dn-site .dn-cart-foot,
html.dark .dn-site .dn-pill,
html.dark .dn-site .dn-features-list,
html.dark .dn-site .dn-posture-tips-box,
html.dark .dn-site .dn-select {
  background: var(--dn-sand-light);
  border-color: var(--dn-border);
}

:root[data-theme-mood="dark"] .dn-site .dn-visualizer-spec-tag,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-visualizer-spec-tag,
:root[data-theme-mood="dark"] .dn-site .dn-journal-link,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-journal-link,
html.dark .dn-site .dn-visualizer-spec-tag,
html.dark .dn-site .dn-journal-link {
  color: var(--dn-sand);
}

:root[data-theme-mood="dark"] .dn-site .dn-wood-card:hover,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-wood-card:hover,
:root[data-theme-mood="dark"] .dn-site .dn-size-card:hover,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-size-card:hover,
:root[data-theme-mood="dark"] .dn-site .dn-addon-row:hover,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-addon-row:hover,
:root[data-theme-mood="dark"] .dn-site .dn-wood-card.active,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-wood-card.active,
:root[data-theme-mood="dark"] .dn-site .dn-size-card.active,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-size-card.active,
:root[data-theme-mood="dark"] .dn-site .dn-addon-row.selected,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-addon-row.selected,
:root[data-theme-mood="dark"] .dn-site .dn-size-card.active .dn-radio-indicator,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-size-card.active .dn-radio-indicator,
html.dark .dn-site .dn-wood-card.active,
html.dark .dn-site .dn-size-card.active,
html.dark .dn-site .dn-addon-row.selected,
html.dark .dn-site .dn-size-card.active .dn-radio-indicator {
  border-color: var(--dn-sand);
}

:root[data-theme-mood="dark"] .dn-site .dn-wood-card.active,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-wood-card.active,
:root[data-theme-mood="dark"] .dn-site .dn-size-card.active,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-size-card.active,
:root[data-theme-mood="dark"] .dn-site .dn-addon-row.selected,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-addon-row.selected,
html.dark .dn-site .dn-wood-card.active,
html.dark .dn-site .dn-size-card.active,
html.dark .dn-site .dn-addon-row.selected {
  background: color-mix(in srgb, var(--dn-sand) 12%, var(--dn-card-bg));
}

:root[data-theme-mood="dark"] .dn-site .dn-addon-row input[type="checkbox"],
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-addon-row input[type="checkbox"],
html.dark .dn-site .dn-addon-row input[type="checkbox"] {
  accent-color: var(--dn-sand);
}

/* Dark Search Input Reset, Modals, Articles & Footer */
:root[data-theme-mood="dark"] .dn-site .dn-search-input-wrap input,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-search-input-wrap input,
html.dark .dn-site .dn-search-input-wrap input {
  background: transparent !important;
  border: none !important;
  color: var(--dn-text-main);
}

:root[data-theme-mood="dark"] .dn-site .dn-search-modal,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-search-modal,
:root[data-theme-mood="dark"] .dn-site .dn-modal-card,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-modal-card,
:root[data-theme-mood="dark"] .dn-site .dn-cart-drawer,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-cart-drawer,
html.dark .dn-site .dn-search-modal,
html.dark .dn-site .dn-modal-card,
html.dark .dn-site .dn-cart-drawer {
  background: var(--dn-card-bg);
  border: 1px solid var(--dn-border);
}

:root[data-theme-mood="dark"] .dn-site .dn-modal-save,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-modal-save,
html.dark .dn-site .dn-modal-save {
  background: rgba(52, 211, 153, 0.16);
  color: #6ee7b7;
}

:root[data-theme-mood="dark"] .dn-site .dn-article-body,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-article-body,
html.dark .dn-site .dn-article-body {
  color: var(--dn-text-muted);
}

:root[data-theme-mood="dark"] .dn-site .dn-select option,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-select option,
html.dark .dn-site .dn-select option {
  background: var(--dn-card-bg);
  color: var(--dn-text-main);
}

:root[data-theme-mood="dark"] .dn-site .dn-footer,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-footer,
html.dark .dn-site .dn-footer {
  background: #0a0908;
  border-top-color: var(--dn-border);
}

:root[data-theme-mood="dark"] .dn-site .dn-subfooter,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-subfooter,
:root[data-theme-mood="dark"] .dn-site .dn-subfooter-links a,
:root[data-theme-mood="dark"] .demo-canvas .dn-site .dn-subfooter-links a,
html.dark .dn-site .dn-subfooter,
html.dark .dn-site .dn-subfooter-links a {
  color: #a8a29e;
}

/* ==========================================================================
   THEME SELECTOR (PRESETS, QUICK BRAND COLORS & CUSTOM ACCENTS)
   ========================================================================== */
:root[data-theme-preset]:not([data-theme-preset="original"]) .dn-site,
:root[data-theme-preset]:not([data-theme-preset="original"]) .demo-canvas .dn-site {
  --dn-sand: var(--theme-accent-primary, #d4a373);
  --dn-sand-hover: var(--theme-accent-primary-hover, #c49262);
  --dn-sand-ink: var(--theme-accent-primary, #9c6634);
  --dn-walnut: var(--theme-accent-primary, #4a3525);
  --dn-heart-active: var(--theme-accent-primary, #d4a373);
  --dn-btn-contrast: var(--theme-accent-contrast, #ffffff);
}

:root[data-theme-mood="dark"][data-theme-preset]:not([data-theme-preset="original"]) .dn-site,
:root[data-theme-mood="dark"][data-theme-preset]:not([data-theme-preset="original"]) .demo-canvas .dn-site {
  --dn-sand: var(--theme-accent-primary-light, var(--theme-accent-primary, #d4a373));
  --dn-sand-ink: var(--theme-accent-primary-light, var(--theme-accent-primary, #d4a373));
  --dn-walnut: var(--theme-accent-primary-light, var(--theme-accent-primary, #d4a373));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .dn-site .dn-hub-back-btn {
  color: var(--dn-sand);
  background: color-mix(in srgb, var(--theme-accent-primary) 16%, transparent);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .dn-site .dn-announcement-text .dn-highlight {
  color: var(--dn-sand);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .dn-site .dn-badge,
:root[data-theme-preset]:not([data-theme-preset="original"]) .dn-site .dn-news-form button,
:root[data-theme-preset]:not([data-theme-preset="original"]) .dn-site .dn-filter-tab.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .dn-site .dn-temp-btn.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .dn-site .dn-step-num,
:root[data-theme-preset]:not([data-theme-preset="original"]) .dn-site .dn-check-badge,
:root[data-theme-preset]:not([data-theme-preset="original"]) .dn-site .dn-radio-dot {
  background: var(--theme-accent-gradient, var(--theme-accent-primary));
  border-color: var(--theme-accent-primary);
  color: var(--dn-btn-contrast, #ffffff);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .dn-site .dn-btn-white:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .dn-site .dn-btn-quick-add:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .dn-site .dn-btn-dark-pill:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .dn-site .dn-col-btn:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .dn-site .dn-btn-hub-link:hover {
  background: var(--theme-accent-primary);
  border-color: var(--theme-accent-primary);
  color: var(--dn-btn-contrast, #ffffff);
  box-shadow: 0 6px 18px var(--theme-accent-glow, rgba(212, 163, 115, 0.35));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .dn-site .dn-btn-hub-link {
  background: color-mix(in srgb, var(--theme-accent-primary) 16%, transparent);
  border-color: color-mix(in srgb, var(--theme-accent-primary) 34%, transparent);
  color: var(--dn-sand);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .dn-site .dn-wood-card.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .dn-site .dn-size-card.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .dn-site .dn-addon-row.selected,
:root[data-theme-preset]:not([data-theme-preset="original"]) .dn-site .dn-size-card.active .dn-radio-indicator {
  border-color: var(--theme-accent-primary);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .dn-site .dn-addon-row input[type="checkbox"] {
  accent-color: var(--theme-accent-primary);
}

/* ==========================================================================
   CUSTOM / IMMERSIVE BACKGROUND SUPPORT
   ========================================================================== */
:root[data-theme-bg-mode="custom"] .dn-site,
:root[data-theme-bg-mode="custom"] .demo-canvas .dn-site,
:root[data-theme-bg-immersive="true"] .dn-site,
:root[data-theme-bg-immersive="true"] .demo-canvas .dn-site {
  --dn-cream-bg: var(--theme-bg-base, var(--dn-cream-bg));
  --dn-card-bg: var(--theme-bg-card, var(--dn-card-bg));
  --dn-sand-light: var(--theme-bg-surface, var(--dn-sand-light));
  --dn-border: var(--theme-border, var(--dn-border));
  background-color: var(--dn-cream-bg);
}

:root[data-theme-bg-mode="custom"] .dn-site .dn-configurator-section,
:root[data-theme-bg-immersive="true"] .dn-site .dn-configurator-section {
  background: var(--dn-sand-light);
}
`;
