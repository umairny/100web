import React, { useState, useEffect } from "react";
import {
  Award,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Gauge,
  Heart,
  HelpCircle,
  MapPin,
  Menu,
  Minus,
  Plus,
  RefreshCw,
  Search,
  Share2,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Star,
  Trash2,
  Truck,
  User,
  Wrench,
  X,
  Zap,
} from "lucide-react";

// Photo Assets
import heroCyclistImg from "../../assets/optimized/ecommerce/cyclebox/hero-cyclist.webp";
import collRoadImg from "../../assets/optimized/ecommerce/cyclebox/coll-road.webp";
import collMtbImg from "../../assets/optimized/ecommerce/cyclebox/coll-mtb.webp";
import collApparelImg from "../../assets/optimized/ecommerce/cyclebox/coll-apparel.webp";
import collToolsImg from "../../assets/optimized/ecommerce/cyclebox/coll-tools.webp";

import promoJerseyImg from "../../assets/optimized/ecommerce/cyclebox/promo-jersey.webp";

import prodWheelsImg from "../../assets/optimized/ecommerce/cyclebox/prod-wheels.webp";
import prodHelmetImg from "../../assets/optimized/ecommerce/cyclebox/prod-helmet.webp";
import prodShortsImg from "../../assets/optimized/ecommerce/cyclebox/prod-shorts.webp";
import prodToolImg from "../../assets/optimized/ecommerce/cyclebox/prod-tool.webp";

import guideTubelessImg from "../../assets/optimized/ecommerce/cyclebox/guide-tubeless.webp";
import guideNutritionImg from "../../assets/optimized/ecommerce/cyclebox/guide-nutrition.webp";

// Shield Wheel Spoke Logo SVG matching cyclebox.png
function CycleBoxLogo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className="cbx-logo-svg">
      <path
        d="M20 2L35 7V19C35 29.5 28.5 36.5 20 39C11.5 36.5 5 29.5 5 19V7L20 2Z"
        fill="#0f172a"
        stroke="var(--cbx-logo-stroke, #1e293b)"
        strokeWidth="1.5"
      />
      <circle cx="20" cy="19" r="10" stroke="var(--cbx-orange-bright, #f97316)" strokeWidth="2.2" fill="#0f172a" />
      <circle cx="20" cy="19" r="3.2" fill="#ffffff" />
      <line x1="20" y1="9" x2="20" y2="29" stroke="#94a3b8" strokeWidth="1.5" />
      <line x1="10" y1="19" x2="30" y2="19" stroke="#94a3b8" strokeWidth="1.5" />
      <line x1="13" y1="12" x2="27" y2="26" stroke="#94a3b8" strokeWidth="1.5" />
      <line x1="27" y1="12" x2="13" y2="26" stroke="#94a3b8" strokeWidth="1.5" />
    </svg>
  );
}

// 4 Clear Collections Dataset
const clearCollections = [
  {
    id: "road",
    title: "ROAD CYCLING",
    btnText: "SHOP ROAD",
    img: collRoadImg,
    category: "Road Cycling",
  },
  {
    id: "mtb",
    title: "MOUNTAIN BIKING",
    btnText: "SHOP MTB",
    img: collMtbImg,
    category: "Mountain Biking",
  },
  {
    id: "apparel",
    title: "ESSENTIAL APPAREL",
    btnText: "SHOP APPAREL",
    img: collApparelImg,
    category: "Clothing",
  },
  {
    id: "tools",
    title: "MAINTENANCE & TOOLS",
    btnText: "SHOP TOOLS",
    img: collToolsImg,
    category: "Maintenance",
  },
];

// 4 Featured Products Dataset matching cyclebox.png
const featuredProducts = [
  {
    id: "wheels",
    title: "AeroSpeed Carbon Wheelset",
    subtitle: "AeroSpeed Carbon Wheelset AeroSpeed Carbon Wheelsets pingus, platting tot...",
    price: 159.0,
    origPrice: 229.0,
    rating: 4.9,
    reviews: 142,
    img: prodWheelsImg,
    badge: "Bestseller",
    category: "Road Cycling",
    description:
      "Precision-machined 50mm deep-section carbon road wheels with aerodynamic bladed spokes, sealed high-grade ceramic bearings, and tubeless-ready hookless rims.",
  },
  {
    id: "helmet",
    title: "TrailMaster MTB Helmet",
    subtitle: "TrailMaster MTB Helmet Indians MTB Helmet Soloneo uoset chal&baste...",
    price: 159.0,
    origPrice: 199.0,
    rating: 4.8,
    reviews: 98,
    img: prodHelmetImg,
    badge: "MIPS Certified",
    category: "Mountain Biking",
    description:
      "All-mountain trail helmet in matte forest olive featuring integrated MIPS rotational impact protection, indexed breakaway sun visor, and 18 channeled airflow vents.",
  },
  {
    id: "shorts",
    title: "ProForm Cycling Shorts",
    subtitle: "ProForm Cycling Shorts, Gkiols Inalsty Snert Seamiying ensilloot seat seg...",
    price: 159.0,
    origPrice: 189.0,
    rating: 4.7,
    reviews: 215,
    img: prodShortsImg,
    badge: "Top Rated",
    category: "Clothing",
    description:
      "Aerodynamic Italian compression bib shorts featuring triple-density elastic interface endurance chamois, seamless raw-cut laser leg grippers, and UPF 50+ UV blocking.",
  },
  {
    id: "tool",
    title: "Multi-Tool 19 Function",
    subtitle: "Multi-Tool 19 Function Multi Tool 19 Function Sapiss and Mult Tool 19...",
    price: 159.0,
    origPrice: 179.0,
    rating: 4.9,
    reviews: 310,
    img: prodToolImg,
    badge: "Pro Grade",
    category: "Maintenance",
    description:
      "Comprehensive trailside multi-tool with anodized blue lightweight alloy sideplates, 2-8mm hex keys, T25 torx, integrated 8-12 speed chain tool, spoke wrenches, and tire levers.",
  },
];

// 2 Editorial Cycling Guides Dataset
const cyclingGuides = [
  {
    id: "guide-tubeless",
    title: "HOW TO TUBELESS: A STEP-BY-STEP GUIDE",
    subtitle: "A Bike Mechanic's Step-by-Step Guide",
    img: guideTubelessImg,
    readTime: "6 min read",
    author: "Marco Rossi, Master Tech",
    content: [
      "Step 1: Clean and degrease rim bed completely with isopropyl alcohol before applying high-pressure rim tape with firm, overlapping tension.",
      "Step 2: Install conical tubeless valve stems tightly by hand, ensuring the rubber grommet seats flush against the internal rim channel.",
      "Step 3: Mount the tire bead dry first and use a high-volume booster floor pump or CO2 cartridge to pop both beads onto the rim hooks.",
      "Step 4: Inject 60–90ml of high-particulate synthetic latex sealant through the valve core, reinstall core, inflate to 35 PSI, and rotate the wheel horizontally to distribute sealant.",
    ],
  },
  {
    id: "guide-nutrition",
    title: "FUELING YOUR RIDE: NUTRITION TIPS",
    subtitle: "Energy Bars & Hydration Tips",
    img: guideNutritionImg,
    readTime: "5 min read",
    author: "Elena Vance, Sports Nutritionist",
    content: [
      "Carbohydrate Target: Aim for 60–90g of dual-source carbohydrates (maltodextrin + fructose in a 1:0.8 ratio) per hour for rides lasting over 2 hours.",
      "Hydration Strategy: Consume 500–750ml of water containing 500–700mg of sodium and essential electrolytes per hour, increasing in hot or humid conditions.",
      "Real Food vs. Gels: Consume solid energy bars and chew snacks during lower-intensity endurance miles, reserving isotonic gels for steep climbs and high-cadence efforts.",
      "Post-Ride Recovery: Within 30 minutes of finishing, drink a 3:1 carb-to-protein recovery smoothie to rapidly replenish muscle glycogen stores and stimulate protein synthesis.",
    ],
  },
];

// Custom Builder Components Options for Studio Modal
const bikeFrameOptions = [
  { id: "f-aero", name: "AeroCarbon SL7 Road Frame", price: 1899, weight: "840g" },
  { id: "f-gravel", name: "TerraCross All-Road Carbon", price: 1499, weight: "980g" },
  { id: "f-enduro", name: "ApexTrail 160mm Enduro Carbon", price: 2199, weight: "2450g" },
];

const groupsetOptions = [
  { id: "g-di2", name: "Shimano Ultegra Di2 12-Speed Electronic", price: 1750 },
  { id: "g-axs", name: "SRAM Force eTap AXS Wireless 1x12", price: 1680 },
  { id: "g-mech", name: "Shimano 105 Mechanical Disc 11-Speed", price: 850 },
];

export function CycleBoxGear() {
  // Shopping Cart & Wishlist State
  const [cart, setCart] = useState<{ [id: string]: number }>({
    helmet: 1,
    tool: 1,
  });
  const [wishlist, setWishlist] = useState<{ [id: string]: boolean }>({
    wheels: true,
  });
  const [quantities, setQuantities] = useState<{ [id: string]: number }>({
    wheels: 1,
    helmet: 1,
    shorts: 1,
    tool: 1,
  });

  // UI State & Modals
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);
  const [isFitModalOpen, setIsFitModalOpen] = useState(false);
  const [selectedGuide, setSelectedGuide] = useState<any | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>("all");
  const [newsletterEmail, setNewsletterEmail] = useState("");

  // Custom Bike Builder State
  const [selectedFrame, setSelectedFrame] = useState(bikeFrameOptions[0]);
  const [selectedGroupset, setSelectedGroupset] = useState(groupsetOptions[0]);
  const [selectedWheelset, setSelectedWheelset] = useState("AeroSpeed 50mm Carbon ($159)");

  // Calculations
  const totalCartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const totalWishlistCount = Object.values(wishlist).filter(Boolean).length;

  const cartSubtotal = Object.entries(cart).reduce((total, [id, qty]) => {
    const prod = featuredProducts.find((p) => p.id === id);
    return total + (prod ? prod.price * qty : 0);
  }, 0);

  const amountToFreeShipping = Math.max(0, 150 - cartSubtotal);

  const customBuildTotal = selectedFrame.price + selectedGroupset.price + 159;

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  };

  const handleAddToCart = (productId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const qtyToAdd = quantities[productId] || 1;
    setCart((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + qtyToAdd,
    }));
    const p = featuredProducts.find((item) => item.id === productId);
    showToast(`Added ${qtyToAdd}x ${p ? p.title : "item"} to cart!`);
    setIsCartOpen(true);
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
      showToast(state ? "Added to saved gear ♡" : "Removed from saved gear");
      return { ...prev, [productId]: state };
    });
  };

  // Filtered Products
  const filteredProducts = featuredProducts.filter((p) => {
    const matchesCategory =
      activeCategoryFilter === "all" || p.category.toLowerCase().includes(activeCategoryFilter.toLowerCase());
    const matchesSearch =
      searchQuery === "" ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Key & Scroll locks
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCartOpen(false);
        setIsWishlistOpen(false);
        setIsBuilderOpen(false);
        setIsFitModalOpen(false);
        setSelectedGuide(null);
        setSelectedProduct(null);
        setMobileMenuOpen(false);
      }
    };
    if (
      isCartOpen ||
      isWishlistOpen ||
      isBuilderOpen ||
      isFitModalOpen ||
      selectedGuide ||
      selectedProduct ||
      mobileMenuOpen
    ) {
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
    isBuilderOpen,
    isFitModalOpen,
    selectedGuide,
    selectedProduct,
    mobileMenuOpen,
  ]);

  return (
    <main className="cbx-site" id="top" tabIndex={-1}>
      <style>{pageStyles}</style>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="cbx-toast" role="alert">
          <CheckCircle2 size={16} className="text-orange" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* TOP ANNOUNCEMENT BAR matching cyclebox.png */}
      <div className="cbx-topbar">
        <div className="cbx-wrap cbx-topbar-inner">
          <div className="cbx-topbar-center">
            <span>Free Shipping on Orders Over $150! Use code: <strong>SHIP150</strong></span>
          </div>

          <div className="cbx-topbar-right">
            <a
              href="#fit"
              onClick={(e) => {
                e.preventDefault();
                setIsFitModalOpen(true);
              }}
            >
              <Gauge size={13} />
              <span>Bike Fit Calculator</span>
            </a>
            <span className="cbx-topbar-sep">|</span>
            <a
              href="#stores"
              onClick={(e) => {
                e.preventDefault();
                showToast("Pro Shop & Service Locator active");
              }}
            >
              <MapPin size={13} />
              <span>Service Hubs</span>
            </a>
          </div>
        </div>
      </div>

      {/* MAIN HEADER NAVBAR matching cyclebox.png */}
      <header className="cbx-header">
        <div className="cbx-wrap cbx-header-inner">
          {/* Brand Logo */}
          <a href="#top" className="cbx-brand">
            <CycleBoxLogo size={36} />
            <div className="cbx-brand-text">
              <span className="cbx-brand-title">CycleBox</span>
              <span className="cbx-brand-sub">Gear</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="cbx-nav-links">
            <button
              className={`cbx-nav-link ${activeCategoryFilter === "all" ? "active" : ""}`}
              onClick={() => {
                setActiveCategoryFilter("all");
                showToast("Showing all gear");
              }}
            >
              Shop All
            </button>
            <button
              className={`cbx-nav-link ${activeCategoryFilter === "road" ? "active" : ""}`}
              onClick={() => {
                setActiveCategoryFilter("road");
                showToast("Filtered by Road Cycling");
              }}
            >
              Road Cycling
            </button>
            <button
              className={`cbx-nav-link ${activeCategoryFilter === "mountain" ? "active" : ""}`}
              onClick={() => {
                setActiveCategoryFilter("mountain");
                showToast("Filtered by Mountain Biking");
              }}
            >
              Mountain Biking
            </button>
            <button
              className={`cbx-nav-link ${activeCategoryFilter === "clothing" ? "active" : ""}`}
              onClick={() => {
                setActiveCategoryFilter("clothing");
                showToast("Filtered by Performance Clothing");
              }}
            >
              Clothing
            </button>
            <button
              className={`cbx-nav-link ${activeCategoryFilter === "maintenance" ? "active" : ""}`}
              onClick={() => {
                setActiveCategoryFilter("maintenance");
                showToast("Filtered by Maintenance & Tools");
              }}
            >
              Maintenance
            </button>
            <button
              className="cbx-nav-link cbx-custom-pill"
              onClick={() => setIsBuilderOpen(true)}
            >
              ✨ Custom Build
            </button>
          </nav>

          {/* Right Header Utility Actions */}
          <div className="cbx-nav-actions">
            <button
              className="cbx-icon-btn cbx-search-toggle"
              onClick={() => {
                const searchEl = document.getElementById("cbx-mobile-search");
                if (searchEl) searchEl.focus();
                showToast("Type below to filter gear");
              }}
              aria-label="Search"
            >
              <Search size={20} />
            </button>

            <button
              className="cbx-icon-btn"
              onClick={() => showToast("Rider Account & Club Rewards")}
              aria-label="Account"
            >
              <User size={20} />
            </button>

            <button
              className="cbx-icon-btn"
              onClick={() => setIsWishlistOpen(true)}
              aria-label="Wishlist"
            >
              <div className="cbx-badge-wrap">
                <Heart size={20} />
                {totalWishlistCount > 0 && (
                  <span className="cbx-badge">{totalWishlistCount}</span>
                )}
              </div>
            </button>

            <button
              className="cbx-icon-btn cbx-cart-btn"
              onClick={() => setIsCartOpen(true)}
              aria-label="Cart"
            >
              <div className="cbx-badge-wrap">
                <ShoppingCart size={20} />
                <span className="cbx-badge cbx-badge-orange">{totalCartCount}</span>
              </div>
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              className="cbx-mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              <span className="cbx-bar" />
              <span className="cbx-bar" />
              <span className="cbx-bar" />
            </button>
          </div>
        </div>

        {/* Mobile Inline Search Row */}
        <div className="cbx-header-search-row">
          <div className="cbx-wrap">
            <div className="cbx-search-input-box">
              <Search size={15} className="cbx-search-icon" />
              <input
                id="cbx-mobile-search"
                type="text"
                placeholder="Search road bikes, carbon wheels, helmets, tools..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search catalog"
              />
              {searchQuery && (
                <button
                  className="cbx-search-clear"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* OFF-CANVAS MOBILE DRAWER */}
      <div
        className={`cbx-drawer-overlay ${mobileMenuOpen ? "open" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
      />
      <div className={`cbx-mobile-drawer ${mobileMenuOpen ? "open" : ""}`}>
        <div className="cbx-drawer-head">
          <div className="cbx-brand">
            <CycleBoxLogo size={30} />
            <span className="cbx-brand-title">CycleBox Gear</span>
          </div>
          <button
            className="cbx-close-btn"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="cbx-drawer-links">
          <button
            className="cbx-drawer-link"
            onClick={() => {
              setActiveCategoryFilter("all");
              setMobileMenuOpen(false);
            }}
          >
            <span>Shop All</span>
            <ChevronRight size={16} />
          </button>
          <button
            className="cbx-drawer-link"
            onClick={() => {
              setActiveCategoryFilter("road");
              setMobileMenuOpen(false);
            }}
          >
            <span>Road Cycling</span>
            <ChevronRight size={16} />
          </button>
          <button
            className="cbx-drawer-link"
            onClick={() => {
              setActiveCategoryFilter("mountain");
              setMobileMenuOpen(false);
            }}
          >
            <span>Mountain Biking</span>
            <ChevronRight size={16} />
          </button>
          <button
            className="cbx-drawer-link"
            onClick={() => {
              setActiveCategoryFilter("clothing");
              setMobileMenuOpen(false);
            }}
          >
            <span>Essential Apparel</span>
            <ChevronRight size={16} />
          </button>
          <button
            className="cbx-drawer-link"
            onClick={() => {
              setActiveCategoryFilter("maintenance");
              setMobileMenuOpen(false);
            }}
          >
            <span>Maintenance & Tools</span>
            <ChevronRight size={16} />
          </button>
          <button
            className="cbx-drawer-link text-orange font-bold"
            onClick={() => {
              setMobileMenuOpen(false);
              setIsBuilderOpen(true);
            }}
          >
            <span>✨ Custom Bike Studio</span>
            <ChevronRight size={16} />
          </button>
          <button
            className="cbx-drawer-link"
            onClick={() => {
              setMobileMenuOpen(false);
              setIsFitModalOpen(true);
            }}
          >
            <span>📏 Bike Fit Calculator</span>
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="cbx-drawer-foot">
          <button
            className="cbx-btn-orange full-w"
            onClick={() => {
              setMobileMenuOpen(false);
              setIsCartOpen(true);
            }}
          >
            <ShoppingCart size={16} />
            <span>View Cart ({totalCartCount})</span>
          </button>
        </div>
      </div>

      {/* 1. HERO SECTION matching cyclebox.png */}
      <section className="cbx-hero-section">
        <div className="cbx-wrap">
          <div className="cbx-hero-card">
            <img
              src={heroCyclistImg}
              alt="Cyclist riding on scenic coastal mountain road"
              className="cbx-hero-bg-img"
            />
            <div className="cbx-hero-overlay" />
            <div className="cbx-hero-content">
              <h1 className="cbx-hero-title">
                CYCLEBOX GEAR: YOUR JOURNEY, OUR PASSION.
              </h1>
              <p className="cbx-hero-subtitle">
                Premium equipment and expert advice for every ride.
              </p>
              <a href="#featured" className="cbx-hero-cta-btn">
                EXPLORE NEW ARRIVALS
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CLEAR COLLECTIONS (4 Cards) matching cyclebox.png */}
      <section className="cbx-section cbx-collections-section" id="collections">
        <div className="cbx-wrap">
          <div className="cbx-section-head text-center">
            <h2 className="cbx-section-title">CLEAR COLLECTIONS</h2>
          </div>

          <div className="cbx-collections-grid">
            {clearCollections.map((col) => (
              <div key={col.id} className="cbx-collection-card">
                <div className="cbx-col-img-wrap">
                  <img src={col.img} alt={col.title} />
                </div>
                <div className="cbx-col-body">
                  <h3>{col.title}</h3>
                  <button
                    onClick={() => {
                      setActiveCategoryFilter(col.id);
                      showToast(`Showing ${col.title}`);
                      const featEl = document.getElementById("featured");
                      if (featEl) featEl.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="cbx-btn-navy"
                  >
                    {col.btnText}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TRUST CUES (3 Pillars) matching cyclebox.png */}
      <section className="cbx-section cbx-trust-section">
        <div className="cbx-wrap">
          <div className="cbx-section-head text-center">
            <h2 className="cbx-section-title">TRUST CUES</h2>
          </div>

          <div className="cbx-trust-grid">
            <div className="cbx-trust-card">
              <div className="cbx-trust-icon-box">
                <Award size={28} className="cbx-trust-icon" />
              </div>
              <div className="cbx-trust-info">
                <h3>EXPERT CURATED</h3>
                <p>Hand-picked by seasoned cyclists.</p>
              </div>
            </div>

            <div className="cbx-trust-card">
              <div className="cbx-trust-icon-box">
                <Zap size={28} className="cbx-trust-icon" />
              </div>
              <div className="cbx-trust-info">
                <h3>FAST & SECURE SHIPPING</h3>
                <p>Order tracking and reliable delivery.</p>
              </div>
            </div>

            <div className="cbx-trust-card">
              <div className="cbx-trust-icon-box">
                <RefreshCw size={28} className="cbx-trust-icon" />
              </div>
              <div className="cbx-trust-info">
                <h3>EASY RETURNS</h3>
                <p>Hassle-free 30-day return policy.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PROMOTIONAL RHYTHM / SEASONAL SAVINGS EVENT BANNER matching cyclebox.png */}
      <section className="cbx-promo-section" id="promo">
        <div className="cbx-wrap">
          <div className="cbx-promo-card">
            <div className="cbx-promo-visual">
              <div className="cbx-spotlight-effect" />
              <img src={promoJerseyImg} alt="Alpha Performance Jersey" />
            </div>

            <div className="cbx-promo-content">
              <span className="cbx-promo-eyebrow">PROMOTIONAL RHYTHM</span>
              <h3 className="cbx-promo-title">SEASONAL SAVINGS EVENT</h3>
              <h4 className="cbx-promo-subtitle">ALPHA PERFORMANCE JERSEY</h4>
              <p className="cbx-promo-discount">25% OFF SELECTED KIT</p>
              <button
                className="cbx-btn-pill-white"
                onClick={() => {
                  showToast("Applied 25% discount code ALPHA25 to your bag!");
                  handleAddToCart("shorts");
                }}
              >
                GET THE DEAL
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED PRODUCTS (Carousel with Arrows) matching cyclebox.png */}
      <section className="cbx-section cbx-featured-section" id="featured">
        <div className="cbx-wrap">
          <div className="cbx-section-head text-center">
            <h2 className="cbx-section-title">FEATURED PRODUCTS</h2>
          </div>

          <div className="cbx-featured-wrapper">
            <button
              className="cbx-carousel-arrow cbx-arrow-left"
              onClick={() => showToast("Browsing previous featured items")}
              aria-label="Previous products"
            >
              <ChevronLeft size={22} />
            </button>

            <div className="cbx-featured-grid">
              {filteredProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="cbx-product-card"
                  onClick={() => setSelectedProduct(prod)}
                >
                  <div className="cbx-prod-img-box">
                    <img src={prod.img} alt={prod.title} />
                    <button
                      className={`cbx-wish-btn ${wishlist[prod.id] ? "active" : ""}`}
                      onClick={(e) => handleToggleWishlist(prod.id, e)}
                      aria-label="Wishlist"
                    >
                      <Heart
                        size={15}
                        fill={wishlist[prod.id] ? "var(--cbx-orange-bright, #f97316)" : "none"}
                        color={wishlist[prod.id] ? "var(--cbx-orange-bright, #f97316)" : "var(--cbx-text-light, #64748b)"}
                      />
                    </button>
                  </div>

                  <div className="cbx-prod-body">
                    <h3 className="cbx-prod-title">{prod.title}</h3>
                    <p className="cbx-prod-desc">{prod.subtitle}</p>
                    <strong className="cbx-prod-price">${prod.price.toFixed(2)}</strong>

                    <div
                      className="cbx-prod-action-row"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="cbx-qty-input-box">
                        <input
                          type="number"
                          min="1"
                          max="99"
                          value={quantities[prod.id] || 1}
                          onChange={(e) =>
                            setQuantities({
                              ...quantities,
                              [prod.id]: Math.max(1, parseInt(e.target.value) || 1),
                            })
                          }
                          aria-label={`Quantity for ${prod.title}`}
                        />
                      </div>
                      <button
                        className="cbx-btn-navy cbx-btn-add"
                        onClick={(e) => handleAddToCart(prod.id, e)}
                      >
                        ADD TO CART
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              className="cbx-carousel-arrow cbx-arrow-right"
              onClick={() => showToast("Browsing next featured items")}
              aria-label="Next products"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      </section>

      {/* 6. CYCLING GUIDES (2 Cards) matching cyclebox.png */}
      <section className="cbx-section cbx-guides-section">
        <div className="cbx-wrap">
          <div className="cbx-section-head text-center">
            <h2 className="cbx-section-title">CYCLING GUIDES</h2>
          </div>

          <div className="cbx-guides-grid">
            {cyclingGuides.map((guide) => (
              <div key={guide.id} className="cbx-guide-card">
                <div className="cbx-guide-img">
                  <img src={guide.img} alt={guide.title} />
                </div>
                <div className="cbx-guide-body">
                  <h3>{guide.title}</h3>
                  <p>{guide.subtitle}</p>
                  <button
                    onClick={() => setSelectedGuide(guide)}
                    className="cbx-btn-navy cbx-btn-sm"
                  >
                    READ GUIDE
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FOOTER matching cyclebox.png */}
      <footer className="cbx-footer">
        <div className="cbx-wrap cbx-footer-grid">
          {/* Col 1: Newsletter Signup with Logo */}
          <div className="cbx-footer-news-col">
            <div className="cbx-brand">
              <CycleBoxLogo size={32} />
              <div className="cbx-brand-text">
                <span className="cbx-brand-title">CycleBox</span>
                <span className="cbx-brand-sub">Gear</span>
              </div>
            </div>

            <div className="cbx-footer-newsletter">
              <h4>STAY IN THE GEAR LOOP:</h4>
              <p>Get new arrivals & pro tips!</p>
              <form
                className="cbx-news-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  showToast("Subscribed! Check email for $20 off your first $150 order.");
                  setNewsletterEmail("");
                }}
              >
                <input
                  type="email"
                  required
                  placeholder="Email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  aria-label="Email subscription"
                />
                <button type="submit">SUBMIT</button>
              </form>
            </div>
          </div>

          {/* Col 2: Customer Service */}
          <div className="cbx-footer-col">
            <h4>CUSTOMER SERVICE</h4>
            <a
              href="#faqs"
              onClick={(e) => {
                e.preventDefault();
                showToast("FAQs & Warranty Portal");
              }}
            >
              FAQs
            </a>
            <a
              href="#shipping"
              onClick={(e) => {
                e.preventDefault();
                showToast("Free 2-Day Shipping on Orders $150+");
              }}
            >
              Shipping Policy
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                showToast("Contact our tech team: support@cycleboxgear.com");
              }}
            >
              Contact Us
            </a>
            <a
              href="#returns"
              onClick={(e) => {
                e.preventDefault();
                showToast("30-Day Hassle-Free Returns Policy");
              }}
            >
              Returns
            </a>
          </div>

          {/* Col 3: About */}
          <div className="cbx-footer-col">
            <h4>ABOUT CYCLEBOX</h4>
            <a
              href="#story"
              onClick={(e) => {
                e.preventDefault();
                showToast("Our 15-Year Cycling Heritage & Workshop");
              }}
            >
              Our Story
            </a>
            <a
              href="#team"
              onClick={(e) => {
                e.preventDefault();
                showToast("Meet the Master Mechanics & Racers");
              }}
            >
              Our Team
            </a>
            <a
              href="#careers"
              onClick={(e) => {
                e.preventDefault();
                showToast("Join our team of mechanics & gear experts");
              }}
            >
              Careers
            </a>
          </div>

          {/* Col 4: Social */}
          <div className="cbx-footer-col cbx-footer-social">
            <h4>SOCIAL</h4>
            <div className="cbx-social-icons">
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="Instagram"
                title="Instagram"
              >
                <span className="social-pill">📷</span>
              </a>
              <a
                href="#facebook"
                onClick={(e) => e.preventDefault()}
                aria-label="Facebook"
                title="Facebook"
              >
                <span className="social-pill">f</span>
              </a>
              <a
                href="#youtube"
                onClick={(e) => e.preventDefault()}
                aria-label="YouTube"
                title="YouTube"
              >
                <span className="social-pill">▶</span>
              </a>
            </div>
          </div>
        </div>

        {/* Subfooter */}
        <div className="cbx-subfooter">
          <div className="cbx-wrap">
            <p>© 2024 CycleBox Gear. All Rights Reserved.</p>
          </div>
        </div>
      </footer>

      {/* 8. SLIDE-OVER CART DRAWER */}
      <div
        className={`cbx-drawer-overlay ${isCartOpen ? "open" : ""}`}
        onClick={() => setIsCartOpen(false)}
      />
      <div className={`cbx-cart-drawer ${isCartOpen ? "open" : ""}`}>
        <div className="cbx-cart-head">
          <div className="cbx-cart-head-title">
            <ShoppingBag size={20} className="text-orange" />
            <h3>SHOPPING CART ({totalCartCount})</h3>
          </div>
          <button
            className="cbx-close-btn"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        {/* Free Shipping Meter */}
        <div className="cbx-shipping-meter">
          {amountToFreeShipping > 0 ? (
            <p>
              Add <strong>${amountToFreeShipping.toFixed(2)}</strong> more for{" "}
              <strong className="text-orange">FREE Express Shipping!</strong>
            </p>
          ) : (
            <p className="text-green font-bold">
              ✓ You unlocked FREE Express Shipping!
            </p>
          )}
          <div className="cbx-meter-bar">
            <div
              className="cbx-meter-fill"
              style={{
                width: `${Math.min(100, (cartSubtotal / 150) * 100)}%`,
              }}
            />
          </div>
        </div>

        <div className="cbx-cart-body">
          {totalCartCount > 0 ? (
            <div className="cbx-cart-list">
              {Object.entries(cart).map(([id, qty]) => {
                const prod = featuredProducts.find((p) => p.id === id);
                if (!prod) return null;
                return (
                  <div key={id} className="cbx-cart-item">
                    <img src={prod.img} alt={prod.title} />
                    <div className="cbx-cart-item-info">
                      <h4>{prod.title}</h4>
                      <strong className="cbx-cart-price">
                        ${(prod.price * qty).toFixed(2)}
                      </strong>
                      <div className="cbx-cart-qty-row">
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
                          className="cbx-trash-link"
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
            <div className="cbx-empty-cart">
              <ShoppingCart size={42} className="text-muted" />
              <h4>Your gear bag is empty</h4>
              <p>Explore road wheels, helmets, and pro maintenance tools.</p>
            </div>
          )}
        </div>

        {totalCartCount > 0 && (
          <div className="cbx-cart-foot">
            <div className="cbx-cart-total-row">
              <span>Subtotal:</span>
              <strong>${cartSubtotal.toFixed(2)}</strong>
            </div>
            <p className="cbx-shipping-calc">
              Taxes calculated at secure 256-bit checkout.
            </p>
            <button
              onClick={() => {
                setIsCartOpen(false);
                setCart({});
                showToast("Order placed successfully! Keep riding hard.");
              }}
              className="cbx-btn-orange full-w"
            >
              PROCEED TO CHECKOUT
            </button>
          </div>
        )}
      </div>

      {/* 9. SLIDE-OVER WISHLIST DRAWER */}
      <div
        className={`cbx-drawer-overlay ${isWishlistOpen ? "open" : ""}`}
        onClick={() => setIsWishlistOpen(false)}
      />
      <div className={`cbx-cart-drawer ${isWishlistOpen ? "open" : ""}`}>
        <div className="cbx-cart-head">
          <div className="cbx-cart-head-title">
            <Heart size={20} className="text-orange" />
            <h3>SAVED GEAR ({totalWishlistCount})</h3>
          </div>
          <button
            className="cbx-close-btn"
            onClick={() => setIsWishlistOpen(false)}
            aria-label="Close wishlist"
          >
            <X size={20} />
          </button>
        </div>

        <div className="cbx-cart-body">
          {totalWishlistCount > 0 ? (
            <div className="cbx-cart-list">
              {Object.entries(wishlist)
                .filter(([_, a]) => a)
                .map(([id]) => {
                  const prod = featuredProducts.find((p) => p.id === id);
                  if (!prod) return null;
                  return (
                    <div key={id} className="cbx-cart-item">
                      <img src={prod.img} alt={prod.title} />
                      <div className="cbx-cart-item-info">
                        <h4>{prod.title}</h4>
                        <strong className="cbx-cart-price">
                          ${prod.price.toFixed(2)}
                        </strong>
                        <button
                          className="cbx-btn-navy cbx-btn-sm mt-2"
                          onClick={() => {
                            handleAddToCart(id);
                            handleToggleWishlist(id);
                          }}
                        >
                          MOVE TO CART
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          ) : (
            <div className="cbx-empty-cart">
              <Heart size={42} className="text-muted" />
              <h4>No gear saved</h4>
              <p>Click the heart icon on any gear item to save for later.</p>
            </div>
          )}
        </div>
      </div>

      {/* 10. QUICK VIEW PRODUCT MODAL */}
      {selectedProduct && (
        <div className="cbx-modal-backdrop" onClick={() => setSelectedProduct(null)}>
          <div className="cbx-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              className="cbx-modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="cbx-modal-grid">
              <div className="cbx-modal-img">
                <img src={selectedProduct.img} alt={selectedProduct.title} />
              </div>
              <div className="cbx-modal-info">
                <span className="cbx-pill">{selectedProduct.category}</span>
                <h2>{selectedProduct.title}</h2>
                <p className="cbx-modal-desc">{selectedProduct.description}</p>

                <div className="cbx-modal-price-row">
                  <strong>${selectedProduct.price.toFixed(2)}</strong>
                  <span>${selectedProduct.origPrice.toFixed(2)}</span>
                </div>

                <div className="cbx-features-list">
                  <div>
                    <Check size={14} className="text-orange" /> UCI Approved for Competition
                  </div>
                  <div>
                    <Check size={14} className="text-orange" /> Lifetime Crash Replacement Policy
                  </div>
                  <div>
                    <Check size={14} className="text-orange" /> 30-Day Ride Satisfaction Guarantee
                  </div>
                </div>

                <button
                  className="cbx-btn-orange full-w"
                  onClick={() => {
                    handleAddToCart(selectedProduct.id);
                    setSelectedProduct(null);
                  }}
                >
                  ADD TO CART • ${selectedProduct.price.toFixed(2)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 11. CUSTOM BIKE CONFIGURATOR STUDIO MODAL */}
      {isBuilderOpen && (
        <div className="cbx-modal-backdrop" onClick={() => setIsBuilderOpen(false)}>
          <div className="cbx-modal-card cbx-builder-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              className="cbx-modal-close"
              onClick={() => setIsBuilderOpen(false)}
              aria-label="Close configurator"
            >
              <X size={20} />
            </button>

            <div className="cbx-builder-head">
              <span className="cbx-eyebrow text-orange">PRO COMPONENT STUDIO</span>
              <h2>CUSTOM BIKE CONFIGURATOR</h2>
              <p>Build your dream race rig with hand-selected frame, electronic groupset, and deep-section carbon hoops.</p>
            </div>

            <div className="cbx-builder-grid">
              {/* Left Controls */}
              <div className="cbx-builder-controls">
                {/* 1. Frame Selection */}
                <div className="cbx-build-step">
                  <h4>1. Choose Carbon Frame</h4>
                  <div className="cbx-options-list">
                    {bikeFrameOptions.map((f) => (
                      <div
                        key={f.id}
                        className={`cbx-option-card ${selectedFrame.id === f.id ? "active" : ""}`}
                        onClick={() => setSelectedFrame(f)}
                      >
                        <div>
                          <strong>{f.name}</strong>
                          <small>Weight: {f.weight} • Toray T1000 Carbon</small>
                        </div>
                        <span className="cbx-opt-price">${f.price.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Groupset Selection */}
                <div className="cbx-build-step">
                  <h4>2. Drivetrain & Brakes</h4>
                  <div className="cbx-options-list">
                    {groupsetOptions.map((g) => (
                      <div
                        key={g.id}
                        className={`cbx-option-card ${selectedGroupset.id === g.id ? "active" : ""}`}
                        onClick={() => setSelectedGroupset(g)}
                      >
                        <div>
                          <strong>{g.name}</strong>
                          <small>Hydraulic Disc Brakes Included</small>
                        </div>
                        <span className="cbx-opt-price">+${g.price.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Summary */}
              <div className="cbx-build-summary">
                <h3>YOUR CUSTOM RIG SPEC</h3>

                <div className="cbx-spec-row">
                  <span>Frame</span>
                  <strong>{selectedFrame.name}</strong>
                </div>
                <div className="cbx-spec-row">
                  <span>Drivetrain</span>
                  <strong>{selectedGroupset.name}</strong>
                </div>
                <div className="cbx-spec-row">
                  <span>Wheelset</span>
                  <strong>{selectedWheelset}</strong>
                </div>
                <div className="cbx-spec-row">
                  <span>Pro Workshop Assembly</span>
                  <strong className="text-orange">FREE ($250 Value)</strong>
                </div>

                <div className="cbx-build-total-box">
                  <div>
                    <small>Estimated Build Total</small>
                    <strong>${customBuildTotal.toLocaleString()}.00</strong>
                  </div>
                  <button
                    onClick={() => {
                      showToast(`Custom Build (${selectedFrame.name}) added to cart!`);
                      setIsBuilderOpen(false);
                      setIsCartOpen(true);
                    }}
                    className="cbx-btn-orange"
                  >
                    ORDER CUSTOM BIKE
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 12. BIKE FIT CALCULATOR MODAL */}
      {isFitModalOpen && (
        <div className="cbx-modal-backdrop" onClick={() => setIsFitModalOpen(false)}>
          <div className="cbx-modal-card cbx-fit-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              className="cbx-modal-close"
              onClick={() => setIsFitModalOpen(false)}
              aria-label="Close calculator"
            >
              <X size={20} />
            </button>

            <div className="cbx-fit-content">
              <span className="cbx-eyebrow text-orange">CYCLEBOX LABS</span>
              <h2>BICYCLE SIZE & GEOMETRY FIT CALCULATOR</h2>
              <p>Find your optimal road or trail frame size based on height and inseam measurements.</p>

              <div className="cbx-fit-form">
                <div className="cbx-form-group">
                  <label>Rider Height</label>
                  <select className="cbx-select">
                    <option>5'6" – 5'8" (168 – 173 cm) ➔ Frame 52cm (S)</option>
                    <option>5'8" – 5'10" (173 – 178 cm) ➔ Frame 54cm (M)</option>
                    <option>5'10" – 6'0" (178 – 183 cm) ➔ Frame 56cm (L)</option>
                    <option>6'0" – 6'3" (183 – 190 cm) ➔ Frame 58cm (XL)</option>
                  </select>
                </div>

                <div className="cbx-form-group">
                  <label>Riding Style</label>
                  <select className="cbx-select">
                    <option>Aero Race / Aggressive Forward</option>
                    <option>Endurance Gran Fondo / Balanced Comfort</option>
                    <option>Gravel Adventure / Upright Stability</option>
                  </select>
                </div>

                <button
                  className="cbx-btn-navy full-w"
                  onClick={() => {
                    setIsFitModalOpen(false);
                    showToast("Geometry matched: 54cm Medium Aero Frame with 100mm Stem!");
                  }}
                >
                  APPLY FIT TO BROWSE
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 13. CYCLING GUIDE VIEWER MODAL */}
      {selectedGuide && (
        <div className="cbx-modal-backdrop" onClick={() => setSelectedGuide(null)}>
          <div className="cbx-modal-card cbx-guide-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              className="cbx-modal-close"
              onClick={() => setSelectedGuide(null)}
              aria-label="Close guide"
            >
              <X size={20} />
            </button>

            <div className="cbx-guide-modal-head">
              <span className="cbx-pill">{selectedGuide.readTime}</span>
              <h2>{selectedGuide.title}</h2>
              <small>By {selectedGuide.author}</small>
            </div>

            <div className="cbx-guide-modal-img">
              <img src={selectedGuide.img} alt={selectedGuide.title} />
            </div>

            <div className="cbx-guide-modal-body">
              {selectedGuide.content.map((p: string, idx: number) => (
                <div key={idx} className="cbx-guide-step-block">
                  <p>{p}</p>
                </div>
              ))}
            </div>

            <div className="cbx-guide-modal-foot">
              <button
                className="cbx-btn-navy"
                onClick={() => {
                  setSelectedGuide(null);
                  showToast("Saved guide to your rider notebook!");
                }}
              >
                SAVE GUIDE FOR LATER
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default CycleBoxGear;

const pageStyles = `
/* ==========================================================================
   CYCLEBOX GEAR - PREMIUM CYCLING EQUIPMENT & E-COMMERCE
   Pixel-perfect design system matching master mockup cyclebox.png
   ========================================================================== */

.cbx-site,
.cbx-site *,
.cbx-site *::before,
.cbx-site *::after {
  box-sizing: border-box;
}

.cbx-site {
  --cbx-navy: #0f172a;
  --cbx-navy-dark: #020617;
  --cbx-navy-light: #1e293b;
  --cbx-orange: #ea580c;
  --cbx-orange-bright: #f97316;
  --cbx-orange-hover: #c2410c;
  --cbx-green: #16a34a;
  --cbx-green-banner: #143d31;
  --cbx-green-dark: #0f2e25;
  --cbx-btn-contrast: #ffffff;
  --cbx-logo-stroke: #1e293b;
  --cbx-cream-bg: #f9f7f2;
  --cbx-card-bg: #ffffff;
  --cbx-sand: #f1ede4;
  --cbx-sand-light: #f5f3ec;
  --cbx-text-main: #0f172a;
  --cbx-text-muted: #475569;
  --cbx-text-light: #64748b;
  --cbx-border: #e6e2d8;
  --cbx-border-soft: #ede9e0;
  --cbx-radius-pill: 9999px;
  --cbx-radius-lg: 14px;
  --cbx-radius-md: 8px;
  --cbx-radius-sm: 4px;
  --cbx-font: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --cbx-heading-font: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background-color: var(--cbx-cream-bg);
  color: var(--cbx-text-main);
  color-scheme: light;
  font-family: var(--cbx-font);
  min-height: 100vh;
  width: 100%;
  overflow-x: clip;
  position: relative;
  outline: none;
  font-size: 15px;
  line-height: 1.5;
}

.cbx-wrap {
  width: min(1080px, calc(100% - 48px));
  max-width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}

.cbx-site .text-orange { color: var(--cbx-orange-bright) !important; }
.cbx-site .text-green { color: var(--cbx-green, #16a34a) !important; }
.cbx-site .text-muted { color: var(--cbx-text-muted) !important; }
.cbx-site .font-bold { font-weight: 800 !important; }
.cbx-site .full-w { width: 100% !important; }
.cbx-site .mt-2 { margin-top: 8px !important; }

/* ==========================================================================
   TOAST NOTIFICATION
   ========================================================================== */
.cbx-toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  background: var(--cbx-navy);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
  padding: 12px 22px;
  border-radius: var(--cbx-radius-pill);
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13.5px;
  font-weight: 700;
  z-index: 2100;
  animation: cbxSlideUp 0.3s ease;
}

@keyframes cbxSlideUp {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* ==========================================================================
   TOP ANNOUNCEMENT BAR matching cyclebox.png
   ========================================================================== */
.cbx-topbar {
  background: #111827;
  color: #f8fafc;
  font-size: 11.5px;
  font-weight: 600;
  padding: 6px 0;
  letter-spacing: 0.2px;
}

.cbx-topbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.cbx-topbar-center {
  flex: 1;
  text-align: center;
}

.cbx-topbar-center strong {
  color: var(--cbx-orange-bright);
}

.cbx-topbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.cbx-topbar-right a {
  color: #cbd5e1;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  transition: color 0.2s ease;
}

.cbx-topbar-right a:hover {
  color: #ffffff;
}

.cbx-topbar-sep {
  opacity: 0.3;
}

/* ==========================================================================
   MAIN HEADER NAVBAR matching cyclebox.png
   ========================================================================== */
.cbx-header {
  background: var(--cbx-card-bg);
  border-bottom: 1px solid var(--cbx-border);
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.03);
}

.cbx-header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 66px;
  gap: 20px;
}

.cbx-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  flex-shrink: 0;
}

.cbx-brand-text {
  display: flex;
  flex-direction: column;
}

.cbx-brand-title {
  font-size: 20px;
  font-weight: 900;
  color: var(--cbx-navy);
  letter-spacing: -0.4px;
  line-height: 1;
}

.cbx-brand-sub {
  font-size: 11px;
  font-weight: 800;
  color: var(--cbx-text-main);
  letter-spacing: 0.5px;
  margin-top: 2px;
}

.cbx-nav-links {
  display: flex;
  align-items: center;
  gap: 24px;
}

.cbx-nav-link {
  background: none;
  border: none;
  color: var(--cbx-text-main);
  font-size: 13.5px;
  font-weight: 600;
  padding: 6px 0;
  cursor: pointer;
  transition: color 0.2s ease;
  white-space: nowrap;
}

.cbx-nav-link:hover,
.cbx-nav-link.active {
  color: var(--cbx-navy);
  font-weight: 800;
}

.cbx-custom-pill {
  color: var(--cbx-orange) !important;
  font-weight: 700 !important;
}

.cbx-nav-actions {
  display: flex;
  align-items: center;
  gap: 14px;
}

.cbx-icon-btn {
  background: none;
  border: none;
  color: var(--cbx-navy);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
  border-radius: var(--cbx-radius-sm);
  transition: color 0.2s ease;
}

.cbx-icon-btn:hover {
  color: var(--cbx-orange);
}

.cbx-badge-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.cbx-badge {
  position: absolute;
  top: -7px;
  right: -9px;
  background: var(--cbx-navy);
  color: #ffffff;
  font-size: 9.5px;
  font-weight: 800;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: grid;
  place-items: center;
}

.cbx-badge-orange {
  background: var(--cbx-orange-bright);
}

.cbx-mobile-toggle {
  display: none;
  background: none;
  border: none;
  flex-direction: column;
  gap: 4px;
  padding: 6px;
  cursor: pointer;
}

.cbx-bar {
  width: 20px;
  height: 2px;
  background: var(--cbx-navy);
  border-radius: 2px;
}

/* Mobile Search Row */
.cbx-header-search-row {
  display: none;
  padding: 8px 0 10px;
  background: var(--cbx-card-bg);
  border-top: 1px solid var(--cbx-border-soft);
}

.cbx-search-input-box {
  display: flex;
  align-items: center;
  background: var(--cbx-sand-light);
  border: 1px solid var(--cbx-border);
  border-radius: var(--cbx-radius-pill);
  padding: 5px 12px;
  gap: 8px;
}

.cbx-search-icon {
  color: var(--cbx-text-light);
  flex-shrink: 0;
}

.cbx-search-input-box input {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  font-size: 13px;
  color: var(--cbx-text-main);
  padding: 4px 0;
}

.cbx-search-clear {
  background: none;
  border: none;
  color: var(--cbx-text-light);
  cursor: pointer;
  padding: 2px;
}

/* ==========================================================================
   OFF-CANVAS MOBILE DRAWER
   ========================================================================== */
.cbx-drawer-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);
  z-index: 1400;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.28s ease;
}

.cbx-drawer-overlay.open {
  opacity: 1;
  pointer-events: auto;
}

.cbx-mobile-drawer {
  position: fixed;
  top: 0;
  left: 0;
  width: min(320px, 85vw);
  height: 100vh;
  background: var(--cbx-card-bg);
  z-index: 1500;
  display: flex;
  flex-direction: column;
  transform: translateX(-100%);
  transition: transform 0.32s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 12px 0 40px rgba(0, 0, 0, 0.18);
  overflow-y: auto;
}

.cbx-mobile-drawer.open {
  transform: translateX(0);
}

.cbx-drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 20px;
  border-bottom: 1px solid var(--cbx-border);
  background: var(--cbx-sand-light);
}

.cbx-close-btn {
  background: none;
  border: none;
  color: var(--cbx-text-main);
  cursor: pointer;
  padding: 4px;
}

.cbx-drawer-links {
  display: flex;
  flex-direction: column;
  padding: 8px 0;
  flex: 1;
}

.cbx-drawer-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 13px 22px;
  background: none;
  border: none;
  border-bottom: 1px solid var(--cbx-border-soft);
  text-align: left;
  font-size: 14px;
  font-weight: 600;
  color: var(--cbx-text-main);
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.cbx-drawer-link:hover,
.cbx-drawer-link:active {
  background: var(--cbx-sand-light);
  color: var(--cbx-orange);
}

.cbx-drawer-foot {
  padding: 16px 20px;
  border-top: 1px solid var(--cbx-border);
  background: var(--cbx-sand-light);
}

/* ==========================================================================
   1. HERO SECTION matching cyclebox.png
   ========================================================================== */
.cbx-hero-section {
  padding: 24px 0 28px;
}

.cbx-hero-card {
  position: relative;
  border-radius: var(--cbx-radius-lg);
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  aspect-ratio: 636 / 247;
  min-height: 250px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.cbx-hero-bg-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 1;
}

.cbx-hero-overlay {
  position: absolute;
  inset: 0;
  background: rgba(15, 23, 42, 0.18);
  z-index: 2;
}

.cbx-hero-content {
  position: relative;
  z-index: 3;
  padding: 20px;
  max-width: 620px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.cbx-hero-title {
  font-size: clamp(24px, 4.4vw, 36px);
  font-weight: 900;
  color: #ffffff;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  margin: 0 0 6px;
  line-height: 1.15;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.4);
}

.cbx-hero-subtitle {
  font-size: clamp(12px, 1.8vw, 14.5px);
  font-weight: 500;
  color: #f1f5f9;
  margin: 0 0 16px;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.45);
}

.cbx-hero-cta-btn {
  background: #ea580c;
  color: #ffffff;
  text-decoration: none;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  padding: 10px 22px;
  border-radius: var(--cbx-radius-sm);
  display: inline-block;
  box-shadow: 0 4px 14px rgba(234, 88, 12, 0.4);
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.cbx-hero-cta-btn:hover {
  background: #c2410c;
  transform: translateY(-2px);
}

/* ==========================================================================
   2. CLEAR COLLECTIONS matching cyclebox.png
   ========================================================================== */
.cbx-section {
  padding: 28px 0;
}

.cbx-section-head {
  margin-bottom: 18px;
}

.cbx-section-head.text-center {
  text-align: center;
}

.cbx-section-title {
  font-size: 17px;
  font-weight: 900;
  color: var(--cbx-navy);
  letter-spacing: 0.8px;
  text-transform: uppercase;
  margin: 0;
}

.cbx-collections-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.cbx-collection-card {
  background: var(--cbx-card-bg);
  border: 1px solid var(--cbx-border);
  border-radius: var(--cbx-radius-md);
  padding: 14px;
  text-align: center;
  display: flex;
  flex-direction: column;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.cbx-collection-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
}

.cbx-col-img-wrap {
  width: 100%;
  aspect-ratio: 153 / 88;
  border-radius: var(--cbx-radius-sm);
  overflow: hidden;
  background: #f8fafc;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cbx-col-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.cbx-collection-card:hover .cbx-col-img-wrap img {
  transform: scale(1.05);
}

.cbx-col-body {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.cbx-col-body h3 {
  font-size: 13px;
  font-weight: 800;
  color: var(--cbx-navy);
  letter-spacing: 0.3px;
  text-transform: uppercase;
  margin: 0 0 12px;
}

.cbx-btn-navy {
  background: #1e293b;
  color: #ffffff;
  border: none;
  border-radius: var(--cbx-radius-sm);
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.5px;
  padding: 8px 14px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  margin-top: auto;
  text-transform: uppercase;
}

.cbx-btn-navy:hover {
  background: #0f172a;
}

.cbx-btn-sm {
  padding: 6px 12px;
  font-size: 11px;
}

/* ==========================================================================
   3. TRUST CUES matching cyclebox.png
   ========================================================================== */
.cbx-trust-section {
  padding: 24px 0 28px;
}

.cbx-trust-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.cbx-trust-card {
  display: flex;
  align-items: center;
  gap: 14px;
  text-align: left;
}

.cbx-trust-icon-box {
  color: var(--cbx-navy);
  flex-shrink: 0;
}

.cbx-trust-info h3 {
  font-size: 13px;
  font-weight: 900;
  color: var(--cbx-navy);
  letter-spacing: 0.4px;
  text-transform: uppercase;
  margin: 0 0 2px;
}

.cbx-trust-info p {
  font-size: 12px;
  color: var(--cbx-text-muted);
  margin: 0;
}

/* ==========================================================================
   4. PROMOTIONAL RHYTHM / SAVINGS EVENT BANNER matching cyclebox.png
   ========================================================================== */
.cbx-promo-section {
  padding: 16px 0 28px;
}

.cbx-promo-card {
  background: #143d31;
  border-radius: var(--cbx-radius-lg);
  overflow: hidden;
  display: grid;
  grid-template-columns: 200px 1fr;
  align-items: center;
  padding: 24px 36px;
  gap: 32px;
  color: #ffffff;
  box-shadow: 0 8px 24px rgba(20, 61, 49, 0.2);
}

.cbx-promo-visual {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cbx-spotlight-effect {
  position: absolute;
  top: -20px;
  width: 140px;
  height: 40px;
  background: radial-gradient(ellipse at center, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0) 70%);
  border-radius: 50%;
  pointer-events: none;
}

.cbx-promo-visual img {
  width: 155px;
  height: 110px;
  object-fit: contain;
  filter: drop-shadow(0 10px 15px rgba(0, 0, 0, 0.3));
}

.cbx-promo-content {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.cbx-promo-eyebrow {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1.5px;
  color: #a7f3d0;
  text-transform: uppercase;
  margin-bottom: 4px;
}

.cbx-promo-title {
  font-size: 20px;
  font-weight: 900;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  margin: 0 0 2px;
  line-height: 1.15;
}

.cbx-promo-subtitle {
  font-size: 16px;
  font-weight: 800;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  margin: 0 0 4px;
}

.cbx-promo-discount {
  font-size: 13.5px;
  font-weight: 700;
  color: #ecfdf5;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  margin: 0 0 14px;
}

.cbx-btn-pill-white {
  background: var(--cbx-card-bg);
  color: var(--cbx-navy);
  border: none;
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.5px;
  padding: 8px 22px;
  border-radius: var(--cbx-radius-pill);
  cursor: pointer;
  transition: transform 0.2s ease, background-color 0.2s ease;
  text-transform: uppercase;
}

.cbx-btn-pill-white:hover {
  background: #f1f5f9;
  transform: translateY(-2px);
}

/* ==========================================================================
   5. FEATURED PRODUCTS matching cyclebox.png
   ========================================================================== */
.cbx-featured-section {
  padding: 20px 0 28px;
}

.cbx-featured-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
}

.cbx-carousel-arrow {
  background: none;
  border: none;
  color: var(--cbx-text-light);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
  transition: color 0.2s ease;
  flex-shrink: 0;
}

.cbx-carousel-arrow:hover {
  color: var(--cbx-navy);
}

.cbx-featured-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  flex: 1;
}

.cbx-product-card {
  background: var(--cbx-card-bg);
  border: 1px solid var(--cbx-border);
  border-radius: var(--cbx-radius-md);
  padding: 14px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.cbx-product-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
}

.cbx-prod-img-box {
  width: 100%;
  aspect-ratio: 130 / 88;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  margin-bottom: 12px;
}

.cbx-prod-img-box img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.cbx-product-card:hover .cbx-prod-img-box img {
  transform: scale(1.05);
}

.cbx-wish-btn {
  position: absolute;
  top: 0;
  right: 0;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  display: grid;
  place-items: center;
}

.cbx-prod-body {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.cbx-prod-title {
  font-size: 12.5px;
  font-weight: 800;
  color: var(--cbx-navy);
  margin: 0 0 4px;
  line-height: 1.25;
}

.cbx-prod-desc {
  font-size: 10.5px;
  color: var(--cbx-text-muted);
  line-height: 1.35;
  margin: 0 0 8px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  height: 28px;
}

.cbx-prod-price {
  font-size: 13.5px;
  font-weight: 900;
  color: var(--cbx-navy);
  margin-bottom: 10px;
}

.cbx-prod-action-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: auto;
}

.cbx-qty-input-box input {
  width: 38px;
  height: 32px;
  text-align: center;
  border: 1px solid var(--cbx-border);
  border-radius: var(--cbx-radius-sm);
  font-size: 12px;
  font-weight: 700;
  background: #f8fafc;
  outline: none;
}

.cbx-qty-input-box input:focus {
  border-color: var(--cbx-navy);
}

.cbx-btn-add {
  flex: 1;
  padding: 8px;
  font-size: 11px;
}

/* ==========================================================================
   6. CYCLING GUIDES matching cyclebox.png
   ========================================================================== */
.cbx-guides-section {
  padding: 20px 0 44px;
}

.cbx-guides-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.cbx-guide-card {
  background: var(--cbx-card-bg);
  border: 1px solid var(--cbx-border);
  border-radius: var(--cbx-radius-md);
  overflow: hidden;
  display: grid;
  grid-template-columns: 146px 1fr;
  align-items: center;
  padding: 16px;
  gap: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
}

.cbx-guide-img {
  width: 146px;
  height: 92px;
  border-radius: var(--cbx-radius-sm);
  overflow: hidden;
  flex-shrink: 0;
}

.cbx-guide-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.cbx-guide-card:hover .cbx-guide-img img {
  transform: scale(1.05);
}

.cbx-guide-body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.cbx-guide-body h3 {
  font-size: 13.5px;
  font-weight: 900;
  color: var(--cbx-navy);
  letter-spacing: 0.3px;
  margin: 0 0 4px;
  line-height: 1.25;
}

.cbx-guide-body p {
  font-size: 11.5px;
  color: var(--cbx-text-muted);
  margin: 0 0 10px;
  line-height: 1.35;
}

/* ==========================================================================
   7. FOOTER matching cyclebox.png
   ========================================================================== */
.cbx-footer {
  background: var(--cbx-cream-bg);
  border-top: 1px solid var(--cbx-border);
  padding: 44px 0 0;
}

.cbx-footer-grid {
  display: grid;
  grid-template-columns: 1.3fr 1fr 1fr 0.8fr;
  gap: 32px;
  padding-bottom: 36px;
}

.cbx-footer-news-col .cbx-brand {
  margin-bottom: 14px;
}

.cbx-footer-newsletter h4 {
  font-size: 12.5px;
  font-weight: 900;
  color: var(--cbx-navy);
  letter-spacing: 0.5px;
  text-transform: uppercase;
  margin: 0 0 2px;
}

.cbx-footer-newsletter p {
  font-size: 11.5px;
  color: var(--cbx-text-muted);
  margin: 0 0 12px;
}

.cbx-news-form {
  display: flex;
  gap: 6px;
  max-width: 280px;
}

.cbx-news-form input {
  flex: 1;
  background: var(--cbx-card-bg);
  border: 1px solid var(--cbx-border);
  border-radius: var(--cbx-radius-sm);
  padding: 7px 12px;
  font-size: 12px;
  outline: none;
}

.cbx-news-form input:focus {
  border-color: var(--cbx-navy);
}

.cbx-news-form button {
  background: #1e293b;
  color: #ffffff;
  border: none;
  border-radius: var(--cbx-radius-sm);
  padding: 7px 14px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.cbx-news-form button:hover {
  background: #0f172a;
}

.cbx-footer-col h4 {
  font-size: 12.5px;
  font-weight: 900;
  color: var(--cbx-navy);
  letter-spacing: 0.5px;
  text-transform: uppercase;
  margin: 0 0 14px;
}

.cbx-footer-col a {
  display: block;
  font-size: 12px;
  color: var(--cbx-text-muted);
  text-decoration: none;
  margin-bottom: 8px;
  transition: color 0.2s ease;
}

.cbx-footer-col a:hover {
  color: var(--cbx-orange);
}

.cbx-social-icons {
  display: flex;
  gap: 10px;
}

.cbx-social-icons a {
  display: inline-flex;
  text-decoration: none;
}

.social-pill {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--cbx-card-bg);
  border: 1px solid var(--cbx-border);
  display: grid;
  place-items: center;
  font-size: 12px;
  color: var(--cbx-navy);
  transition: all 0.2s ease;
}

.social-pill:hover {
  background: var(--cbx-navy);
  color: #ffffff;
}

.cbx-subfooter {
  border-top: 1px solid var(--cbx-border-soft);
  padding: 16px 0;
  text-align: center;
}

.cbx-subfooter p {
  font-size: 11px;
  color: var(--cbx-text-light);
  margin: 0;
}

/* ==========================================================================
   8. SLIDE-OVER DRAWERS (CART & WISHLIST)
   ========================================================================== */
.cbx-cart-drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: min(380px, 92vw);
  height: 100vh;
  background: var(--cbx-card-bg);
  z-index: 1500;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: -10px 0 40px rgba(0, 0, 0, 0.16);
}

.cbx-cart-drawer.open {
  transform: translateX(0);
}

.cbx-cart-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 20px;
  border-bottom: 1px solid var(--cbx-border);
}

.cbx-cart-head-title {
  display: flex;
  align-items: center;
  gap: 8px;
}

.cbx-cart-head-title h3,
.cbx-cart-head h3 {
  font-size: 14.5px;
  font-weight: 900;
  letter-spacing: 0.5px;
  margin: 0;
}

.cbx-shipping-meter {
  background: var(--cbx-sand-light);
  padding: 10px 20px;
  border-bottom: 1px solid var(--cbx-border);
  font-size: 12px;
}

.cbx-shipping-meter p {
  margin: 0 0 6px;
}

.cbx-meter-bar {
  height: 5px;
  background: var(--cbx-border);
  border-radius: 3px;
  overflow: hidden;
}

.cbx-meter-fill {
  height: 100%;
  background: var(--cbx-orange);
  border-radius: 3px;
  transition: width 0.3s ease;
}

.cbx-cart-body {
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px;
}

.cbx-cart-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.cbx-cart-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--cbx-border-soft);
}

.cbx-cart-item img {
  width: 54px;
  height: 54px;
  object-fit: contain;
  background: #f8fafc;
  border-radius: var(--cbx-radius-sm);
}

.cbx-cart-item-info {
  flex: 1;
}

.cbx-cart-item-info h4 {
  font-size: 12.5px;
  font-weight: 800;
  margin: 0 0 2px;
  line-height: 1.25;
}

.cbx-cart-price {
  font-size: 13px;
  font-weight: 900;
  color: var(--cbx-navy);
}

.cbx-cart-qty-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 6px;
}

.cbx-cart-qty-row button {
  width: 22px;
  height: 22px;
  border-radius: 4px;
  background: var(--cbx-sand);
  border: 1px solid var(--cbx-border);
  cursor: pointer;
  display: grid;
  place-items: center;
}

.cbx-cart-qty-row span {
  font-size: 11px;
  font-weight: 800;
  padding: 0 4px;
}

.cbx-trash-link {
  background: none !important;
  border: none !important;
  color: var(--cbx-text-light);
  margin-left: 6px;
}

.cbx-trash-link:hover {
  color: #ef4444;
}

.cbx-empty-cart {
  text-align: center;
  padding: 48px 16px;
}

.cbx-empty-cart h4 {
  font-size: 15px;
  font-weight: 800;
  margin: 12px 0 4px;
}

.cbx-empty-cart p {
  font-size: 12px;
  color: var(--cbx-text-muted);
  margin: 0;
}

.cbx-cart-foot {
  padding: 16px 20px;
  border-top: 1px solid var(--cbx-border);
  background: var(--cbx-card-bg);
}

.cbx-cart-total-row {
  display: flex;
  justify-content: space-between;
  font-size: 14.5px;
  font-weight: 800;
  margin-bottom: 4px;
}

.cbx-shipping-calc {
  font-size: 11px;
  color: var(--cbx-text-muted);
  margin: 0 0 12px;
}

.cbx-btn-orange {
  background: var(--cbx-orange);
  color: #ffffff;
  border: none;
  border-radius: var(--cbx-radius-sm);
  padding: 11px 20px;
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.2s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.cbx-btn-orange:hover {
  background: var(--cbx-orange-hover);
}

/* ==========================================================================
   9. MODALS (QUICK VIEW, CONFIGURATOR, FIT, GUIDES)
   ========================================================================== */
.cbx-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(4px);
  z-index: 2000;
  display: grid;
  place-items: center;
  padding: 20px;
  animation: cbxFadeIn 0.25s ease;
}

@keyframes cbxFadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.cbx-modal-card {
  background: var(--cbx-card-bg);
  border-radius: var(--cbx-radius-lg);
  position: relative;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
  animation: cbxScaleUp 0.25s ease;
  width: min(720px, 94vw);
  padding: 28px;
}

@keyframes cbxScaleUp {
  from { transform: scale(0.96); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.cbx-modal-close {
  position: absolute;
  top: 16px;
  right: 16px;
  background: var(--cbx-sand);
  border: 1px solid var(--cbx-border);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  cursor: pointer;
  z-index: 10;
}

/* Quick View */
.cbx-modal-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 24px;
}

.cbx-modal-img {
  background: #f8fafc;
  border-radius: var(--cbx-radius-md);
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cbx-modal-img img {
  max-width: 100%;
  max-height: 240px;
  object-fit: contain;
}

.cbx-pill {
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  color: var(--cbx-orange);
  letter-spacing: 0.5px;
}

.cbx-modal-info h2 {
  font-size: 20px;
  font-weight: 900;
  margin: 4px 0 8px;
}

.cbx-modal-desc {
  font-size: 12.5px;
  color: var(--cbx-text-muted);
  line-height: 1.5;
  margin: 0 0 14px;
}

.cbx-modal-price-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 16px;
}

.cbx-modal-price-row strong {
  font-size: 20px;
  font-weight: 900;
  color: var(--cbx-navy);
}

.cbx-modal-price-row span {
  font-size: 13.5px;
  color: var(--cbx-text-light);
  text-decoration: line-through;
}

.cbx-features-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12px;
  color: var(--cbx-text-main);
  margin-bottom: 20px;
}

.cbx-features-list div {
  display: flex;
  align-items: center;
  gap: 6px;
}

/* Custom Builder Modal */
.cbx-builder-modal-card {
  width: min(880px, 95vw);
}

.cbx-builder-head {
  text-align: center;
  margin-bottom: 20px;
}

.cbx-builder-head h2 {
  font-size: 22px;
  font-weight: 900;
  margin: 4px 0 6px;
}

.cbx-builder-head p {
  font-size: 12.5px;
  color: var(--cbx-text-muted);
  margin: 0;
}

.cbx-eyebrow {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.cbx-builder-grid {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 24px;
}

.cbx-build-step {
  margin-bottom: 18px;
}

.cbx-build-step h4 {
  font-size: 13.5px;
  font-weight: 800;
  margin: 0 0 8px;
}

.cbx-options-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cbx-option-card {
  background: var(--cbx-sand-light);
  border: 1px solid var(--cbx-border);
  border-radius: var(--cbx-radius-sm);
  padding: 10px 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.cbx-option-card.active {
  border-color: var(--cbx-navy);
  background: var(--cbx-card-bg);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.cbx-option-card strong {
  font-size: 13px;
  display: block;
}

.cbx-option-card small {
  font-size: 11px;
  color: var(--cbx-text-muted);
}

.cbx-opt-price {
  font-size: 12.5px;
  font-weight: 800;
  color: var(--cbx-navy);
}

.cbx-build-summary {
  background: var(--cbx-sand-light);
  border: 1px solid var(--cbx-border);
  border-radius: var(--cbx-radius-md);
  padding: 18px;
  display: flex;
  flex-direction: column;
}

.cbx-build-summary h3 {
  font-size: 14.5px;
  font-weight: 900;
  margin: 0 0 14px;
  letter-spacing: 0.5px;
}

.cbx-spec-row {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  padding: 6px 0;
  border-bottom: 1px solid var(--cbx-border-soft);
}

.cbx-spec-row span {
  color: var(--cbx-text-muted);
}

.cbx-build-total-box {
  margin-top: auto;
  padding-top: 14px;
}

.cbx-build-total-box small {
  font-size: 11px;
  color: var(--cbx-text-muted);
  display: block;
}

.cbx-build-total-box strong {
  font-size: 20px;
  font-weight: 900;
  color: var(--cbx-navy);
  display: block;
  margin-bottom: 10px;
}

/* Bike Fit Modal */
.cbx-fit-modal-card {
  width: min(540px, 92vw);
}

.cbx-fit-content {
  text-align: center;
}

.cbx-fit-content h2 {
  font-size: 20px;
  font-weight: 900;
  margin: 4px 0 6px;
}

.cbx-fit-content p {
  font-size: 12.5px;
  color: var(--cbx-text-muted);
  margin: 0 0 20px;
}

.cbx-fit-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
  text-align: left;
}

.cbx-form-group label {
  display: block;
  font-size: 12px;
  font-weight: 700;
  margin-bottom: 4px;
}

.cbx-select {
  width: 100%;
  padding: 9px 12px;
  background: var(--cbx-card-bg);
  border: 1px solid var(--cbx-border);
  border-radius: var(--cbx-radius-sm);
  font-size: 13px;
  outline: none;
}

/* Guide Reader Modal */
.cbx-guide-modal-card {
  width: min(680px, 94vw);
}

.cbx-guide-modal-head {
  margin-bottom: 14px;
}

.cbx-guide-modal-head h2 {
  font-size: 20px;
  font-weight: 900;
  margin: 4px 0 2px;
}

.cbx-guide-modal-head small {
  font-size: 11.5px;
  color: var(--cbx-text-muted);
}

.cbx-guide-modal-img {
  width: 100%;
  max-height: 240px;
  border-radius: var(--cbx-radius-sm);
  overflow: hidden;
  margin-bottom: 16px;
}

.cbx-guide-modal-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cbx-guide-modal-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 18px;
}

.cbx-guide-step-block {
  background: var(--cbx-sand-light);
  padding: 10px 14px;
  border-radius: var(--cbx-radius-sm);
  font-size: 12.5px;
  line-height: 1.5;
}

.cbx-guide-step-block p {
  margin: 0;
}

/* ==========================================================================
   10. RESPONSIVE BREAKPOINTS (DESKTOP, TABLET, MOBILE)
   ========================================================================== */

/* Large Tablets & Medium Desktops (<= 1100px) */
@media (max-width: 1100px) {
  .cbx-collections-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
  }

  .cbx-featured-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
  }

  .cbx-footer-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 28px;
  }
}

/* Standard Tablets & Small Desktops (<= 900px) */
@media (max-width: 900px) {
  .cbx-nav-links {
    display: none;
  }

  .cbx-mobile-toggle {
    display: flex;
  }

  .cbx-collections-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .cbx-featured-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .cbx-promo-card {
    grid-template-columns: 1fr;
    text-align: center;
    padding: 20px;
    gap: 16px;
  }

  .cbx-builder-grid,
  .cbx-modal-grid {
    grid-template-columns: 1fr;
  }
}

/* Portrait Tablets & Large Phones (<= 768px) */
@media (max-width: 768px) {
  .cbx-topbar-right {
    display: none;
  }

  .cbx-topbar-center {
    font-size: 11px;
  }

  .cbx-header-inner {
    height: 58px;
  }

  .cbx-hero-card {
    min-height: 200px;
    aspect-ratio: auto;
    padding: 32px 16px;
  }

  .cbx-hero-title {
    font-size: clamp(20px, 5vw, 26px);
  }

  .cbx-trust-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .cbx-trust-card {
    background: var(--cbx-card-bg);
    border: 1px solid var(--cbx-border);
    border-radius: var(--cbx-radius-md);
    padding: 12px 16px;
  }

  .cbx-guides-grid {
    grid-template-columns: 1fr;
  }

  .cbx-footer-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .cbx-news-form {
    max-width: 100%;
  }

  .cbx-cart-drawer {
    width: 100vw;
    max-width: 100%;
  }
}

/* Phones & Small Screens (<= 640px) */
@media (max-width: 640px) {
  .cbx-header-search-row {
    display: block;
  }

  .cbx-collections-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }

  .cbx-collection-card {
    padding: 10px;
  }

  .cbx-featured-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }

  .cbx-product-card {
    padding: 10px;
  }

  .cbx-prod-title {
    font-size: 12px;
  }

  .cbx-carousel-arrow {
    display: none;
  }

  .cbx-guide-card {
    grid-template-columns: 1fr;
  }

  .cbx-guide-img {
    width: 100%;
    height: 140px;
  }
}

/* Compact Mobile (<= 480px) */
@media (max-width: 480px) {
  .cbx-wrap {
    width: min(1080px, calc(100% - 24px));
  }

  .cbx-hero-title {
    font-size: 20px;
  }

  .cbx-hero-subtitle {
    font-size: 12px;
  }

  .cbx-hero-cta-btn {
    width: 100%;
    text-align: center;
    padding: 12px;
  }

  .cbx-collections-grid {
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }

  .cbx-featured-grid {
    grid-template-columns: 1fr;
  }

  .cbx-toast {
    left: 12px;
    right: 12px;
    bottom: 12px;
    justify-content: center;
    font-size: 12.5px;
    padding: 10px 16px;
  }

  .cbx-modal-card {
    padding: 20px 16px;
  }
}

/* Extra Small Devices (<= 360px) */
@media (max-width: 360px) {
  .cbx-brand-title {
    font-size: 18px;
  }

  .cbx-collections-grid {
    grid-template-columns: 1fr;
  }
}

/* ==========================================================================
   BASE FORM OPTIONS & FLOATING TOOLBAR CLEARANCE
   ========================================================================== */
.cbx-site .cbx-select option {
  background: var(--cbx-card-bg);
  color: var(--cbx-text-main);
}

.cbx-site .cbx-subfooter {
  padding-bottom: 92px;
}

.cbx-site .cbx-toast {
  bottom: 84px;
}

@media (max-width: 768px) {
  .cbx-site .cbx-subfooter {
    padding-bottom: 100px;
  }
}

/* ==========================================================================
   LIGHT MOOD POLISH & EXPLICIT DAYLIGHT TOKENS
   ========================================================================== */
:root[data-theme-mood="light"] .cbx-site,
:root[data-theme-mood="light"] .demo-canvas .cbx-site,
html.light .cbx-site,
html.light .demo-canvas .cbx-site {
  --cbx-navy: #0f172a;
  --cbx-navy-dark: #020617;
  --cbx-navy-light: #1e293b;
  --cbx-orange: #ea580c;
  --cbx-orange-bright: #f97316;
  --cbx-orange-hover: #c2410c;
  --cbx-green: #15803d;
  --cbx-btn-contrast: #ffffff;
  --cbx-logo-stroke: #1e293b;
  --cbx-cream-bg: var(--theme-bg-base, #f9f7f2);
  --cbx-card-bg: var(--theme-bg-card, #ffffff);
  --cbx-sand: var(--theme-bg-surface, #f1ede4);
  --cbx-sand-light: var(--theme-bg-surface, #f5f3ec);
  --cbx-text-main: var(--theme-text-primary, #0f172a);
  --cbx-text-muted: var(--theme-text-secondary, #475569);
  --cbx-text-light: var(--theme-text-muted, #64748b);
  --cbx-border: var(--theme-border, #e2ddd2);
  --cbx-border-soft: #ece8de;
  color-scheme: light;
  background-color: var(--cbx-cream-bg);
  color: var(--cbx-text-main);
}

:root[data-theme-mood="light"] .cbx-site .cbx-header,
:root[data-theme-mood="light"] .demo-canvas .cbx-site .cbx-header,
html.light .cbx-site .cbx-header {
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(10px);
  border-bottom-color: var(--cbx-border);
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.05);
}

:root[data-theme-mood="light"] .cbx-site .cbx-search-input-box input,
:root[data-theme-mood="light"] .demo-canvas .cbx-site .cbx-search-input-box input,
html.light .cbx-site .cbx-search-input-box input {
  background: transparent;
  color: var(--cbx-text-main);
}

/* ==========================================================================
   DARK MOOD SUPPORT (MIDNIGHT CARBON & HIGH-CONTRAST TRAIL ORANGE)
   ========================================================================== */
:root[data-theme-mood="dark"] .cbx-site,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site,
html.dark .cbx-site,
html.dark .demo-canvas .cbx-site {
  --cbx-navy: var(--theme-text-primary, #f8fafc);
  --cbx-navy-dark: #020617;
  --cbx-navy-light: #263348;
  --cbx-orange: #f97316;
  --cbx-orange-bright: #fb923c;
  --cbx-orange-hover: #ea580c;
  --cbx-green: #4ade80;
  --cbx-btn-contrast: #ffffff;
  --cbx-logo-stroke: rgba(255, 255, 255, 0.25);
  --cbx-cream-bg: var(--theme-bg-base, #090d16);
  --cbx-card-bg: var(--theme-bg-surface, #111827);
  --cbx-sand: var(--theme-bg-card, #182234);
  --cbx-sand-light: var(--theme-bg-card, #141d2e);
  --cbx-text-main: var(--theme-text-primary, #f8fafc);
  --cbx-text-muted: var(--theme-text-secondary, #cbd5e1);
  --cbx-text-light: var(--theme-text-muted, #94a3b8);
  --cbx-border: var(--theme-border, rgba(255, 255, 255, 0.12));
  --cbx-border-soft: rgba(255, 255, 255, 0.08);
  color-scheme: dark;
  background-color: var(--cbx-cream-bg);
  color: var(--cbx-text-main);
}

/* Dark Topbar, Header & Navigation */
:root[data-theme-mood="dark"] .cbx-site .cbx-topbar,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-topbar,
html.dark .cbx-site .cbx-topbar {
  background: #050810;
  border-bottom: 1px solid var(--cbx-border-soft);
}

:root[data-theme-mood="dark"] .cbx-site .cbx-header,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-header,
html.dark .cbx-site .cbx-header {
  background: color-mix(in srgb, var(--cbx-card-bg) 94%, transparent);
  backdrop-filter: blur(12px);
  border-bottom-color: var(--cbx-border);
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.4);
}

:root[data-theme-mood="dark"] .cbx-site .cbx-header-search-row,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-header-search-row,
html.dark .cbx-site .cbx-header-search-row {
  background: var(--cbx-card-bg);
  border-top-color: var(--cbx-border-soft);
}

:root[data-theme-mood="dark"] .cbx-site .cbx-search-input-box input,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-search-input-box input,
html.dark .cbx-site .cbx-search-input-box input {
  background: transparent !important;
  border: none !important;
  color: var(--cbx-text-main);
}

:root[data-theme-mood="dark"] .cbx-site .cbx-badge,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-badge,
html.dark .cbx-site .cbx-badge {
  background: #334155;
  color: #ffffff;
}

:root[data-theme-mood="dark"] .cbx-site .cbx-badge-orange,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-badge-orange,
html.dark .cbx-site .cbx-badge-orange {
  background: var(--cbx-orange);
  color: var(--cbx-btn-contrast, #ffffff);
}

/* Dark Hero, Collections, Buttons & Promo Card */
:root[data-theme-mood="dark"] .cbx-site .cbx-hero-card,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-hero-card,
html.dark .cbx-site .cbx-hero-card {
  border: 1px solid var(--cbx-border);
  box-shadow: 0 18px 46px rgba(0, 0, 0, 0.5);
}

:root[data-theme-mood="dark"] .cbx-site .cbx-hero-overlay,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-hero-overlay,
html.dark .cbx-site .cbx-hero-overlay {
  background: rgba(9, 13, 22, 0.34);
}

:root[data-theme-mood="dark"] .cbx-site .cbx-collection-card,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-collection-card,
:root[data-theme-mood="dark"] .cbx-site .cbx-product-card,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-product-card,
:root[data-theme-mood="dark"] .cbx-site .cbx-guide-card,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-guide-card,
html.dark .cbx-site .cbx-collection-card,
html.dark .cbx-site .cbx-product-card,
html.dark .cbx-site .cbx-guide-card {
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.28);
}

:root[data-theme-mood="dark"] .cbx-site .cbx-collection-card:hover,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-collection-card:hover,
:root[data-theme-mood="dark"] .cbx-site .cbx-product-card:hover,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-product-card:hover,
html.dark .cbx-site .cbx-collection-card:hover,
html.dark .cbx-site .cbx-product-card:hover {
  border-color: color-mix(in srgb, var(--cbx-orange-bright) 48%, transparent);
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.45);
}

/* Soft studio framing for product cutouts in Dark Mood */
:root[data-theme-mood="dark"] .cbx-site .cbx-col-img-wrap,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-col-img-wrap,
html.dark .cbx-site .cbx-col-img-wrap {
  background: #162033;
}

:root[data-theme-mood="dark"] .cbx-site .cbx-prod-img-box,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-prod-img-box,
:root[data-theme-mood="dark"] .cbx-site .cbx-cart-item img,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-cart-item img,
:root[data-theme-mood="dark"] .cbx-site .cbx-modal-img,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-modal-img,
html.dark .cbx-site .cbx-prod-img-box,
html.dark .cbx-site .cbx-cart-item img,
html.dark .cbx-site .cbx-modal-img {
  background: #e9eef5;
  border-radius: var(--cbx-radius-sm);
  padding: 6px;
}

:root[data-theme-mood="dark"] .cbx-site .cbx-wish-btn,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-wish-btn,
html.dark .cbx-site .cbx-wish-btn {
  top: 6px;
  right: 6px;
  background: rgba(15, 23, 42, 0.84);
  border-radius: 50%;
  width: 26px;
  height: 26px;
}

:root[data-theme-mood="dark"] .cbx-site .cbx-btn-navy,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-btn-navy,
:root[data-theme-mood="dark"] .cbx-site .cbx-news-form button,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-news-form button,
html.dark .cbx-site .cbx-btn-navy,
html.dark .cbx-site .cbx-news-form button {
  background: #243247;
  color: #f8fafc;
  border: 1px solid rgba(255, 255, 255, 0.14);
}

:root[data-theme-mood="dark"] .cbx-site .cbx-btn-navy:hover,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-btn-navy:hover,
:root[data-theme-mood="dark"] .cbx-site .cbx-news-form button:hover,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-news-form button:hover,
html.dark .cbx-site .cbx-btn-navy:hover,
html.dark .cbx-site .cbx-news-form button:hover {
  background: var(--cbx-orange);
  border-color: var(--cbx-orange);
  color: var(--cbx-btn-contrast, #ffffff);
}

:root[data-theme-mood="dark"] .cbx-site .cbx-promo-card,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-promo-card,
html.dark .cbx-site .cbx-promo-card {
  border: 1px solid rgba(167, 243, 208, 0.18);
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.42);
}

:root[data-theme-mood="dark"] .cbx-site .cbx-btn-pill-white,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-btn-pill-white,
html.dark .cbx-site .cbx-btn-pill-white {
  background: #f8fafc;
  color: #0f172a;
}

:root[data-theme-mood="dark"] .cbx-site .cbx-btn-pill-white:hover,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-btn-pill-white:hover,
html.dark .cbx-site .cbx-btn-pill-white:hover {
  background: #ffffff;
  color: #020617;
}

:root[data-theme-mood="dark"] .cbx-site .cbx-qty-input-box input,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-qty-input-box input,
:root[data-theme-mood="dark"] .cbx-site .cbx-news-form input,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-news-form input,
:root[data-theme-mood="dark"] .cbx-site .cbx-select,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-select,
html.dark .cbx-site .cbx-qty-input-box input,
html.dark .cbx-site .cbx-news-form input,
html.dark .cbx-site .cbx-select {
  background: var(--cbx-sand);
  color: var(--cbx-text-main);
  border-color: var(--cbx-border);
}

:root[data-theme-mood="dark"] .cbx-site .cbx-select option,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-select option,
html.dark .cbx-site .cbx-select option {
  background: var(--cbx-card-bg);
  color: var(--cbx-text-main);
}

:root[data-theme-mood="dark"] .cbx-site .social-pill:hover,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .social-pill:hover,
html.dark .cbx-site .social-pill:hover {
  background: var(--cbx-orange);
  border-color: var(--cbx-orange);
  color: var(--cbx-btn-contrast, #ffffff);
}

/* Dark Drawers, Modals & Toast */
:root[data-theme-mood="dark"] .cbx-site .cbx-drawer-overlay,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-drawer-overlay,
:root[data-theme-mood="dark"] .cbx-site .cbx-modal-backdrop,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-modal-backdrop,
html.dark .cbx-site .cbx-drawer-overlay,
html.dark .cbx-site .cbx-modal-backdrop {
  background: rgba(2, 6, 16, 0.78);
}

:root[data-theme-mood="dark"] .cbx-site .cbx-modal-card,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-modal-card,
:root[data-theme-mood="dark"] .cbx-site .cbx-cart-drawer,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-cart-drawer,
:root[data-theme-mood="dark"] .cbx-site .cbx-mobile-drawer,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-mobile-drawer,
html.dark .cbx-site .cbx-modal-card,
html.dark .cbx-site .cbx-cart-drawer,
html.dark .cbx-site .cbx-mobile-drawer {
  background: var(--cbx-card-bg);
  border: 1px solid var(--cbx-border);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
}

:root[data-theme-mood="dark"] .cbx-site .cbx-modal-close,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-modal-close,
:root[data-theme-mood="dark"] .cbx-site .cbx-cart-qty-row button,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-cart-qty-row button,
:root[data-theme-mood="dark"] .cbx-site .cbx-cart-qty-row span,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-cart-qty-row span,
:root[data-theme-mood="dark"] .cbx-site .cbx-option-card strong,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-option-card strong,
:root[data-theme-mood="dark"] .cbx-site .cbx-spec-row strong,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-spec-row strong,
html.dark .cbx-site .cbx-modal-close,
html.dark .cbx-site .cbx-cart-qty-row button,
html.dark .cbx-site .cbx-cart-qty-row span,
html.dark .cbx-site .cbx-option-card strong,
html.dark .cbx-site .cbx-spec-row strong {
  color: var(--cbx-text-main);
}

:root[data-theme-mood="dark"] .cbx-site .cbx-option-card.active,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-option-card.active,
html.dark .cbx-site .cbx-option-card.active {
  border-color: var(--cbx-orange-bright);
  background: color-mix(in srgb, var(--cbx-orange-bright) 14%, var(--cbx-card-bg));
}

:root[data-theme-mood="dark"] .cbx-site .cbx-toast,
:root[data-theme-mood="dark"] .demo-canvas .cbx-site .cbx-toast,
html.dark .cbx-site .cbx-toast {
  background: var(--cbx-sand);
  color: var(--cbx-text-main);
  border-color: var(--cbx-border);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55);
}

/* ==========================================================================
   THEME SELECTOR (PRESETS, QUICK BRAND COLORS & CUSTOM ACCENTS)
   ========================================================================== */
:root[data-theme-preset]:not([data-theme-preset="original"]) .cbx-site,
:root[data-theme-preset]:not([data-theme-preset="original"]) .demo-canvas .cbx-site {
  --cbx-orange: var(--theme-accent-primary, #ea580c);
  --cbx-orange-bright: var(--theme-accent-primary-light, var(--theme-accent-primary, #f97316));
  --cbx-orange-hover: var(--theme-accent-primary-hover, #c2410c);
  --cbx-btn-contrast: var(--theme-accent-contrast, #ffffff);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .cbx-site .cbx-hero-cta-btn,
:root[data-theme-preset]:not([data-theme-preset="original"]) .cbx-site .cbx-btn-orange,
:root[data-theme-preset]:not([data-theme-preset="original"]) .cbx-site .cbx-badge-orange,
:root[data-theme-preset]:not([data-theme-preset="original"]) .cbx-site .cbx-meter-fill {
  background: var(--theme-accent-gradient, var(--cbx-orange));
  color: var(--cbx-btn-contrast, #ffffff);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .cbx-site .cbx-hero-cta-btn {
  box-shadow: 0 6px 18px var(--theme-accent-glow, rgba(234, 88, 12, 0.35));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .cbx-site .cbx-hero-cta-btn:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .cbx-site .cbx-btn-orange:hover {
  background: var(--cbx-orange-hover);
  color: var(--cbx-btn-contrast, #ffffff);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .cbx-site .cbx-btn-navy:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .cbx-site .cbx-news-form button:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .cbx-site .social-pill:hover {
  background: var(--cbx-orange);
  border-color: var(--cbx-orange);
  color: var(--cbx-btn-contrast, #ffffff);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .cbx-site .cbx-promo-card {
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--theme-accent-primary, #143d31) 36%, #0f172a) 0%,
    color-mix(in srgb, var(--theme-accent-secondary, #0f2e25) 28%, #090d16) 100%
  );
  border: 1px solid color-mix(in srgb, var(--theme-accent-primary, #f97316) 35%, transparent);
  box-shadow: 0 12px 30px color-mix(in srgb, var(--theme-accent-primary, #143d31) 24%, rgba(0, 0, 0, 0.25));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .cbx-site .cbx-promo-eyebrow {
  color: var(--theme-accent-primary-light, #fed7aa);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .cbx-site .cbx-option-card.active {
  border-color: var(--cbx-orange);
}

/* ==========================================================================
   CUSTOM / IMMERSIVE BACKGROUND SUPPORT
   ========================================================================== */
:root[data-theme-bg-mode="custom"] .cbx-site,
:root[data-theme-bg-mode="custom"] .demo-canvas .cbx-site,
:root[data-theme-bg-immersive="true"] .cbx-site,
:root[data-theme-bg-immersive="true"] .demo-canvas .cbx-site {
  --cbx-cream-bg: var(--theme-bg-base, var(--cbx-cream-bg));
  --cbx-card-bg: var(--theme-bg-card, var(--cbx-card-bg));
  --cbx-sand: var(--theme-bg-surface, var(--cbx-sand));
  --cbx-sand-light: var(--theme-bg-surface, var(--cbx-sand-light));
  --cbx-border: var(--theme-border, var(--cbx-border));
  background-color: var(--cbx-cream-bg);
}

:root[data-theme-bg-mode="custom"] .cbx-site .cbx-footer,
:root[data-theme-bg-immersive="true"] .cbx-site .cbx-footer {
  background: var(--cbx-sand);
}
`;
