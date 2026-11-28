import React, { useState, useEffect, useMemo } from "react";
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  Filter,
  Heart,
  HelpCircle,
  Home,
  Layers,
  Leaf,
  Menu,
  Minus,
  Package,
  Plus,
  RotateCcw,
  Search,
  Shield,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Star,
  Tag,
  Trash2,
  Trees,
  Truck,
  User,
  X,
  Zap,
} from "lucide-react";

// Photo Assets (Converted high-res WebP images)
import heroSproutImg from "../../assets/optimized/ecommerce/littlesprout/hero-sprout.webp";
import collEcoImg from "../../assets/optimized/ecommerce/littlesprout/coll-eco.webp";
import collMontessoriImg from "../../assets/optimized/ecommerce/littlesprout/coll-montessori.webp";
import collBuildersImg from "../../assets/optimized/ecommerce/littlesprout/coll-builders.webp";

import prodStackerImg from "../../assets/optimized/ecommerce/littlesprout/prod-stacker.webp";
import prodSortingImg from "../../assets/optimized/ecommerce/littlesprout/prod-sorting.webp";
import prodRainbowImg from "../../assets/optimized/ecommerce/littlesprout/prod-rainbow.webp";
import prodMagneticImg from "../../assets/optimized/ecommerce/littlesprout/prod-magnetic.webp";
import prodRattleImg from "../../assets/optimized/ecommerce/littlesprout/prod-rattle.webp";
import prodMarbleRunImg from "../../assets/optimized/ecommerce/littlesprout/prod-marblerun.webp";

import spotlightStapelsteinImg from "../../assets/optimized/ecommerce/littlesprout/spotlight-stapelstein.webp";

// Pastel Sprout Leaf Logo SVG
function LittleSproutLogo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M16 28V15M16 15C16 10 20.5 5 27 5C27 12 22 16 16 15ZM16 19C16 15 11.5 11 5 11C5 18 10 21 16 19Z"
        stroke="var(--ls-teal-ink, var(--ls-teal, #244D46))"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="11" r="3.2" fill="var(--ls-yellow, #F6BD38)" />
      <circle cx="25" cy="6" r="2.5" fill="var(--ls-coral, #F27464)" />
      <circle cx="6" cy="12" r="2.5" fill="var(--ls-blue, #60A5FA)" />
    </svg>
  );
}

// 3 Clear Collections Dataset
const clearCollections = [
  {
    id: "eco",
    title: "Eco-Conscious Play",
    category: "Organic & Sustainable",
    btnText: "Shop Sustainable",
    img: collEcoImg,
    count: "Organic Cotton Dolls, Knits & Beechwood Animals",
    tag: "100% Organic",
  },
  {
    id: "montessori",
    title: "Montessori Essentials",
    category: "Sensory & Cognitive",
    btnText: "Shop Montessori",
    img: collMontessoriImg,
    count: "Sensory Sorting, Stacking & Practical Life Tools",
    tag: "Pediatric Approved",
  },
  {
    id: "builders",
    title: "Creative Builders",
    category: "STEM & Architecture",
    btnText: "Shop Building",
    img: collBuildersImg,
    count: "Magnetic Tiles, Marble Runs & Hardwood Blocks",
    tag: "Limitless Play",
  },
];

export interface ToyProduct {
  id: string;
  title: string;
  brand: string;
  subtitle: string;
  price: number;
  origPrice: number;
  rating: number;
  reviews: number;
  img: string;
  category: string;
  ageRange: string;
  skills: string[];
  materials: string;
  badge?: string;
  inStock: boolean;
}

// Full Product Highlights Dataset
const productsData: ToyProduct[] = [
  {
    id: "stacker",
    title: "Stapelstein Original Rainbow Stacker",
    brand: "Stapelstein",
    subtitle: "Modular stepping stones and balance bowls crafted from 100% climate-neutral, buoyant EPP",
    price: 45.0,
    origPrice: 58.0,
    rating: 4.9,
    reviews: 215,
    img: prodStackerImg,
    category: "Active Play",
    ageRange: "1 – 8 Years",
    skills: ["Balance & Agility", "Gross Motor", "Open-Ended Creativity"],
    materials: "100% Climate-Neutral Resource-Saving EPP (Water & UV Resistant)",
    badge: "Bestseller",
    inStock: true,
  },
  {
    id: "sorting",
    title: "PlanToys Geo-Sorting Tactile Board",
    brand: "PlanToys",
    subtitle: "Tactile FSC rubberwood geometric shape and peg sorter tinted with organic water-based pigments",
    price: 45.0,
    origPrice: 52.0,
    rating: 4.8,
    reviews: 168,
    img: prodSortingImg,
    category: "Montessori & Sensory",
    ageRange: "1 – 3 Years",
    skills: ["Shape Recognition", "Fine Motor Grasp", "Spatial Logic"],
    materials: "Kiln-Dried Sustainable Rubberwood & Non-Toxic Organic Soy Dyes",
    badge: "Eco Choice",
    inStock: true,
  },
  {
    id: "rainbow",
    title: "Grimm's Large 12-Piece Wooden Rainbow",
    brand: "Grimm's",
    subtitle: "Heirloom handcrafted linden wood nesting tunnel arches for limitless architectural sculpting",
    price: 45.0,
    origPrice: 62.0,
    rating: 5.0,
    reviews: 380,
    img: prodRainbowImg,
    category: "Open-Ended",
    ageRange: "1 – 10 Years",
    skills: ["Sculptural Architecture", "Color Harmony", "Creative Storytelling"],
    materials: "FSC Linden Wood finished with Non-Toxic Water-Based Botanical Glaze",
    badge: "Customer Favorite",
    inStock: true,
  },
  {
    id: "magnetic",
    title: "Connetix Magnetic Tiles 100pc Set",
    brand: "Connetix",
    subtitle: "Beveled ultrasonic-welded magnetic tiles with reinforced rivets and brilliant light refraction",
    price: 45.0,
    origPrice: 55.0,
    rating: 4.9,
    reviews: 290,
    img: prodMagneticImg,
    category: "STEM & Building",
    ageRange: "3 – 10 Years",
    skills: ["3D Spatial Engineering", "Magnetic Polarity", "Geometry"],
    materials: "Non-Toxic ABS Plastic (BPA & Phthalate-Free) with Strong Neodymium Magnets",
    badge: "Top STEM Toy",
    inStock: true,
  },
  {
    id: "rattle",
    title: "Organic Beechwood Ring Rattle & Teether",
    brand: "LittleSprout Signature",
    subtitle: "Satin-smooth European beechwood grasping ring with food-grade pastel silicone sensory beads",
    price: 28.0,
    origPrice: 34.0,
    rating: 4.9,
    reviews: 142,
    img: prodRattleImg,
    category: "Sensory Discovery",
    ageRange: "0 – 12 Months",
    skills: ["Palmar Grasp Reflex", "Sensory Teething Relief", "Auditory Tracking"],
    materials: "Untreated Natural Beechwood & 100% Platinum Cured Food-Grade Silicone",
    badge: "Newborn Staple",
    inStock: true,
  },
  {
    id: "marblerun",
    title: "Kaden Hardwood Modular Marble Run Maze",
    brand: "Kaden",
    subtitle: "Precision-milled Swiss beechwood ramp tracks with wooden sound marbles and interlocking bridges",
    price: 89.0,
    origPrice: 110.0,
    rating: 5.0,
    reviews: 97,
    img: prodMarbleRunImg,
    category: "STEM & Building",
    ageRange: "4 – 12 Years",
    skills: ["Kinetic Physics", "Cause & Effect", "Complex Problem Solving"],
    materials: "100% PEFC Certified Solid Beechwood with Smooth Natural Wax Finish",
    badge: "Master Builder",
    inStock: true,
  },
];

// Age Groups for Milestone Finder
const ageMilestones = [
  {
    id: "0-12m",
    name: "0 – 12 Months",
    headline: "Sensory Awakening & Grasping",
    focus: "Gentle sounds, high contrast tactile shapes, and natural teething textures.",
    picks: "Organic Beechwood Ring Teether, Soft Cotton Rattles, High-Contrast Flash Cards",
    recommendedProdId: "rattle",
    badges: ["Sensory Development", "Oral Exploration", "Grasp Reflex"],
  },
  {
    id: "1-2y",
    name: "1 – 2 Years",
    headline: "First Steps, Sorting & Cause-and-Effect",
    focus: "Tactile manipulation, color identification, and gross motor confidence.",
    picks: "Geo-Sorting Boards, Stapelstein Stepping Bowls, Wooden Nesting Arches",
    recommendedProdId: "sorting",
    badges: ["Fine Motor Precision", "Spatial Awareness", "Balance Stability"],
  },
  {
    id: "3-5y",
    name: "3 – 5 Years",
    headline: "STEM Wonders, Storytelling & Open-Ended Play",
    focus: "Creative architectural structures, pretend play, and cooperative sharing.",
    picks: "Connetix 100pc Magnetic Tiles, Grimm's Large Rainbow, Sensory Play Trays",
    recommendedProdId: "rainbow",
    badges: ["3D Visualization", "Creative Expression", "Social Cooperation"],
  },
  {
    id: "6y+",
    name: "6+ Years",
    headline: "Complex Engineering & Kinetic Physics",
    focus: "Multi-level track engineering, gravity mechanics, and spatial puzzles.",
    picks: "Modular Beechwood Marble Runs, Complex Architectural Sets, Strategy Games",
    recommendedProdId: "marblerun",
    badges: ["Kinetic Engineering", "Patience & Focus", "Geometric Logic"],
  },
];

// Parent Testimonials
const parentReviews = [
  {
    id: 1,
    name: "Dr. Elena Rostova",
    role: "Pediatric Occupational Therapist & Mom of 2",
    rating: 5,
    toy: "PlanToys Geo-Sorting Tactile Board",
    quote:
      "As a pediatric OT, I am extremely particular about finish, weight, and developmental integrity. LittleSprout's collection is unmatched. The rubberwood grain is buttery soft, zero chemical odors, and inspires authentic focus.",
    date: "Verified Parent • 3 days ago",
  },
  {
    id: 2,
    name: "Marcus & Julian K.",
    role: "Dads to 3-year-old twins",
    rating: 5,
    toy: "Stapelstein Rainbow Stacker",
    quote:
      "Our living room transformed overnight into an obstacle course, floating lily pads in the bathtub, and balance stools. Indestructible, gorgeous colors that look serene in our living room.",
    date: "Verified Parent • 1 week ago",
  },
  {
    id: 3,
    name: "Sophie Chen",
    role: "Early Childhood Educator",
    rating: 5,
    toy: "Connetix Magnetic Tiles 100pc Set",
    quote:
      "The clarity and magnet strength blow standard magnetic tiles away. The sunlight streams through them creating stunning stained-glass reflections across the classroom carpet. 10/10!",
    date: "Verified Educator • 2 weeks ago",
  },
];

// FAQs
const faqs = [
  {
    question: "Are LittleSprout toys completely non-toxic and mouth-safe?",
    answer:
      "Yes, 100%. Every single product in our catalog meets or exceeds US ASTM F963 and European EN71 safety directives. We use exclusively third-party certified untreated beechwood, sustainable rubberwood, organic vegetable water stains, and medical food-grade silicone with zero BPA, lead, or phthalates.",
  },
  {
    question: "How do I care for and clean wooden toys?",
    answer:
      "Simply wipe gently with a damp cloth dipped in warm water and mild organic soap, then air dry thoroughly at room temperature. Wood possesses natural antibacterial properties. Do not submerge solid wood toys in standing water or use harsh chemical bleach.",
  },
  {
    question: "What is your Play Happiness 30-day guarantee?",
    answer:
      "We want your family to fall deeply in love with every play session. If a toy does not engage your little one, we provide hassle-free returns or exchanges within 30 days of delivery, with prepaid carbon-neutral return shipping labels.",
  },
  {
    question: "How does the Custom Playroom Box discount work?",
    answer:
      "Our Box Builder unlocks progressive bundle savings: 10% off for 2 toys, 15% off for 3 toys, and an automatic 20% off when you bundle 4 or more essentials. The discount calculates dynamically in real-time.",
  },
];

export function LittleSproutToys() {
  // Shopping Cart & Wishlist State
  const [cart, setCart] = useState<{ [id: string]: number }>({
    stacker: 1,
    rainbow: 1,
  });
  const [wishlist, setWishlist] = useState<{ [id: string]: boolean }>({
    magnetic: true,
  });

  // UI state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ToyProduct | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [activeAgeTab, setActiveAgeTab] = useState(ageMilestones[1]);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0.2); // Default SPRING20
  const [couponStatus, setCouponStatus] = useState<string>("SPRING20 applied (20% off sitewide!)");

  // Interactive Playroom Box Builder State
  const [builderItems, setBuilderItems] = useState<{ [id: string]: boolean }>({
    stacker: true,
    sorting: true,
    rainbow: true,
    magnetic: true,
  });

  // Toast Helper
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
    const p = productsData.find((item) => item.id === productId);
    showToast(`Added ${p ? p.title : "toy"} to play bag!`);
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
      showToast(state ? "Saved to your playroom wishlist ♡" : "Removed from wishlist");
      return { ...prev, [productId]: state };
    });
  };

  // Calculations
  const totalCartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const totalWishlistCount = Object.values(wishlist).filter(Boolean).length;

  const rawCartSubtotal = useMemo(() => {
    return Object.entries(cart).reduce((total, [id, qty]) => {
      const prod = productsData.find((p) => p.id === id);
      if (prod) return total + prod.price * qty;
      if (id === "stapelstein-set") return total + 199.0 * qty;
      if (id === "playroom-box") return total + 144.0 * qty;
      return total;
    }, 0);
  }, [cart]);

  const discountAmount = rawCartSubtotal * appliedDiscount;
  const cartSubtotal = Math.max(0, rawCartSubtotal - discountAmount);

  // Playroom Box Savings Calculation
  const selectedBoxKeys = Object.keys(builderItems).filter((k) => builderItems[k]);
  const boxItemCount = selectedBoxKeys.length;
  const boxItemTotal = selectedBoxKeys.reduce((acc, k) => {
    const p = productsData.find((item) => item.id === k);
    return acc + (p ? p.price : 45);
  }, 0);

  // Discount percentage based on items in bundle
  const bundleDiscountRate = boxItemCount >= 4 ? 0.2 : boxItemCount === 3 ? 0.15 : boxItemCount === 2 ? 0.1 : 0;
  const boxSavings = boxItemTotal * bundleDiscountRate;
  const boxBundleFinalPrice = boxItemTotal - boxSavings;

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    let list = [...productsData];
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
          p.brand.toLowerCase().includes(q)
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
    return productsData.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Handle Coupon Application
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (code === "SPRING20") {
      setAppliedDiscount(0.2);
      setCouponStatus("SPRING20 applied: 20% discount unlocked!");
      showToast("Applied 20% Off Promo Code!");
    } else if (code === "SPROUT10") {
      setAppliedDiscount(0.1);
      setCouponStatus("SPROUT10 applied: 10% discount unlocked!");
      showToast("Applied 10% Off Welcome Code!");
    } else {
      showToast("Invalid promo code. Try SPRING20 or SPROUT10");
    }
    setCouponCode("");
  };

  // Scroll Lock & Escape keys
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCartOpen(false);
        setIsWishlistOpen(false);
        setMobileMenuOpen(false);
        setSelectedProduct(null);
        setIsSearchActive(false);
      }
    };
    if (isCartOpen || isWishlistOpen || mobileMenuOpen || selectedProduct) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isCartOpen, isWishlistOpen, mobileMenuOpen, selectedProduct]);

  return (
    <main className="ls-site" id="top" tabIndex={-1}>
      <style>{pageStyles}</style>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="ls-toast" role="status" aria-live="polite">
          <Sparkles size={16} className="ls-toast-icon" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Announcement Bar */}
      <div className="ls-topbar">
        <div className="ls-wrap ls-topbar-inner">
          <div className="ls-topbar-left">
            <span className="ls-pill-tag">SPRING SALE</span>
            <span>Use code <strong>SPRING20</strong> for 20% off all wooden & open-ended essentials</span>
          </div>
          <div className="ls-topbar-right">
            <span>Free Carbon-Neutral Shipping on orders $75+</span>
            <span className="ls-dot-sep">•</span>
            <a href="#reviews" className="ls-topbar-link">4.9★ from 2,400+ Parents</a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="ls-header">
        <div className="ls-wrap ls-header-inner">
          {/* Brand Logo */}
          <a href="#top" className="ls-brand" aria-label="LittleSprout Toys Home">
            <LittleSproutLogo size={30} />
            <div className="ls-brand-text">
              <span className="ls-brand-title">LittleSprout</span>
              <span className="ls-brand-sub">Curated Play Studio</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="ls-nav-links" aria-label="Primary Navigation">
            <a href="#collections" className="ls-nav-link">Collections</a>
            <a href="#highlights" className="ls-nav-link">Catalog</a>
            <a href="#milestones" className="ls-nav-link">Shop by Age</a>
            <a href="#spotlight" className="ls-nav-link">Featured</a>
            <a href="#box-builder" className="ls-nav-link ls-nav-highlight">
              <Sparkles size={14} /> Box Builder
            </a>
            <a href="#reviews" className="ls-nav-link">Reviews</a>
            <a href="#faq" className="ls-nav-link">FAQ</a>
          </nav>

          {/* Right Action Icons */}
          <div className="ls-nav-actions">
            {/* Search Input / Toggle */}
            <div className="ls-search-container">
              <div className={`ls-search-bar ${isSearchActive ? "active" : ""}`}>
                <Search size={17} className="ls-search-icon" />
                <input
                  type="text"
                  placeholder="Search toys, ages, brands..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsSearchActive(true);
                  }}
                  onFocus={() => setIsSearchActive(true)}
                  aria-label="Search toys"
                />
                {searchQuery && (
                  <button
                    className="ls-search-clear"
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
                <div className="ls-search-dropdown">
                  <div className="ls-search-head">
                    <span>Found {searchResults.length} toy results</span>
                    <button onClick={() => setIsSearchActive(false)} className="ls-text-btn">Close</button>
                  </div>
                  <div className="ls-search-results-list">
                    {searchResults.map((prod) => (
                      <div
                        key={prod.id}
                        className="ls-search-result-item"
                        onClick={() => {
                          setSelectedProduct(prod);
                          setIsSearchActive(false);
                        }}
                      >
                        <img src={prod.img} alt={prod.title} />
                        <div className="ls-search-item-info">
                          <h4>{prod.title}</h4>
                          <span>{prod.category} • ${prod.price.toFixed(2)}</span>
                        </div>
                        <button
                          className="ls-search-add-btn"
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
              className="ls-icon-btn ls-desktop-action"
              onClick={() => setIsWishlistOpen(true)}
              aria-label={`Wishlist with ${totalWishlistCount} items`}
            >
              <div className="ls-badge-wrap">
                <Heart size={20} />
                {totalWishlistCount > 0 && <span className="ls-badge">{totalWishlistCount}</span>}
              </div>
            </button>

            {/* Cart Bag Button (Desktop) */}
            <button
              className="ls-cart-pill-btn ls-desktop-action"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Shopping bag with ${totalCartCount} items`}
            >
              <ShoppingBag size={18} />
              <span className="ls-cart-pill-text">Bag</span>
              <span className="ls-cart-pill-count">{totalCartCount}</span>
            </button>

            {/* Mobile Search Toggle */}
            <button
              className="ls-mobile-search-toggle"
              onClick={() => {
                const el = document.getElementById("highlights");
                if (el) el.scrollIntoView({ behavior: "smooth" });
                setIsSearchActive(true);
              }}
              aria-label="Open search"
            >
              <Search size={22} />
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              className="ls-mobile-toggle"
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
        className={`ls-drawer-overlay ${mobileMenuOpen ? "open" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
      />
      <div className={`ls-mobile-drawer ${mobileMenuOpen ? "open" : ""}`}>
        <div className="ls-drawer-head">
          <div className="ls-brand">
            <LittleSproutLogo size={26} />
            <span className="ls-brand-title">LittleSprout</span>
          </div>
          <button className="ls-close-btn" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
            <X size={22} />
          </button>
        </div>

        <div className="ls-mobile-promo-banner">
          <span className="ls-pill-tag">SPRING20</span>
          <strong>20% OFF Entire Order</strong>
          <small>Use code at checkout today</small>
        </div>

        <div className="ls-drawer-links">
          {[
            { label: "Clear Collections", href: "#collections" },
            { label: "Product Highlights", href: "#highlights" },
            { label: "Shop by Milestone & Age", href: "#milestones" },
            { label: "Custom Playroom Box Builder", href: "#box-builder" },
            { label: "Featured Stapelstein Spotlight", href: "#spotlight" },
            { label: "Verified Parent Reviews", href: "#reviews" },
            { label: "Safety & FAQ", href: "#faq" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="ls-drawer-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>{item.label}</span>
              <ChevronRight size={16} />
            </a>
          ))}
        </div>

        <div className="ls-drawer-footer">
          <div className="ls-trust-mini">
            <ShieldCheck size={16} className="text-teal" />
            <span>FSC-Certified & ASTM Safety Tested</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="ls-hero-section">
        <div className="ls-hero-bg">
          <img
            src={heroSproutImg}
            alt="Joyful child playing with handcrafted natural wooden toys and colorful rainbow arch in a sunlit Scandinavian nursery"
            className="ls-hero-img"
          />
          <div className="ls-hero-overlay" />
        </div>

        <div className="ls-wrap ls-hero-content">
          <div className="ls-hero-badge">
            <Sparkles size={14} className="text-yellow" />
            <span>SUSTAINABLE, CURATED CHILDHOOD WONDER</span>
          </div>

          <h1 className="ls-hero-title">
            LITTLESPROUT TOYS: <br />
            CURATED FOR WONDER.
          </h1>

          <p className="ls-hero-sub">
            Thoughtfully selected heirloom wooden toys, sensory Montessori staples, and vibrant open-ended builders designed to ignite limitless imaginative exploration.
          </p>

          <div className="ls-hero-cta-group">
            <a href="#highlights" className="ls-btn-yellow">
              EXPLORE COLLECTIONS <ArrowRight size={16} />
            </a>
            <a href="#box-builder" className="ls-btn-outline-teal">
              BUILD CUSTOM PLAYROOM BOX
            </a>
          </div>

          <div className="ls-hero-perks">
            <div className="ls-perk-item">
              <CheckCircle2 size={16} className="text-teal" />
              <span>100% Non-Toxic & Plant Dyes</span>
            </div>
            <div className="ls-perk-item">
              <CheckCircle2 size={16} className="text-teal" />
              <span>Free Shipping Over $75</span>
            </div>
            <div className="ls-perk-item">
              <CheckCircle2 size={16} className="text-teal" />
              <span>30-Day Play Guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Marquee Ticker */}
      <div className="ls-marquee-band">
        <div className="ls-marquee-track">
          {[1, 2, 3, 4].map((i) => (
            <React.Fragment key={i}>
              <span>PLANT-BASED BOTANICAL DYES</span>
              <span className="ls-star-glyph">✦</span>
              <span>FSC-CERTIFIED EUROPEAN BEECHWOOD</span>
              <span className="ls-star-glyph">✦</span>
              <span>CLIMATE-NEUTRAL ACTIVE PLAY</span>
              <span className="ls-star-glyph">✦</span>
              <span>ASTM F963 & EN71 CERTIFIED SAFE</span>
              <span className="ls-star-glyph">✦</span>
              <span>PLASTIC-FREE RECYCLABLE PACKAGING</span>
              <span className="ls-star-glyph">✦</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* CLEAR COLLECTIONS (3 Large Visual Cards) */}
      <section className="ls-section ls-collections-section" id="collections">
        <div className="ls-wrap">
          <div className="ls-section-head text-center">
            <span className="ls-eyebrow">CURATED SPACES FOR EVERY PLAY STYLE</span>
            <h2 className="ls-section-title">CLEAR COLLECTIONS</h2>
            <p className="ls-sub">Organized by developmental play mode so you can find the perfect joyful toys effortlessly.</p>
          </div>

          <div className="ls-collections-grid">
            {clearCollections.map((col) => (
              <div key={col.id} className="ls-collection-card">
                <div className="ls-col-img-wrap">
                  <img src={col.img} alt={col.title} loading="lazy" />
                  <span className="ls-col-badge">{col.tag}</span>
                  <div className="ls-col-overlay">
                    <span className="ls-col-category">{col.category}</span>
                    <h3>{col.title}</h3>
                    <p className="ls-col-count">{col.count}</p>
                    <button
                      onClick={() => {
                        setSelectedCategory(col.id === "eco" ? "Sensory Discovery" : col.id === "montessori" ? "Montessori & Sensory" : "STEM & Building");
                        const el = document.getElementById("highlights");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                        showToast(`Filtered collection: ${col.title}`);
                      }}
                      className="ls-btn-white-box"
                    >
                      {col.btnText} <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST CUES (3 Horizontal Cards) */}
      <section className="ls-trust-section">
        <div className="ls-wrap">
          <div className="ls-section-head text-center">
            <span className="ls-eyebrow">OUR COMMITMENT TO YOUR FAMILY</span>
            <h2 className="ls-section-title">THE LITTLESPROUT DIFFERENCE</h2>
          </div>

          <div className="ls-trust-grid">
            <div className="ls-trust-card">
              <div className="ls-trust-icon-box">
                <ShieldCheck size={28} />
              </div>
              <div className="ls-trust-info">
                <h3>SAFETY FIRST</h3>
                <p>Zero harmful chemicals, BPA, or lead. Rigorously tested by independent pediatric labs for infant oral safety.</p>
              </div>
            </div>

            <div className="ls-trust-card">
              <div className="ls-trust-icon-box">
                <Trees size={28} />
              </div>
              <div className="ls-trust-info">
                <h3>SUSTAINABLY SOURCED</h3>
                <p>Ethically harvested FSC beechwood, sustainable plantation rubberwood, and 100% recyclable shipping boxes.</p>
              </div>
            </div>

            <div className="ls-trust-card">
              <div className="ls-trust-icon-box">
                <Award size={28} />
              </div>
              <div className="ls-trust-info">
                <h3>EXPERT CURATED</h3>
                <p>Handpicked by certified child development specialists to nurture independent problem solving and wonder.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROMOTIONAL RHYTHM / SPRINGTIME SPARKLE EVENT */}
      <section className="ls-promo-section" id="promo">
        <div className="ls-wrap">
          <div className="ls-promo-card">
            <div className="ls-promo-inner">
              <div className="ls-promo-pill">
                <Sparkles size={14} />
                <span>LIMITED SPRINGTIME OFFER</span>
              </div>
              <h2>SPRINGTIME SPARKLE EVENT</h2>
              <p>
                Refresh your playroom with heirloom wonders. Use code <strong>SPRING20</strong> at checkout for <strong>20% OFF SITEWIDE</strong> + free eco shipping over $75.
              </p>
              <div className="ls-promo-actions">
                <button
                  onClick={() => {
                    setAppliedDiscount(0.2);
                    setCouponStatus("SPRING20 applied: 20% discount unlocked!");
                    showToast("Applied 20% SPRING20 sitewide coupon!");
                    setIsCartOpen(true);
                  }}
                  className="ls-btn-teal-pill"
                >
                  SHOP WITH 20% OFF NOW
                </button>
                <span className="ls-promo-expiry">Offer valid through end of month • No minimum required</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT HIGHLIGHTS (Interactive Catalog with Filters & Sort) */}
      <section className="ls-section ls-highlights-section" id="highlights">
        <div className="ls-wrap">
          <div className="ls-section-head text-center">
            <span className="ls-eyebrow">HANDPICKED HEIRLOOM FAVORITES</span>
            <h2 className="ls-section-title">PRODUCT HIGHLIGHTS</h2>
            <p className="ls-sub">Invest in toys that grow with your child through every stage of developmental curiosity.</p>
          </div>

          {/* Catalog Filter Controls */}
          <div className="ls-catalog-controls">
            <div className="ls-filter-tabs">
              {["All", "Active Play", "Montessori & Sensory", "Open-Ended", "STEM & Building", "Sensory Discovery"].map(
                (cat) => (
                  <button
                    key={cat}
                    className={`ls-filter-tab ${selectedCategory === cat ? "active" : ""}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>

            <div className="ls-sort-box">
              <SlidersHorizontal size={15} className="text-muted" />
              <span className="ls-sort-label">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="ls-sort-select"
                aria-label="Sort products"
              >
                <option value="featured">Featured Curations</option>
                <option value="rating">Highest Rated (5.0★)</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          <div className="ls-products-grid">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                className="ls-product-card"
                onClick={() => setSelectedProduct(prod)}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${prod.title}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter") setSelectedProduct(prod);
                }}
              >
                <div className="ls-prod-img-box">
                  <img src={prod.img} alt={prod.title} loading="lazy" />
                  {prod.badge && <span className="ls-prod-badge">{prod.badge}</span>}
                  <button
                    className={`ls-wish-btn ${wishlist[prod.id] ? "active" : ""}`}
                    onClick={(e) => handleToggleWishlist(prod.id, e)}
                    aria-label={wishlist[prod.id] ? "Remove from wishlist" : "Add to wishlist"}
                  >
                    <Heart
                      size={16}
                      fill={wishlist[prod.id] ? "#F27464" : "none"}
                      color={wishlist[prod.id] ? "#F27464" : "#78716c"}
                    />
                  </button>
                  <span className="ls-prod-age-tag">{prod.ageRange}</span>
                </div>

                <div className="ls-prod-body">
                  <div className="ls-prod-meta">
                    <span className="ls-prod-brand">{prod.brand}</span>
                    <div className="ls-prod-rating">
                      <Star size={13} fill="#F6BD38" color="#F6BD38" />
                      <span>{prod.rating.toFixed(1)}</span>
                      <small>({prod.reviews})</small>
                    </div>
                  </div>

                  <h3 className="ls-prod-title">{prod.title}</h3>
                  <p className="ls-prod-desc">{prod.subtitle}</p>

                  <div className="ls-prod-skills">
                    {prod.skills.slice(0, 2).map((s) => (
                      <span key={s} className="ls-skill-chip">{s}</span>
                    ))}
                  </div>

                  <div className="ls-prod-foot">
                    <div className="ls-price-stack">
                      <strong className="ls-prod-price">${prod.price.toFixed(2)}</strong>
                      {prod.origPrice > prod.price && (
                        <span className="ls-orig-price">${prod.origPrice.toFixed(2)}</span>
                      )}
                    </div>

                    <button
                      className="ls-btn-quick-add"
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
            <div className="ls-empty-catalog">
              <HelpCircle size={40} className="text-muted" />
              <h3>No toys matched your filter</h3>
              <p>Try selecting "All" or modifying your search query.</p>
              <button
                className="ls-btn-teal-pill mt-2"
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

      {/* FEATURED PLAY-ALONG SPOTLIGHT */}
      <section className="ls-section ls-spotlight-section" id="spotlight">
        <div className="ls-wrap">
          <div className="ls-spotlight-card">
            <div className="ls-spotlight-img-wrap">
              <img
                src={spotlightStapelsteinImg}
                alt="Toddlers and children playfully balancing and jumping on colorful Stapelstein stepping stone balance bowls"
                loading="lazy"
              />
              <div className="ls-spotlight-photo-badge">
                <span>Award-Winning Design</span>
              </div>
            </div>

            <div className="ls-spotlight-body">
              <span className="ls-spotlight-eyebrow">FEATURED PLAY-ALONG MASTERPIECE</span>
              <h2 className="ls-spotlight-title">Stapelstein Rainbow Stacker 6-Piece Set</h2>
              <p className="ls-spotlight-tagline">
                The revolutionary open-ended movement system transforming children's rooms, daycare classrooms, and backyard play worldwide.
              </p>

              <ul className="ls-spotlight-features">
                <li>
                  <div className="ls-feature-check"><Check size={14} /></div>
                  <div>
                    <strong>ENCOURAGES GROSS MOTOR AGILITY</strong>
                    <p>Develops natural vestibular balance, foot arch strength, spatial awareness, and rotational stability.</p>
                  </div>
                </li>
                <li>
                  <div className="ls-feature-check"><Check size={14} /></div>
                  <div>
                    <strong>100% WATER-SAFE & UV-RESISTANT</strong>
                    <p>Floats effortlessly in pools and bath tubs; withstands outdoor rain, sun, mud, and snow.</p>
                  </div>
                </li>
                <li>
                  <div className="ls-feature-check"><Check size={14} /></div>
                  <div>
                    <strong>SUPER LIGHTWEIGHT YET ULTRA DURABLE</strong>
                    <p>Weighs only 180g per stone, yet supports up to 396 lbs (180kg) of weight! Suitable for kids and adults alike.</p>
                  </div>
                </li>
              </ul>

              <div className="ls-spotlight-action-row">
                <div className="ls-spotlight-pricing">
                  <div className="ls-spotlight-price">$199.00</div>
                  <span className="ls-spotlight-orig">$240.00</span>
                  <span className="ls-savings-pill">Save $41 (17%)</span>
                </div>
                <button
                  onClick={() => {
                    setCart((prev) => ({ ...prev, "stapelstein-set": (prev["stapelstein-set"] || 0) + 1 }));
                    showToast("Added Stapelstein Rainbow Stacker Set to bag!");
                    setIsCartOpen(true);
                  }}
                  className="ls-btn-yellow"
                >
                  ADD FULL RAINBOW SET <ShoppingBag size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MILESTONE FINDER STUDIO */}
      <section className="ls-section ls-milestones-section" id="milestones">
        <div className="ls-wrap">
          <div className="ls-section-head text-center">
            <span className="ls-eyebrow">DEVELOPMENTAL SPECIALIST STAGES</span>
            <h2 className="ls-section-title">SHOP BY AGE & MILESTONE</h2>
            <p className="ls-sub">Every stage is a milestone. Discover toys curated by pediatric play specialists to ignite natural wonder.</p>
          </div>

          <div className="ls-milestones-tabs">
            {ageMilestones.map((m) => (
              <button
                key={m.id}
                className={`ls-milestone-tab ${activeAgeTab.id === m.id ? "active" : ""}`}
                onClick={() => setActiveAgeTab(m)}
              >
                {m.name}
              </button>
            ))}
          </div>

          <div className="ls-milestone-panel">
            <div className="ls-milestone-info">
              <div className="ls-milestone-head-row">
                <span className="ls-milestone-chip">{activeAgeTab.name}</span>
                <h3>{activeAgeTab.headline}</h3>
              </div>
              <p className="ls-milestone-desc">{activeAgeTab.focus}</p>

              <div className="ls-milestone-badges">
                {activeAgeTab.badges.map((b) => (
                  <span key={b} className="ls-skill-badge">
                    <CheckCircle2 size={13} className="text-teal" /> {b}
                  </span>
                ))}
              </div>

              <div className="ls-milestone-picks">
                <strong>Recommended Essentials:</strong>
                <span>{activeAgeTab.picks}</span>
              </div>
            </div>

            <div className="ls-milestone-action-card">
              {(() => {
                const recProd = productsData.find((p) => p.id === activeAgeTab.recommendedProdId);
                if (!recProd) return null;
                return (
                  <div className="ls-rec-mini-card">
                    <img src={recProd.img} alt={recProd.title} />
                    <div className="ls-rec-info">
                      <small className="ls-rec-badge">STAGE FAVORITE</small>
                      <h4>{recProd.title}</h4>
                      <strong className="ls-rec-price">${recProd.price.toFixed(2)}</strong>
                      <button
                        className="ls-btn-yellow-sm mt-2"
                        onClick={() => handleAddToCart(recProd.id)}
                      >
                        ADD TO BAG
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      </section>

      {/* PLAYROOM TOY BOX BUILDER */}
      <section className="ls-section ls-builder-section" id="box-builder">
        <div className="ls-wrap">
          <div className="ls-section-head text-center">
            <span className="ls-eyebrow">CUSTOM PLAYROOM BUNDLE SYSTEM</span>
            <h2 className="ls-section-title">BUILD YOUR PLAYROOM STARTER BOX</h2>
            <p className="ls-sub">Bundle 2+ essentials for 10% off, 3 for 15% off, or 4+ for 20% off. Stack and save automatically!</p>
          </div>

          <div className="ls-builder-grid">
            {/* Checkbox selectors */}
            <div className="ls-builder-items">
              {productsData.slice(0, 4).map((p) => {
                const isSelected = !!builderItems[p.id];
                return (
                  <label
                    key={p.id}
                    className={`ls-build-item ${isSelected ? "active" : ""}`}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={(e) => {
                        setBuilderItems((prev) => ({
                          ...prev,
                          [p.id]: e.target.checked,
                        }));
                      }}
                    />
                    <img src={p.img} alt={p.title} className="ls-build-thumb" />
                    <div className="ls-build-info">
                      <div className="ls-build-title-row">
                        <strong>{p.title}</strong>
                        <span className="ls-build-price">${p.price.toFixed(2)}</span>
                      </div>
                      <small>{p.subtitle}</small>
                      <div className="ls-build-meta">
                        <span>{p.category}</span>
                        <span className="ls-dot-sep">•</span>
                        <span>{p.ageRange}</span>
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>

            {/* Savings Summary */}
            <div className="ls-builder-summary">
              <div className="ls-summary-header">
                <h3>YOUR CUSTOM PLAYROOM BOX</h3>
                <span className="ls-box-counter">{boxItemCount} Selected</span>
              </div>

              <div className="ls-bundle-progress">
                <div className="ls-progress-labels">
                  <span>Discount Level:</span>
                  <strong>{bundleDiscountRate > 0 ? `${(bundleDiscountRate * 100).toFixed(0)}% OFF` : "Select 2+ for discount"}</strong>
                </div>
                <div className="ls-progress-track">
                  <div
                    className="ls-progress-fill"
                    style={{ width: `${(boxItemCount / 4) * 100}%` }}
                  />
                </div>
                <small className="ls-progress-hint">
                  {boxItemCount < 2 && "Add 1 more item to unlock 10% savings!"}
                  {boxItemCount === 2 && "Add 1 more item to reach 15% savings!"}
                  {boxItemCount === 3 && "Add 1 more item to reach MAX 20% savings!"}
                  {boxItemCount >= 4 && "🎉 Maximum 20% bundle discount unlocked!"}
                </small>
              </div>

              <div className="ls-sum-row">
                <span>Selected Items:</span>
                <strong>{boxItemCount} Toys</strong>
              </div>
              <div className="ls-sum-row">
                <span>Regular Retail Total:</span>
                <span className={bundleDiscountRate > 0 ? "ls-strike" : ""}>
                  ${boxItemTotal.toFixed(2)}
                </span>
              </div>

              {bundleDiscountRate > 0 && (
                <div className="ls-sum-row highlight">
                  <span>{(bundleDiscountRate * 100).toFixed(0)}% Bundle Discount:</span>
                  <span>-${boxSavings.toFixed(2)}</span>
                </div>
              )}

              <div className="ls-sum-total-row">
                <span>Bundle Total:</span>
                <strong>${boxBundleFinalPrice.toFixed(2)}</strong>
              </div>

              <button
                disabled={boxItemCount === 0}
                onClick={() => {
                  selectedBoxKeys.forEach((k) => {
                    handleAddToCart(k);
                  });
                  showToast(`Added Playroom Box (${boxItemCount} items) to bag!`);
                  setIsCartOpen(true);
                }}
                className="ls-btn-yellow ls-btn-bundle-add"
              >
                ADD COMPLETE BOX ({boxItemCount} ITEMS) • ${boxBundleFinalPrice.toFixed(2)}
              </button>

              <div className="ls-bundle-perks">
                <div className="ls-b-perk">
                  <Truck size={14} className="text-teal" /> Free Carbon-Neutral Shipping
                </div>
                <div className="ls-b-perk">
                  <ShieldCheck size={14} className="text-teal" /> 30-Day Play Guarantee
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VERIFIED PARENT REVIEWS */}
      <section className="ls-section ls-reviews-section" id="reviews">
        <div className="ls-wrap">
          <div className="ls-section-head text-center">
            <span className="ls-eyebrow">COMMUNITY LOVED & TESTED</span>
            <h2 className="ls-section-title">WHAT PARENTS & EDUCATORS SAY</h2>
            <div className="ls-overall-rating">
              <div className="ls-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="#F6BD38" color="#F6BD38" />
                ))}
              </div>
              <strong>4.9 Out of 5 Stars</strong>
              <span>Based on 2,480+ verified reviews</span>
            </div>
          </div>

          <div className="ls-reviews-grid">
            {parentReviews.map((rev) => (
              <div key={rev.id} className="ls-review-card">
                <div className="ls-rev-stars">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="#F6BD38" color="#F6BD38" />
                  ))}
                </div>
                <p className="ls-rev-quote">"{rev.quote}"</p>
                <div className="ls-rev-author">
                  <div className="ls-rev-avatar">{rev.name.charAt(0)}</div>
                  <div>
                    <strong>{rev.name}</strong>
                    <small>{rev.role}</small>
                    <span className="ls-rev-toy">Review for: {rev.toy}</span>
                  </div>
                </div>
                <span className="ls-rev-date">{rev.date}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section className="ls-section ls-faq-section" id="faq">
        <div className="ls-wrap ls-faq-wrap">
          <div className="ls-section-head text-center">
            <span className="ls-eyebrow">FREQUENTLY ASKED QUESTIONS</span>
            <h2 className="ls-section-title">ALL ABOUT LITTLESPROUT</h2>
            <p className="ls-sub">Everything you need to know about our safety standards, materials, and ordering.</p>
          </div>

          <div className="ls-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={index} className={`ls-faq-item ${isOpen ? "open" : ""}`}>
                  <button
                    className="ls-faq-question"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown size={18} className={`ls-faq-arrow ${isOpen ? "rotate" : ""}`} />
                  </button>
                  {isOpen && (
                    <div className="ls-faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="ls-footer">
        <div className="ls-wrap ls-footer-grid">
          {/* Col 1 */}
          <div className="ls-footer-brand-col">
            <div className="ls-brand">
              <LittleSproutLogo size={28} />
              <div className="ls-brand-text">
                <span className="ls-brand-title">LittleSprout</span>
                <span className="ls-brand-sub">Curated Play Studio</span>
              </div>
            </div>
            <h4>JOIN THE SPROUT SQUAD</h4>
            <p>Subscribe for childhood play inspiration, developmental milestone guides, and 10% off your first heirloom order.</p>
            <form
              className="ls-news-form"
              onSubmit={(e) => {
                e.preventDefault();
                showToast("Welcome to Sprout Squad! Use code SPROUT10 for 10% off.");
                setNewsletterEmail("");
              }}
            >
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                aria-label="Email address for newsletter"
              />
              <button type="submit">Subscribe</button>
            </form>
            <small className="ls-news-fineprint">We respect your inbox. Unsubscribe with one click anytime.</small>
          </div>

          {/* Col 2 */}
          <div className="ls-footer-col">
            <h4>CUSTOMER CARE</h4>
            <a href="#faq" onClick={(e) => { e.preventDefault(); showToast("Safety Certificates: ASTM F963 & EN71 compliant"); }}>Safety & Certifications</a>
            <a href="#shipping" onClick={(e) => { e.preventDefault(); showToast("Eco-Friendly Shipping Policy (Orders over $75 ship free)"); }}>Shipping & Tracking</a>
            <a href="#returns" onClick={(e) => { e.preventDefault(); showToast("30-Day Play Happiness Guarantee: Free returns within 30 days"); }}>30-Day Returns</a>
            <a href="#faq" onClick={(e) => { e.preventDefault(); showToast("Play Consultation with Specialist"); }}>Play Specialist Consultation</a>
          </div>

          {/* Col 3 */}
          <div className="ls-footer-col">
            <h4>OUR STUDIO</h4>
            <a href="#collections" onClick={(e) => { e.preventDefault(); showToast("Our Sustainable Story: Handcrafted with FSC Beechwood"); }}>Our Sustainable Story</a>
            <a href="#milestones" onClick={(e) => { e.preventDefault(); showToast("The Montessori & Waldorf Play Philosophy"); }}>Play Philosophies</a>
            <a href="#reviews" onClick={(e) => { e.preventDefault(); showToast("Pediatric OT & Parent Reviews"); }}>Educator Reviews</a>
            <a href="#box-builder" onClick={(e) => { e.preventDefault(); showToast("Gift Registry & Starter Boxes"); }}>Playroom Gift Registry</a>
          </div>

          {/* Col 4 */}
          <div className="ls-footer-col">
            <h4>STAY CONNECTED</h4>
            <div className="ls-social-icons">
              <a href="#instagram" aria-label="Instagram">IG</a>
              <a href="#pinterest" aria-label="Pinterest">PT</a>
              <a href="#facebook" aria-label="Facebook">FB</a>
            </div>
            <div className="ls-footer-badge-box mt-3">
              <Leaf size={14} className="text-teal" />
              <span>100% Carbon-Neutral Certified</span>
            </div>
          </div>
        </div>

        {/* Subfooter */}
        <div className="ls-subfooter">
          <div className="ls-wrap ls-subfooter-inner">
            <p>© {new Date().getFullYear()} LittleSprout Toys Co. All Rights Reserved. Mindfully designed for open-ended wonder.</p>
            <div className="ls-subfooter-links">
              <a href="#privacy" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
              <span>•</span>
              <a href="#terms" onClick={(e) => e.preventDefault()}>Terms of Service</a>
              <span>•</span>
              <a href="#accessibility" onClick={(e) => e.preventDefault()}>Accessibility</a>
            </div>
          </div>
        </div>
      </footer>

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <nav className="ls-bottom-nav" aria-label="Mobile Bottom Navigation">
        <button
          className="ls-bottom-nav-item"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Home"
        >
          <Compass size={20} />
          <span>Explore</span>
        </button>

        <button
          className="ls-bottom-nav-item"
          onClick={() => {
            const el = document.getElementById("highlights");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          aria-label="Shop Toys"
        >
          <Layers size={20} />
          <span>Catalog</span>
        </button>

        <button
          className="ls-bottom-nav-item"
          onClick={() => {
            const el = document.getElementById("milestones");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          aria-label="Shop by Age"
        >
          <Award size={20} />
          <span>By Age</span>
        </button>

        <button
          className="ls-bottom-nav-item"
          onClick={() => setIsWishlistOpen(true)}
          aria-label="Saved Wishlist"
        >
          <div className="ls-badge-wrap">
            <Heart size={20} />
            {totalWishlistCount > 0 && <span className="ls-badge">{totalWishlistCount}</span>}
          </div>
          <span>Saved</span>
        </button>

        <button
          className="ls-bottom-nav-item ls-bottom-bag"
          onClick={() => setIsCartOpen(true)}
          aria-label="Shopping Bag"
        >
          <div className="ls-badge-wrap">
            <ShoppingBag size={20} />
            {totalCartCount > 0 && <span className="ls-badge">{totalCartCount}</span>}
          </div>
          <span>Bag</span>
        </button>
      </nav>

      {/* Slide-out Cart Drawer */}
      <div
        className={`ls-drawer-overlay ${isCartOpen ? "open" : ""}`}
        onClick={() => setIsCartOpen(false)}
      />
      <div className={`ls-cart-drawer ${isCartOpen ? "open" : ""}`} role="dialog" aria-label="Shopping Cart">
        <div className="ls-cart-head">
          <div className="ls-cart-head-title">
            <ShoppingBag size={20} className="text-teal" />
            <h3>SHOPPING BAG ({totalCartCount})</h3>
          </div>
          <button onClick={() => setIsCartOpen(false)} aria-label="Close cart drawer">
            <X size={20} />
          </button>
        </div>

        {/* Free Shipping Progress Meter */}
        <div className="ls-shipping-meter-box">
          <div className="ls-meter-text">
            {rawCartSubtotal >= 75 ? (
              <span className="text-green">
                <CheckCircle2 size={14} /> You unlocked <strong>FREE Carbon-Neutral Shipping!</strong>
              </span>
            ) : (
              <span>
                Add <strong>${(75 - rawCartSubtotal).toFixed(2)}</strong> more for <strong>Free Shipping</strong>
              </span>
            )}
          </div>
          <div className="ls-meter-track">
            <div
              className="ls-meter-fill"
              style={{ width: `${Math.min(100, (rawCartSubtotal / 75) * 100)}%` }}
            />
          </div>
        </div>

        <div className="ls-cart-body">
          {totalCartCount > 0 ? (
            <div className="ls-cart-list">
              {Object.entries(cart).map(([id, qty]) => {
                const prod = productsData.find((p) => p.id === id);
                let title = prod ? prod.title : id === "stapelstein-set" ? "Stapelstein Rainbow Stacker 6-Piece Set" : "Custom Playroom Toy Box";
                let price = prod ? prod.price : id === "stapelstein-set" ? 199.0 : 144.0;
                let img = prod ? prod.img : id === "stapelstein-set" ? spotlightStapelsteinImg : heroSproutImg;

                return (
                  <div key={id} className="ls-cart-item">
                    <img src={img} alt={title} />
                    <div className="ls-cart-item-info">
                      <div className="ls-cart-title-row">
                        <h4>{title}</h4>
                        <button
                          className="ls-trash-link"
                          onClick={() => handleRemoveFromCart(id)}
                          aria-label={`Remove ${title} from bag`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <strong className="ls-cart-item-price">${(price * qty).toFixed(2)}</strong>
                      <div className="ls-cart-qty-row">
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
            <div className="ls-empty-cart">
              <ShoppingBag size={48} className="text-muted" />
              <h4>Your play bag is empty</h4>
              <p>Explore wooden rainbows, stepping stones, and magnetic tiles to start playing.</p>
              <button
                className="ls-btn-yellow mt-2"
                onClick={() => {
                  setIsCartOpen(false);
                  const el = document.getElementById("highlights");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Shop Popular Toys
              </button>
            </div>
          )}
        </div>

        {totalCartCount > 0 && (
          <div className="ls-cart-foot">
            <form className="ls-coupon-form" onSubmit={handleApplyCoupon}>
              <input
                type="text"
                placeholder="Discount code (SPRING20)"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                aria-label="Coupon discount code"
              />
              <button type="submit">Apply</button>
            </form>
            {couponStatus && <span className="ls-coupon-status">{couponStatus}</span>}

            <div className="ls-cart-summary-box">
              <div className="ls-cart-total-row">
                <span>Subtotal:</span>
                <span>${rawCartSubtotal.toFixed(2)}</span>
              </div>
              {appliedDiscount > 0 && (
                <div className="ls-cart-total-row highlight">
                  <span>Discount:</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="ls-cart-total-row">
                <span>Estimated Shipping:</span>
                <span>{rawCartSubtotal >= 75 ? "FREE" : "$6.95"}</span>
              </div>
              <div className="ls-cart-final-total">
                <span>Total:</span>
                <strong>
                  ${(cartSubtotal + (rawCartSubtotal >= 75 ? 0 : 6.95)).toFixed(2)}
                </strong>
              </div>
            </div>

            <button
              onClick={() => {
                setIsCartOpen(false);
                showToast("Proceeding to Secure Play Checkout...");
              }}
              className="ls-btn-yellow ls-btn-checkout"
            >
              SECURE CHECKOUT • ${(cartSubtotal + (rawCartSubtotal >= 75 ? 0 : 6.95)).toFixed(2)}
            </button>
            <small className="ls-checkout-guarantee">
              🔒 256-Bit SSL Encrypted • 30-Day Happiness Guarantee
            </small>
          </div>
        )}
      </div>

      {/* Slide-out Wishlist Drawer */}
      <div
        className={`ls-drawer-overlay ${isWishlistOpen ? "open" : ""}`}
        onClick={() => setIsWishlistOpen(false)}
      />
      <div className={`ls-cart-drawer ${isWishlistOpen ? "open" : ""}`} role="dialog" aria-label="Wishlist">
        <div className="ls-cart-head">
          <div className="ls-cart-head-title">
            <Heart size={20} className="text-teal" />
            <h3>SAVED PLAYROOM WISHLIST ({totalWishlistCount})</h3>
          </div>
          <button onClick={() => setIsWishlistOpen(false)} aria-label="Close wishlist">
            <X size={20} />
          </button>
        </div>

        <div className="ls-cart-body">
          {totalWishlistCount > 0 ? (
            <div className="ls-cart-list">
              {Object.entries(wishlist)
                .filter(([_, a]) => a)
                .map(([id]) => {
                  const prod = productsData.find((p) => p.id === id);
                  if (!prod) return null;
                  return (
                    <div key={id} className="ls-cart-item">
                      <img src={prod.img} alt={prod.title} />
                      <div className="ls-cart-item-info">
                        <h4>{prod.title}</h4>
                        <strong className="ls-cart-item-price">${prod.price.toFixed(2)}</strong>
                        <div className="ls-wish-actions">
                          <button
                            className="ls-btn-yellow-sm"
                            onClick={() => {
                              handleAddToCart(id);
                              handleToggleWishlist(id);
                            }}
                          >
                            Move to Bag
                          </button>
                          <button
                            className="ls-trash-link"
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
            <div className="ls-empty-cart">
              <Heart size={48} className="text-muted" />
              <h4>No toys saved yet</h4>
              <p>Tap the heart icon on any toy to curate your custom wishlist.</p>
            </div>
          )}
        </div>
      </div>

      {/* Quick View Product Modal */}
      {selectedProduct && (
        <div className="ls-modal-backdrop" onClick={() => setSelectedProduct(null)}>
          <div
            className="ls-modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProduct.title}
          >
            <button
              className="ls-modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product quick view"
            >
              <X size={22} />
            </button>

            <div className="ls-modal-grid">
              <div className="ls-modal-img">
                <img src={selectedProduct.img} alt={selectedProduct.title} />
                {selectedProduct.badge && (
                  <span className="ls-prod-badge">{selectedProduct.badge}</span>
                )}
              </div>
              <div className="ls-modal-info">
                <div className="ls-modal-meta">
                  <span className="ls-pill">{selectedProduct.category}</span>
                  <span className="ls-modal-age">{selectedProduct.ageRange}</span>
                </div>
                <h2>{selectedProduct.title}</h2>
                <span className="ls-modal-brand">Crafted by {selectedProduct.brand}</span>

                <div className="ls-modal-rating-row">
                  <div className="ls-stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill="#F6BD38" color="#F6BD38" />
                    ))}
                  </div>
                  <strong>{selectedProduct.rating.toFixed(1)}</strong>
                  <span>({selectedProduct.reviews} verified family reviews)</span>
                </div>

                <div className="ls-modal-price-row">
                  <strong>${selectedProduct.price.toFixed(2)}</strong>
                  {selectedProduct.origPrice > selectedProduct.price && (
                    <span className="ls-orig-price">${selectedProduct.origPrice.toFixed(2)}</span>
                  )}
                  <span className="ls-instock-pill">In Stock & Ready to Ship</span>
                </div>

                <p className="ls-modal-desc">{selectedProduct.subtitle}</p>

                <div className="ls-modal-skills">
                  <strong>Key Developmental Skills Nurtured:</strong>
                  <div className="ls-skills-pills">
                    {selectedProduct.skills.map((skill) => (
                      <span key={skill} className="ls-skill-chip">{skill}</span>
                    ))}
                  </div>
                </div>

                <div className="ls-features-list">
                  <div>
                    <Check size={15} className="text-teal" /> 100% Non-Toxic & Zero BPA / Phthalates
                  </div>
                  <div>
                    <Check size={15} className="text-teal" /> Materials: {selectedProduct.materials}
                  </div>
                  <div>
                    <Check size={15} className="text-teal" /> Certified to ASTM F963 & EN71 Standards
                  </div>
                </div>

                <div className="ls-modal-actions">
                  <button
                    className="ls-btn-yellow ls-btn-modal-add"
                    onClick={() => {
                      handleAddToCart(selectedProduct.id);
                      setSelectedProduct(null);
                    }}
                  >
                    ADD TO BAG • ${selectedProduct.price.toFixed(2)}
                  </button>
                  <button
                    className={`ls-modal-wish-btn ${wishlist[selectedProduct.id] ? "active" : ""}`}
                    onClick={(e) => handleToggleWishlist(selectedProduct.id, e)}
                    aria-label="Save to wishlist"
                  >
                    <Heart
                      size={18}
                      fill={wishlist[selectedProduct.id] ? "#F27464" : "none"}
                      color={wishlist[selectedProduct.id] ? "#F27464" : "currentColor"}
                    />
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

export default LittleSproutToys;

const pageStyles = `
/* ==========================================================================
   LITTLESPROUT TOYS - PREMIUM ECO-FRIENDLY & MONTESSORI DESIGN SYSTEM
   Bespoke DTC Boutique Aesthetics: Forest Sage Teal, Honey Yellow & Cream
   ========================================================================== */

.ls-site,
.ls-site *,
.ls-site *::before,
.ls-site *::after {
  box-sizing: border-box;
}

.ls-site {
  --ls-teal: #244D46;
  --ls-teal-dark: #1B3C36;
  --ls-teal-ink: var(--ls-teal);
  --ls-teal-light: #EBF5F3;
  --ls-mint: #BCE5DC;
  --ls-yellow: #F6BD38;
  --ls-yellow-hover: #E5AB22;
  --ls-yellow-light: #FEF7E6;
  --ls-coral: #F27464;
  --ls-coral-light: #FEECE9;
  --ls-blue: #60A5FA;
  --ls-green: #15803D;
  --ls-btn-contrast: #FFFFFF;
  --ls-yellow-contrast: #1A2421;
  --ls-cream-bg: #FAF7F2;
  --ls-sand-card: #F4EFE6;
  --ls-sand-dark: #E8DFCF;
  --ls-card-bg: #FFFFFF;
  --ls-border: #E8E0D5;
  --ls-border-light: #F0EAE1;
  --ls-text-main: #242927;
  --ls-text-muted: #6B726F;
  --ls-text-light: #949C99;
  --ls-shadow-sm: 0 2px 8px rgba(36, 77, 70, 0.05);
  --ls-shadow-md: 0 8px 24px rgba(36, 77, 70, 0.08);
  --ls-shadow-lg: 0 16px 36px rgba(36, 77, 70, 0.12);
  --ls-radius-pill: 9999px;
  --ls-radius-lg: 18px;
  --ls-radius-md: 12px;
  --ls-radius-sm: 8px;
  --ls-font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --ls-font-serif: "Playfair Display", Georgia, "Times New Roman", serif;
  background-color: var(--ls-cream-bg);
  color: var(--ls-text-main);
  color-scheme: light;
  font-family: var(--ls-font-sans);
  min-height: 100vh;
  width: 100%;
  overflow-x: clip;
  position: relative;
  outline: none;
  font-size: 15px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

.ls-wrap {
  width: min(1220px, calc(100% - 40px));
  max-width: 100%;
  margin: 0 auto;
}

/* Color Helpers */
.ls-site .text-teal { color: var(--ls-teal-ink, var(--ls-teal)) !important; }
.ls-site .text-yellow { color: var(--ls-yellow) !important; }
.ls-site .text-green { color: var(--ls-green, #15803D) !important; }
.ls-site .text-muted { color: var(--ls-text-muted) !important; }
.ls-site .mt-2 { margin-top: 8px !important; }
.ls-site .mt-3 { margin-top: 14px !important; }

/* ==========================================================================
   TOAST NOTIFICATION
   ========================================================================== */
.ls-toast {
  position: fixed;
  bottom: 84px;
  right: 20px;
  background: var(--ls-teal-dark);
  color: #FFFFFF;
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow: var(--ls-shadow-lg);
  padding: 12px 22px;
  border-radius: var(--ls-radius-pill);
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13.5px;
  font-weight: 600;
  z-index: 2500;
  animation: lsSlideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.ls-toast-icon {
  color: var(--ls-yellow);
  flex-shrink: 0;
}

@keyframes lsSlideUp {
  from { transform: translateY(24px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* ==========================================================================
   TOP ANNOUNCEMENT BAR
   ========================================================================== */
.ls-topbar {
  background: var(--ls-mint);
  color: var(--ls-teal-dark);
  font-size: 12px;
  font-weight: 600;
  padding: 8px 0;
  border-bottom: 1px solid rgba(36, 77, 70, 0.1);
}

.ls-topbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.ls-topbar-left,
.ls-topbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ls-pill-tag {
  background: var(--ls-teal);
  color: #FFFFFF;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.6px;
  padding: 2px 8px;
  border-radius: var(--ls-radius-pill);
  text-transform: uppercase;
}

.ls-dot-sep {
  opacity: 0.5;
}

.ls-topbar-link {
  color: var(--ls-teal-dark);
  text-decoration: underline;
  font-weight: 700;
}

/* ==========================================================================
   STICKY HEADER NAVBAR
   ========================================================================== */
.ls-header {
  background: var(--ls-card-bg);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--ls-border);
  position: sticky;
  top: 0;
  z-index: 1000;
  transition: all 0.2s ease;
}

.ls-header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
  gap: 20px;
}

.ls-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  flex-shrink: 0;
}

.ls-brand-text {
  display: flex;
  flex-direction: column;
}

.ls-brand-title {
  font-family: var(--ls-font-serif);
  font-size: 24px;
  font-weight: 800;
  color: var(--ls-teal);
  letter-spacing: -0.4px;
  line-height: 1.1;
}

.ls-brand-sub {
  font-size: 10px;
  font-weight: 700;
  color: var(--ls-text-muted);
  letter-spacing: 1.2px;
  text-transform: uppercase;
}

.ls-nav-links {
  display: flex;
  align-items: center;
  gap: 22px;
}

.ls-nav-link {
  color: var(--ls-text-main);
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 600;
  padding: 6px 0;
  position: relative;
  transition: color 0.2s ease;
  white-space: nowrap;
}

.ls-nav-link:hover {
  color: var(--ls-teal);
}

.ls-nav-highlight {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--ls-teal);
  font-weight: 700;
}

.ls-nav-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

/* Search bar */
.ls-search-container {
  position: relative;
}

.ls-search-bar {
  display: flex;
  align-items: center;
  background: var(--ls-cream-bg);
  border: 1px solid var(--ls-border);
  border-radius: var(--ls-radius-pill);
  padding: 6px 14px;
  width: 220px;
  transition: all 0.25s ease;
}

.ls-search-bar.active,
.ls-search-bar:focus-within {
  width: 260px;
  border-color: var(--ls-teal);
  background: var(--ls-card-bg);
  box-shadow: 0 0 0 3px rgba(36, 77, 70, 0.08);
}

.ls-search-icon {
  color: var(--ls-text-muted);
  margin-right: 8px;
  flex-shrink: 0;
}

.ls-search-bar input {
  border: none;
  background: transparent;
  outline: none;
  font-size: 13px;
  width: 100%;
  color: var(--ls-text-main);
}

.ls-search-clear {
  background: none;
  border: none;
  color: var(--ls-text-muted);
  cursor: pointer;
  padding: 0;
  display: grid;
  place-items: center;
}

.ls-search-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: 340px;
  background: var(--ls-card-bg);
  border: 1px solid var(--ls-border);
  border-radius: var(--ls-radius-md);
  box-shadow: var(--ls-shadow-lg);
  padding: 14px;
  z-index: 1200;
  animation: lsSlideUp 0.2s ease;
}

.ls-search-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--ls-border-light);
  font-size: 12px;
  font-weight: 700;
  color: var(--ls-text-muted);
}

.ls-text-btn {
  background: none;
  border: none;
  color: var(--ls-teal);
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.ls-search-results-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 10px;
  max-height: 280px;
  overflow-y: auto;
}

.ls-search-result-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 8px;
  border-radius: var(--ls-radius-sm);
  cursor: pointer;
  transition: background 0.15s ease;
}

.ls-search-result-item:hover {
  background: var(--ls-cream-bg);
}

.ls-search-result-item img {
  width: 44px;
  height: 44px;
  object-fit: cover;
  border-radius: 6px;
}

.ls-search-item-info {
  flex: 1;
}

.ls-search-item-info h4 {
  font-size: 12.5px;
  font-weight: 700;
  margin: 0 0 2px;
  color: var(--ls-text-main);
}

.ls-search-item-info span {
  font-size: 11px;
  color: var(--ls-text-muted);
}

.ls-search-add-btn {
  background: var(--ls-teal);
  color: #FFFFFF;
  border: none;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: var(--ls-radius-pill);
  cursor: pointer;
}

/* Icon Buttons */
.ls-icon-btn {
  background: none;
  border: none;
  color: var(--ls-teal);
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  transition: background 0.2s ease;
}

.ls-icon-btn:hover {
  background: var(--ls-sand-card);
}

.ls-badge-wrap {
  position: relative;
  display: inline-flex;
}

.ls-badge {
  position: absolute;
  top: -6px;
  right: -8px;
  background: var(--ls-yellow);
  color: var(--ls-text-main);
  font-size: 10px;
  font-weight: 900;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  border: 2px solid #FFFFFF;
}

.ls-cart-pill-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--ls-teal);
  color: #FFFFFF;
  border: none;
  padding: 8px 16px;
  border-radius: var(--ls-radius-pill);
  cursor: pointer;
  font-size: 13px;
  font-weight: 700;
  transition: all 0.2s ease;
}

.ls-cart-pill-btn:hover {
  background: var(--ls-teal-dark);
  transform: translateY(-1px);
}

.ls-cart-pill-count {
  background: var(--ls-yellow);
  color: var(--ls-text-main);
  font-size: 11px;
  font-weight: 900;
  padding: 1px 7px;
  border-radius: var(--ls-radius-pill);
}

.ls-mobile-search-toggle {
  display: none;
  background: none;
  border: none;
  color: var(--ls-teal);
  cursor: pointer;
  padding: 6px;
}

.ls-mobile-toggle {
  display: none;
  background: none;
  border: none;
  color: var(--ls-teal);
  cursor: pointer;
  padding: 6px;
}

/* Fixed Mobile Bottom Navigation Bar (Hidden on Desktop) */
.ls-bottom-nav {
  display: none;
}

/* ==========================================================================
   MOBILE OFFCANVAS DRAWER
   ========================================================================== */
.ls-drawer-overlay {
  position: fixed;
  inset: 0;
  background: rgba(27, 60, 54, 0.45);
  backdrop-filter: blur(4px);
  z-index: 1100;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
}

.ls-drawer-overlay.open {
  opacity: 1;
  visibility: visible;
}

.ls-mobile-drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: min(340px, 86vw);
  height: 100vh;
  height: 100dvh;
  background: var(--ls-card-bg);
  z-index: 1200;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  padding: 24px;
}

.ls-mobile-drawer.open {
  transform: translateX(0);
}

.ls-drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.ls-close-btn {
  background: none;
  border: none;
  color: var(--ls-text-muted);
  cursor: pointer;
  padding: 4px;
}

.ls-mobile-promo-banner {
  background: var(--ls-teal-light);
  border: 1px dashed var(--ls-teal);
  border-radius: var(--ls-radius-sm);
  padding: 12px;
  text-align: center;
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.ls-mobile-promo-banner strong {
  font-size: 13.5px;
  color: var(--ls-teal);
}

.ls-mobile-promo-banner small {
  font-size: 11px;
  color: var(--ls-text-muted);
}

.ls-drawer-links {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
  overflow-y: auto;
}

.ls-drawer-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  color: var(--ls-text-main);
  text-decoration: none;
  font-size: 14.5px;
  font-weight: 600;
  border-radius: var(--ls-radius-sm);
  transition: background 0.15s ease;
}

.ls-drawer-link:hover {
  background: var(--ls-sand-card);
  color: var(--ls-teal);
}

.ls-drawer-footer {
  border-top: 1px solid var(--ls-border);
  padding-top: 18px;
}

.ls-trust-mini {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 600;
  color: var(--ls-text-muted);
}

/* ==========================================================================
   HERO BANNER SECTION
   ========================================================================== */
.ls-hero-section {
  position: relative;
  min-height: 560px;
  display: flex;
  align-items: center;
  overflow: hidden;
  padding: 68px 0;
}

.ls-hero-bg {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.ls-hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 30%;
}

.ls-hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(250, 247, 242, 0.95) 0%,
    rgba(250, 247, 242, 0.82) 48%,
    rgba(250, 247, 242, 0.25) 100%
  );
}

.ls-hero-content {
  position: relative;
  z-index: 2;
  max-width: 600px;
}

.ls-hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--ls-yellow-light);
  border: 1px solid rgba(246, 189, 56, 0.4);
  color: #925404;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.8px;
  padding: 6px 14px;
  border-radius: var(--ls-radius-pill);
  margin-bottom: 18px;
}

.ls-hero-title {
  font-family: var(--ls-font-serif);
  font-size: clamp(34px, 4.8vw, 54px);
  font-weight: 900;
  line-height: 1.12;
  letter-spacing: -0.5px;
  color: var(--ls-teal);
  margin: 0 0 16px;
  text-transform: uppercase;
}

.ls-hero-sub {
  font-size: 16px;
  color: var(--ls-text-muted);
  line-height: 1.65;
  margin: 0 0 32px;
}

.ls-hero-cta-group {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 32px;
}

.ls-btn-yellow {
  background: var(--ls-yellow);
  color: var(--ls-text-main);
  border: none;
  padding: 14px 30px;
  border-radius: var(--ls-radius-pill);
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.6px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  text-decoration: none;
  transition: all 0.25s ease;
  box-shadow: 0 6px 18px rgba(246, 189, 56, 0.35);
}

.ls-btn-yellow:hover {
  background: var(--ls-yellow-hover);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(246, 189, 56, 0.45);
}

.ls-btn-outline-teal {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(4px);
  color: var(--ls-teal);
  border: 1.5px solid var(--ls-teal);
  padding: 13px 26px;
  border-radius: var(--ls-radius-pill);
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.5px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  transition: all 0.2s ease;
}

.ls-btn-outline-teal:hover {
  background: var(--ls-teal);
  color: #FFFFFF;
}

.ls-hero-perks {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}

.ls-perk-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 700;
  color: var(--ls-teal-dark);
}

/* ==========================================================================
   MARQUEE TICKER
   ========================================================================== */
.ls-marquee-band {
  background: var(--ls-teal);
  color: #FFFFFF;
  padding: 12px 0;
  overflow: hidden;
  position: relative;
}

.ls-marquee-track {
  display: flex;
  white-space: nowrap;
  animation: lsMarquee 35s linear infinite;
  gap: 20px;
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 1.4px;
}

.ls-star-glyph {
  color: var(--ls-yellow);
}

@keyframes lsMarquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

/* ==========================================================================
   SECTIONS GENERAL
   ========================================================================== */
.ls-section {
  padding: 76px 0;
}

.ls-section-head {
  margin-bottom: 40px;
}

.ls-section-head.text-center {
  text-align: center;
}

.ls-eyebrow {
  display: block;
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 1.6px;
  color: var(--ls-teal);
  text-transform: uppercase;
  margin-bottom: 6px;
}

.ls-section-title {
  font-family: var(--ls-font-serif);
  font-size: clamp(24px, 3.2vw, 34px);
  font-weight: 800;
  color: var(--ls-teal);
  letter-spacing: 0.2px;
  margin: 0;
  text-transform: uppercase;
}

.ls-sub {
  font-size: 15px;
  color: var(--ls-text-muted);
  max-width: 620px;
  margin: 8px auto 0;
}

/* ==========================================================================
   CLEAR COLLECTIONS (3 CARDS)
   ========================================================================== */
.ls-collections-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.ls-collection-card {
  border-radius: var(--ls-radius-lg);
  overflow: hidden;
  box-shadow: var(--ls-shadow-sm);
  background: var(--ls-card-bg);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border: 1px solid var(--ls-border);
}

.ls-collection-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--ls-shadow-lg);
}

.ls-col-img-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  background: var(--ls-sand-card);
  overflow: hidden;
}

.ls-col-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.ls-collection-card:hover .ls-col-img-wrap img {
  transform: scale(1.08);
}

.ls-col-badge {
  position: absolute;
  top: 14px;
  left: 14px;
  background: var(--ls-card-bg);
  backdrop-filter: blur(4px);
  color: var(--ls-teal);
  font-size: 10.5px;
  font-weight: 800;
  padding: 4px 10px;
  border-radius: var(--ls-radius-pill);
  z-index: 2;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.ls-col-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 35%, rgba(27, 60, 54, 0.92) 100%);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
  padding: 24px;
  text-align: center;
  color: #FFFFFF;
}

.ls-col-category {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: var(--ls-yellow);
  margin-bottom: 4px;
}

.ls-col-overlay h3 {
  font-family: var(--ls-font-serif);
  font-size: 21px;
  font-weight: 800;
  margin: 0 0 6px;
  color: #FFFFFF;
}

.ls-col-count {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.82);
  margin: 0 0 16px;
  line-height: 1.4;
  max-width: 90%;
}

.ls-btn-white-box {
  background: var(--ls-card-bg);
  color: var(--ls-teal);
  border: none;
  padding: 10px 22px;
  border-radius: var(--ls-radius-pill);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.5px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.ls-btn-white-box:hover {
  background: var(--ls-yellow);
  color: var(--ls-text-main);
  transform: translateY(-2px);
}

/* ==========================================================================
   TRUST CUES (3 CARDS)
   ========================================================================== */
.ls-trust-section {
  padding: 40px 0 68px;
}

.ls-trust-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.ls-trust-card {
  background: var(--ls-card-bg);
  border: 1px solid var(--ls-border);
  border-radius: var(--ls-radius-md);
  padding: 24px;
  display: flex;
  align-items: flex-start;
  gap: 18px;
  box-shadow: var(--ls-shadow-sm);
  transition: transform 0.2s ease;
}

.ls-trust-card:hover {
  transform: translateY(-3px);
}

.ls-trust-icon-box {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: var(--ls-teal-light);
  color: var(--ls-teal);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.ls-trust-info h3 {
  font-family: var(--ls-font-serif);
  font-size: 16px;
  font-weight: 800;
  color: var(--ls-teal);
  margin: 0 0 6px;
  letter-spacing: 0.5px;
}

.ls-trust-info p {
  font-size: 13px;
  color: var(--ls-text-muted);
  line-height: 1.5;
  margin: 0;
}

/* ==========================================================================
   PROMOTIONAL EVENT BANNER
   ========================================================================== */
.ls-promo-section {
  padding: 20px 0 56px;
}

.ls-promo-card {
  background: linear-gradient(135deg, var(--ls-mint) 0%, #D8F2EC 100%);
  border: 1px solid rgba(36, 77, 70, 0.15);
  border-radius: var(--ls-radius-lg);
  padding: 42px 36px;
  text-align: center;
  color: var(--ls-teal-dark);
  box-shadow: var(--ls-shadow-sm);
  position: relative;
  overflow: hidden;
}

.ls-promo-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--ls-teal);
  color: #FFFFFF;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1px;
  padding: 4px 12px;
  border-radius: var(--ls-radius-pill);
  margin-bottom: 12px;
}

.ls-promo-card h2 {
  font-family: var(--ls-font-serif);
  font-size: clamp(24px, 3.5vw, 32px);
  font-weight: 800;
  margin: 0 0 8px;
  letter-spacing: 0.4px;
}

.ls-promo-card p {
  font-size: 15px;
  max-width: 600px;
  margin: 0 auto 20px;
  line-height: 1.6;
}

.ls-promo-actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.ls-btn-teal-pill {
  background: var(--ls-teal);
  color: #FFFFFF;
  border: none;
  padding: 12px 32px;
  border-radius: var(--ls-radius-pill);
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.6px;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 6px 16px rgba(36, 77, 70, 0.25);
}

.ls-btn-teal-pill:hover {
  background: var(--ls-teal-dark);
  transform: scale(1.03);
}

.ls-promo-expiry {
  font-size: 11.5px;
  color: var(--ls-text-muted);
  font-weight: 600;
}

/* ==========================================================================
   PRODUCT HIGHLIGHTS CATALOG
   ========================================================================== */
.ls-catalog-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 32px;
  flex-wrap: wrap;
}

.ls-filter-tabs {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;
  scrollbar-width: none;
}

.ls-filter-tabs::-webkit-scrollbar {
  display: none;
}

.ls-filter-tab {
  background: var(--ls-card-bg);
  border: 1.5px solid var(--ls-border);
  color: var(--ls-text-main);
  padding: 8px 18px;
  border-radius: var(--ls-radius-pill);
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s ease;
}

.ls-filter-tab:hover {
  border-color: var(--ls-teal);
  color: var(--ls-teal);
}

.ls-filter-tab.active {
  background: var(--ls-teal);
  color: #FFFFFF;
  border-color: var(--ls-teal);
}

.ls-sort-box {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--ls-card-bg);
  border: 1px solid var(--ls-border);
  border-radius: var(--ls-radius-pill);
  padding: 6px 14px;
}

.ls-sort-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--ls-text-muted);
}

.ls-sort-select {
  border: none;
  background: transparent;
  outline: none;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--ls-teal);
  cursor: pointer;
}

/* Products Grid */
.ls-products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 26px;
}

.ls-product-card {
  background: var(--ls-card-bg);
  border: 1px solid var(--ls-border);
  border-radius: var(--ls-radius-md);
  padding: 16px;
  display: flex;
  flex-direction: column;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  cursor: pointer;
  box-shadow: var(--ls-shadow-sm);
  position: relative;
}

.ls-product-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--ls-shadow-lg);
  border-color: rgba(36, 77, 70, 0.3);
}

.ls-prod-img-box {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  background: var(--ls-sand-card);
  border-radius: var(--ls-radius-sm);
  overflow: hidden;
  margin-bottom: 16px;
}

.ls-prod-img-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.ls-product-card:hover .ls-prod-img-box img {
  transform: scale(1.06);
}

.ls-prod-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: var(--ls-yellow);
  color: var(--ls-text-main);
  font-size: 10px;
  font-weight: 900;
  padding: 3px 9px;
  border-radius: var(--ls-radius-pill);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  text-transform: uppercase;
}

.ls-prod-age-tag {
  position: absolute;
  bottom: 10px;
  left: 10px;
  background: rgba(36, 77, 70, 0.85);
  backdrop-filter: blur(4px);
  color: #FFFFFF;
  font-size: 10px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: var(--ls-radius-pill);
}

.ls-wish-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  background: var(--ls-card-bg);
  border: 1px solid var(--ls-border);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.ls-wish-btn:hover {
  transform: scale(1.1);
}

.ls-wish-btn.active {
  background: var(--ls-coral-light);
  border-color: var(--ls-coral);
}

.ls-prod-body {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.ls-prod-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.ls-prod-brand {
  font-size: 11px;
  font-weight: 700;
  color: var(--ls-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.ls-prod-rating {
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--ls-text-main);
}

.ls-prod-rating small {
  color: var(--ls-text-muted);
  font-weight: 500;
}

.ls-prod-title {
  font-family: var(--ls-font-serif);
  font-size: 16px;
  font-weight: 800;
  color: var(--ls-teal);
  margin: 0 0 6px;
  line-height: 1.3;
}

.ls-prod-desc {
  font-size: 12px;
  color: var(--ls-text-muted);
  line-height: 1.45;
  margin: 0 0 12px;
  flex: 1;
}

.ls-prod-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 14px;
}

.ls-skill-chip {
  background: var(--ls-sand-card);
  color: var(--ls-teal-dark);
  font-size: 10.5px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: var(--ls-radius-pill);
}

.ls-prod-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--ls-border-light);
}

.ls-price-stack {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.ls-prod-price {
  font-size: 17px;
  font-weight: 900;
  color: var(--ls-teal);
}

.ls-orig-price {
  font-size: 12.5px;
  color: var(--ls-text-light);
  text-decoration: line-through;
}

.ls-btn-quick-add {
  background: var(--ls-card-bg);
  color: var(--ls-teal);
  border: 1.5px solid var(--ls-teal);
  padding: 7px 14px;
  border-radius: var(--ls-radius-pill);
  font-size: 11.5px;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  transition: all 0.2s ease;
}

.ls-btn-quick-add:hover {
  background: var(--ls-teal);
  color: #FFFFFF;
  transform: translateY(-1px);
}

.ls-empty-catalog {
  text-align: center;
  padding: 60px 20px;
  background: var(--ls-card-bg);
  border-radius: var(--ls-radius-md);
  border: 1px solid var(--ls-border);
}

/* ==========================================================================
   SPOTLIGHT SECTION
   ========================================================================== */
.ls-spotlight-card {
  background: var(--ls-card-bg);
  border: 1px solid var(--ls-border);
  border-radius: var(--ls-radius-lg);
  padding: 38px;
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 42px;
  align-items: center;
  box-shadow: var(--ls-shadow-sm);
}

.ls-spotlight-img-wrap {
  position: relative;
  aspect-ratio: 16 / 10;
  background: var(--ls-sand-card);
  border-radius: var(--ls-radius-md);
  overflow: hidden;
}

.ls-spotlight-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ls-spotlight-photo-badge {
  position: absolute;
  bottom: 14px;
  right: 14px;
  background: rgba(36, 77, 70, 0.9);
  color: #FFFFFF;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 12px;
  border-radius: var(--ls-radius-pill);
}

.ls-spotlight-eyebrow {
  display: block;
  font-size: 11px;
  font-weight: 900;
  letter-spacing: 1.5px;
  color: var(--ls-teal);
  margin-bottom: 6px;
}

.ls-spotlight-title {
  font-family: var(--ls-font-serif);
  font-size: clamp(24px, 3.2vw, 32px);
  font-weight: 800;
  color: var(--ls-teal);
  margin: 0 0 10px;
  line-height: 1.2;
}

.ls-spotlight-tagline {
  font-size: 14px;
  color: var(--ls-text-muted);
  line-height: 1.5;
  margin: 0 0 20px;
}

.ls-spotlight-features {
  list-style: none;
  padding: 0;
  margin: 0 0 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ls-spotlight-features li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.ls-feature-check {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--ls-teal-light);
  color: var(--ls-teal);
  display: grid;
  place-items: center;
  flex-shrink: 0;
  margin-top: 2px;
}

.ls-spotlight-features strong {
  display: block;
  font-size: 12.5px;
  color: var(--ls-teal);
  margin-bottom: 2px;
}

.ls-spotlight-features p {
  font-size: 12.5px;
  color: var(--ls-text-muted);
  margin: 0;
  line-height: 1.4;
}

.ls-spotlight-action-row {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
  padding-top: 16px;
  border-top: 1px solid var(--ls-border-light);
}

.ls-spotlight-pricing {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.ls-spotlight-price {
  font-size: 28px;
  font-weight: 900;
  color: var(--ls-teal);
}

.ls-spotlight-orig {
  font-size: 16px;
  color: var(--ls-text-light);
  text-decoration: line-through;
}

.ls-savings-pill {
  background: var(--ls-yellow-light);
  color: #925404;
  font-size: 11px;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: var(--ls-radius-pill);
}

/* ==========================================================================
   DEVELOPMENTAL MILESTONES
   ========================================================================== */
.ls-milestones-section {
  background: var(--ls-sand-card);
  border-top: 1px solid var(--ls-border);
  border-bottom: 1px solid var(--ls-border);
}

.ls-milestones-tabs {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}

.ls-milestone-tab {
  background: var(--ls-card-bg);
  border: 1.5px solid var(--ls-border);
  border-radius: var(--ls-radius-pill);
  padding: 10px 24px;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--ls-text-main);
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: var(--ls-shadow-sm);
}

.ls-milestone-tab:hover {
  border-color: var(--ls-teal);
}

.ls-milestone-tab.active {
  background: var(--ls-teal);
  color: #FFFFFF;
  border-color: var(--ls-teal);
  box-shadow: 0 4px 12px rgba(36, 77, 70, 0.2);
}

.ls-milestone-panel {
  background: var(--ls-card-bg);
  border: 1px solid var(--ls-border);
  border-radius: var(--ls-radius-lg);
  padding: 36px;
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 36px;
  align-items: center;
  box-shadow: var(--ls-shadow-md);
}

.ls-milestone-head-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
  flex-wrap: wrap;
}

.ls-milestone-chip {
  background: var(--ls-teal-light);
  color: var(--ls-teal);
  font-size: 12px;
  font-weight: 800;
  padding: 3px 10px;
  border-radius: var(--ls-radius-pill);
}

.ls-milestone-info h3 {
  font-family: var(--ls-font-serif);
  font-size: 22px;
  font-weight: 800;
  color: var(--ls-teal);
  margin: 0;
}

.ls-milestone-desc {
  font-size: 14.5px;
  color: var(--ls-text-muted);
  line-height: 1.6;
  margin: 0 0 18px;
}

.ls-milestone-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
}

.ls-skill-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--ls-cream-bg);
  border: 1px solid var(--ls-border);
  padding: 5px 12px;
  border-radius: var(--ls-radius-pill);
  font-size: 12px;
  font-weight: 700;
  color: var(--ls-teal);
}

.ls-milestone-picks {
  font-size: 13px;
  color: var(--ls-text-muted);
  line-height: 1.5;
  background: var(--ls-cream-bg);
  padding: 12px 16px;
  border-radius: var(--ls-radius-sm);
  border-left: 3px solid var(--ls-teal);
}

.ls-milestone-picks strong {
  display: block;
  color: var(--ls-teal);
  margin-bottom: 2px;
}

.ls-rec-mini-card {
  background: var(--ls-cream-bg);
  border: 1px solid var(--ls-border);
  border-radius: var(--ls-radius-md);
  padding: 18px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.ls-rec-mini-card img {
  width: 90px;
  height: 90px;
  object-fit: cover;
  border-radius: var(--ls-radius-sm);
  flex-shrink: 0;
}

.ls-rec-info {
  flex: 1;
}

.ls-rec-badge {
  display: inline-block;
  font-size: 9.5px;
  font-weight: 900;
  letter-spacing: 0.8px;
  color: var(--ls-yellow-hover);
  margin-bottom: 2px;
}

.ls-rec-info h4 {
  font-family: var(--ls-font-serif);
  font-size: 14.5px;
  font-weight: 800;
  color: var(--ls-teal);
  margin: 0 0 4px;
}

.ls-rec-price {
  font-size: 15px;
  color: var(--ls-text-main);
  display: block;
}

.ls-btn-yellow-sm {
  background: var(--ls-yellow);
  color: var(--ls-text-main);
  border: none;
  padding: 8px 16px;
  border-radius: var(--ls-radius-pill);
  font-size: 11.5px;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.2s ease;
}

.ls-btn-yellow-sm:hover {
  background: var(--ls-yellow-hover);
  transform: translateY(-1px);
}

/* ==========================================================================
   PLAYROOM BOX BUILDER
   ========================================================================== */
.ls-builder-grid {
  display: grid;
  grid-template-columns: 1.3fr 0.9fr;
  gap: 32px;
  align-items: start;
}

.ls-builder-items {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ls-build-item {
  background: var(--ls-card-bg);
  border: 1.5px solid var(--ls-border);
  border-radius: var(--ls-radius-md);
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: var(--ls-shadow-sm);
}

.ls-build-item:hover {
  border-color: rgba(36, 77, 70, 0.4);
}

.ls-build-item.active {
  border-color: var(--ls-teal);
  background: #FDFEFD;
  box-shadow: 0 4px 14px rgba(36, 77, 70, 0.09);
}

.ls-build-item input[type="checkbox"] {
  width: 20px;
  height: 20px;
  accent-color: var(--ls-teal);
  cursor: pointer;
  flex-shrink: 0;
}

.ls-build-thumb {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 8px;
  flex-shrink: 0;
}

.ls-build-info {
  flex: 1;
}

.ls-build-title-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2px;
}

.ls-build-title-row strong {
  font-family: var(--ls-font-serif);
  font-size: 14.5px;
  color: var(--ls-teal);
}

.ls-build-price {
  font-weight: 800;
  color: var(--ls-text-main);
  font-size: 14px;
}

.ls-build-info small {
  display: block;
  font-size: 12px;
  color: var(--ls-text-muted);
  line-height: 1.4;
  margin-bottom: 4px;
}

.ls-build-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 700;
  color: var(--ls-teal-dark);
}

/* Builder Summary Box */
.ls-builder-summary {
  background: var(--ls-card-bg);
  border: 1px solid var(--ls-border);
  border-radius: var(--ls-radius-md);
  padding: 28px;
  box-shadow: var(--ls-shadow-md);
  position: sticky;
  top: 96px;
}

.ls-summary-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
}

.ls-summary-header h3 {
  font-family: var(--ls-font-serif);
  font-size: 18px;
  font-weight: 800;
  color: var(--ls-teal);
  margin: 0;
}

.ls-box-counter {
  background: var(--ls-teal-light);
  color: var(--ls-teal);
  font-size: 11.5px;
  font-weight: 800;
  padding: 3px 10px;
  border-radius: var(--ls-radius-pill);
}

.ls-bundle-progress {
  background: var(--ls-cream-bg);
  border: 1px solid var(--ls-border-light);
  border-radius: var(--ls-radius-sm);
  padding: 14px;
  margin-bottom: 20px;
}

.ls-progress-labels {
  display: flex;
  justify-content: space-between;
  font-size: 12.5px;
  margin-bottom: 8px;
}

.ls-progress-labels strong {
  color: var(--ls-teal);
}

.ls-progress-track {
  height: 8px;
  background: var(--ls-border);
  border-radius: var(--ls-radius-pill);
  overflow: hidden;
  margin-bottom: 6px;
}

.ls-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--ls-yellow) 0%, var(--ls-teal) 100%);
  border-radius: var(--ls-radius-pill);
  transition: width 0.3s ease;
}

.ls-progress-hint {
  display: block;
  font-size: 11.5px;
  color: var(--ls-text-muted);
  font-weight: 600;
}

.ls-sum-row {
  display: flex;
  justify-content: space-between;
  font-size: 13.5px;
  margin-bottom: 10px;
  color: var(--ls-text-muted);
}

.ls-sum-row strong {
  color: var(--ls-text-main);
}

.ls-strike {
  text-decoration: line-through;
  color: var(--ls-text-light);
}

.ls-sum-row.highlight {
  color: #15803D;
  font-weight: 800;
}

.ls-sum-total-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 17px;
  font-weight: 900;
  color: var(--ls-teal);
  border-top: 1px solid var(--ls-border);
  padding-top: 14px;
  margin-top: 14px;
}

.ls-sum-total-row strong {
  font-size: 24px;
}

.ls-btn-bundle-add {
  width: 100%;
  margin-top: 18px;
}

.ls-btn-bundle-add:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.ls-bundle-perks {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px dashed var(--ls-border);
}

.ls-b-perk {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--ls-text-muted);
  font-weight: 600;
}

/* ==========================================================================
   VERIFIED REVIEWS
   ========================================================================== */
.ls-overall-rating {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 12px;
  font-size: 13px;
  color: var(--ls-text-muted);
  flex-wrap: wrap;
}

.ls-stars {
  display: flex;
  gap: 2px;
}

.ls-reviews-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.ls-review-card {
  background: var(--ls-card-bg);
  border: 1px solid var(--ls-border);
  border-radius: var(--ls-radius-md);
  padding: 26px;
  display: flex;
  flex-direction: column;
  box-shadow: var(--ls-shadow-sm);
  transition: transform 0.2s ease;
}

.ls-review-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--ls-shadow-md);
}

.ls-rev-stars {
  display: flex;
  gap: 3px;
  margin-bottom: 14px;
}

.ls-rev-quote {
  font-size: 13.5px;
  color: var(--ls-text-main);
  line-height: 1.6;
  font-style: italic;
  margin: 0 0 20px;
  flex: 1;
}

.ls-rev-author {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.ls-rev-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--ls-teal);
  color: #FFFFFF;
  font-weight: 800;
  display: grid;
  place-items: center;
  font-size: 15px;
}

.ls-rev-author strong {
  display: block;
  font-size: 13.5px;
  color: var(--ls-teal);
}

.ls-rev-author small {
  display: block;
  font-size: 11.5px;
  color: var(--ls-text-muted);
}

.ls-rev-toy {
  display: block;
  font-size: 11px;
  color: #925404;
  font-weight: 700;
  margin-top: 2px;
}

.ls-rev-date {
  font-size: 11px;
  color: var(--ls-text-light);
}

/* ==========================================================================
   FAQ SECTION
   ========================================================================== */
.ls-faq-wrap {
  max-width: 800px;
}

.ls-faq-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ls-faq-item {
  background: var(--ls-card-bg);
  border: 1px solid var(--ls-border);
  border-radius: var(--ls-radius-md);
  overflow: hidden;
  transition: border-color 0.2s ease;
}

.ls-faq-item.open {
  border-color: var(--ls-teal);
}

.ls-faq-question {
  width: 100%;
  background: none;
  border: none;
  padding: 18px 22px;
  text-align: left;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  font-family: var(--ls-font-serif);
  font-size: 16px;
  font-weight: 800;
  color: var(--ls-teal);
}

.ls-faq-arrow {
  color: var(--ls-text-muted);
  transition: transform 0.2s ease;
}

.ls-faq-arrow.rotate {
  transform: rotate(180deg);
  color: var(--ls-teal);
}

.ls-faq-answer {
  padding: 0 22px 20px;
  font-size: 14px;
  color: var(--ls-text-muted);
  line-height: 1.6;
}

.ls-faq-answer p {
  margin: 0;
}

/* ==========================================================================
   FOOTER
   ========================================================================== */
.ls-footer {
  background: var(--ls-card-bg);
  border-top: 1px solid var(--ls-border);
  padding-top: 60px;
}

.ls-footer-grid {
  display: grid;
  grid-template-columns: 1.8fr 1.1fr 1.1fr 1fr;
  gap: 40px;
  padding-bottom: 48px;
}

.ls-footer-brand-col h4 {
  font-size: 13.5px;
  font-weight: 800;
  color: var(--ls-teal);
  letter-spacing: 0.5px;
  margin: 16px 0 6px;
}

.ls-footer-brand-col p {
  font-size: 13px;
  color: var(--ls-text-muted);
  line-height: 1.55;
  margin: 0 0 16px;
  max-width: 360px;
}

.ls-news-form {
  display: flex;
  gap: 8px;
  max-width: 360px;
  margin-bottom: 6px;
}

.ls-news-form input {
  flex: 1;
  background: var(--ls-cream-bg);
  border: 1px solid var(--ls-border);
  padding: 10px 14px;
  border-radius: var(--ls-radius-sm);
  font-size: 13px;
  outline: none;
  color: var(--ls-text-main);
}

.ls-news-form input:focus {
  border-color: var(--ls-teal);
  background: var(--ls-card-bg);
}

.ls-news-form button {
  background: var(--ls-teal);
  color: #FFFFFF;
  border: none;
  padding: 10px 20px;
  border-radius: var(--ls-radius-sm);
  font-size: 12.5px;
  font-weight: 800;
  cursor: pointer;
  transition: background 0.2s ease;
}

.ls-news-form button:hover {
  background: var(--ls-teal-dark);
}

.ls-news-fineprint {
  font-size: 11px;
  color: var(--ls-text-light);
}

.ls-footer-col h4 {
  font-size: 13.5px;
  font-weight: 800;
  color: var(--ls-teal);
  letter-spacing: 0.5px;
  margin: 0 0 16px;
}

.ls-footer-col a {
  display: block;
  font-size: 13px;
  color: var(--ls-text-muted);
  text-decoration: none;
  margin-bottom: 10px;
  transition: color 0.2s ease;
}

.ls-footer-col a:hover {
  color: var(--ls-teal);
}

.ls-social-icons {
  display: flex;
  gap: 10px;
}

.ls-social-icons a {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--ls-cream-bg);
  border: 1px solid var(--ls-border);
  display: grid;
  place-items: center;
  color: var(--ls-teal);
  font-size: 11px;
  font-weight: 800;
  text-decoration: none;
  transition: all 0.2s ease;
}

.ls-social-icons a:hover {
  background: var(--ls-teal);
  color: #FFFFFF;
}

.ls-footer-badge-box {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--ls-teal-light);
  color: var(--ls-teal);
  font-size: 11.5px;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: var(--ls-radius-pill);
}

.ls-subfooter {
  border-top: 1px solid var(--ls-border);
  padding: 20px 0;
  font-size: 12px;
  color: var(--ls-text-muted);
}

.ls-subfooter-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.ls-subfooter-inner p {
  margin: 0;
}

.ls-subfooter-links {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ls-subfooter-links a {
  color: var(--ls-text-muted);
  text-decoration: none;
}

.ls-subfooter-links a:hover {
  color: var(--ls-teal);
}

/* ==========================================================================
   MOBILE BOTTOM NAVIGATION BAR
   ========================================================================== */
.ls-bottom-nav {
  display: none;
}

/* ==========================================================================
   CART & WISHLIST DRAWERS
   ========================================================================== */
.ls-cart-drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: min(420px, 92vw);
  height: 100vh;
  height: 100dvh;
  background: var(--ls-card-bg);
  box-shadow: -10px 0 40px rgba(27, 60, 54, 0.25);
  z-index: 2100;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.ls-cart-drawer.open {
  transform: translateX(0);
}

.ls-cart-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid var(--ls-border);
}

.ls-cart-head-title {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ls-cart-head h3 {
  font-family: var(--ls-font-serif);
  font-size: 17px;
  font-weight: 800;
  color: var(--ls-teal);
  margin: 0;
}

.ls-cart-head button {
  background: none;
  border: none;
  color: var(--ls-text-muted);
  cursor: pointer;
  padding: 4px;
}

/* Free Shipping Meter */
.ls-shipping-meter-box {
  background: var(--ls-teal-light);
  padding: 12px 24px;
  border-bottom: 1px solid rgba(36, 77, 70, 0.1);
}

.ls-meter-text {
  font-size: 12px;
  color: var(--ls-teal-dark);
  margin-bottom: 6px;
  font-weight: 600;
}

.ls-meter-track {
  height: 6px;
  background: rgba(36, 77, 70, 0.15);
  border-radius: var(--ls-radius-pill);
  overflow: hidden;
}

.ls-meter-fill {
  height: 100%;
  background: #15803D;
  border-radius: var(--ls-radius-pill);
  transition: width 0.3s ease;
}

.ls-cart-body {
  flex: 1;
  overflow-y: auto;
  padding: 20px 24px;
}

.ls-cart-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ls-cart-item {
  display: flex;
  gap: 14px;
  border-bottom: 1px solid var(--ls-border-light);
  padding-bottom: 16px;
}

.ls-cart-item img {
  width: 70px;
  height: 70px;
  border-radius: 8px;
  object-fit: cover;
  background: var(--ls-sand-card);
  flex-shrink: 0;
}

.ls-cart-item-info {
  flex: 1;
}

.ls-cart-title-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
}

.ls-cart-title-row h4 {
  font-size: 13.5px;
  font-weight: 700;
  margin: 0 0 4px;
  color: var(--ls-text-main);
  line-height: 1.3;
}

.ls-cart-item-price {
  font-size: 14px;
  color: var(--ls-teal);
  display: block;
  margin-bottom: 8px;
}

.ls-cart-qty-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ls-cart-qty-row button {
  background: var(--ls-sand-card);
  border: 1px solid var(--ls-border);
  width: 26px;
  height: 26px;
  border-radius: 6px;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: all 0.15s ease;
}

.ls-cart-qty-row button:hover {
  background: var(--ls-border);
}

.ls-cart-qty-row span {
  font-size: 13px;
  font-weight: 700;
  min-width: 16px;
  text-align: center;
}

.ls-trash-link {
  background: none;
  border: none;
  color: var(--ls-text-light);
  cursor: pointer;
  padding: 2px;
  transition: color 0.15s ease;
}

.ls-trash-link:hover {
  color: var(--ls-coral);
}

.ls-wish-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 6px;
}

.ls-cart-foot {
  padding: 20px 24px;
  border-top: 1px solid var(--ls-border);
  background: var(--ls-cream-bg);
}

.ls-coupon-form {
  display: flex;
  gap: 8px;
  margin-bottom: 6px;
}

.ls-coupon-form input {
  flex: 1;
  background: var(--ls-card-bg);
  border: 1px solid var(--ls-border);
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 12px;
  outline: none;
}

.ls-coupon-form button {
  background: var(--ls-teal);
  color: #FFFFFF;
  border: none;
  padding: 8px 14px;
  border-radius: 6px;
  font-size: 11.5px;
  font-weight: 800;
  cursor: pointer;
}

.ls-coupon-status {
  display: block;
  font-size: 11px;
  font-weight: 700;
  color: #15803D;
  margin-bottom: 12px;
}

.ls-cart-summary-box {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 14px;
}

.ls-cart-total-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--ls-text-muted);
}

.ls-cart-total-row.highlight {
  color: #15803D;
  font-weight: 700;
}

.ls-cart-final-total {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 16px;
  font-weight: 900;
  color: var(--ls-teal);
  border-top: 1px solid var(--ls-border);
  padding-top: 10px;
  margin-top: 6px;
}

.ls-cart-final-total strong {
  font-size: 20px;
}

.ls-btn-checkout {
  width: 100%;
}

.ls-checkout-guarantee {
  display: block;
  text-align: center;
  font-size: 11px;
  color: var(--ls-text-muted);
  margin-top: 10px;
}

.ls-empty-cart {
  text-align: center;
  padding: 60px 10px;
}

.ls-empty-cart h4 {
  font-family: var(--ls-font-serif);
  font-size: 18px;
  color: var(--ls-teal);
  margin: 14px 0 6px;
}

.ls-empty-cart p {
  font-size: 13px;
  color: var(--ls-text-muted);
  max-width: 260px;
  margin: 0 auto 16px;
}

/* ==========================================================================
   QUICK VIEW MODAL
   ========================================================================== */
.ls-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(27, 60, 54, 0.6);
  backdrop-filter: blur(6px);
  z-index: 2200;
  display: grid;
  place-items: center;
  padding: 20px;
  overflow-y: auto;
}

.ls-modal-card {
  background: var(--ls-card-bg);
  border-radius: var(--ls-radius-lg);
  max-width: 780px;
  width: 100%;
  padding: 36px;
  position: relative;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.25);
  animation: lsSlideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.ls-modal-close {
  position: absolute;
  top: 18px;
  right: 18px;
  background: var(--ls-cream-bg);
  border: 1px solid var(--ls-border);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: var(--ls-text-muted);
  cursor: pointer;
  transition: all 0.2s ease;
}

.ls-modal-close:hover {
  background: var(--ls-border);
  color: var(--ls-text-main);
}

.ls-modal-grid {
  display: grid;
  grid-template-columns: 1fr 1.25fr;
  gap: 32px;
  align-items: center;
}

.ls-modal-img {
  position: relative;
  border-radius: var(--ls-radius-md);
  overflow: hidden;
  background: var(--ls-sand-card);
}

.ls-modal-img img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}

.ls-modal-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.ls-pill {
  background: var(--ls-teal-light);
  color: var(--ls-teal);
  font-size: 11px;
  font-weight: 800;
  padding: 3px 10px;
  border-radius: var(--ls-radius-pill);
}

.ls-modal-age {
  font-size: 11px;
  font-weight: 700;
  color: var(--ls-text-muted);
}

.ls-modal-info h2 {
  font-family: var(--ls-font-serif);
  font-size: 24px;
  font-weight: 800;
  color: var(--ls-teal);
  margin: 0 0 4px;
  line-height: 1.25;
}

.ls-modal-brand {
  font-size: 12px;
  color: var(--ls-text-muted);
  font-weight: 600;
  display: block;
  margin-bottom: 12px;
}

.ls-modal-rating-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  margin-bottom: 14px;
  color: var(--ls-text-muted);
}

.ls-modal-price-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.ls-modal-price-row strong {
  font-size: 24px;
  font-weight: 900;
  color: var(--ls-teal);
}

.ls-instock-pill {
  background: #DCFCE7;
  color: #15803D;
  font-size: 11px;
  font-weight: 800;
  padding: 3px 10px;
  border-radius: var(--ls-radius-pill);
}

.ls-modal-desc {
  font-size: 13.5px;
  color: var(--ls-text-muted);
  line-height: 1.55;
  margin-bottom: 16px;
}

.ls-modal-skills {
  margin-bottom: 16px;
}

.ls-modal-skills strong {
  display: block;
  font-size: 11.5px;
  color: var(--ls-teal);
  margin-bottom: 6px;
}

.ls-skills-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.ls-features-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12px;
  color: var(--ls-text-muted);
  margin-bottom: 24px;
  padding: 12px 14px;
  background: var(--ls-cream-bg);
  border-radius: var(--ls-radius-sm);
}

.ls-features-list div {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ls-modal-actions {
  display: flex;
  gap: 12px;
}

.ls-btn-modal-add {
  flex: 1;
}

.ls-modal-wish-btn {
  background: var(--ls-card-bg);
  border: 1.5px solid var(--ls-border);
  width: 48px;
  height: 48px;
  border-radius: var(--ls-radius-pill);
  display: grid;
  place-items: center;
  cursor: pointer;
  color: var(--ls-text-muted);
  transition: all 0.2s ease;
}

.ls-modal-wish-btn:hover,
.ls-modal-wish-btn.active {
  border-color: var(--ls-coral);
  color: var(--ls-coral);
}

/* ==========================================================================
   RESPONSIVE DESIGN BREAKPOINTS & MOBILE BOTTOM MENU
   ========================================================================== */

/* 1140px and down */
@media (max-width: 1140px) {
  .ls-products-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .ls-builder-grid {
    grid-template-columns: 1.2fr 1fr;
  }

  .ls-footer-grid {
    grid-template-columns: 1.5fr 1fr 1fr;
  }

  .ls-footer-col:last-child {
    grid-column: span 3;
  }
}

/* 960px and down */
@media (max-width: 960px) {
  .ls-collections-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .ls-collections-grid > :last-child {
    grid-column: span 2;
  }

  .ls-trust-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .ls-spotlight-card {
    grid-template-columns: 1fr;
  }

  .ls-milestone-panel {
    grid-template-columns: 1fr;
  }

  .ls-builder-grid {
    grid-template-columns: 1fr;
  }

  .ls-builder-summary {
    position: static;
  }

  .ls-reviews-grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }
}

/* 820px and down: Mobile Navigation switch & Bottom Navigation Bar */
@media (max-width: 820px) {
  .ls-site {
    padding-bottom: 74px; /* Room for bottom navigation bar */
  }

  .ls-toast {
    bottom: 84px; /* Position above bottom navigation bar */
  }

  .ls-nav-links {
    display: none;
  }

  .ls-desktop-action {
    display: none;
  }

  .ls-search-bar {
    display: none;
  }

  .ls-mobile-search-toggle {
    display: grid;
    place-items: center;
  }

  .ls-mobile-toggle {
    display: block;
  }

  /* MOBILE BOTTOM MENU */
  .ls-bottom-nav {
    display: flex;
    align-items: center;
    justify-content: space-around;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    height: 62px;
    background: var(--ls-card-bg);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-top: 1px solid var(--ls-border);
    z-index: 1050;
    padding-bottom: max(4px, env(safe-area-inset-bottom));
    box-shadow: 0 -4px 20px rgba(36, 77, 70, 0.10);
  }

  .ls-bottom-nav-item {
    background: none;
    border: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    color: var(--ls-text-muted);
    font-size: 10.5px;
    font-weight: 700;
    cursor: pointer;
    padding: 6px 6px;
    transition: transform 0.15s ease, color 0.15s ease;
    text-decoration: none;
    flex: 1;
    position: relative;
  }

  .ls-bottom-nav-item span {
    font-family: var(--ls-font-sans);
    line-height: 1.1;
  }

  .ls-bottom-nav-item:active {
    transform: scale(0.92);
  }

  .ls-bottom-nav-item svg {
    color: var(--ls-teal);
    transition: transform 0.2s ease;
  }

  .ls-bottom-nav-item:hover,
  .ls-bottom-nav-item:focus {
    color: var(--ls-teal);
  }

  .ls-bottom-nav-item:hover svg {
    transform: translateY(-2px);
  }

  .ls-bottom-bag svg {
    color: var(--ls-teal-dark);
  }

  .ls-bottom-bag span {
    font-weight: 800;
    color: var(--ls-teal-dark);
  }

  .ls-hero-overlay {
    background: linear-gradient(
      180deg,
      rgba(250, 247, 242, 0.94) 0%,
      rgba(250, 247, 242, 0.85) 60%,
      rgba(250, 247, 242, 0.4) 100%
    );
  }

  .ls-hero-content {
    max-width: 100%;
    text-align: center;
  }

  .ls-hero-cta-group {
    justify-content: center;
  }

  .ls-hero-perks {
    justify-content: center;
  }

  .ls-topbar-right {
    display: none;
  }

  .ls-modal-grid {
    grid-template-columns: 1fr;
  }
}

/* 640px and down: Small screens */
@media (max-width: 640px) {
  .ls-header-inner {
    height: 64px;
  }

  .ls-brand-sub {
    display: none;
  }

  .ls-collections-grid {
    grid-template-columns: 1fr;
  }

  .ls-collections-grid > :last-child {
    grid-column: span 1;
  }

  .ls-products-grid {
    grid-template-columns: 1fr;
  }

  .ls-catalog-controls {
    flex-direction: column;
    align-items: stretch;
  }

  .ls-sort-box {
    justify-content: space-between;
  }

  .ls-spotlight-card {
    padding: 24px;
  }

  .ls-spotlight-action-row {
    flex-direction: column;
    align-items: stretch;
  }

  .ls-spotlight-action-row .ls-btn-yellow {
    width: 100%;
  }

  .ls-milestone-panel {
    padding: 22px;
  }

  .ls-footer-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .ls-footer-col:last-child {
    grid-column: span 1;
  }

  .ls-modal-card {
    padding: 24px 18px;
  }

  .ls-modal-actions {
    flex-direction: column;
  }

  .ls-modal-wish-btn {
    width: 100%;
  }
}

/* ==========================================================================
   BASE FORM OPTIONS & FLOATING TOOLBAR CLEARANCE
   ========================================================================== */
.ls-site .ls-sort-select option {
  background: var(--ls-card-bg);
  color: var(--ls-text-main);
}

.ls-site .ls-subfooter {
  padding-bottom: 92px;
}

@media (max-width: 820px) {
  .ls-site .ls-subfooter {
    padding-bottom: 112px;
  }
}

/* ==========================================================================
   LIGHT MOOD POLISH & EXPLICIT DAYLIGHT TOKENS
   ========================================================================== */
:root[data-theme-mood="light"] .ls-site,
:root[data-theme-mood="light"] .demo-canvas .ls-site,
html.light .ls-site,
html.light .demo-canvas .ls-site {
  --ls-teal: #244D46;
  --ls-teal-dark: #1B3C36;
  --ls-teal-ink: #244D46;
  --ls-teal-light: #EBF5F3;
  --ls-mint: #BCE5DC;
  --ls-yellow: #F6BD38;
  --ls-yellow-hover: #E5AB22;
  --ls-yellow-light: #FEF7E6;
  --ls-coral: #F27464;
  --ls-coral-light: #FEECE9;
  --ls-green: #15803D;
  --ls-btn-contrast: #FFFFFF;
  --ls-yellow-contrast: #1A2421;
  --ls-cream-bg: var(--theme-bg-base, #FAF7F2);
  --ls-sand-card: var(--theme-bg-surface, #F4EFE6);
  --ls-sand-dark: #E8DFCF;
  --ls-card-bg: var(--theme-bg-card, #FFFFFF);
  --ls-border: var(--theme-border, #E5DDD1);
  --ls-border-light: #EFE9DF;
  --ls-text-main: var(--theme-text-primary, #1F2624);
  --ls-text-muted: var(--theme-text-secondary, #525B58);
  --ls-text-light: var(--theme-text-muted, #6E7774);
  color-scheme: light;
  background-color: var(--ls-cream-bg);
  color: var(--ls-text-main);
}

:root[data-theme-mood="light"] .ls-site .ls-header,
:root[data-theme-mood="light"] .demo-canvas .ls-site .ls-header,
html.light .ls-site .ls-header {
  background: rgba(255, 255, 255, 0.96);
}

:root[data-theme-mood="light"] .ls-site .ls-search-bar input,
:root[data-theme-mood="light"] .demo-canvas .ls-site .ls-search-bar input,
html.light .ls-site .ls-search-bar input {
  background: transparent;
  color: var(--ls-text-main);
}

/* ==========================================================================
   DARK MOOD SUPPORT (FOREST PINE NIGHT & LUMINOUS MINT / HONEY)
   ========================================================================== */
:root[data-theme-mood="dark"] .ls-site,
:root[data-theme-mood="dark"] .demo-canvas .ls-site,
html.dark .ls-site,
html.dark .demo-canvas .ls-site {
  --ls-teal: #2D6A5F;
  --ls-teal-dark: #1F4E46;
  --ls-teal-ink: #84D3C3;
  --ls-teal-light: rgba(132, 211, 195, 0.14);
  --ls-mint: #16302B;
  --ls-yellow: #F6BD38;
  --ls-yellow-hover: #FACC5A;
  --ls-yellow-light: rgba(246, 189, 56, 0.16);
  --ls-coral: #F88678;
  --ls-coral-light: rgba(248, 134, 120, 0.16);
  --ls-green: #4ADE80;
  --ls-btn-contrast: #FFFFFF;
  --ls-yellow-contrast: #121B19;
  --ls-cream-bg: var(--theme-bg-base, #0B1211);
  --ls-sand-card: var(--theme-bg-card, #15201E);
  --ls-sand-dark: #1E2D2A;
  --ls-card-bg: var(--theme-bg-surface, #121B19);
  --ls-border: var(--theme-border, rgba(255, 255, 255, 0.12));
  --ls-border-light: rgba(255, 255, 255, 0.08);
  --ls-text-main: var(--theme-text-primary, #F3F7F6);
  --ls-text-muted: var(--theme-text-secondary, #B8C7C4);
  --ls-text-light: var(--theme-text-muted, #879995);
  --ls-shadow-sm: 0 4px 14px rgba(0, 0, 0, 0.3);
  --ls-shadow-md: 0 12px 28px rgba(0, 0, 0, 0.42);
  --ls-shadow-lg: 0 22px 54px rgba(0, 0, 0, 0.58);
  color-scheme: dark;
  background-color: var(--ls-cream-bg);
  color: var(--ls-text-main);
}

/* Luminous serif headings on dark surfaces */
:root[data-theme-mood="dark"] .ls-site .ls-hero-title,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-hero-title,
:root[data-theme-mood="dark"] .ls-site .ls-section-title,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-section-title,
:root[data-theme-mood="dark"] .ls-site .ls-trust-info h3,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-trust-info h3,
:root[data-theme-mood="dark"] .ls-site .ls-prod-title,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-prod-title,
:root[data-theme-mood="dark"] .ls-site .ls-spotlight-title,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-spotlight-title,
:root[data-theme-mood="dark"] .ls-site .ls-spotlight-features strong,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-spotlight-features strong,
:root[data-theme-mood="dark"] .ls-site .ls-milestone-info h3,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-milestone-info h3,
:root[data-theme-mood="dark"] .ls-site .ls-rec-info h4,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-rec-info h4,
:root[data-theme-mood="dark"] .ls-site .ls-build-title-row strong,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-build-title-row strong,
:root[data-theme-mood="dark"] .ls-site .ls-summary-header h3,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-summary-header h3,
:root[data-theme-mood="dark"] .ls-site .ls-rev-author strong,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-rev-author strong,
:root[data-theme-mood="dark"] .ls-site .ls-faq-question,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-faq-question,
:root[data-theme-mood="dark"] .ls-site .ls-footer-brand-col h4,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-footer-brand-col h4,
:root[data-theme-mood="dark"] .ls-site .ls-footer-col h4,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-footer-col h4,
:root[data-theme-mood="dark"] .ls-site .ls-cart-head h3,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-cart-head h3,
:root[data-theme-mood="dark"] .ls-site .ls-empty-cart h4,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-empty-cart h4,
:root[data-theme-mood="dark"] .ls-site .ls-modal-info h2,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-modal-info h2,
html.dark .ls-site .ls-hero-title,
html.dark .ls-site .ls-section-title,
html.dark .ls-site .ls-trust-info h3,
html.dark .ls-site .ls-prod-title,
html.dark .ls-site .ls-spotlight-title,
html.dark .ls-site .ls-milestone-info h3,
html.dark .ls-site .ls-rec-info h4,
html.dark .ls-site .ls-build-title-row strong,
html.dark .ls-site .ls-summary-header h3,
html.dark .ls-site .ls-rev-author strong,
html.dark .ls-site .ls-faq-question,
html.dark .ls-site .ls-footer-brand-col h4,
html.dark .ls-site .ls-footer-col h4,
html.dark .ls-site .ls-cart-head h3,
html.dark .ls-site .ls-modal-info h2 {
  color: var(--ls-text-main);
}

/* Luminous mint-teal ink for eyebrows, brand title, prices, icons & badges */
:root[data-theme-mood="dark"] .ls-site .ls-brand-title,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-brand-title,
:root[data-theme-mood="dark"] .ls-site .ls-nav-link:hover,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-nav-link:hover,
:root[data-theme-mood="dark"] .ls-site .ls-nav-highlight,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-nav-highlight,
:root[data-theme-mood="dark"] .ls-site .ls-text-btn,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-text-btn,
:root[data-theme-mood="dark"] .ls-site .ls-icon-btn,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-icon-btn,
:root[data-theme-mood="dark"] .ls-site .ls-mobile-search-toggle,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-mobile-search-toggle,
:root[data-theme-mood="dark"] .ls-site .ls-mobile-toggle,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-mobile-toggle,
:root[data-theme-mood="dark"] .ls-site .ls-mobile-promo-banner strong,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-mobile-promo-banner strong,
:root[data-theme-mood="dark"] .ls-site .ls-drawer-link:hover,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-drawer-link:hover,
:root[data-theme-mood="dark"] .ls-site .ls-perk-item,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-perk-item,
:root[data-theme-mood="dark"] .ls-site .ls-eyebrow,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-eyebrow,
:root[data-theme-mood="dark"] .ls-site .ls-col-badge,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-col-badge,
:root[data-theme-mood="dark"] .ls-site .ls-trust-icon-box,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-trust-icon-box,
:root[data-theme-mood="dark"] .ls-site .ls-sort-select,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-sort-select,
:root[data-theme-mood="dark"] .ls-site .ls-skill-chip,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-skill-chip,
:root[data-theme-mood="dark"] .ls-site .ls-prod-price,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-prod-price,
:root[data-theme-mood="dark"] .ls-site .ls-btn-quick-add,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-btn-quick-add,
:root[data-theme-mood="dark"] .ls-site .ls-spotlight-eyebrow,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-spotlight-eyebrow,
:root[data-theme-mood="dark"] .ls-site .ls-feature-check,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-feature-check,
:root[data-theme-mood="dark"] .ls-site .ls-spotlight-price,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-spotlight-price,
:root[data-theme-mood="dark"] .ls-site .ls-milestone-chip,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-milestone-chip,
:root[data-theme-mood="dark"] .ls-site .ls-skill-badge,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-skill-badge,
:root[data-theme-mood="dark"] .ls-site .ls-milestone-picks strong,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-milestone-picks strong,
:root[data-theme-mood="dark"] .ls-site .ls-build-meta,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-build-meta,
:root[data-theme-mood="dark"] .ls-site .ls-box-counter,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-box-counter,
:root[data-theme-mood="dark"] .ls-site .ls-progress-labels strong,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-progress-labels strong,
:root[data-theme-mood="dark"] .ls-site .ls-sum-total-row,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-sum-total-row,
:root[data-theme-mood="dark"] .ls-site .ls-faq-arrow.rotate,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-faq-arrow.rotate,
:root[data-theme-mood="dark"] .ls-site .ls-footer-col a:hover,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-footer-col a:hover,
:root[data-theme-mood="dark"] .ls-site .ls-social-icons a,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-social-icons a,
:root[data-theme-mood="dark"] .ls-site .ls-footer-badge-box,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-footer-badge-box,
:root[data-theme-mood="dark"] .ls-site .ls-meter-text,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-meter-text,
:root[data-theme-mood="dark"] .ls-site .ls-cart-item-price,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-cart-item-price,
:root[data-theme-mood="dark"] .ls-site .ls-cart-final-total,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-cart-final-total,
:root[data-theme-mood="dark"] .ls-site .ls-pill,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-pill,
:root[data-theme-mood="dark"] .ls-site .ls-modal-price-row strong,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-modal-price-row strong,
:root[data-theme-mood="dark"] .ls-site .ls-modal-skills strong,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-modal-skills strong,
:root[data-theme-mood="dark"] .ls-site .ls-bottom-nav-item svg,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-bottom-nav-item svg,
:root[data-theme-mood="dark"] .ls-site .ls-bottom-bag span,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-bottom-bag span,
html.dark .ls-site .ls-brand-title,
html.dark .ls-site .ls-nav-highlight,
html.dark .ls-site .ls-icon-btn,
html.dark .ls-site .ls-eyebrow,
html.dark .ls-site .ls-trust-icon-box,
html.dark .ls-site .ls-prod-price,
html.dark .ls-site .ls-btn-quick-add,
html.dark .ls-site .ls-spotlight-eyebrow,
html.dark .ls-site .ls-spotlight-price,
html.dark .ls-site .ls-milestone-chip,
html.dark .ls-site .ls-skill-badge,
html.dark .ls-site .ls-sum-total-row,
html.dark .ls-site .ls-cart-final-total,
html.dark .ls-site .ls-modal-price-row strong {
  color: var(--ls-teal-ink);
}

/* Dark Topbar, Header, Hero Overlay & Promo Card */
:root[data-theme-mood="dark"] .ls-site .ls-topbar,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-topbar,
html.dark .ls-site .ls-topbar {
  background: #102420;
  color: #E2F2EE;
  border-bottom-color: var(--ls-border-light);
}

:root[data-theme-mood="dark"] .ls-site .ls-topbar-link,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-topbar-link,
html.dark .ls-site .ls-topbar-link {
  color: var(--ls-teal-ink);
}

:root[data-theme-mood="dark"] .ls-site .ls-header,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-header,
html.dark .ls-site .ls-header {
  background: color-mix(in srgb, var(--ls-card-bg) 94%, transparent);
  border-bottom-color: var(--ls-border);
}

:root[data-theme-mood="dark"] .ls-site .ls-hero-overlay,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-hero-overlay,
html.dark .ls-site .ls-hero-overlay {
  background: linear-gradient(
    90deg,
    rgba(11, 18, 17, 0.94) 0%,
    rgba(11, 18, 17, 0.82) 50%,
    rgba(11, 18, 17, 0.34) 100%
  );
}

@media (max-width: 820px) {
  :root[data-theme-mood="dark"] .ls-site .ls-hero-overlay,
  :root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-hero-overlay,
  html.dark .ls-site .ls-hero-overlay {
    background: linear-gradient(
      180deg,
      rgba(11, 18, 17, 0.94) 0%,
      rgba(11, 18, 17, 0.84) 60%,
      rgba(11, 18, 17, 0.45) 100%
    );
  }
}

:root[data-theme-mood="dark"] .ls-site .ls-hero-badge,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-hero-badge,
:root[data-theme-mood="dark"] .ls-site .ls-savings-pill,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-savings-pill,
:root[data-theme-mood="dark"] .ls-site .ls-rev-toy,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-rev-toy,
html.dark .ls-site .ls-hero-badge,
html.dark .ls-site .ls-savings-pill,
html.dark .ls-site .ls-rev-toy {
  color: #FCD34D;
}

/* Keep crisp dark ink on bright yellow buttons & badges */
:root[data-theme-mood="dark"] .ls-site .ls-btn-yellow,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-btn-yellow,
:root[data-theme-mood="dark"] .ls-site .ls-btn-yellow-sm,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-btn-yellow-sm,
:root[data-theme-mood="dark"] .ls-site .ls-prod-badge,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-prod-badge,
:root[data-theme-mood="dark"] .ls-site .ls-badge,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-badge,
:root[data-theme-mood="dark"] .ls-site .ls-cart-pill-count,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-cart-pill-count,
html.dark .ls-site .ls-btn-yellow,
html.dark .ls-site .ls-btn-yellow-sm,
html.dark .ls-site .ls-prod-badge,
html.dark .ls-site .ls-badge,
html.dark .ls-site .ls-cart-pill-count {
  color: var(--ls-yellow-contrast, #121B19) !important;
}

:root[data-theme-mood="dark"] .ls-site .ls-badge,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-badge,
html.dark .ls-site .ls-badge {
  border-color: var(--ls-card-bg);
}

:root[data-theme-mood="dark"] .ls-site .ls-btn-outline-teal,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-btn-outline-teal,
html.dark .ls-site .ls-btn-outline-teal {
  background: rgba(18, 27, 25, 0.85);
  color: var(--ls-teal-ink);
  border-color: var(--ls-teal-ink);
}

:root[data-theme-mood="dark"] .ls-site .ls-btn-outline-teal:hover,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-btn-outline-teal:hover,
:root[data-theme-mood="dark"] .ls-site .ls-btn-quick-add:hover,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-btn-quick-add:hover,
html.dark .ls-site .ls-btn-outline-teal:hover,
html.dark .ls-site .ls-btn-quick-add:hover {
  background: var(--ls-teal);
  border-color: var(--ls-teal);
  color: var(--ls-btn-contrast, #FFFFFF);
}

:root[data-theme-mood="dark"] .ls-site .ls-btn-quick-add,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-btn-quick-add,
html.dark .ls-site .ls-btn-quick-add {
  border-color: var(--ls-teal-ink);
}

:root[data-theme-mood="dark"] .ls-site .ls-btn-white-box,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-btn-white-box,
html.dark .ls-site .ls-btn-white-box {
  background: #FFFFFF;
  color: #1B3C36;
}

:root[data-theme-mood="dark"] .ls-site .ls-btn-white-box:hover,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-btn-white-box:hover,
html.dark .ls-site .ls-btn-white-box:hover {
  background: var(--ls-yellow);
  color: var(--ls-yellow-contrast, #121B19);
}

:root[data-theme-mood="dark"] .ls-site .ls-promo-card,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-promo-card,
html.dark .ls-site .ls-promo-card {
  background: linear-gradient(135deg, #16302B 0%, #0E201D 100%);
  border-color: color-mix(in srgb, var(--ls-teal-ink) 32%, transparent);
  color: var(--ls-text-main);
}

:root[data-theme-mood="dark"] .ls-site .ls-build-item.active,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-build-item.active,
html.dark .ls-site .ls-build-item.active {
  background: color-mix(in srgb, var(--ls-teal-ink) 12%, var(--ls-card-bg));
  border-color: var(--ls-teal-ink);
}

:root[data-theme-mood="dark"] .ls-site .ls-build-item input[type="checkbox"],
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-build-item input[type="checkbox"],
html.dark .ls-site .ls-build-item input[type="checkbox"] {
  accent-color: var(--ls-teal-ink);
}

:root[data-theme-mood="dark"] .ls-site .ls-instock-pill,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-instock-pill,
html.dark .ls-site .ls-instock-pill {
  background: rgba(74, 222, 128, 0.16);
  color: #86EFAC;
}

:root[data-theme-mood="dark"] .ls-site .ls-sum-row.highlight,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-sum-row.highlight,
:root[data-theme-mood="dark"] .ls-site .ls-cart-total-row.highlight,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-cart-total-row.highlight,
:root[data-theme-mood="dark"] .ls-site .ls-coupon-status,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-coupon-status,
html.dark .ls-site .ls-sum-row.highlight,
html.dark .ls-site .ls-cart-total-row.highlight,
html.dark .ls-site .ls-coupon-status {
  color: #4ADE80;
}

/* Dark Search, Sort Select, Drawers & Modals */
:root[data-theme-mood="dark"] .ls-site .ls-search-bar input,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-search-bar input,
:root[data-theme-mood="dark"] .ls-site .ls-sort-select,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-sort-select,
html.dark .ls-site .ls-search-bar input,
html.dark .ls-site .ls-sort-select {
  background: transparent !important;
  border: none !important;
}

:root[data-theme-mood="dark"] .ls-site .ls-sort-select option,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-sort-select option,
html.dark .ls-site .ls-sort-select option {
  background: var(--ls-card-bg);
  color: var(--ls-text-main);
}

:root[data-theme-mood="dark"] .ls-site .ls-cart-qty-row button,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-cart-qty-row button,
:root[data-theme-mood="dark"] .ls-site .ls-cart-qty-row span,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-cart-qty-row span,
html.dark .ls-site .ls-cart-qty-row button,
html.dark .ls-site .ls-cart-qty-row span {
  color: var(--ls-text-main);
}

:root[data-theme-mood="dark"] .ls-site .ls-modal-card,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-modal-card,
:root[data-theme-mood="dark"] .ls-site .ls-cart-drawer,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-cart-drawer,
:root[data-theme-mood="dark"] .ls-site .ls-mobile-drawer,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-mobile-drawer,
:root[data-theme-mood="dark"] .ls-site .ls-search-dropdown,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-search-dropdown,
html.dark .ls-site .ls-modal-card,
html.dark .ls-site .ls-cart-drawer,
html.dark .ls-site .ls-mobile-drawer,
html.dark .ls-site .ls-search-dropdown {
  background: var(--ls-card-bg);
  border: 1px solid var(--ls-border);
}

:root[data-theme-mood="dark"] .ls-site .ls-marquee-band,
:root[data-theme-mood="dark"] .demo-canvas .ls-site .ls-marquee-band,
html.dark .ls-site .ls-marquee-band {
  background: #132925;
  border-top: 1px solid var(--ls-border-light);
  border-bottom: 1px solid var(--ls-border-light);
}

/* ==========================================================================
   THEME SELECTOR (PRESETS, QUICK BRAND COLORS & CUSTOM ACCENTS)
   ========================================================================== */
:root[data-theme-preset]:not([data-theme-preset="original"]) .ls-site,
:root[data-theme-preset]:not([data-theme-preset="original"]) .demo-canvas .ls-site {
  --ls-teal: var(--theme-accent-primary, #244D46);
  --ls-teal-dark: var(--theme-accent-primary-hover, #1B3C36);
  --ls-teal-ink: var(--theme-accent-primary, #244D46);
  --ls-teal-light: color-mix(in srgb, var(--theme-accent-primary, #244D46) 13%, transparent);
  --ls-mint: color-mix(in srgb, var(--theme-accent-primary, #244D46) 18%, var(--ls-card-bg));
  --ls-yellow: var(--theme-accent-secondary, #F6BD38);
  --ls-yellow-hover: var(--theme-accent-secondary-hover, var(--theme-accent-secondary, #E5AB22));
  --ls-btn-contrast: var(--theme-accent-contrast, #FFFFFF);
}

:root[data-theme-mood="dark"][data-theme-preset]:not([data-theme-preset="original"]) .ls-site,
:root[data-theme-mood="dark"][data-theme-preset]:not([data-theme-preset="original"]) .demo-canvas .ls-site {
  --ls-teal-ink: var(--theme-accent-primary-light, var(--theme-accent-primary, #84D3C3));
  --ls-mint: color-mix(in srgb, var(--theme-accent-primary, #244D46) 24%, #0B1211);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .ls-site .ls-btn-yellow,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ls-site .ls-btn-yellow-sm,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ls-site .ls-btn-teal-pill,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ls-site .ls-cart-pill-btn,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ls-site .ls-filter-tab.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ls-site .ls-milestone-tab.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ls-site .ls-news-form button,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ls-site .ls-coupon-form button,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ls-site .ls-search-add-btn,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ls-site .ls-pill-tag,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ls-site .ls-promo-pill,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ls-site .ls-rev-avatar {
  background: var(--theme-accent-gradient, var(--theme-accent-primary));
  border-color: var(--theme-accent-primary);
  color: var(--ls-btn-contrast, #FFFFFF) !important;
  box-shadow: 0 6px 18px var(--theme-accent-glow, rgba(36, 77, 70, 0.25));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .ls-site .ls-topbar {
  background: color-mix(in srgb, var(--theme-accent-primary) 16%, var(--ls-card-bg));
  color: var(--ls-text-main);
  border-bottom-color: color-mix(in srgb, var(--theme-accent-primary) 24%, transparent);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .ls-site .ls-topbar-link {
  color: var(--ls-teal-ink);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .ls-site .ls-marquee-band {
  background: var(--theme-accent-primary);
  color: var(--ls-btn-contrast, #FFFFFF);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .ls-site .ls-promo-card {
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--theme-accent-primary) 16%, var(--ls-card-bg)) 0%,
    color-mix(in srgb, var(--theme-accent-secondary, var(--theme-accent-primary)) 12%, var(--ls-sand-card)) 100%
  );
  border-color: color-mix(in srgb, var(--theme-accent-primary) 32%, transparent);
  color: var(--ls-text-main);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .ls-site .ls-progress-fill,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ls-site .ls-meter-fill {
  background: var(--theme-accent-gradient, var(--theme-accent-primary));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .ls-site .ls-btn-quick-add:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ls-site .ls-btn-outline-teal:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ls-site .ls-social-icons a:hover {
  background: var(--theme-accent-primary);
  border-color: var(--theme-accent-primary);
  color: var(--ls-btn-contrast, #FFFFFF);
}

/* ==========================================================================
   CUSTOM / IMMERSIVE BACKGROUND SUPPORT
   ========================================================================== */
:root[data-theme-bg-mode="custom"] .ls-site,
:root[data-theme-bg-mode="custom"] .demo-canvas .ls-site,
:root[data-theme-bg-immersive="true"] .ls-site,
:root[data-theme-bg-immersive="true"] .demo-canvas .ls-site {
  --ls-cream-bg: var(--theme-bg-base, var(--ls-cream-bg));
  --ls-sand-card: var(--theme-bg-surface, var(--ls-sand-card));
  --ls-card-bg: var(--theme-bg-card, var(--ls-card-bg));
  --ls-border: var(--theme-border, var(--ls-border));
  background-color: var(--ls-cream-bg);
}

:root[data-theme-bg-mode="custom"] .ls-site .ls-milestones-section,
:root[data-theme-bg-immersive="true"] .ls-site .ls-milestones-section {
  background: var(--ls-sand-card);
}
`;
