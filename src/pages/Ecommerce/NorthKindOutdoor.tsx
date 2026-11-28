import React, { useState, useEffect, useMemo } from "react";
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  Droplet,
  Eye,
  Feather,
  Filter,
  Flame,
  Heart,
  HelpCircle,
  Layers,
  Leaf,
  Menu,
  Minus,
  Mountain,
  Package,
  Plus,
  Radio,
  RefreshCw,
  RotateCcw,
  Search,
  Shield,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  Tag,
  Trash2,
  Trees,
  Truck,
  User,
  Wind,
  X,
  Zap,
} from "lucide-react";

// Photo Assets
import heroHikingImg from "../../assets/optimized/ecommerce/northkind/hero-hiking.webp";
import catMenImg from "../../assets/optimized/ecommerce/northkind/cat-men.webp";
import catWomenImg from "../../assets/optimized/ecommerce/northkind/cat-women.webp";
import catGearImg from "../../assets/optimized/ecommerce/northkind/cat-gear.webp";

import spotlightJacketImg from "../../assets/optimized/ecommerce/northkind/spotlight-jacket.webp";
import prodFleeceImg from "../../assets/optimized/ecommerce/northkind/prod-fleece.webp";
import prodPantsImg from "../../assets/optimized/ecommerce/northkind/prod-pants.webp";
import prodBaselayerImg from "../../assets/optimized/ecommerce/northkind/prod-baselayer.webp";
import prodBeanieImg from "../../assets/optimized/ecommerce/northkind/prod-beanie.webp";

import journalLayeringImg from "../../assets/optimized/ecommerce/northkind/journal-layering.webp";
import journalSustainabilityImg from "../../assets/optimized/ecommerce/northkind/journal-sustainability.webp";

// NorthKind Mountain Compass Logo SVG
function NorthKindLogo({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M16 2L29 27H3L16 2Z"
        stroke="var(--nk-rust, #C85A32)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 9L23 23H9L16 9Z"
        fill="var(--nk-rust, #C85A32)"
        fillOpacity="0.2"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="18" r="2" fill="var(--nk-rust, #C85A32)" />
    </svg>
  );
}

// 3 Product Categories Dataset
const productCategories = [
  {
    id: "men",
    title: "Men's Apparel",
    sub: "Alpine Shells, Midlayers & Trail Pants",
    img: catMenImg,
    btnText: "Shop Men's",
    tag: "Technical Shells",
  },
  {
    id: "women",
    title: "Women's Apparel",
    sub: "Base Layers, Down & Hardshells",
    img: catWomenImg,
    btnText: "Shop Women's",
    tag: "Alpine Fit",
  },
  {
    id: "gear",
    title: "Expedition Gear",
    sub: "Packs, Trekking Poles & Dry Bags",
    img: catGearImg,
    btnText: "Shop Gear",
    tag: "Field Proven",
  },
];

export interface OutdoorProduct {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  origPrice: number;
  rating: number;
  reviews: number;
  img: string;
  category: string;
  techSpec: string;
  weight: string;
  waterproofRating?: string;
  colorOptions: string[];
  badge?: string;
  inStock: boolean;
}

// Best Sellers Dataset
const catalogProducts: OutdoorProduct[] = [
  {
    id: "spotlight-jacket",
    title: "Summit Pro GORE-TEX Jacket",
    subtitle: "3-Layer GORE-TEX® Pro 28,000mm waterproof storm shell with Cohaesive™ cord locks and RECCO® reflector",
    price: 499.00,
    origPrice: 580.00,
    rating: 5.0,
    reviews: 184,
    img: spotlightJacketImg,
    category: "Hardshells",
    techSpec: "GORE-TEX® Pro 3L (28,000mm / <6 RET)",
    weight: "445g (Size M)",
    waterproofRating: "28,000mm",
    colorOptions: ["Rust Orange", "Graphite Navy", "Alpine Slate"],
    badge: "Flagship Shell",
    inStock: true,
  },
  {
    id: "fleece",
    title: "Alpine High-Loft Fleece",
    subtitle: "Polartec® Thermal Pro high-loft breathable insulation with stretch gusset panels for active ascents",
    price: 139.99,
    origPrice: 165.00,
    rating: 4.9,
    reviews: 218,
    img: prodFleeceImg,
    category: "Mid Layers",
    techSpec: "Polartec® Thermal Pro 100% Recycled",
    weight: "360g (Size M)",
    colorOptions: ["Storm Navy", "Black Heather", "Forest Moss"],
    badge: "Bestseller",
    inStock: true,
  },
  {
    id: "pants",
    title: "TrailBlazer Mountaineering Pant",
    subtitle: "Schoeller® 4-way dynamic stretch mountaineering pant with DWR water-repellency and Cordura® kick-patches",
    price: 145.99,
    origPrice: 175.00,
    rating: 4.8,
    reviews: 184,
    img: prodPantsImg,
    category: "Pants & Tights",
    techSpec: "Schoeller® Dynamic with DWR",
    weight: "420g (Size M)",
    colorOptions: ["Earth Brown", "Charcoal Black"],
    badge: "Rugged Durability",
    inStock: true,
  },
  {
    id: "baselayer",
    title: "Merino Wool 200g Base Layer Top",
    subtitle: "100% New Zealand Merino wool 200g thermoregulating next-to-skin base layer with flatlock anti-chafing seams",
    price: 79.99,
    origPrice: 95.00,
    rating: 4.9,
    reviews: 310,
    img: prodBaselayerImg,
    category: "Base Layers",
    techSpec: "100% Natural Merino Wool (18.5 Micron)",
    weight: "195g (Size M)",
    colorOptions: ["Charcoal Grey", "Deep Indigo"],
    badge: "Thermoregulating",
    inStock: true,
  },
  {
    id: "beanie",
    title: "Horizon Merino Mountain Beanie",
    subtitle: "Ribbed organic merino knit winter cap with windproof thermal fleece ear liner for cold mountain bivy nights",
    price: 38.00,
    origPrice: 48.00,
    rating: 4.8,
    reviews: 145,
    img: prodBeanieImg,
    category: "Accessories",
    techSpec: "100% Merino Wool + Windproof Microfleece",
    weight: "65g",
    colorOptions: ["Rust Orange", "Navy Heather", "Oatmeal"],
    badge: "Alpine Staple",
    inStock: true,
  },
];

// Technical Fabric Specifications
const technicalFabrics = [
  {
    id: "goretex",
    name: "GORE-TEX® Pro 3L",
    spec: "28,000mm Waterproof / <6 RET Breathability",
    desc: "Engineered for maximum ruggedness in punishing alpine storms. 100% windproof with microscopic pores that release intense body vapor while stopping torrential rain and snow.",
    icon: Droplet,
    waterproof: "28,000mm",
    breathability: "< 6 RET (Extremely Breathable)",
    durability: "100D High-Tenacity Polyamide",
  },
  {
    id: "polartec",
    name: "Polartec® High-Loft",
    spec: "100% Recycled Thermal Grid Fleece",
    desc: "Traps body warmth in geometric micro-air pockets while allowing moisture vapor to escape during heavy mountain ascents. Dries exceptionally fast and packs down tight.",
    icon: Flame,
    waterproof: "DWR Water-Resistant",
    breathability: "Maximum Air Permeability",
    durability: "Anti-Pilling Shearling Face",
  },
  {
    id: "schoeller",
    name: "Schoeller® Dynamic",
    spec: "Cordura® Reinforced Abrasion Panels",
    desc: "Unrestricted freedom of motion with 4-way mechanical stretch and Kevlar-grade reinforced knees and insteps against crampon tears and jagged granite.",
    icon: Shield,
    waterproof: "Eco-DWR Fluorocarbon-Free",
    breathability: "Active Aeration",
    durability: "Cordura® 500D Reinforcements",
  },
  {
    id: "merino",
    name: "Pure Alpine Merino 200g",
    spec: "18.5 Micron Non-Mulesed Wool",
    desc: "Nature's greatest thermal regulator. Naturally antimicrobial and odor-resistant for multi-day mountain bivouacs, keeping you warm even when damp.",
    icon: Feather,
    waterproof: "Naturally Hydrophobic Fibers",
    breathability: "Natural Vapor Regulation",
    durability: "Core-Spun Nylon Filament",
  },
];

// Field Reports & Mountain Guides
const fieldReports = [
  {
    id: 1,
    name: "Lukas Lindqvist",
    role: "IFMGA Mountain Guide • Chamonix, France",
    rating: 5,
    quote:
      "I guide client teams across Mont Blanc and the Matterhorn. The Summit Pro jacket's storm hood fits over climbing helmets seamlessly without sacrificing peripheral vision. Watertight pit zips dump heat instantly during steep couloir approaches.",
    expedition: "Tested on North Face of Grandes Jorasses",
  },
  {
    id: 2,
    name: "Astrid Vane",
    role: "Arctic Trekking Guide • Svalbard",
    rating: 5,
    quote:
      "When temperatures hit -25°C with 50-knot katabatic winds, gear failures aren't an option. NorthKind's Merino 200g base layer and Polartec fleece combo kept me warm, completely dry, and chafe-free for 14 straight days on ice.",
    expedition: "Tested on Spitsbergen Traverse",
  },
];

export function NorthKindOutdoor() {
  // Shopping Cart & Wishlist State
  const [cart, setCart] = useState<{ [id: string]: number }>({
    fleece: 1,
    pants: 1,
  });
  const [wishlist, setWishlist] = useState<{ [id: string]: boolean }>({
    "spotlight-jacket": true,
  });

  // UI State
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<OutdoorProduct | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [activeFabric, setActiveFabric] = useState(technicalFabrics[0]);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0.25); // Default SPRIN025
  const [couponStatus, setCouponStatus] = useState<string>("SPRIN025 applied (25% off sitewide!)");
  const [spotlightColor, setSpotlightColor] = useState("Rust Orange");
  const [spotlightSize, setSpotlightSize] = useState("M");
  const [activeJournalModal, setActiveJournalModal] = useState<"layering" | "sustainability" | null>(null);

  // Toast notification
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  // Cart operations
  const handleAddToCart = (productId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCart((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
    const p = catalogProducts.find((item) => item.id === productId);
    showToast(`Added ${p ? p.title : "gear"} to expedition pack!`);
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
    showToast("Removed item from expedition pack");
  };

  const handleToggleWishlist = (productId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setWishlist((prev) => {
      const state = !prev[productId];
      showToast(state ? "Saved to equipment wishlist" : "Removed from wishlist");
      return { ...prev, [productId]: state };
    });
  };

  // Totals
  const totalCartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const totalWishlistCount = Object.values(wishlist).filter(Boolean).length;

  const rawCartSubtotal = useMemo(() => {
    return Object.entries(cart).reduce((total, [id, qty]) => {
      const prod = catalogProducts.find((p) => p.id === id);
      if (prod) return total + prod.price * qty;
      return total;
    }, 0);
  }, [cart]);

  const discountAmount = rawCartSubtotal * appliedDiscount;
  const cartSubtotal = Math.max(0, rawCartSubtotal - discountAmount);

  // Filtered & Sorted Catalog
  const filteredProducts = useMemo(() => {
    let list = [...catalogProducts];
    if (selectedCategory !== "All") {
      list = list.filter((p) => p.category.toLowerCase().includes(selectedCategory.toLowerCase()));
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.techSpec.toLowerCase().includes(q)
      );
    }
    if (sortBy === "price-low") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      list.sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  // Live Search Suggestions
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return catalogProducts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.techSpec.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Coupon application
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (code === "SPRIN025") {
      setAppliedDiscount(0.25);
      setCouponStatus("SPRIN025 applied: 25% discount unlocked!");
      showToast("Applied 25% Off Summit Promo!");
    } else if (code === "NORTH15") {
      setAppliedDiscount(0.15);
      setCouponStatus("NORTH15 applied: 15% discount unlocked!");
      showToast("Applied 15% Off Expedition Code!");
    } else {
      showToast("Invalid promo code. Try SPRIN025 or NORTH15");
    }
    setCouponCode("");
  };

  // Keyboard and modal traps
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCartOpen(false);
        setIsWishlistOpen(false);
        setMobileMenuOpen(false);
        setSelectedProduct(null);
        setIsSearchActive(false);
        setActiveJournalModal(null);
      }
    };
    if (isCartOpen || isWishlistOpen || mobileMenuOpen || selectedProduct || activeJournalModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isCartOpen, isWishlistOpen, mobileMenuOpen, selectedProduct, activeJournalModal]);

  return (
    <main className="nk-site" id="top" tabIndex={-1}>
      <style>{pageStyles}</style>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="nk-toast" role="status" aria-live="polite">
          <Compass size={16} className="text-rust" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Announcement Bar */}
      <div className="nk-topbar">
        <div className="nk-wrap nk-topbar-inner">
          <div className="nk-topbar-left">
            <span className="nk-badge-pill">ALPINE SEASON</span>
            <span>Use code <strong>SPRIN025</strong> for 25% off technical shells & layers</span>
          </div>
          <div className="nk-topbar-right">
            <span>Free Express Shipping on Orders Over $100</span>
            <span className="nk-dot-sep">•</span>
            <span>90-Day Alpine Trail Tested Guarantee</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="nk-header">
        <div className="nk-wrap nk-header-inner">
          {/* Logo */}
          <a href="#top" className="nk-brand" aria-label="NorthKind Outdoor Home">
            <div className="nk-brand-logo-group">
              <NorthKindLogo size={28} />
              <div className="nk-brand-text">
                <span className="nk-brand-title">NorthKind</span>
                <span className="nk-brand-sub">Alpine Systems</span>
              </div>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="nk-nav-links" aria-label="Main Navigation">
            <a href="#categories" className="nk-nav-link">Categories</a>
            <a href="#spotlight" className="nk-nav-link">Summit Pro</a>
            <a href="#catalog" className="nk-nav-link">Bestsellers</a>
            <a href="#technology" className="nk-nav-link">Fabric Tech</a>
            <a href="#journal" className="nk-nav-link">The Journal</a>
            <a href="#reviews" className="nk-nav-link">Field Reports</a>
          </nav>

          {/* Nav Right Utilities */}
          <div className="nk-nav-actions">
            {/* Search Input */}
            <div className="nk-search-container">
              <div className={`nk-search-bar ${isSearchActive ? "active" : ""}`}>
                <Search size={16} className="nk-search-icon" />
                <input
                  type="text"
                  placeholder="Search shells, merino, packs..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsSearchActive(true);
                  }}
                  onFocus={() => setIsSearchActive(true)}
                  aria-label="Search outdoor apparel"
                />
                {searchQuery && (
                  <button
                    className="nk-search-clear"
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
                <div className="nk-search-dropdown">
                  <div className="nk-search-head">
                    <span>{searchResults.length} Products Found</span>
                    <button onClick={() => setIsSearchActive(false)} className="nk-text-btn">Close</button>
                  </div>
                  <div className="nk-search-results-list">
                    {searchResults.map((prod) => (
                      <div
                        key={prod.id}
                        className="nk-search-result-item"
                        onClick={() => {
                          setSelectedProduct(prod);
                          setIsSearchActive(false);
                        }}
                      >
                        <img src={prod.img} alt={prod.title} />
                        <div className="nk-search-item-info">
                          <h4>{prod.title}</h4>
                          <span>{prod.category} • ${prod.price.toFixed(2)}</span>
                        </div>
                        <button
                          className="nk-search-add-btn"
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

            {/* Wishlist Button (Desktop) */}
            <button
              className="nk-icon-btn nk-desktop-action"
              onClick={() => setIsWishlistOpen(true)}
              aria-label={`Wishlist with ${totalWishlistCount} items`}
            >
              <div className="nk-badge-wrap">
                <Heart size={20} />
                {totalWishlistCount > 0 && <span className="nk-badge">{totalWishlistCount}</span>}
              </div>
            </button>

            {/* Cart Button (Desktop) */}
            <button
              className="nk-cart-btn nk-desktop-action"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Cart with ${totalCartCount} items`}
            >
              <ShoppingBag size={18} />
              <span className="nk-cart-btn-label">Pack</span>
              <span className="nk-cart-badge">{totalCartCount}</span>
            </button>

            {/* Mobile Search Toggle */}
            <button
              className="nk-mobile-search-toggle"
              onClick={() => {
                const el = document.getElementById("catalog");
                if (el) el.scrollIntoView({ behavior: "smooth" });
                setIsSearchActive(true);
              }}
              aria-label="Open search"
            >
              <Search size={20} />
            </button>

            {/* Mobile Toggle */}
            <button
              className="nk-mobile-toggle"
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
        className={`nk-drawer-overlay ${mobileMenuOpen ? "open" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
      />
      <div className={`nk-mobile-drawer ${mobileMenuOpen ? "open" : ""}`}>
        <div className="nk-drawer-head">
          <div className="nk-brand-logo-group">
            <NorthKindLogo size={24} />
            <span className="nk-brand-title">NorthKind</span>
          </div>
          <button className="nk-close-btn" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
            <X size={22} />
          </button>
        </div>

        <div className="nk-mobile-promo-banner">
          <span className="nk-badge-pill">SPRIN025</span>
          <strong>25% OFF TECHNICAL APPAREL</strong>
          <small>Use code at checkout today</small>
        </div>

        <div className="nk-drawer-links">
          {[
            { label: "Product Categories", href: "#categories" },
            { label: "Summit Pro GORE-TEX", href: "#spotlight" },
            { label: "Bestselling Gear", href: "#catalog" },
            { label: "Technical Fabric Systems", href: "#technology" },
            { label: "The Expedition Journal", href: "#journal" },
            { label: "Guide Field Reports", href: "#reviews" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="nk-drawer-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>{item.label}</span>
              <ChevronRight size={16} />
            </a>
          ))}
        </div>

        <div className="nk-drawer-footer">
          <div className="nk-trust-mini">
            <ShieldCheck size={16} className="text-rust" />
            <span>Tested to Sub-Zero Alpine Extremes</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="nk-hero-section">
        <div className="nk-hero-bg">
          <img
            src={heroHikingImg}
            alt="Mountaineers in rust and navy technical GORE-TEX jackets trekking along an alpine mountain ridge at golden hour sunrise"
            className="nk-hero-img"
          />
          <div className="nk-hero-overlay" />
        </div>

        <div className="nk-wrap nk-hero-content">
          <div className="nk-hero-tag">
            <Mountain size={14} className="text-rust" />
            <span>EXPEDITION-GRADE ALPINE SYSTEMS</span>
          </div>

          <h1 className="nk-hero-title">
            EXPLORE FURTHER. <br />
            NORTHKIND.
          </h1>

          <p className="nk-hero-sub">
            Purpose-built mountaineering hardshells, breathable high-loft insulation, and abrasion-resistant technical pants engineered to endure the most punishing alpine conditions on earth.
          </p>

          <div className="nk-hero-cta-group">
            <a href="#catalog" className="nk-btn-rust">
              SHOP NEW ARRIVALS <ArrowRight size={16} />
            </a>
            <a href="#spotlight" className="nk-btn-outline-white">
              DISCOVER SUMMIT PRO
            </a>
          </div>

          <div className="nk-hero-specs-row">
            <div className="nk-hero-spec-item">
              <Droplet size={18} className="text-rust" />
              <div>
                <strong>28,000mm</strong>
                <span>GORE-TEX® Waterproofing</span>
              </div>
            </div>
            <div className="nk-hero-spec-item">
              <Wind size={18} className="text-rust" />
              <div>
                <strong>100% Windproof</strong>
                <span>Zero Wind Chill Permeability</span>
              </div>
            </div>
            <div className="nk-hero-spec-item">
              <ShieldCheck size={18} className="text-rust" />
              <div>
                <strong>Sub-Zero Tested</strong>
                <span>Certified Alpine Guides</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT CATEGORIES (3 Cards) */}
      <section className="nk-section nk-categories-section" id="categories">
        <div className="nk-wrap">
          <div className="nk-section-head text-center">
            <span className="nk-eyebrow">BUILT FOR RUGGED ASCENTS</span>
            <h2 className="nk-section-title">PRODUCT CATEGORIES</h2>
            <p className="nk-sub">Engineered layering systems tailored specifically for high-output mountaineering, alpine climbing, and backcountry expeditions.</p>
          </div>

          <div className="nk-categories-grid">
            {productCategories.map((cat) => (
              <div key={cat.id} className="nk-cat-card">
                <div className="nk-cat-img-box">
                  <img src={cat.img} alt={cat.title} loading="lazy" />
                  <span className="nk-cat-badge">{cat.tag}</span>
                  <div className="nk-cat-overlay">
                    <h3>{cat.title}</h3>
                    <p>{cat.sub}</p>
                    <button
                      onClick={() => {
                        const targetCat = cat.id === "men" ? "Hardshells" : cat.id === "women" ? "Base Layers" : "Accessories";
                        setSelectedCategory(targetCat);
                        const el = document.getElementById("catalog");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                        showToast(`Filtered for ${cat.title}`);
                      }}
                      className="nk-btn-white-box"
                    >
                      {cat.btnText} <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEASONAL HIGHLIGHT: SUMMIT PRO JACKET */}
      <section className="nk-section nk-spotlight-section" id="spotlight">
        <div className="nk-wrap">
          <div className="nk-spotlight-card">
            <div className="nk-spotlight-img-wrap">
              <img
                src={spotlightJacketImg}
                alt="Summit Pro GORE-TEX Pro 3L mountaineering jacket in alpine rust orange"
                loading="lazy"
              />
              <div className="nk-spotlight-photo-pill">
                <span>GORE-TEX® PRO 3L</span>
              </div>
            </div>

            <div className="nk-spotlight-body">
              <span className="nk-spotlight-eyebrow">SEASONAL PINNACLE HARDSHELL</span>
              <h2 className="nk-spotlight-title">Summit Pro Jacket</h2>
              <p className="nk-spotlight-tagline">
                Our ultimate alpine armor. 3-Layer GORE-TEX® Pro fabric with micro-grid backer provides unmatched abrasion resistance on sheer granite while weighing only 445 grams.
              </p>

              {/* Color Swatches */}
              <div className="nk-color-picker-row">
                <span className="nk-picker-label">Colorway: <strong>{spotlightColor}</strong></span>
                <div className="nk-color-swatches">
                  {[
                    { name: "Rust Orange", hex: "#C85A32" },
                    { name: "Graphite Navy", hex: "#1A222C" },
                    { name: "Alpine Slate", hex: "#64748B" },
                  ].map((col) => (
                    <button
                      key={col.name}
                      className={`nk-swatch-btn ${spotlightColor === col.name ? "active" : ""}`}
                      style={{ backgroundColor: col.hex }}
                      onClick={() => setSpotlightColor(col.name)}
                      aria-label={`Select color ${col.name}`}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="nk-size-picker-row">
                <span className="nk-picker-label">Alpine Fit Size:</span>
                <div className="nk-size-swatches">
                  {["S", "M", "L", "XL"].map((sz) => (
                    <button
                      key={sz}
                      className={`nk-size-btn ${spotlightSize === sz ? "active" : ""}`}
                      onClick={() => setSpotlightSize(sz)}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Specs Checklist */}
              <ul className="nk-spotlight-specs">
                <li>
                  <Check size={16} className="text-rust" />
                  <span><strong>28,000mm Waterproof & Breathable</strong> — 100% taped seams with 8mm GORE® seam tape</span>
                </li>
                <li>
                  <Check size={16} className="text-rust" />
                  <span><strong>StormHood™ Helmet Compatible</strong> — Single-pull Cohaesive™ co-molded cord locks</span>
                </li>
                <li>
                  <Check size={16} className="text-rust" />
                  <span><strong>Embedded RECCO® Reflector</strong> — Searchable rescue technology in alpine terrain</span>
                </li>
              </ul>

              <div className="nk-spotlight-action-row">
                <div className="nk-spotlight-pricing">
                  <div className="nk-spotlight-price">$499.00</div>
                  <span className="nk-spotlight-orig">$580.00</span>
                  <span className="nk-save-badge">Save $81</span>
                </div>
                <button
                  onClick={() => {
                    handleAddToCart("spotlight-jacket");
                    setIsCartOpen(true);
                  }}
                  className="nk-btn-rust"
                >
                  ADD TO EXPEDITION PACK <ShoppingBag size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED QUALITY / PERFORMANCE CUES */}
      <section className="nk-trust-section">
        <div className="nk-wrap">
          <div className="nk-trust-grid">
            <div className="nk-trust-card">
              <div className="nk-trust-icon-box">
                <Truck size={26} />
              </div>
              <div className="nk-trust-info">
                <h3>FREE EXPEDITION SHIPPING</h3>
                <p>Carbon-neutral express delivery on all orders over $100.</p>
              </div>
            </div>

            <div className="nk-trust-card">
              <div className="nk-trust-icon-box">
                <RotateCcw size={26} />
              </div>
              <div className="nk-trust-info">
                <h3>90-DAY TRAIL-TESTED RETURNS</h3>
                <p>Test on real trails. If you aren't completely satisfied, return for full credit.</p>
              </div>
            </div>

            <div className="nk-trust-card">
              <div className="nk-trust-icon-box">
                <ShieldCheck size={26} />
              </div>
              <div className="nk-trust-info">
                <h3>LIFETIME IRONCLAD WARRANTY</h3>
                <p>We stand behind our seam welding and materials against manufacturing defects for life.</p>
              </div>
            </div>

            <div className="nk-trust-card">
              <div className="nk-trust-icon-box">
                <Star size={26} />
              </div>
              <div className="nk-trust-info">
                <h3>4.9★ GUIDE-VERIFIED</h3>
                <p>Trusted daily by professional IFMGA guides in the Alps and Rockies.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BEST SELLERS / PRODUCT CATALOG */}
      <section className="nk-section nk-catalog-section" id="catalog">
        <div className="nk-wrap">
          <div className="nk-section-head text-center">
            <span className="nk-eyebrow">EXPEDITION-PROVEN ESSENTIALS</span>
            <h2 className="nk-section-title">BEST SELLERS</h2>
            <p className="nk-sub">Our most trusted garments chosen by climbers, backcountry skiers, and thru-hikers worldwide.</p>
          </div>

          {/* Controls: Filter & Sort */}
          <div className="nk-catalog-controls">
            <div className="nk-filter-tabs">
              {["All", "Hardshells", "Mid Layers", "Base Layers", "Pants & Tights", "Accessories"].map((cat) => (
                <button
                  key={cat}
                  className={`nk-filter-tab ${selectedCategory === cat ? "active" : ""}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="nk-sort-box">
              <SlidersHorizontal size={15} className="text-muted" />
              <span className="nk-sort-label">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="nk-sort-select"
                aria-label="Sort products"
              >
                <option value="featured">Featured Expeditions</option>
                <option value="rating">Highest Rated (5.0★)</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          <div className="nk-products-grid">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                className="nk-product-card"
                onClick={() => setSelectedProduct(prod)}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${prod.title}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter") setSelectedProduct(prod);
                }}
              >
                <div className="nk-prod-img-box">
                  <img src={prod.img} alt={prod.title} loading="lazy" />
                  {prod.badge && <span className="nk-prod-badge">{prod.badge}</span>}
                  <button
                    className={`nk-wish-btn ${wishlist[prod.id] ? "active" : ""}`}
                    onClick={(e) => handleToggleWishlist(prod.id, e)}
                    aria-label={wishlist[prod.id] ? "Remove from wishlist" : "Add to wishlist"}
                  >
                    <Heart
                      size={16}
                      fill={wishlist[prod.id] ? "var(--nk-rust, #C85A32)" : "none"}
                      color={wishlist[prod.id] ? "var(--nk-rust, #C85A32)" : "var(--nk-text-light, #94A3B8)"}
                    />
                  </button>
                  <span className="nk-prod-weight">{prod.weight}</span>
                </div>

                <div className="nk-prod-body">
                  <div className="nk-prod-meta">
                    <span className="nk-prod-cat">{prod.category}</span>
                    <div className="nk-prod-rating">
                      <Star size={13} fill="var(--nk-rust, #C85A32)" color="var(--nk-rust, #C85A32)" />
                      <span>{prod.rating.toFixed(1)}</span>
                      <small>({prod.reviews})</small>
                    </div>
                  </div>

                  <h3 className="nk-prod-title">{prod.title}</h3>
                  <p className="nk-prod-desc">{prod.subtitle}</p>

                  <div className="nk-prod-tech-tag">
                    <Zap size={12} className="text-rust" />
                    <span>{prod.techSpec}</span>
                  </div>

                  <div className="nk-prod-foot">
                    <div className="nk-price-stack">
                      <strong className="nk-prod-price">${prod.price.toFixed(2)}</strong>
                      {prod.origPrice > prod.price && (
                        <span className="nk-orig-price">${prod.origPrice.toFixed(2)}</span>
                      )}
                    </div>

                    <button
                      className="nk-btn-quick-add"
                      onClick={(e) => handleAddToCart(prod.id, e)}
                      aria-label={`Add ${prod.title} to bag`}
                    >
                      <Plus size={14} /> Quick Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="nk-empty-catalog">
              <HelpCircle size={40} className="text-muted" />
              <h3>No alpine garments match your filter</h3>
              <p>Try resetting filters or adjusting search parameters.</p>
              <button
                className="nk-btn-rust mt-2"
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

      {/* PROMOTIONAL BANNER: SPRING SALE */}
      <section className="nk-promo-section">
        <div className="nk-wrap">
          <div className="nk-promo-card">
            <div className="nk-promo-content">
              <span className="nk-promo-eyebrow">SPRING EXPEDITION EVENT</span>
              <h2>SAVE 25% ON SELECT ALPINE STYLES</h2>
              <p>Use discount code <strong>SPRIN025</strong> at checkout for 25% off all technical shells, midlayers, and mountaineering pants.</p>
              <button
                onClick={() => {
                  setAppliedDiscount(0.25);
                  setCouponStatus("SPRIN025 applied: 25% discount unlocked!");
                  showToast("Applied 25% SPRIN025 coupon!");
                  setIsCartOpen(true);
                }}
                className="nk-btn-white-pill"
              >
                SHOP SALE NOW
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNICAL FABRIC SPECIFICATIONS MATRIX */}
      <section className="nk-section nk-tech-section" id="technology">
        <div className="nk-wrap">
          <div className="nk-section-head text-center">
            <span className="nk-eyebrow">MATERIAL SCIENCE & ENGINEERING</span>
            <h2 className="nk-section-title">TECHNICAL FABRIC SYSTEMS</h2>
            <p className="nk-sub">We partner with premier textile innovators to build durable, breathable, and weather-resistant gear that withstands the elements.</p>
          </div>

          <div className="nk-tech-tabs">
            {technicalFabrics.map((f) => {
              const Icon = f.icon;
              return (
                <button
                  key={f.id}
                  className={`nk-tech-tab ${activeFabric.id === f.id ? "active" : ""}`}
                  onClick={() => setActiveFabric(f)}
                >
                  <Icon size={16} />
                  <span>{f.name}</span>
                </button>
              );
            })}
          </div>

          <div className="nk-tech-detail-card">
            <div className="nk-tech-detail-main">
              <span className="nk-tech-spec-label">{activeFabric.spec}</span>
              <h3>{activeFabric.name}</h3>
              <p>{activeFabric.desc}</p>
            </div>

            <div className="nk-tech-metrics">
              <div className="nk-metric-box">
                <span className="nk-metric-title">Waterproof Rating</span>
                <strong>{activeFabric.waterproof}</strong>
              </div>
              <div className="nk-metric-box">
                <span className="nk-metric-title">Breathability</span>
                <strong>{activeFabric.breathability}</strong>
              </div>
              <div className="nk-metric-box">
                <span className="nk-metric-title">Durability Face</span>
                <strong>{activeFabric.durability}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE EXPEDITION JOURNAL */}
      <section className="nk-section nk-journal-section" id="journal">
        <div className="nk-wrap">
          <div className="nk-section-head text-center">
            <span className="nk-eyebrow">STORIES FROM THE TRAIL</span>
            <h2 className="nk-section-title">THE JOURNAL</h2>
            <p className="nk-sub">Expert alpine knowledge, field-tested layering protocols, and our ongoing planetary responsibility.</p>
          </div>

          <div className="nk-journal-grid">
            {/* Article 1 */}
            <div className="nk-journal-card">
              <div className="nk-journal-img-wrap">
                <img
                  src={journalLayeringImg}
                  alt="Mountaineer demonstrating cold weather layering in snowy alpine basecamp"
                  loading="lazy"
                />
                <span className="nk-journal-tag">Field Guide</span>
              </div>
              <div className="nk-journal-body">
                <h3>Guide to Layering for Sub-Zero Alpine Weather</h3>
                <p>
                  Mastering the three-tier system: next-to-skin moisture transport, lofted thermal insulation, and storm-proof vapor breathability.
                </p>
                <button
                  className="nk-journal-link"
                  onClick={() => setActiveJournalModal("layering")}
                >
                  Read Expedition Guide <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Article 2 */}
            <div className="nk-journal-card">
              <div className="nk-journal-img-wrap">
                <img
                  src={journalSustainabilityImg}
                  alt="Lush pristine mountain forest and sustainable recycled outdoor technical fabrics"
                  loading="lazy"
                />
                <span className="nk-journal-tag">Sustainability</span>
              </div>
              <div className="nk-journal-body">
                <h3>Our Commitment to 100% Recycled & Fluorocarbon-Free DWR</h3>
                <p>
                  Why we eliminated harmful forever chemicals (PFCs/PFAS) while maintaining maximum waterproof resistance in demanding mountain terrain.
                </p>
                <button
                  className="nk-journal-link"
                  onClick={() => setActiveJournalModal("sustainability")}
                >
                  Read Planetary Report <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FIELD REPORTS / GUIDE TESTIMONIALS */}
      <section className="nk-section nk-reviews-section" id="reviews">
        <div className="nk-wrap">
          <div className="nk-section-head text-center">
            <span className="nk-eyebrow">TESTED IN THE WILD</span>
            <h2 className="nk-section-title">GUIDE FIELD REPORTS</h2>
            <div className="nk-rating-summary">
              <div className="nk-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="var(--nk-rust, #C85A32)" color="var(--nk-rust, #C85A32)" />
                ))}
              </div>
              <strong>4.9 / 5.0 Star Rating</strong>
              <span>from 1,840+ alpine ascents</span>
            </div>
          </div>

          <div className="nk-reports-grid">
            {fieldReports.map((report) => (
              <div key={report.id} className="nk-report-card">
                <div className="nk-report-stars">
                  {[...Array(report.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="var(--nk-rust, #C85A32)" color="var(--nk-rust, #C85A32)" />
                  ))}
                </div>
                <p className="nk-report-quote">"{report.quote}"</p>
                <div className="nk-report-footer">
                  <div className="nk-report-avatar">{report.name.charAt(0)}</div>
                  <div>
                    <strong>{report.name}</strong>
                    <small>{report.role}</small>
                    <span className="nk-report-loc">{report.expedition}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="nk-footer">
        <div className="nk-wrap nk-footer-grid">
          {/* Col 1 */}
          <div className="nk-footer-brand-col">
            <div className="nk-brand-logo-group">
              <NorthKindLogo size={26} />
              <div className="nk-brand-text">
                <span className="nk-brand-title">NorthKind</span>
                <span className="nk-brand-sub">Alpine Systems</span>
              </div>
            </div>
            <p className="nk-footer-desc">
              Dedicated to designing uncompromising mountain equipment and outerwear for explorers who venture beyond the marked trail.
            </p>
            <div className="nk-footer-cert">
              <ShieldCheck size={16} className="text-rust" />
              <span>Certified B-Corp & 1% for the Planet Member</span>
            </div>
          </div>

          {/* Col 2 */}
          <div className="nk-footer-col">
            <h4>CUSTOMER CARE</h4>
            <a href="#shipping" onClick={(e) => { e.preventDefault(); showToast("Free Shipping on all orders over $100"); }}>Shipping & Tracking</a>
            <a href="#returns" onClick={(e) => { e.preventDefault(); showToast("90-Day Trail Tested Returns Policy"); }}>90-Day Returns</a>
            <a href="#warranty" onClick={(e) => { e.preventDefault(); showToast("Lifetime Ironclad Warranty details"); }}>Warranty & Repairs</a>
            <a href="#sizing" onClick={(e) => { e.preventDefault(); showToast("Alpine Fit Sizing Chart"); }}>Size & Fit Guide</a>
          </div>

          {/* Col 3 */}
          <div className="nk-footer-col">
            <h4>ABOUT NORTHKIND</h4>
            <a href="#story" onClick={(e) => { e.preventDefault(); showToast("Our Story: Founded in the Cascades in 2018"); }}>Our Heritage</a>
            <a href="#technology" onClick={(e) => { e.preventDefault(); showToast("GORE-TEX & Polartec Partner Technologies"); }}>Material Science</a>
            <a href="#sustainability" onClick={(e) => { e.preventDefault(); showToast("100% Recycled & PFC-Free DWR Initiatives"); }}>Sustainability</a>
            <a href="#guides" onClick={(e) => { e.preventDefault(); showToast("NorthKind Guide Pro Program"); }}>Guide Pro Program</a>
          </div>

          {/* Col 4 */}
          <div className="nk-footer-col">
            <h4>EXPEDITION DISPATCH</h4>
            <p className="nk-news-sub">Sign up for alpine trip reports, gear releases, and 15% off your first order.</p>
            <form
              className="nk-news-form"
              onSubmit={(e) => {
                e.preventDefault();
                showToast("Subscribed! Use code NORTH15 for 15% off.");
                setNewsletterEmail("");
              }}
            >
              <input
                type="email"
                required
                placeholder="Enter email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                aria-label="Email address for expedition dispatch"
              />
              <button type="submit">Join</button>
            </form>
          </div>
        </div>

        {/* Subfooter */}
        <div className="nk-subfooter">
          <div className="nk-wrap nk-subfooter-inner">
            <p>© {new Date().getFullYear()} NorthKind Apparel & Equipment Co. All Rights Reserved.</p>
            <div className="nk-subfooter-links">
              <a href="#privacy" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
              <span>•</span>
              <a href="#terms" onClick={(e) => e.preventDefault()}>Terms of Service</a>
              <span>•</span>
              <a href="#patents" onClick={(e) => e.preventDefault()}>Patents & Trademarks</a>
            </div>
          </div>
        </div>
      </footer>

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <nav className="nk-bottom-nav" aria-label="Mobile Bottom Navigation">
        <button
          className="nk-bottom-nav-item"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Expedition Home"
        >
          <Compass size={20} />
          <span>Explore</span>
        </button>

        <button
          className="nk-bottom-nav-item"
          onClick={() => {
            const el = document.getElementById("categories");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          aria-label="Categories"
        >
          <Mountain size={20} />
          <span>Categories</span>
        </button>

        <button
          className="nk-bottom-nav-item"
          onClick={() => {
            const el = document.getElementById("catalog");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          aria-label="All Gear"
        >
          <Layers size={20} />
          <span>Gear</span>
        </button>

        <button
          className="nk-bottom-nav-item"
          onClick={() => setIsWishlistOpen(true)}
          aria-label="Saved Gear"
        >
          <div className="nk-badge-wrap">
            <Heart size={20} />
            {totalWishlistCount > 0 && <span className="nk-badge">{totalWishlistCount}</span>}
          </div>
          <span>Saved</span>
        </button>

        <button
          className="nk-bottom-nav-item nk-bottom-pack"
          onClick={() => setIsCartOpen(true)}
          aria-label="Expedition Pack"
        >
          <div className="nk-badge-wrap">
            <ShoppingBag size={20} />
            {totalCartCount > 0 && <span className="nk-badge">{totalCartCount}</span>}
          </div>
          <span>Pack</span>
        </button>
      </nav>

      {/* Slide-out Cart Drawer */}
      <div
        className={`nk-drawer-overlay ${isCartOpen ? "open" : ""}`}
        onClick={() => setIsCartOpen(false)}
      />
      <div className={`nk-cart-drawer ${isCartOpen ? "open" : ""}`} role="dialog" aria-label="Shopping Cart">
        <div className="nk-cart-head">
          <div className="nk-cart-head-title">
            <ShoppingBag size={20} className="text-rust" />
            <h3>EXPEDITION PACK ({totalCartCount})</h3>
          </div>
          <button onClick={() => setIsCartOpen(false)} aria-label="Close cart drawer">
            <X size={20} />
          </button>
        </div>

        {/* Free Shipping Meter */}
        <div className="nk-shipping-meter-box">
          <div className="nk-meter-text">
            {rawCartSubtotal >= 100 ? (
              <span className="text-green">
                <CheckCircle2 size={14} /> You unlocked <strong>FREE Express Shipping!</strong>
              </span>
            ) : (
              <span>
                Add <strong>${(100 - rawCartSubtotal).toFixed(2)}</strong> more for <strong>Free Shipping</strong>
              </span>
            )}
          </div>
          <div className="nk-meter-track">
            <div
              className="nk-meter-fill"
              style={{ width: `${Math.min(100, (rawCartSubtotal / 100) * 100)}%` }}
            />
          </div>
        </div>

        <div className="nk-cart-body">
          {totalCartCount > 0 ? (
            <div className="nk-cart-list">
              {Object.entries(cart).map(([id, qty]) => {
                const prod = catalogProducts.find((p) => p.id === id);
                if (!prod) return null;

                return (
                  <div key={id} className="nk-cart-item">
                    <img src={prod.img} alt={prod.title} />
                    <div className="nk-cart-item-info">
                      <div className="nk-cart-title-row">
                        <h4>{prod.title}</h4>
                        <button
                          className="nk-trash-link"
                          onClick={() => handleRemoveFromCart(id)}
                          aria-label={`Remove ${prod.title} from pack`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <span className="nk-cart-item-tech">{prod.techSpec}</span>
                      <strong className="nk-cart-item-price">${(prod.price * qty).toFixed(2)}</strong>
                      <div className="nk-cart-qty-row">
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
            <div className="nk-empty-cart">
              <ShoppingBag size={48} className="text-muted" />
              <h4>Your expedition pack is empty</h4>
              <p>Gear up with technical hardshells, merino base layers, and alpine pants.</p>
              <button
                className="nk-btn-rust mt-2"
                onClick={() => {
                  setIsCartOpen(false);
                  const el = document.getElementById("catalog");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Browse Best Sellers
              </button>
            </div>
          )}
        </div>

        {totalCartCount > 0 && (
          <div className="nk-cart-foot">
            <form className="nk-coupon-form" onSubmit={handleApplyCoupon}>
              <input
                type="text"
                placeholder="Promo code (SPRIN025)"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                aria-label="Discount coupon code"
              />
              <button type="submit">Apply</button>
            </form>
            {couponStatus && <span className="nk-coupon-status">{couponStatus}</span>}

            <div className="nk-cart-summary-box">
              <div className="nk-cart-total-row">
                <span>Subtotal:</span>
                <span>${rawCartSubtotal.toFixed(2)}</span>
              </div>
              {appliedDiscount > 0 && (
                <div className="nk-cart-total-row highlight">
                  <span>Discount:</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="nk-cart-total-row">
                <span>Shipping:</span>
                <span>{rawCartSubtotal >= 100 ? "FREE" : "$9.95"}</span>
              </div>
              <div className="nk-cart-final-total">
                <span>Total:</span>
                <strong>
                  ${(cartSubtotal + (rawCartSubtotal >= 100 ? 0 : 9.95)).toFixed(2)}
                </strong>
              </div>
            </div>

            <button
              onClick={() => {
                setIsCartOpen(false);
                showToast("Proceeding to Secure Alpine Checkout...");
              }}
              className="nk-btn-rust nk-btn-checkout"
            >
              CHECKOUT • ${(cartSubtotal + (rawCartSubtotal >= 100 ? 0 : 9.95)).toFixed(2)}
            </button>
            <small className="nk-checkout-guarantee">
              🔒 256-Bit Encrypted • 90-Day Trail Tested Guarantee
            </small>
          </div>
        )}
      </div>

      {/* Slide-out Wishlist Drawer */}
      <div
        className={`nk-drawer-overlay ${isWishlistOpen ? "open" : ""}`}
        onClick={() => setIsWishlistOpen(false)}
      />
      <div className={`nk-cart-drawer ${isWishlistOpen ? "open" : ""}`} role="dialog" aria-label="Wishlist">
        <div className="nk-cart-head">
          <div className="nk-cart-head-title">
            <Heart size={20} className="text-rust" />
            <h3>SAVED GEAR ({totalWishlistCount})</h3>
          </div>
          <button onClick={() => setIsWishlistOpen(false)} aria-label="Close wishlist">
            <X size={20} />
          </button>
        </div>

        <div className="nk-cart-body">
          {totalWishlistCount > 0 ? (
            <div className="nk-cart-list">
              {Object.entries(wishlist)
                .filter(([_, a]) => a)
                .map(([id]) => {
                  const prod = catalogProducts.find((p) => p.id === id);
                  if (!prod) return null;
                  return (
                    <div key={id} className="nk-cart-item">
                      <img src={prod.img} alt={prod.title} />
                      <div className="nk-cart-item-info">
                        <h4>{prod.title}</h4>
                        <strong className="nk-cart-item-price">${prod.price.toFixed(2)}</strong>
                        <div className="nk-wish-actions">
                          <button
                            className="nk-btn-rust-sm"
                            onClick={() => {
                              handleAddToCart(id);
                              handleToggleWishlist(id);
                            }}
                          >
                            Move to Pack
                          </button>
                          <button
                            className="nk-trash-link"
                            onClick={() => handleToggleWishlist(id)}
                            aria-label={`Remove ${prod.title} from wishlist`}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          ) : (
            <div className="nk-empty-cart">
              <Heart size={48} className="text-muted" />
              <h4>No gear saved yet</h4>
              <p>Click the heart icon on any product to save it for your next expedition.</p>
            </div>
          )}
        </div>
      </div>

      {/* Quick View Product Modal */}
      {selectedProduct && (
        <div className="nk-modal-backdrop" onClick={() => setSelectedProduct(null)}>
          <div
            className="nk-modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProduct.title}
          >
            <button
              className="nk-modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product preview"
            >
              <X size={22} />
            </button>

            <div className="nk-modal-grid">
              <div className="nk-modal-img">
                <img src={selectedProduct.img} alt={selectedProduct.title} />
                {selectedProduct.badge && (
                  <span className="nk-prod-badge">{selectedProduct.badge}</span>
                )}
              </div>
              <div className="nk-modal-info">
                <div className="nk-modal-meta">
                  <span className="nk-pill">{selectedProduct.category}</span>
                  <span className="nk-modal-weight">{selectedProduct.weight}</span>
                </div>
                <h2>{selectedProduct.title}</h2>

                <div className="nk-modal-rating-row">
                  <div className="nk-stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill="var(--nk-rust, #C85A32)" color="var(--nk-rust, #C85A32)" />
                    ))}
                  </div>
                  <strong>{selectedProduct.rating.toFixed(1)}</strong>
                  <span>({selectedProduct.reviews} guide reviews)</span>
                </div>

                <div className="nk-modal-price-row">
                  <strong>${selectedProduct.price.toFixed(2)}</strong>
                  {selectedProduct.origPrice > selectedProduct.price && (
                    <span className="nk-orig-price">${selectedProduct.origPrice.toFixed(2)}</span>
                  )}
                  <span className="nk-instock-pill">In Stock & Field Ready</span>
                </div>

                <p className="nk-modal-desc">{selectedProduct.subtitle}</p>

                <div className="nk-modal-tech-box">
                  <strong>Technical Architecture:</strong>
                  <div className="nk-tech-pills">
                    <span className="nk-spec-pill">{selectedProduct.techSpec}</span>
                    {selectedProduct.waterproofRating && (
                      <span className="nk-spec-pill">{selectedProduct.waterproofRating} Waterproof</span>
                    )}
                  </div>
                </div>

                <div className="nk-color-row mt-2">
                  <small>Available Colorways: {selectedProduct.colorOptions.join(" • ")}</small>
                </div>

                <div className="nk-features-list">
                  <div>
                    <Check size={15} className="text-rust" /> 100% Windproof & Weather-Resistant Construction
                  </div>
                  <div>
                    <Check size={15} className="text-rust" /> Fluorocarbon-Free Eco DWR Finish
                  </div>
                  <div>
                    <Check size={15} className="text-rust" /> Backed by NorthKind Lifetime Ironclad Warranty
                  </div>
                </div>

                <div className="nk-modal-actions">
                  <button
                    className="nk-btn-rust nk-btn-modal-add"
                    onClick={() => {
                      handleAddToCart(selectedProduct.id);
                      setSelectedProduct(null);
                    }}
                  >
                    ADD TO PACK • ${selectedProduct.price.toFixed(2)}
                  </button>
                  <button
                    className={`nk-modal-wish-btn ${wishlist[selectedProduct.id] ? "active" : ""}`}
                    onClick={(e) => handleToggleWishlist(selectedProduct.id, e)}
                    aria-label="Save to wishlist"
                  >
                    <Heart
                      size={18}
                      fill={wishlist[selectedProduct.id] ? "var(--nk-rust, #C85A32)" : "none"}
                      color={wishlist[selectedProduct.id] ? "var(--nk-rust, #C85A32)" : "currentColor"}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Journal Article Modal */}
      {activeJournalModal && (
        <div className="nk-modal-backdrop" onClick={() => setActiveJournalModal(null)}>
          <div
            className="nk-journal-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              className="nk-modal-close"
              onClick={() => setActiveJournalModal(null)}
              aria-label="Close article"
            >
              <X size={22} />
            </button>

            {activeJournalModal === "layering" ? (
              <div>
                <img src={journalLayeringImg} alt="Cold weather alpine layering" className="nk-journal-modal-hero" />
                <div className="nk-journal-modal-body">
                  <span className="nk-badge-pill">ALPINE FIELD GUIDE</span>
                  <h2>Mastering the Three-Tier Alpine Layering System</h2>
                  <p className="nk-journal-lead">
                    In sub-zero alpine ascents, moisture management is life management. Sweating into cotton or non-breathable fabrics leads to rapid hypothermia during ridgeline bivy stops.
                  </p>
                  <h4>1. Next-to-Skin Base Layer (Moisture Transport)</h4>
                  <p>Our 200g New Zealand Merino wool pulls liquid sweat away from pores via capillary action, keeping your skin dry and warm even under high-cadence exertion.</p>
                  <h4>2. Lofted Midlayer (Trapped Thermal Air)</h4>
                  <p>Polartec® High-Loft fleece traps warm body air inside open micro-geometric grids while letting excess humidity dump freely.</p>
                  <h4>3. Weatherproof Outer Shell (Vapor Permeability)</h4>
                  <p>A GORE-TEX® Pro 3L hardshell blocks 100% of high-altitude gale-force winds while venting steam through pit zips.</p>
                  <button
                    className="nk-btn-rust mt-3"
                    onClick={() => {
                      setActiveJournalModal(null);
                      const el = document.getElementById("catalog");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Shop Layering Systems
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <img src={journalSustainabilityImg} alt="Pristine mountain nature and sustainable fabrics" className="nk-journal-modal-hero" />
                <div className="nk-journal-modal-body">
                  <span className="nk-badge-pill">SUSTAINABILITY COMMITMENT</span>
                  <h2>Zero Compromises: 100% Recycled & Fluorocarbon-Free</h2>
                  <p className="nk-journal-lead">
                    Historically, high-performance outdoor outerwear relied on per- and polyfluoroalkyl substances (PFAS) that persist in mountain ecosystems for centuries.
                  </p>
                  <p>NorthKind has fully transitioned to 100% bio-based, plant-derived and fluorocarbon-free Durable Water Repellent (DWR) across our entire hardshell and softshell line.</p>
                  <p>Our nylon and polyester shells are crafted from 100% post-consumer discarded fishing nets and recycled bottles, diverting over 40 tons of ocean plastic each season.</p>
                  <button
                    className="nk-btn-rust mt-3"
                    onClick={() => setActiveJournalModal(null)}
                  >
                    Close Report
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

export default NorthKindOutdoor;

const pageStyles = `
/* ==========================================================================
   NORTHKIND OUTDOOR - TECHNICAL MOUNTAINEERING & OUTERWEAR DESIGN SYSTEM
   Graphite Navy, Alpine Rust Orange, Technical Slate & Crisp Alpine White
   ========================================================================== */

.nk-site,
.nk-site *,
.nk-site *::before,
.nk-site *::after {
  box-sizing: border-box;
}

.nk-site {
  --nk-navy-dark: #111722;
  --nk-navy-card: #1A222C;
  --nk-navy-deep: #0C1017;
  --nk-rust: #C85A32;
  --nk-rust-hover: #B34D28;
  --nk-rust-light: #FDF1ED;
  --nk-green: #15803D;
  --nk-btn-contrast: #FFFFFF;
  --nk-slate-bg: #F8FAFC;
  --nk-card-bg: #FFFFFF;
  --nk-surface-subtle: #F1F5F9;
  --nk-border: #E2E8F0;
  --nk-border-light: #F1F5F9;
  --nk-text-main: #0F172A;
  --nk-text-muted: #64748B;
  --nk-text-light: #94A3B8;
  --nk-shadow-sm: 0 2px 8px rgba(17, 23, 34, 0.05);
  --nk-shadow-md: 0 8px 24px rgba(17, 23, 34, 0.08);
  --nk-shadow-lg: 0 16px 36px rgba(17, 23, 34, 0.14);
  --nk-radius-pill: 9999px;
  --nk-radius-lg: 14px;
  --nk-radius-md: 8px;
  --nk-radius-sm: 4px;
  --nk-font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background-color: var(--nk-slate-bg);
  color: var(--nk-text-main);
  color-scheme: light;
  font-family: var(--nk-font-sans);
  min-height: 100vh;
  width: 100%;
  overflow-x: clip;
  position: relative;
  outline: none;
  font-size: 15px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

.nk-wrap {
  width: min(1200px, calc(100% - 40px));
  max-width: 100%;
  margin: 0 auto;
}

/* Helpers */
.nk-site .text-rust { color: var(--nk-rust) !important; }
.nk-site .text-green { color: var(--nk-green, #15803D) !important; }
.nk-site .text-muted { color: var(--nk-text-muted) !important; }
.nk-site .mt-2 { margin-top: 8px !important; }
.nk-site .mt-3 { margin-top: 14px !important; }

/* ==========================================================================
   TOAST NOTIFICATION
   ========================================================================== */
.nk-toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  background: var(--nk-navy-dark);
  color: #FFFFFF;
  border: 1px solid rgba(200, 90, 50, 0.4);
  box-shadow: var(--nk-shadow-lg);
  padding: 12px 24px;
  border-radius: var(--nk-radius-pill);
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13.5px;
  font-weight: 600;
  z-index: 2500;
  animation: nkSlideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes nkSlideUp {
  from { transform: translateY(24px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* ==========================================================================
   TOP ANNOUNCEMENT BAR
   ========================================================================== */
.nk-topbar {
  background: var(--nk-navy-deep);
  color: #94A3B8;
  font-size: 12px;
  font-weight: 600;
  padding: 8px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.nk-topbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.nk-topbar-left,
.nk-topbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.nk-topbar-left strong {
  color: #FFFFFF;
}

.nk-badge-pill {
  background: var(--nk-rust);
  color: #FFFFFF;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.8px;
  padding: 2px 8px;
  border-radius: var(--nk-radius-pill);
  text-transform: uppercase;
}

.nk-dot-sep {
  opacity: 0.4;
}

/* ==========================================================================
   HEADER NAVBAR
   ========================================================================== */
.nk-header {
  background: var(--nk-navy-dark);
  color: #FFFFFF;
  position: sticky;
  top: 0;
  z-index: 1000;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.nk-header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
  gap: 24px;
}

.nk-brand {
  text-decoration: none;
  flex-shrink: 0;
}

.nk-brand-logo-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.nk-brand-text {
  display: flex;
  flex-direction: column;
}

.nk-brand-title {
  font-size: 22px;
  font-weight: 900;
  color: #FFFFFF;
  letter-spacing: -0.6px;
  line-height: 1.1;
  text-transform: uppercase;
}

.nk-brand-sub {
  font-size: 9.5px;
  font-weight: 700;
  color: var(--nk-rust);
  letter-spacing: 1.6px;
  text-transform: uppercase;
}

.nk-nav-links {
  display: flex;
  align-items: center;
  gap: 24px;
}

.nk-nav-link {
  color: #CBD5E1;
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: 0.3px;
  transition: color 0.2s ease;
  white-space: nowrap;
}

.nk-nav-link:hover {
  color: #FFFFFF;
}

.nk-nav-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

/* Search bar */
.nk-search-container {
  position: relative;
}

.nk-search-bar {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: var(--nk-radius-pill);
  padding: 6px 14px;
  width: 220px;
  transition: all 0.25s ease;
}

.nk-search-bar.active,
.nk-search-bar:focus-within {
  width: 260px;
  background: rgba(255, 255, 255, 0.12);
  border-color: var(--nk-rust);
  box-shadow: 0 0 0 3px rgba(200, 90, 50, 0.2);
}

.nk-search-icon {
  color: #94A3B8;
  margin-right: 8px;
  flex-shrink: 0;
}

.nk-search-bar input {
  border: none;
  background: transparent;
  outline: none;
  font-size: 13px;
  width: 100%;
  color: #FFFFFF;
}

.nk-search-bar input::placeholder {
  color: #94A3B8;
}

.nk-search-clear {
  background: none;
  border: none;
  color: #94A3B8;
  cursor: pointer;
  padding: 0;
  display: grid;
  place-items: center;
}

.nk-search-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: 340px;
  background: var(--nk-navy-dark);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: var(--nk-radius-md);
  box-shadow: var(--nk-shadow-lg);
  padding: 14px;
  z-index: 1200;
  animation: nkSlideUp 0.2s ease;
}

.nk-search-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 12px;
  font-weight: 700;
  color: #94A3B8;
}

.nk-text-btn {
  background: none;
  border: none;
  color: var(--nk-rust);
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.nk-search-results-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 10px;
  max-height: 280px;
  overflow-y: auto;
}

.nk-search-result-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 8px;
  border-radius: var(--nk-radius-sm);
  cursor: pointer;
  transition: background 0.15s ease;
}

.nk-search-result-item:hover {
  background: rgba(255, 255, 255, 0.08);
}

.nk-search-result-item img {
  width: 44px;
  height: 44px;
  object-fit: cover;
  border-radius: 4px;
}

.nk-search-item-info {
  flex: 1;
}

.nk-search-item-info h4 {
  font-size: 12.5px;
  font-weight: 700;
  margin: 0 0 2px;
  color: #FFFFFF;
}

.nk-search-item-info span {
  font-size: 11px;
  color: #94A3B8;
}

.nk-search-add-btn {
  background: var(--nk-rust);
  color: #FFFFFF;
  border: none;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: var(--nk-radius-pill);
  cursor: pointer;
}

/* Icon Buttons */
.nk-icon-btn {
  background: none;
  border: none;
  color: #CBD5E1;
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  transition: all 0.2s ease;
}

.nk-icon-btn:hover {
  color: #FFFFFF;
  background: rgba(255, 255, 255, 0.08);
}

.nk-badge-wrap {
  position: relative;
  display: inline-flex;
}

.nk-badge {
  position: absolute;
  top: -6px;
  right: -8px;
  background: var(--nk-rust);
  color: #FFFFFF;
  font-size: 10px;
  font-weight: 900;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  display: grid;
  place-items: center;
}

.nk-cart-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--nk-rust);
  color: #FFFFFF;
  border: none;
  padding: 8px 16px;
  border-radius: var(--nk-radius-pill);
  cursor: pointer;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.5px;
  transition: all 0.2s ease;
}

.nk-cart-btn:hover {
  background: var(--nk-rust-hover);
  transform: translateY(-1px);
}

.nk-cart-badge {
  background: rgba(0, 0, 0, 0.25);
  font-size: 11px;
  font-weight: 900;
  padding: 1px 7px;
  border-radius: var(--nk-radius-pill);
}

.nk-mobile-toggle {
  display: none;
  background: none;
  border: none;
  color: #FFFFFF;
  cursor: pointer;
  padding: 6px;
}

/* Mobile Search Toggle (Hidden on Desktop) */
.nk-mobile-search-toggle {
  display: none;
  background: none;
  border: none;
  color: #CBD5E1;
  cursor: pointer;
  padding: 6px;
}

/* Fixed Mobile Bottom Navigation Bar (Hidden on Desktop) */
.nk-bottom-nav {
  display: none;
}

/* ==========================================================================
   MOBILE OFFCANVAS DRAWER
   ========================================================================== */
.nk-drawer-overlay {
  position: fixed;
  inset: 0;
  background: rgba(12, 16, 23, 0.6);
  backdrop-filter: blur(4px);
  z-index: 1100;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
}

.nk-drawer-overlay.open {
  opacity: 1;
  visibility: visible;
}

.nk-mobile-drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: min(340px, 86vw);
  height: 100vh;
  height: 100dvh;
  background: var(--nk-navy-dark);
  color: #FFFFFF;
  z-index: 1200;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  padding: 24px;
}

.nk-mobile-drawer.open {
  transform: translateX(0);
}

.nk-drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.nk-close-btn {
  background: none;
  border: none;
  color: #94A3B8;
  cursor: pointer;
  padding: 4px;
}

.nk-mobile-promo-banner {
  background: rgba(200, 90, 50, 0.12);
  border: 1px dashed var(--nk-rust);
  border-radius: var(--nk-radius-sm);
  padding: 12px;
  text-align: center;
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.nk-mobile-promo-banner strong {
  font-size: 13.5px;
  color: var(--nk-rust);
}

.nk-mobile-promo-banner small {
  font-size: 11px;
  color: #94A3B8;
}

.nk-drawer-links {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
  overflow-y: auto;
}

.nk-drawer-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  color: #CBD5E1;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  border-radius: var(--nk-radius-sm);
  transition: background 0.15s ease;
}

.nk-drawer-link:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #FFFFFF;
}

.nk-drawer-footer {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 18px;
}

.nk-trust-mini {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #94A3B8;
}

/* ==========================================================================
   HERO BANNER SECTION
   ========================================================================== */
.nk-hero-section {
  position: relative;
  min-height: 580px;
  display: flex;
  align-items: center;
  overflow: hidden;
  padding: 76px 0;
  color: #FFFFFF;
}

.nk-hero-bg {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.nk-hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 25%;
}

.nk-hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(17, 23, 34, 0.94) 0%,
    rgba(17, 23, 34, 0.78) 45%,
    rgba(17, 23, 34, 0.25) 100%
  );
}

.nk-hero-content {
  position: relative;
  z-index: 2;
  max-width: 640px;
}

.nk-hero-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(200, 90, 50, 0.18);
  border: 1px solid var(--nk-rust);
  color: #FDBA74;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.2px;
  padding: 6px 14px;
  border-radius: var(--nk-radius-pill);
  margin-bottom: 18px;
  text-transform: uppercase;
}

.nk-hero-title {
  font-size: clamp(36px, 5vw, 56px);
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: -1px;
  color: #FFFFFF;
  margin: 0 0 16px;
  text-transform: uppercase;
}

.nk-hero-sub {
  font-size: 16px;
  color: #E2E8F0;
  line-height: 1.65;
  margin: 0 0 32px;
}

.nk-hero-cta-group {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 36px;
}

.nk-btn-rust {
  background: var(--nk-rust);
  color: #FFFFFF;
  border: none;
  padding: 14px 30px;
  border-radius: var(--nk-radius-pill);
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.8px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  text-decoration: none;
  transition: all 0.25s ease;
  box-shadow: 0 6px 18px rgba(200, 90, 50, 0.4);
}

.nk-btn-rust:hover {
  background: var(--nk-rust-hover);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(200, 90, 50, 0.5);
}

.nk-btn-rust-sm {
  background: var(--nk-rust);
  color: #FFFFFF;
  border: none;
  padding: 8px 16px;
  border-radius: var(--nk-radius-pill);
  font-size: 11.5px;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.2s ease;
}

.nk-btn-rust-sm:hover {
  background: var(--nk-rust-hover);
}

.nk-btn-outline-white {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(4px);
  color: #FFFFFF;
  border: 1.5px solid rgba(255, 255, 255, 0.4);
  padding: 13px 26px;
  border-radius: var(--nk-radius-pill);
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.6px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  transition: all 0.2s ease;
}

.nk-btn-outline-white:hover {
  background: var(--nk-card-bg);
  color: var(--nk-navy-dark);
}

.nk-hero-specs-row {
  display: flex;
  align-items: center;
  gap: 28px;
  flex-wrap: wrap;
  padding-top: 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
}

.nk-hero-spec-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.nk-hero-spec-item strong {
  display: block;
  font-size: 14px;
  color: #FFFFFF;
  line-height: 1.2;
}

.nk-hero-spec-item span {
  font-size: 11.5px;
  color: #94A3B8;
}

/* ==========================================================================
   SECTIONS GENERAL
   ========================================================================== */
.nk-section {
  padding: 76px 0;
}

.nk-section-head {
  margin-bottom: 40px;
}

.nk-section-head.text-center {
  text-align: center;
}

.nk-eyebrow {
  display: block;
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 1.6px;
  color: var(--nk-rust);
  text-transform: uppercase;
  margin-bottom: 6px;
}

.nk-section-title {
  font-size: clamp(24px, 3.2vw, 34px);
  font-weight: 900;
  color: var(--nk-navy-dark);
  letter-spacing: -0.5px;
  margin: 0;
  text-transform: uppercase;
}

.nk-sub {
  font-size: 15px;
  color: var(--nk-text-muted);
  max-width: 640px;
  margin: 8px auto 0;
}

/* ==========================================================================
   PRODUCT CATEGORIES (3 CARDS)
   ========================================================================== */
.nk-categories-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.nk-cat-card {
  border-radius: var(--nk-radius-lg);
  overflow: hidden;
  box-shadow: var(--nk-shadow-sm);
  background: var(--nk-card-bg);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border: 1px solid var(--nk-border);
}

.nk-cat-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--nk-shadow-lg);
}

.nk-cat-img-box {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  background: #E2E8F0;
  overflow: hidden;
}

.nk-cat-img-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.nk-cat-card:hover .nk-cat-img-box img {
  transform: scale(1.08);
}

.nk-cat-badge {
  position: absolute;
  top: 14px;
  left: 14px;
  background: rgba(17, 23, 34, 0.85);
  backdrop-filter: blur(4px);
  color: #FFFFFF;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.5px;
  padding: 4px 10px;
  border-radius: var(--nk-radius-pill);
  z-index: 2;
}

.nk-cat-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 35%, rgba(17, 23, 34, 0.94) 100%);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
  padding: 24px;
  text-align: center;
  color: #FFFFFF;
}

.nk-cat-overlay h3 {
  font-size: 22px;
  font-weight: 900;
  margin: 0 0 6px;
  text-transform: uppercase;
  letter-spacing: -0.3px;
}

.nk-cat-overlay p {
  font-size: 12.5px;
  color: #CBD5E1;
  margin: 0 0 16px;
}

.nk-btn-white-box {
  background: var(--nk-card-bg);
  color: var(--nk-navy-dark);
  border: none;
  padding: 10px 22px;
  border-radius: var(--nk-radius-pill);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.5px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.nk-btn-white-box:hover {
  background: var(--nk-rust);
  color: #FFFFFF;
  transform: translateY(-2px);
}

/* ==========================================================================
   SEASONAL SPOTLIGHT (SUMMIT PRO JACKET)
   ========================================================================== */
.nk-spotlight-card {
  background: var(--nk-card-bg);
  border: 1px solid var(--nk-border);
  border-radius: var(--nk-radius-lg);
  padding: 40px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 44px;
  align-items: center;
  box-shadow: var(--nk-shadow-sm);
}

.nk-spotlight-img-wrap {
  position: relative;
  aspect-ratio: 1;
  background: #F1F5F9;
  border-radius: var(--nk-radius-md);
  overflow: hidden;
}

.nk-spotlight-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.nk-spotlight-photo-pill {
  position: absolute;
  top: 14px;
  left: 14px;
  background: var(--nk-navy-dark);
  color: #FFFFFF;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 1px;
  padding: 4px 12px;
  border-radius: var(--nk-radius-pill);
}

.nk-spotlight-eyebrow {
  display: block;
  font-size: 11px;
  font-weight: 900;
  letter-spacing: 1.5px;
  color: var(--nk-rust);
  margin-bottom: 6px;
  text-transform: uppercase;
}

.nk-spotlight-title {
  font-size: clamp(26px, 3.4vw, 36px);
  font-weight: 900;
  color: var(--nk-navy-dark);
  margin: 0 0 10px;
  letter-spacing: -0.5px;
}

.nk-spotlight-tagline {
  font-size: 14px;
  color: var(--nk-text-muted);
  line-height: 1.55;
  margin: 0 0 20px;
}

.nk-color-picker-row,
.nk-size-picker-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

.nk-picker-label {
  font-size: 12.5px;
  color: var(--nk-text-muted);
}

.nk-picker-label strong {
  color: var(--nk-navy-dark);
}

.nk-color-swatches {
  display: flex;
  gap: 8px;
}

.nk-swatch-btn {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid #FFFFFF;
  box-shadow: 0 0 0 1px var(--nk-border);
  cursor: pointer;
  transition: transform 0.15s ease;
}

.nk-swatch-btn.active {
  box-shadow: 0 0 0 2px var(--nk-rust);
  transform: scale(1.15);
}

.nk-size-swatches {
  display: flex;
  gap: 6px;
}

.nk-size-btn {
  background: var(--nk-surface-subtle);
  border: 1px solid var(--nk-border);
  color: var(--nk-text-main);
  width: 32px;
  height: 32px;
  border-radius: 4px;
  font-size: 11.5px;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.15s ease;
}

.nk-size-btn.active {
  background: var(--nk-navy-dark);
  color: #FFFFFF;
  border-color: var(--nk-navy-dark);
}

.nk-spotlight-specs {
  list-style: none;
  padding: 0;
  margin: 0 0 26px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 13px;
  color: var(--nk-text-muted);
}

.nk-spotlight-specs li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.nk-spotlight-specs strong {
  color: var(--nk-navy-dark);
}

.nk-spotlight-action-row {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
  padding-top: 18px;
  border-top: 1px solid var(--nk-border);
}

.nk-spotlight-pricing {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.nk-spotlight-price {
  font-size: 28px;
  font-weight: 900;
  color: var(--nk-navy-dark);
}

.nk-spotlight-orig {
  font-size: 16px;
  color: var(--nk-text-light);
  text-decoration: line-through;
}

.nk-save-badge {
  background: var(--nk-rust-light);
  color: var(--nk-rust);
  font-size: 11px;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: var(--nk-radius-pill);
}

/* ==========================================================================
   TRUSTED QUALITY CUES
   ========================================================================== */
.nk-trust-section {
  padding: 20px 0 60px;
}

.nk-trust-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.nk-trust-card {
  background: var(--nk-card-bg);
  border: 1px solid var(--nk-border);
  border-radius: var(--nk-radius-md);
  padding: 22px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  box-shadow: var(--nk-shadow-sm);
}

.nk-trust-icon-box {
  width: 48px;
  height: 48px;
  border-radius: var(--nk-radius-sm);
  background: var(--nk-rust-light);
  color: var(--nk-rust);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.nk-trust-info h3 {
  font-size: 13.5px;
  font-weight: 800;
  letter-spacing: 0.5px;
  color: var(--nk-navy-dark);
  margin: 0 0 4px;
}

.nk-trust-info p {
  font-size: 12px;
  color: var(--nk-text-muted);
  line-height: 1.5;
  margin: 0;
}

/* ==========================================================================
   CATALOG / BEST SELLERS
   ========================================================================== */
.nk-catalog-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 32px;
  flex-wrap: wrap;
}

.nk-filter-tabs {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;
  scrollbar-width: none;
}

.nk-filter-tabs::-webkit-scrollbar {
  display: none;
}

.nk-filter-tab {
  background: var(--nk-card-bg);
  border: 1.5px solid var(--nk-border);
  color: var(--nk-text-main);
  padding: 8px 18px;
  border-radius: var(--nk-radius-pill);
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s ease;
}

.nk-filter-tab:hover {
  border-color: var(--nk-rust);
  color: var(--nk-rust);
}

.nk-filter-tab.active {
  background: var(--nk-navy-dark);
  color: #FFFFFF;
  border-color: var(--nk-navy-dark);
}

.nk-sort-box {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--nk-card-bg);
  border: 1px solid var(--nk-border);
  border-radius: var(--nk-radius-pill);
  padding: 6px 14px;
}

.nk-sort-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--nk-text-muted);
}

.nk-sort-select {
  border: none;
  background: transparent;
  outline: none;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--nk-navy-dark);
  cursor: pointer;
}

/* Products Grid */
.nk-products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 26px;
}

.nk-product-card {
  background: var(--nk-card-bg);
  border: 1px solid var(--nk-border);
  border-radius: var(--nk-radius-md);
  padding: 16px;
  display: flex;
  flex-direction: column;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  cursor: pointer;
  box-shadow: var(--nk-shadow-sm);
  position: relative;
}

.nk-product-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--nk-shadow-lg);
  border-color: rgba(200, 90, 50, 0.3);
}

.nk-prod-img-box {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  background: #F1F5F9;
  border-radius: var(--nk-radius-sm);
  overflow: hidden;
  margin-bottom: 16px;
}

.nk-prod-img-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.nk-product-card:hover .nk-prod-img-box img {
  transform: scale(1.06);
}

.nk-prod-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: var(--nk-navy-dark);
  color: #FFFFFF;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.5px;
  padding: 3px 9px;
  border-radius: var(--nk-radius-pill);
  text-transform: uppercase;
}

.nk-prod-weight {
  position: absolute;
  bottom: 10px;
  left: 10px;
  background: rgba(17, 23, 34, 0.85);
  backdrop-filter: blur(4px);
  color: #CBD5E1;
  font-size: 10px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: var(--nk-radius-pill);
}

.nk-wish-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  background: var(--nk-card-bg);
  border: 1px solid var(--nk-border);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.nk-wish-btn:hover {
  transform: scale(1.1);
}

.nk-wish-btn.active {
  background: var(--nk-rust-light);
  border-color: var(--nk-rust);
}

.nk-prod-body {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.nk-prod-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.nk-prod-cat {
  font-size: 11px;
  font-weight: 700;
  color: var(--nk-rust);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.nk-prod-rating {
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--nk-navy-dark);
}

.nk-prod-rating small {
  color: var(--nk-text-muted);
}

.nk-prod-title {
  font-size: 16px;
  font-weight: 800;
  color: var(--nk-navy-dark);
  margin: 0 0 6px;
  line-height: 1.3;
}

.nk-prod-desc {
  font-size: 12px;
  color: var(--nk-text-muted);
  line-height: 1.45;
  margin: 0 0 12px;
  flex: 1;
}

.nk-prod-tech-tag {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 700;
  color: var(--nk-navy-dark);
  background: var(--nk-slate-bg);
  padding: 4px 10px;
  border-radius: var(--nk-radius-sm);
  margin-bottom: 14px;
}

.nk-prod-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--nk-border-light);
}

.nk-price-stack {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.nk-prod-price {
  font-size: 17px;
  font-weight: 900;
  color: var(--nk-navy-dark);
}

.nk-orig-price {
  font-size: 12.5px;
  color: var(--nk-text-light);
  text-decoration: line-through;
}

.nk-btn-quick-add {
  background: var(--nk-card-bg);
  color: var(--nk-rust);
  border: 1.5px solid var(--nk-rust);
  padding: 7px 14px;
  border-radius: var(--nk-radius-pill);
  font-size: 11.5px;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  transition: all 0.2s ease;
}

.nk-btn-quick-add:hover {
  background: var(--nk-rust);
  color: #FFFFFF;
}

.nk-empty-catalog {
  text-align: center;
  padding: 60px 20px;
  background: var(--nk-card-bg);
  border-radius: var(--nk-radius-md);
  border: 1px solid var(--nk-border);
}

/* ==========================================================================
   PROMOTIONAL BANNER
   ========================================================================== */
.nk-promo-section {
  padding: 20px 0 60px;
}

.nk-promo-card {
  background: linear-gradient(135deg, var(--nk-rust) 0%, #A8421D 100%);
  border-radius: var(--nk-radius-lg);
  padding: 48px 36px;
  text-align: center;
  color: #FFFFFF;
  box-shadow: var(--nk-shadow-md);
}

.nk-promo-eyebrow {
  display: block;
  font-size: 11.5px;
  font-weight: 900;
  letter-spacing: 1.5px;
  color: #FDBA74;
  margin-bottom: 8px;
}

.nk-promo-card h2 {
  font-size: clamp(24px, 3.6vw, 36px);
  font-weight: 900;
  margin: 0 0 10px;
  letter-spacing: -0.5px;
}

.nk-promo-card p {
  font-size: 15px;
  max-width: 620px;
  margin: 0 auto 24px;
  color: #FEECE9;
}

.nk-btn-white-pill {
  background: var(--nk-card-bg);
  color: var(--nk-rust);
  border: none;
  padding: 12px 32px;
  border-radius: var(--nk-radius-pill);
  font-size: 13px;
  font-weight: 900;
  letter-spacing: 0.8px;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
}

.nk-btn-white-pill:hover {
  background: var(--nk-navy-dark);
  color: #FFFFFF;
  transform: translateY(-2px);
}

/* ==========================================================================
   TECHNICAL FABRIC SYSTEMS
   ========================================================================== */
.nk-tech-section {
  background: var(--nk-card-bg);
  border-top: 1px solid var(--nk-border);
  border-bottom: 1px solid var(--nk-border);
}

.nk-tech-tabs {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}

.nk-tech-tab {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--nk-slate-bg);
  border: 1.5px solid var(--nk-border);
  border-radius: var(--nk-radius-pill);
  padding: 10px 22px;
  font-size: 13px;
  font-weight: 700;
  color: var(--nk-text-main);
  cursor: pointer;
  transition: all 0.2s ease;
}

.nk-tech-tab:hover {
  border-color: var(--nk-rust);
}

.nk-tech-tab.active {
  background: var(--nk-navy-dark);
  color: #FFFFFF;
  border-color: var(--nk-navy-dark);
}

.nk-tech-detail-card {
  background: var(--nk-slate-bg);
  border: 1px solid var(--nk-border);
  border-radius: var(--nk-radius-lg);
  padding: 36px;
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 36px;
  align-items: center;
}

.nk-tech-spec-label {
  display: inline-block;
  font-size: 11.5px;
  font-weight: 800;
  color: var(--nk-rust);
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.nk-tech-detail-main h3 {
  font-size: 24px;
  font-weight: 900;
  color: var(--nk-navy-dark);
  margin: 0 0 10px;
}

.nk-tech-detail-main p {
  font-size: 14px;
  color: var(--nk-text-muted);
  line-height: 1.6;
  margin: 0;
}

.nk-tech-metrics {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.nk-metric-box {
  background: var(--nk-card-bg);
  border: 1px solid var(--nk-border);
  border-radius: var(--nk-radius-sm);
  padding: 14px 18px;
}

.nk-metric-title {
  display: block;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--nk-text-muted);
  letter-spacing: 0.5px;
  margin-bottom: 2px;
}

.nk-metric-box strong {
  font-size: 14px;
  color: var(--nk-navy-dark);
}

/* ==========================================================================
   THE JOURNAL
   ========================================================================== */
.nk-journal-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px;
}

.nk-journal-card {
  background: var(--nk-card-bg);
  border: 1px solid var(--nk-border);
  border-radius: var(--nk-radius-md);
  overflow: hidden;
  box-shadow: var(--nk-shadow-sm);
  transition: transform 0.25s ease;
}

.nk-journal-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--nk-shadow-md);
}

.nk-journal-img-wrap {
  position: relative;
  aspect-ratio: 16 / 10;
  background: #E2E8F0;
  overflow: hidden;
}

.nk-journal-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.nk-journal-card:hover .nk-journal-img-wrap img {
  transform: scale(1.05);
}

.nk-journal-tag {
  position: absolute;
  top: 14px;
  left: 14px;
  background: var(--nk-navy-dark);
  color: #FFFFFF;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.5px;
  padding: 4px 10px;
  border-radius: var(--nk-radius-pill);
}

.nk-journal-body {
  padding: 24px;
}

.nk-journal-body h3 {
  font-size: 18px;
  font-weight: 800;
  color: var(--nk-navy-dark);
  margin: 0 0 10px;
  line-height: 1.35;
}

.nk-journal-body p {
  font-size: 13.5px;
  color: var(--nk-text-muted);
  line-height: 1.55;
  margin: 0 0 16px;
}

.nk-journal-link {
  background: none;
  border: none;
  color: var(--nk-rust);
  font-size: 12.5px;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0;
}

/* ==========================================================================
   FIELD REPORTS
   ========================================================================== */
.nk-rating-summary {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 12px;
  font-size: 13px;
  color: var(--nk-text-muted);
}

.nk-stars {
  display: flex;
  gap: 2px;
}

.nk-reports-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 28px;
}

.nk-report-card {
  background: var(--nk-card-bg);
  border: 1px solid var(--nk-border);
  border-radius: var(--nk-radius-md);
  padding: 28px;
  box-shadow: var(--nk-shadow-sm);
}

.nk-report-stars {
  display: flex;
  gap: 3px;
  margin-bottom: 14px;
}

.nk-report-quote {
  font-size: 14px;
  color: var(--nk-text-main);
  line-height: 1.6;
  font-style: italic;
  margin: 0 0 20px;
}

.nk-report-footer {
  display: flex;
  align-items: center;
  gap: 14px;
}

.nk-report-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--nk-navy-dark);
  color: #FFFFFF;
  font-weight: 900;
  display: grid;
  place-items: center;
  font-size: 16px;
}

.nk-report-footer strong {
  display: block;
  font-size: 14px;
  color: var(--nk-navy-dark);
}

.nk-report-footer small {
  display: block;
  font-size: 12px;
  color: var(--nk-text-muted);
}

.nk-report-loc {
  display: block;
  font-size: 11px;
  font-weight: 700;
  color: var(--nk-rust);
  margin-top: 2px;
}

/* ==========================================================================
   FOOTER
   ========================================================================== */
.nk-footer {
  background: var(--nk-navy-dark);
  color: #CBD5E1;
  padding-top: 60px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.nk-footer-grid {
  display: grid;
  grid-template-columns: 1.6fr 1.1fr 1.1fr 1.4fr;
  gap: 40px;
  padding-bottom: 48px;
}

.nk-footer-desc {
  font-size: 13px;
  line-height: 1.6;
  color: #94A3B8;
  margin: 14px 0 16px;
  max-width: 340px;
}

.nk-footer-cert {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 700;
  color: #FFFFFF;
}

.nk-footer-col h4 {
  font-size: 13.5px;
  font-weight: 800;
  color: #FFFFFF;
  letter-spacing: 0.5px;
  margin: 0 0 16px;
}

.nk-footer-col a {
  display: block;
  font-size: 13px;
  color: #94A3B8;
  text-decoration: none;
  margin-bottom: 10px;
  transition: color 0.2s ease;
}

.nk-footer-col a:hover {
  color: #FFFFFF;
}

.nk-news-sub {
  font-size: 12.5px;
  color: #94A3B8;
  line-height: 1.5;
  margin: 0 0 14px;
}

.nk-news-form {
  display: flex;
  gap: 8px;
}

.nk-news-form input {
  flex: 1;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  padding: 10px 14px;
  border-radius: var(--nk-radius-sm);
  font-size: 13px;
  color: #FFFFFF;
  outline: none;
}

.nk-news-form input::placeholder {
  color: #94A3B8;
}

.nk-news-form button {
  background: var(--nk-rust);
  color: #FFFFFF;
  border: none;
  padding: 10px 20px;
  border-radius: var(--nk-radius-sm);
  font-size: 12.5px;
  font-weight: 800;
  cursor: pointer;
  transition: background 0.2s ease;
}

.nk-news-form button:hover {
  background: var(--nk-rust-hover);
}

.nk-subfooter {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 20px 0;
  font-size: 12px;
  color: #64748B;
}

.nk-subfooter-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.nk-subfooter-inner p {
  margin: 0;
}

.nk-subfooter-links {
  display: flex;
  gap: 12px;
}

.nk-subfooter-links a {
  color: #64748B;
  text-decoration: none;
}

.nk-subfooter-links a:hover {
  color: #CBD5E1;
}

/* ==========================================================================
   CART & WISHLIST DRAWERS
   ========================================================================== */
.nk-cart-drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: min(420px, 92vw);
  height: 100vh;
  height: 100dvh;
  background: var(--nk-card-bg);
  box-shadow: -10px 0 40px rgba(17, 23, 34, 0.3);
  z-index: 1300;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.nk-cart-drawer.open {
  transform: translateX(0);
}

.nk-cart-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid var(--nk-border);
  background: var(--nk-navy-dark);
  color: #FFFFFF;
}

.nk-cart-head-title {
  display: flex;
  align-items: center;
  gap: 10px;
}

.nk-cart-head h3 {
  font-size: 16px;
  font-weight: 800;
  letter-spacing: 0.5px;
  margin: 0;
}

.nk-cart-head button {
  background: none;
  border: none;
  color: #CBD5E1;
  cursor: pointer;
  padding: 4px;
}

/* Free Shipping Meter */
.nk-shipping-meter-box {
  background: #F1F5F9;
  padding: 12px 24px;
  border-bottom: 1px solid var(--nk-border);
}

.nk-meter-text {
  font-size: 12px;
  color: var(--nk-navy-dark);
  margin-bottom: 6px;
  font-weight: 600;
}

.nk-meter-text span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.nk-meter-track {
  height: 6px;
  background: #CBD5E1;
  border-radius: var(--nk-radius-pill);
  overflow: hidden;
}

.nk-meter-fill {
  height: 100%;
  background: var(--nk-rust);
  border-radius: var(--nk-radius-pill);
  transition: width 0.3s ease;
}

.nk-cart-body {
  flex: 1;
  overflow-y: auto;
  padding: 20px 24px;
}

.nk-cart-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.nk-cart-item {
  display: flex;
  gap: 14px;
  border-bottom: 1px solid var(--nk-border-light);
  padding-bottom: 16px;
}

.nk-cart-item img {
  width: 70px;
  height: 70px;
  border-radius: 6px;
  object-fit: cover;
  background: #F1F5F9;
  flex-shrink: 0;
}

.nk-cart-item-info {
  flex: 1;
}

.nk-cart-title-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
}

.nk-cart-title-row h4 {
  font-size: 13.5px;
  font-weight: 700;
  margin: 0 0 2px;
  color: var(--nk-navy-dark);
}

.nk-cart-item-tech {
  display: block;
  font-size: 11px;
  color: var(--nk-rust);
  font-weight: 700;
  margin-bottom: 4px;
}

.nk-cart-item-price {
  font-size: 14px;
  color: var(--nk-navy-dark);
  display: block;
  margin-bottom: 8px;
}

.nk-cart-qty-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.nk-cart-qty-row button {
  background: var(--nk-surface-subtle);
  border: 1px solid var(--nk-border);
  color: var(--nk-text-main);
  width: 26px;
  height: 26px;
  border-radius: 4px;
  display: grid;
  place-items: center;
  cursor: pointer;
}

.nk-cart-qty-row span {
  font-size: 13px;
  font-weight: 700;
  min-width: 16px;
  text-align: center;
}

.nk-trash-link {
  background: none;
  border: none;
  color: var(--nk-text-light);
  cursor: pointer;
  padding: 2px;
}

.nk-trash-link:hover {
  color: #EF4444;
}

.nk-wish-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 6px;
}

.nk-cart-foot {
  padding: 20px 24px;
  border-top: 1px solid var(--nk-border);
  background: var(--nk-slate-bg);
}

.nk-coupon-form {
  display: flex;
  gap: 8px;
  margin-bottom: 6px;
}

.nk-coupon-form input {
  flex: 1;
  background: var(--nk-card-bg);
  border: 1px solid var(--nk-border);
  color: var(--nk-text-main);
  padding: 8px 12px;
  border-radius: 4px;
  font-size: 12px;
  outline: none;
}

.nk-coupon-form input::placeholder {
  color: var(--nk-text-light);
}

.nk-coupon-form button {
  background: var(--nk-navy-dark);
  color: #FFFFFF;
  border: none;
  padding: 8px 14px;
  border-radius: 4px;
  font-size: 11.5px;
  font-weight: 800;
  cursor: pointer;
}

.nk-coupon-status {
  display: block;
  font-size: 11px;
  font-weight: 700;
  color: #15803D;
  margin-bottom: 12px;
}

.nk-cart-summary-box {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 14px;
}

.nk-cart-total-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--nk-text-muted);
}

.nk-cart-total-row.highlight {
  color: #15803D;
  font-weight: 700;
}

.nk-cart-final-total {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 16px;
  font-weight: 900;
  color: var(--nk-navy-dark);
  border-top: 1px solid var(--nk-border);
  padding-top: 10px;
  margin-top: 6px;
}

.nk-cart-final-total strong {
  font-size: 20px;
}

.nk-btn-checkout {
  width: 100%;
}

.nk-checkout-guarantee {
  display: block;
  text-align: center;
  font-size: 11px;
  color: var(--nk-text-muted);
  margin-top: 10px;
}

.nk-empty-cart {
  text-align: center;
  padding: 60px 10px;
}

.nk-empty-cart h4 {
  font-size: 18px;
  font-weight: 800;
  color: var(--nk-navy-dark);
  margin: 14px 0 6px;
}

.nk-empty-cart p {
  font-size: 13px;
  color: var(--nk-text-muted);
  max-width: 260px;
  margin: 0 auto 16px;
}

/* ==========================================================================
   MODALS
   ========================================================================== */
.nk-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(17, 23, 34, 0.7);
  backdrop-filter: blur(6px);
  z-index: 2000;
  display: grid;
  place-items: center;
  padding: 20px;
  overflow-y: auto;
}

.nk-modal-card {
  background: var(--nk-card-bg);
  border-radius: var(--nk-radius-lg);
  max-width: 780px;
  width: 100%;
  padding: 36px;
  position: relative;
  box-shadow: var(--nk-shadow-lg);
  animation: nkSlideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.nk-modal-close {
  position: absolute;
  top: 18px;
  right: 18px;
  background: var(--nk-slate-bg);
  border: 1px solid var(--nk-border);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: var(--nk-text-muted);
  cursor: pointer;
  transition: all 0.2s ease;
}

.nk-modal-close:hover {
  background: var(--nk-border);
  color: var(--nk-navy-dark);
}

.nk-modal-grid {
  display: grid;
  grid-template-columns: 1fr 1.25fr;
  gap: 32px;
  align-items: center;
}

.nk-modal-img {
  position: relative;
  border-radius: var(--nk-radius-md);
  overflow: hidden;
  background: #F1F5F9;
}

.nk-modal-img img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}

.nk-modal-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.nk-pill {
  background: var(--nk-rust-light);
  color: var(--nk-rust);
  font-size: 11px;
  font-weight: 800;
  padding: 3px 10px;
  border-radius: var(--nk-radius-pill);
}

.nk-modal-weight {
  font-size: 11px;
  font-weight: 700;
  color: var(--nk-text-muted);
}

.nk-modal-info h2 {
  font-size: 24px;
  font-weight: 900;
  color: var(--nk-navy-dark);
  margin: 0 0 10px;
  line-height: 1.25;
}

.nk-modal-rating-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  margin-bottom: 14px;
  color: var(--nk-text-muted);
}

.nk-modal-price-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.nk-modal-price-row strong {
  font-size: 24px;
  font-weight: 900;
  color: var(--nk-navy-dark);
}

.nk-instock-pill {
  background: #DCFCE7;
  color: #15803D;
  font-size: 11px;
  font-weight: 800;
  padding: 3px 10px;
  border-radius: var(--nk-radius-pill);
}

.nk-modal-desc {
  font-size: 13.5px;
  color: var(--nk-text-muted);
  line-height: 1.55;
  margin-bottom: 16px;
}

.nk-modal-tech-box {
  margin-bottom: 16px;
}

.nk-modal-tech-box strong {
  display: block;
  font-size: 11.5px;
  color: var(--nk-navy-dark);
  margin-bottom: 6px;
}

.nk-tech-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.nk-spec-pill {
  background: var(--nk-slate-bg);
  color: var(--nk-navy-dark);
  border: 1px solid var(--nk-border);
  font-size: 11px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: var(--nk-radius-sm);
}

.nk-color-row small {
  color: var(--nk-text-muted);
  font-weight: 600;
}

.nk-features-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12px;
  color: var(--nk-text-muted);
  margin: 14px 0 22px;
  padding: 12px 14px;
  background: var(--nk-slate-bg);
  border-radius: var(--nk-radius-sm);
}

.nk-features-list div {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nk-modal-actions {
  display: flex;
  gap: 12px;
}

.nk-btn-modal-add {
  flex: 1;
}

.nk-modal-wish-btn {
  background: var(--nk-card-bg);
  border: 1.5px solid var(--nk-border);
  width: 48px;
  height: 48px;
  border-radius: var(--nk-radius-pill);
  display: grid;
  place-items: center;
  cursor: pointer;
  color: var(--nk-text-muted);
  transition: all 0.2s ease;
}

.nk-modal-wish-btn:hover,
.nk-modal-wish-btn.active {
  border-color: var(--nk-rust);
  color: var(--nk-rust);
}

/* Journal Article Modal */
.nk-journal-modal {
  background: var(--nk-card-bg);
  border-radius: var(--nk-radius-lg);
  max-width: 720px;
  width: 100%;
  overflow: hidden;
  position: relative;
  box-shadow: var(--nk-shadow-lg);
  animation: nkSlideUp 0.25s ease;
}

.nk-journal-modal-hero {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.nk-journal-modal-body {
  padding: 32px;
}

.nk-journal-modal-body h2 {
  font-size: 24px;
  font-weight: 900;
  color: var(--nk-navy-dark);
  margin: 12px 0 14px;
  line-height: 1.3;
}

.nk-journal-lead {
  font-size: 15px;
  color: var(--nk-navy-dark);
  font-weight: 600;
  line-height: 1.6;
  margin-bottom: 20px;
}

.nk-journal-modal-body h4 {
  font-size: 15px;
  font-weight: 800;
  color: var(--nk-rust);
  margin: 18px 0 6px;
}

.nk-journal-modal-body p {
  font-size: 13.5px;
  color: var(--nk-text-muted);
  line-height: 1.6;
  margin: 0 0 12px;
}

/* ==========================================================================
   RESPONSIVE BREAKPOINTS
   ========================================================================== */

/* 1140px */
@media (max-width: 1140px) {
  .nk-products-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .nk-trust-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .nk-footer-grid {
    grid-template-columns: 1.5fr 1fr 1fr;
  }

  .nk-footer-col:last-child {
    grid-column: span 3;
  }
}

/* 960px */
@media (max-width: 960px) {
  .nk-categories-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .nk-categories-grid > :last-child {
    grid-column: span 2;
  }

  .nk-spotlight-card {
    grid-template-columns: 1fr;
  }

  .nk-tech-detail-card {
    grid-template-columns: 1fr;
  }

  .nk-journal-grid {
    grid-template-columns: 1fr;
  }

  .nk-reports-grid {
    grid-template-columns: 1fr;
  }
}

/* 820px */
@media (max-width: 820px) {
  /* Offset body for fixed mobile bottom navigation bar */
  .nk-site {
    padding-bottom: 74px;
  }

  .nk-toast {
    bottom: 84px;
  }

  .nk-nav-links {
    display: none;
  }

  .nk-desktop-action {
    display: none;
  }

  .nk-search-bar {
    display: none;
  }

  .nk-mobile-search-toggle {
    display: grid;
    place-items: center;
  }

  .nk-mobile-toggle {
    display: block;
  }

  /* FIXED MOBILE BOTTOM MENU BAR */
  .nk-bottom-nav {
    display: flex;
    align-items: center;
    justify-content: space-around;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    height: 62px;
    background: rgba(17, 23, 34, 0.96);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    z-index: 1050;
    padding-bottom: max(4px, env(safe-area-inset-bottom));
    box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.35);
  }

  .nk-bottom-nav-item {
    background: none;
    border: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    color: #94A3B8;
    font-size: 10.5px;
    font-weight: 700;
    cursor: pointer;
    padding: 6px 6px;
    transition: transform 0.15s ease, color 0.15s ease;
    text-decoration: none;
    flex: 1;
    position: relative;
  }

  .nk-bottom-nav-item span {
    font-family: var(--nk-font-sans);
    line-height: 1.1;
  }

  .nk-bottom-nav-item:active {
    transform: scale(0.92);
  }

  .nk-bottom-nav-item svg {
    color: #94A3B8;
    transition: transform 0.2s ease, color 0.2s ease;
  }

  .nk-bottom-nav-item:hover,
  .nk-bottom-nav-item:focus {
    color: #FFFFFF;
  }

  .nk-bottom-nav-item:hover svg,
  .nk-bottom-nav-item:focus svg {
    color: var(--nk-rust);
    transform: translateY(-2px);
  }

  .nk-bottom-pack svg {
    color: var(--nk-rust);
  }

  .nk-bottom-pack span {
    color: #FFFFFF;
    font-weight: 800;
  }

  .nk-hero-overlay {
    background: linear-gradient(
      180deg,
      rgba(17, 23, 34, 0.94) 0%,
      rgba(17, 23, 34, 0.82) 60%,
      rgba(17, 23, 34, 0.4) 100%
    );
  }

  .nk-hero-content {
    max-width: 100%;
    text-align: center;
  }

  .nk-hero-cta-group {
    justify-content: center;
  }

  .nk-hero-specs-row {
    justify-content: center;
  }

  .nk-topbar-right {
    display: none;
  }

  .nk-modal-grid {
    grid-template-columns: 1fr;
  }
}

/* 640px */
@media (max-width: 640px) {
  .nk-header-inner {
    height: 64px;
  }

  .nk-brand-sub {
    display: none;
  }

  .nk-search-bar {
    display: none;
  }

  .nk-cart-btn-label {
    display: none;
  }

  .nk-categories-grid {
    grid-template-columns: 1fr;
  }

  .nk-categories-grid > :last-child {
    grid-column: span 1;
  }

  .nk-products-grid {
    grid-template-columns: 1fr;
  }

  .nk-trust-grid {
    grid-template-columns: 1fr;
  }

  .nk-catalog-controls {
    flex-direction: column;
    align-items: stretch;
  }

  .nk-sort-box {
    justify-content: space-between;
  }

  .nk-spotlight-card {
    padding: 24px;
  }

  .nk-spotlight-action-row {
    flex-direction: column;
    align-items: stretch;
  }

  .nk-spotlight-action-row .nk-btn-rust {
    width: 100%;
  }

  .nk-tech-detail-card {
    padding: 22px;
  }

  .nk-footer-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .nk-footer-col:last-child {
    grid-column: span 1;
  }

  .nk-modal-card {
    padding: 24px 18px;
  }

  .nk-modal-actions {
    flex-direction: column;
  }

  .nk-modal-wish-btn {
    width: 100%;
  }

  .nk-journal-modal-body {
    padding: 22px;
  }
}

/* ==========================================================================
   BASE FORM OPTIONS & FLOATING TOOLBAR CLEARANCE
   ========================================================================== */
.nk-site .nk-sort-select option {
  background: var(--nk-card-bg);
  color: var(--nk-text-main);
}

.nk-site .nk-subfooter {
  padding-bottom: 92px;
}

.nk-site .nk-toast {
  bottom: 84px;
}

@media (max-width: 820px) {
  .nk-site .nk-subfooter {
    padding-bottom: 112px;
  }
}

/* ==========================================================================
   LIGHT MOOD POLISH & EXPLICIT DAYLIGHT TOKENS
   ========================================================================== */
:root[data-theme-mood="light"] .nk-site,
:root[data-theme-mood="light"] .demo-canvas .nk-site,
html.light .nk-site,
html.light .demo-canvas .nk-site {
  --nk-navy-dark: #111722;
  --nk-navy-card: #1A222C;
  --nk-navy-deep: #0C1017;
  --nk-rust: #C85A32;
  --nk-rust-hover: #B34D28;
  --nk-rust-light: #FDF1ED;
  --nk-green: #15803D;
  --nk-btn-contrast: #FFFFFF;
  --nk-slate-bg: var(--theme-bg-base, #F8FAFC);
  --nk-card-bg: var(--theme-bg-surface, #FFFFFF);
  --nk-surface-subtle: var(--theme-bg-card, #F1F5F9);
  --nk-border: var(--theme-border, #E2E8F0);
  --nk-border-light: #E9EFF6;
  --nk-text-main: var(--theme-text-primary, #0F172A);
  --nk-text-muted: var(--theme-text-secondary, #475569);
  --nk-text-light: var(--theme-text-muted, #64748B);
  --nk-shadow-sm: 0 2px 10px rgba(15, 23, 42, 0.05);
  --nk-shadow-md: 0 10px 26px rgba(15, 23, 42, 0.08);
  --nk-shadow-lg: 0 20px 44px rgba(15, 23, 42, 0.13);
  color-scheme: light;
  background-color: var(--nk-slate-bg);
  color: var(--nk-text-main);
}

:root[data-theme-mood="light"] .nk-site .nk-search-bar input,
:root[data-theme-mood="light"] .demo-canvas .nk-site .nk-search-bar input,
html.light .nk-site .nk-search-bar input,
html.light .demo-canvas .nk-site .nk-search-bar input {
  background: transparent;
  color: #FFFFFF;
}

:root[data-theme-mood="light"] .nk-site :is(.nk-prod-tech-tag, .nk-spec-pill, .nk-features-list, .nk-tech-tab, .nk-tech-detail-card, .nk-shipping-meter-box),
:root[data-theme-mood="light"] .demo-canvas .nk-site :is(.nk-prod-tech-tag, .nk-spec-pill, .nk-features-list, .nk-tech-tab, .nk-tech-detail-card, .nk-shipping-meter-box),
html.light .nk-site :is(.nk-prod-tech-tag, .nk-spec-pill, .nk-features-list, .nk-tech-tab, .nk-tech-detail-card, .nk-shipping-meter-box),
html.light .demo-canvas .nk-site :is(.nk-prod-tech-tag, .nk-spec-pill, .nk-features-list, .nk-tech-tab, .nk-tech-detail-card, .nk-shipping-meter-box) {
  background-color: var(--nk-surface-subtle);
}

:root[data-theme-mood="light"] .nk-site :is(.nk-empty-catalog h3, .nk-rating-summary strong, .nk-modal-rating-row strong, .nk-cart-item-info h4),
:root[data-theme-mood="light"] .demo-canvas .nk-site :is(.nk-empty-catalog h3, .nk-rating-summary strong, .nk-modal-rating-row strong, .nk-cart-item-info h4),
html.light .nk-site :is(.nk-empty-catalog h3, .nk-rating-summary strong, .nk-modal-rating-row strong, .nk-cart-item-info h4),
html.light .demo-canvas .nk-site :is(.nk-empty-catalog h3, .nk-rating-summary strong, .nk-modal-rating-row strong, .nk-cart-item-info h4) {
  color: var(--nk-text-main);
}

:root[data-theme-mood="light"] .nk-site .nk-empty-catalog p,
:root[data-theme-mood="light"] .demo-canvas .nk-site .nk-empty-catalog p,
html.light .nk-site .nk-empty-catalog p,
html.light .demo-canvas .nk-site .nk-empty-catalog p {
  color: var(--nk-text-muted);
}

:root[data-theme-mood="light"] .nk-site .nk-wish-btn,
:root[data-theme-mood="light"] .demo-canvas .nk-site .nk-wish-btn,
html.light .nk-site .nk-wish-btn,
html.light .demo-canvas .nk-site .nk-wish-btn {
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(8px);
}

/* ==========================================================================
   DARK MOOD SUPPORT (ALPINE CARBON SLATE & HIGH-VISIBILITY RUST)
   ========================================================================== */
:root[data-theme-mood="dark"] .nk-site,
:root[data-theme-mood="dark"] .demo-canvas .nk-site,
html.dark .nk-site,
html.dark .demo-canvas .nk-site {
  --nk-navy-dark: #0E1420;
  --nk-navy-card: #161F30;
  --nk-navy-deep: #070B12;
  --nk-rust: #E07148;
  --nk-rust-hover: #C85A32;
  --nk-rust-light: rgba(224, 113, 72, 0.16);
  --nk-green: #4ADE80;
  --nk-btn-contrast: #FFFFFF;
  --nk-slate-bg: var(--theme-bg-base, #0A0E16);
  --nk-card-bg: var(--theme-bg-surface, #121824);
  --nk-surface-subtle: var(--theme-bg-card, #182131);
  --nk-border: var(--theme-border, rgba(255, 255, 255, 0.11));
  --nk-border-light: rgba(255, 255, 255, 0.08);
  --nk-text-main: var(--theme-text-primary, #F8FAFC);
  --nk-text-muted: var(--theme-text-secondary, #CBD5E1);
  --nk-text-light: var(--theme-text-muted, #94A3B8);
  --nk-shadow-sm: 0 4px 14px rgba(0, 0, 0, 0.34);
  --nk-shadow-md: 0 12px 28px rgba(0, 0, 0, 0.46);
  --nk-shadow-lg: 0 22px 54px rgba(0, 0, 0, 0.62);
  color-scheme: dark;
  background-color: var(--nk-slate-bg);
  color: var(--nk-text-main);
}

/* Restore luminous alpine white headings, titles, prices & metrics in Dark Mood */
:is(:root[data-theme-mood="dark"], html.dark) .nk-site :is(
  .nk-section-title,
  .nk-spotlight-title,
  .nk-picker-label strong,
  .nk-spotlight-specs strong,
  .nk-spotlight-price,
  .nk-trust-info h3,
  .nk-sort-select,
  .nk-prod-rating,
  .nk-prod-title,
  .nk-prod-tech-tag,
  .nk-prod-price,
  .nk-empty-catalog h3,
  .nk-tech-detail-main h3,
  .nk-metric-box strong,
  .nk-journal-body h3,
  .nk-rating-summary strong,
  .nk-report-footer strong,
  .nk-meter-text,
  .nk-cart-title-row h4,
  .nk-cart-item-info h4,
  .nk-cart-item-price,
  .nk-cart-final-total,
  .nk-empty-cart h4,
  .nk-modal-close:hover,
  .nk-modal-info h2,
  .nk-modal-rating-row strong,
  .nk-modal-price-row strong,
  .nk-modal-tech-box strong,
  .nk-spec-pill,
  .nk-journal-modal-body h2,
  .nk-journal-lead,
  .nk-size-btn,
  .nk-cart-qty-row button,
  .nk-cart-qty-row span
),
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site :is(
  .nk-section-title,
  .nk-spotlight-title,
  .nk-picker-label strong,
  .nk-spotlight-specs strong,
  .nk-spotlight-price,
  .nk-trust-info h3,
  .nk-sort-select,
  .nk-prod-rating,
  .nk-prod-title,
  .nk-prod-tech-tag,
  .nk-prod-price,
  .nk-empty-catalog h3,
  .nk-tech-detail-main h3,
  .nk-metric-box strong,
  .nk-journal-body h3,
  .nk-rating-summary strong,
  .nk-report-footer strong,
  .nk-meter-text,
  .nk-cart-title-row h4,
  .nk-cart-item-info h4,
  .nk-cart-item-price,
  .nk-cart-final-total,
  .nk-empty-cart h4,
  .nk-modal-close:hover,
  .nk-modal-info h2,
  .nk-modal-rating-row strong,
  .nk-modal-price-row strong,
  .nk-modal-tech-box strong,
  .nk-spec-pill,
  .nk-journal-modal-body h2,
  .nk-journal-lead,
  .nk-size-btn,
  .nk-cart-qty-row button,
  .nk-cart-qty-row span
) {
  color: var(--nk-text-main);
}

:is(:root[data-theme-mood="dark"], html.dark) .nk-site .nk-empty-catalog p,
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site .nk-empty-catalog p {
  color: var(--nk-text-muted);
}

/* Dark Header, Footer, Hero Seamless Fade, Search, Sort & Chrome */
:is(:root[data-theme-mood="dark"], html.dark) .nk-site .nk-header,
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site .nk-header {
  background: color-mix(in srgb, var(--nk-navy-dark) 94%, transparent);
  backdrop-filter: blur(12px);
  border-bottom-color: var(--nk-border);
}

:is(:root[data-theme-mood="dark"], html.dark) .nk-site .nk-hero-overlay,
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site .nk-hero-overlay {
  background:
    linear-gradient(180deg, transparent 74%, var(--nk-slate-bg) 100%),
    linear-gradient(
      90deg,
      rgba(10, 14, 22, 0.95) 0%,
      rgba(10, 14, 22, 0.8) 46%,
      rgba(10, 14, 22, 0.34) 100%
    );
}

:is(:root[data-theme-mood="dark"], html.dark) .nk-site .nk-footer,
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site .nk-footer {
  background: var(--nk-navy-deep);
  border-top-color: var(--nk-border);
}

:is(:root[data-theme-mood="dark"], html.dark) .nk-site .nk-search-bar input,
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site .nk-search-bar input,
:is(:root[data-theme-mood="dark"], html.dark) .nk-site .nk-sort-select,
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site .nk-sort-select {
  background: transparent !important;
  border: none !important;
}

:is(:root[data-theme-mood="dark"], html.dark) .nk-site .nk-sort-select option,
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site .nk-sort-select option {
  background: var(--nk-card-bg);
  color: var(--nk-text-main);
}

/* Crisp light buttons over dark photo overlays & promo banner */
:is(:root[data-theme-mood="dark"], html.dark) .nk-site :is(.nk-btn-white-box, .nk-btn-outline-white:hover),
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site :is(.nk-btn-white-box, .nk-btn-outline-white:hover) {
  background: #FFFFFF;
  color: #0E1420;
}

:is(:root[data-theme-mood="dark"], html.dark) .nk-site .nk-btn-white-box:hover,
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site .nk-btn-white-box:hover {
  background: var(--nk-rust);
  color: var(--nk-btn-contrast, #FFFFFF);
}

:is(:root[data-theme-mood="dark"], html.dark) .nk-site .nk-btn-white-pill,
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site .nk-btn-white-pill {
  background: #FFFFFF;
  color: #B34D28;
}

:is(:root[data-theme-mood="dark"], html.dark) .nk-site .nk-btn-white-pill:hover,
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site .nk-btn-white-pill:hover {
  background: #0C1017;
  color: #FFFFFF;
}

:is(:root[data-theme-mood="dark"], html.dark) .nk-site .nk-btn-quick-add,
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site .nk-btn-quick-add {
  background: var(--nk-rust-light);
  color: var(--nk-rust);
  border-color: rgba(224, 113, 72, 0.55);
}

:is(:root[data-theme-mood="dark"], html.dark) .nk-site .nk-btn-quick-add:hover,
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site .nk-btn-quick-add:hover {
  background: var(--nk-rust);
  border-color: var(--nk-rust);
  color: var(--nk-btn-contrast, #FFFFFF);
}

:is(:root[data-theme-mood="dark"], html.dark) .nk-site .nk-promo-card,
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site .nk-promo-card {
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 18px 46px rgba(200, 90, 50, 0.28);
}

/* Active filter/tech/size buttons pop with rust accent in Dark Mood */
:is(:root[data-theme-mood="dark"], html.dark) .nk-site :is(.nk-filter-tab.active, .nk-tech-tab.active, .nk-size-btn.active, .nk-coupon-form button),
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site :is(.nk-filter-tab.active, .nk-tech-tab.active, .nk-size-btn.active, .nk-coupon-form button) {
  background: var(--nk-rust);
  border-color: var(--nk-rust);
  color: var(--nk-btn-contrast, #FFFFFF);
}

/* Dark recessed surfaces, tags, pills & image frames */
:is(:root[data-theme-mood="dark"], html.dark) .nk-site :is(
  .nk-shipping-meter-box,
  .nk-cat-img-box,
  .nk-spotlight-img-wrap,
  .nk-prod-img-box,
  .nk-journal-img-wrap,
  .nk-cart-item img,
  .nk-modal-img,
  .nk-prod-tech-tag,
  .nk-spec-pill,
  .nk-features-list,
  .nk-size-btn,
  .nk-cart-qty-row button
),
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site :is(
  .nk-shipping-meter-box,
  .nk-cat-img-box,
  .nk-spotlight-img-wrap,
  .nk-prod-img-box,
  .nk-journal-img-wrap,
  .nk-cart-item img,
  .nk-modal-img,
  .nk-prod-tech-tag,
  .nk-spec-pill,
  .nk-features-list,
  .nk-size-btn,
  .nk-cart-qty-row button
) {
  background: var(--nk-surface-subtle);
}

:is(:root[data-theme-mood="dark"], html.dark) .nk-site :is(.nk-prod-tech-tag, .nk-features-list),
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site :is(.nk-prod-tech-tag, .nk-features-list) {
  border: 1px solid var(--nk-border-light);
}

:is(:root[data-theme-mood="dark"], html.dark) .nk-site .nk-wish-btn,
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site .nk-wish-btn {
  background: rgba(14, 20, 32, 0.82);
  backdrop-filter: blur(8px);
  border-color: rgba(255, 255, 255, 0.16);
}

:is(:root[data-theme-mood="dark"], html.dark) .nk-site :is(.nk-prod-badge, .nk-spotlight-photo-pill, .nk-journal-tag),
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site :is(.nk-prod-badge, .nk-spotlight-photo-pill, .nk-journal-tag) {
  background: rgba(14, 20, 32, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(6px);
}

:is(:root[data-theme-mood="dark"], html.dark) .nk-site .nk-report-avatar,
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site .nk-report-avatar {
  background: var(--nk-rust-light);
  color: var(--nk-rust);
  border: 1px solid rgba(224, 113, 72, 0.38);
}

:is(:root[data-theme-mood="dark"], html.dark) .nk-site :is(.nk-product-card:hover, .nk-journal-card:hover, .nk-trust-card:hover),
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site :is(.nk-product-card:hover, .nk-journal-card:hover, .nk-trust-card:hover) {
  border-color: rgba(224, 113, 72, 0.42);
}

:is(:root[data-theme-mood="dark"], html.dark) .nk-site .nk-meter-track,
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site .nk-meter-track {
  background: rgba(255, 255, 255, 0.14);
}

:is(:root[data-theme-mood="dark"], html.dark) .nk-site .nk-swatch-btn,
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site .nk-swatch-btn {
  border-color: var(--nk-card-bg);
}

:is(:root[data-theme-mood="dark"], html.dark) .nk-site .nk-instock-pill,
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site .nk-instock-pill {
  background: rgba(74, 222, 128, 0.16);
  color: #86EFAC;
}

:is(:root[data-theme-mood="dark"], html.dark) .nk-site :is(.nk-coupon-status, .nk-cart-total-row.highlight),
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site :is(.nk-coupon-status, .nk-cart-total-row.highlight) {
  color: #4ADE80;
}

:is(:root[data-theme-mood="dark"], html.dark) .nk-site :is(.nk-modal-card, .nk-journal-modal, .nk-cart-drawer, .nk-search-dropdown),
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site :is(.nk-modal-card, .nk-journal-modal, .nk-cart-drawer, .nk-search-dropdown) {
  background: var(--nk-card-bg);
  border: 1px solid var(--nk-border);
}

:is(:root[data-theme-mood="dark"], html.dark) .nk-site :is(.nk-subfooter, .nk-subfooter-links a),
:is(:root[data-theme-mood="dark"], html.dark) .demo-canvas .nk-site :is(.nk-subfooter, .nk-subfooter-links a) {
  color: #94A3B8;
}

/* ==========================================================================
   THEME SELECTOR (PRESETS, QUICK BRAND COLORS & CUSTOM ACCENTS)
   ========================================================================== */
:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site,
:root[data-theme-preset]:not([data-theme-preset="original"]) .demo-canvas .nk-site {
  --nk-rust: var(--theme-accent-primary, #C85A32);
  --nk-rust-hover: var(--theme-accent-primary-hover, #B34D28);
  --nk-rust-light: color-mix(in srgb, var(--theme-accent-primary, #C85A32) 13%, transparent);
  --nk-btn-contrast: var(--theme-accent-contrast, #FFFFFF);
}

:root[data-theme-mood="dark"][data-theme-preset]:not([data-theme-preset="original"]) .nk-site,
:root[data-theme-mood="dark"][data-theme-preset]:not([data-theme-preset="original"]) .demo-canvas .nk-site {
  --nk-rust: var(--theme-accent-primary-light, var(--theme-accent-primary, #E07148));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-btn-rust,
:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-btn-rust-sm,
:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-cart-btn,
:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-badge,
:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-badge-pill,
:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-search-add-btn,
:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-news-form button,
:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-meter-fill,
:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-filter-tab.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-tech-tab.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-size-btn.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-coupon-form button {
  background: var(--theme-accent-gradient, var(--theme-accent-primary));
  border-color: var(--theme-accent-primary);
  color: var(--nk-btn-contrast, #FFFFFF);
  box-shadow: 0 6px 18px var(--theme-accent-glow, rgba(200, 90, 50, 0.32));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-btn-rust:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-btn-rust-sm:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-cart-btn:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-news-form button:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-btn-quick-add:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-btn-white-box:hover {
  background: var(--theme-accent-primary-hover, var(--theme-accent-primary));
  border-color: var(--theme-accent-primary);
  color: var(--nk-btn-contrast, #FFFFFF);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-promo-card {
  background: var(--theme-accent-gradient, linear-gradient(135deg, var(--theme-accent-primary) 0%, var(--theme-accent-secondary, var(--theme-accent-primary-hover)) 100%));
  color: var(--nk-btn-contrast, #FFFFFF);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-promo-eyebrow,
:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-promo-card p {
  color: var(--nk-btn-contrast, #FFFFFF);
  opacity: 0.9;
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-btn-white-pill {
  color: var(--theme-accent-primary);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-hero-tag,
:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-mobile-promo-banner {
  background: color-mix(in srgb, var(--theme-accent-primary) 18%, transparent);
  border-color: var(--theme-accent-primary);
  color: var(--theme-accent-primary-light, #FDBA74);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-toast {
  border-color: color-mix(in srgb, var(--theme-accent-primary) 45%, transparent);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-search-bar.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-search-bar:focus-within {
  border-color: var(--theme-accent-primary);
  box-shadow: 0 0 0 3px var(--theme-accent-glow, rgba(200, 90, 50, 0.25));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .nk-site .nk-product-card:hover {
  border-color: color-mix(in srgb, var(--theme-accent-primary) 42%, transparent);
}

/* ==========================================================================
   CUSTOM / IMMERSIVE BACKGROUND SUPPORT
   ========================================================================== */
:root[data-theme-bg-mode="custom"] .nk-site,
:root[data-theme-bg-mode="custom"] .demo-canvas .nk-site,
:root[data-theme-bg-immersive="true"] .nk-site,
:root[data-theme-bg-immersive="true"] .demo-canvas .nk-site {
  --nk-slate-bg: var(--theme-bg-base, var(--nk-slate-bg));
  --nk-card-bg: var(--theme-bg-surface, var(--nk-card-bg));
  --nk-surface-subtle: var(--theme-bg-card, var(--nk-surface-subtle));
  --nk-border: var(--theme-border, var(--nk-border));
  background-color: var(--nk-slate-bg);
}

:root[data-theme-bg-mode="custom"] .nk-site .nk-tech-section,
:root[data-theme-bg-immersive="true"] .nk-site .nk-tech-section {
  background: var(--theme-bg-surface, var(--nk-card-bg));
}
`;
