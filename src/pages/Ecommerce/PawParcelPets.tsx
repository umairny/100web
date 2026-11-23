import React, { useState, useEffect, useMemo } from "react";
import {
  ArrowRight,
  Award,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Compass,
  Eye,
  Filter,
  Flame,
  Gift,
  Heart,
  HelpCircle,
  Info,
  Layers,
  MapPin,
  Menu,
  Minus,
  Package,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Shield,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Star,
  Tag,
  Trash2,
  Truck,
  User,
  X,
  Zap,
} from "lucide-react";

// Photography Assets (Optimized WebP)
import heroPetsImg from "../../assets/optimized/ecommerce/pawparcel/hero-pets.webp";
import collDogImg from "../../assets/optimized/ecommerce/pawparcel/coll-dog.webp";
import collCatImg from "../../assets/optimized/ecommerce/pawparcel/coll-cat.webp";
import collShopImg from "../../assets/optimized/ecommerce/pawparcel/coll-shop.webp";

import promoSpringImg from "../../assets/optimized/ecommerce/pawparcel/promo-spring.webp";
import prodDogBoxImg from "../../assets/optimized/ecommerce/pawparcel/prod-dogbox.webp";
import prodCatPuzzleImg from "../../assets/optimized/ecommerce/pawparcel/prod-catpuzzle.webp";
import prodChewsImg from "../../assets/optimized/ecommerce/pawparcel/prod-chews.webp";
import prodBallImg from "../../assets/optimized/ecommerce/pawparcel/prod-ball.webp";
import prodCatnipImg from "../../assets/optimized/ecommerce/pawparcel/prod-catnip.webp";

import guideActiveImg from "../../assets/optimized/ecommerce/pawparcel/guide-active.webp";
import guideNutritionImg from "../../assets/optimized/ecommerce/pawparcel/guide-nutrition.webp";

// Paw & Parcel Box Logo SVG
function PawParcelLogo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      {/* Box base */}
      <rect x="5" y="12" width="22" height="15" rx="3" fill="#1b3b6f" />
      <path d="M5 16H27" stroke="#f5a623" strokeWidth="2" />
      {/* Paw prints inside / above */}
      <circle cx="16" cy="7" r="2.4" fill="#f5a623" />
      <circle cx="11.5" cy="8.5" r="1.8" fill="#f5a623" />
      <circle cx="20.5" cy="8.5" r="1.8" fill="#f5a623" />
      <circle cx="16" cy="20" r="3" fill="#ffffff" />
      <circle cx="12" cy="18" r="1.5" fill="#ffffff" />
      <circle cx="20" cy="18" r="1.5" fill="#ffffff" />
    </svg>
  );
}

// 3 Clear Collections Dataset
const clearCollections = [
  {
    id: "dog-box",
    title: "DOG PAWPARCEL",
    subtitle: "Custom-tailored boxes packed with tough toys, natural chews & grain-free treats.",
    btnText: "SHOP DOG BOXES",
    img: collDogImg,
    targetPet: "dog",
  },
  {
    id: "cat-box",
    title: "CAT PAWPARCEL",
    subtitle: "Interactive puzzle toys, organic Canadian catnip kickers & salmon purée treats.",
    btnText: "SHOP CAT BOXES",
    img: collCatImg,
    targetPet: "cat",
  },
  {
    id: "a-la-carte",
    title: "A LA CARTE SHOP",
    subtitle: "Restock individual favorite toys, orthopedic travel beds, and dental wellness treats.",
    btnText: "SHOP THE PET SHOP",
    img: collShopImg,
    targetPet: "all",
  },
];

// 8 Featured Pet Products Dataset
const petProducts = [
  {
    id: "deluxe-dog-box",
    title: "Deluxe Dog Monthly Box",
    subtitle: "2 innovative plush chew toys, 2 full-size natural treat bags & 1 savory dental chew stick.",
    price: 24.99,
    origPrice: 34.99,
    rating: 4.9,
    reviews: 428,
    img: prodDogBoxImg,
    category: "Dog Favorites",
    pet: "dog",
    badge: "Top Rated Box",
  },
  {
    id: "cat-puzzle-toy",
    title: "Interactive Cat Puzzle Board",
    subtitle: "Multi-level sliding discs with hidden treat compartments to ignite natural feline hunting instincts.",
    price: 24.99,
    origPrice: 29.99,
    rating: 4.9,
    reviews: 312,
    img: prodCatPuzzleImg,
    category: "Cat Toys & Treats",
    pet: "cat",
    badge: "Bestseller",
  },
  {
    id: "calming-chew-sticks",
    title: "Natural Calming Collagen Sticks",
    subtitle: "Long-lasting grass-fed beef collagen chews infused with chamomile & hemp for anxious pups.",
    price: 24.99,
    origPrice: 28.00,
    rating: 4.8,
    reviews: 265,
    img: prodChewsImg,
    category: "Natural Chews",
    pet: "dog",
    badge: "Vet Approved",
  },
  {
    id: "rubber-fetch-ball",
    title: "Ultra-Durable Rubber Fetch Ball",
    subtitle: "High-bounce puncture-resistant natural rubber core. Floats in water and gentle on canine teeth.",
    price: 14.99,
    origPrice: 18.00,
    rating: 4.9,
    reviews: 184,
    img: prodBallImg,
    category: "Dog Favorites",
    pet: "dog",
    badge: "Indestructible",
  },
  {
    id: "catnip-plush-kicker",
    title: "Organic Catnip Plush Kicker",
    subtitle: "Heavy-duty canvas kick stick stuffed with 100% farm-grown organic mountain catnip.",
    price: 12.99,
    origPrice: 16.00,
    rating: 4.8,
    reviews: 156,
    img: prodCatnipImg,
    category: "Cat Toys & Treats",
    pet: "cat",
    badge: "100% Organic",
  },
  {
    id: "spring-adventure-box",
    title: "Spring Outdoor Adventure Box",
    subtitle: "Includes collapsible silicon travel bowl, floating splash disc, tick defense balm & trail treats.",
    price: 29.99,
    origPrice: 42.00,
    rating: 5.0,
    reviews: 219,
    img: promoSpringImg,
    category: "Dog Favorites",
    pet: "dog",
    badge: "Seasonal Deal",
  },
  {
    id: "yak-cheese-chew",
    title: "Himalayan Yak Hard Cheese Chew",
    subtitle: "Ancient recipe hard yak milk chew providing hours of safe gnawing without odor or splintering.",
    price: 15.99,
    origPrice: 19.50,
    rating: 4.9,
    reviews: 198,
    img: prodChewsImg,
    category: "Natural Chews",
    pet: "dog",
    badge: "Long Lasting",
  },
  {
    id: "active-play-tunnel",
    title: "Crinkle Play Tunnel & Feather Wand",
    subtitle: "Collapsible 3-way crinkle tunnel with peek-a-boo hole and interchangeable natural feather wands.",
    price: 22.50,
    origPrice: 26.00,
    rating: 4.8,
    reviews: 142,
    img: collCatImg,
    category: "Cat Toys & Treats",
    pet: "cat",
    badge: "Feline Fun",
  },
];

// Pet Wellness Editorial Guides Dataset
const wellnessGuides = [
  {
    id: "active-indoors",
    title: "How to Keep Your Pet Active & Mentally Sharp Indoors",
    eyebrow: "CANINE & FELINE WELLNESS",
    img: guideActiveImg,
    readTime: "4 min read",
    desc: "Bad weather shouldn't mean boredom. Learn science-backed scent games, treat puzzles, and agility exercises.",
    tips: [
      "Hide high-value freeze-dried treats inside a rolled towel for a 15-minute natural foraging workout.",
      "Rotate toys weekly—keeping only 3 toys accessible preserves novelty and prevents play fatigue.",
      "Use puzzle feeder mats that extend mealtime from 2 minutes to 15 minutes, lowering stress cortisol.",
    ],
    recommendedProduct: "Interactive Cat Puzzle Board",
  },
  {
    id: "dietary-needs",
    title: "Understanding Your Pet's Nutritional & Allergy Needs",
    eyebrow: "VET CLINICAL ADVICE",
    img: guideNutritionImg,
    readTime: "5 min read",
    desc: "From grain sensitivities to joint-supporting omega oils, decode how tailored whole foods improve coat and longevity.",
    tips: [
      "Single-source novel proteins (like duck, venison, or salmon) minimize common allergic itching reactions.",
      "Add bone broth or goat milk kefir over dry kibble to enhance hydration and digestive gut microbiome flora.",
      "Look for limited-ingredient dental chews free of artificial bleached rawhides and chemical binders.",
    ],
    recommendedProduct: "Natural Calming Collagen Sticks",
  },
];

export function PawParcelPets() {
  // Shopping Cart & Wishlist State
  const [cart, setCart] = useState<{ [id: string]: number }>({
    "deluxe-dog-box": 1,
    "rubber-fetch-ball": 1,
  });
  const [wishlist, setWishlist] = useState<{ [id: string]: boolean }>({
    "cat-puzzle-toy": true,
    "spring-adventure-box": true,
  });

  // Interactive Box Builder State
  const [builderPetType, setBuilderPetType] = useState<"dog" | "cat">("dog");
  const [builderPetSize, setBuilderPetSize] = useState("Medium (20-50 lbs)");
  const [builderTheme, setBuilderTheme] = useState("Play & Chew (Toys + Treats)");
  const [builderPlan, setBuilderPlan] = useState<"monthly" | "6-month">("6-month");

  // Filter & Sort State
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState<"featured" | "price-low" | "price-high" | "rating">("featured");

  // Search, Drawers & Modals
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [activeGuideModal, setActiveGuideModal] = useState<any | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Promo Code Engine
  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [couponStatus, setCouponStatus] = useState<string | null>(null);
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
    const p = petProducts.find((item) => item.id === productId);
    const title = p ? p.title : productId.startsWith("custom-") ? "Customized PawParcel" : "Pet Essential";
    showToast(`Added ${title} to your cart! 🐾`);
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
      showToast(state ? "Saved to your pet wishlist ♡" : "Removed from wishlist");
      return { ...prev, [productId]: state };
    });
  };

  // Add customized box to cart
  const handleAddCustomBox = () => {
    const boxId = `custom-${builderPetType}-${builderPlan}`;
    setCart((prev) => ({
      ...prev,
      [boxId]: (prev[boxId] || 0) + 1,
    }));
    showToast(`Tailored ${builderPetType === "dog" ? "Dog" : "Cat"} PawParcel added to cart!`);
    setIsCartOpen(true);
  };

  // Live filter
  const filteredProducts = useMemo(() => {
    return petProducts
      .filter((p) => {
        const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
        const matchesSearch =
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === "price-low") return a.price - b.price;
        if (sortBy === "price-high") return b.price - a.price;
        if (sortBy === "rating") return b.rating - a.rating;
        return 0;
      });
  }, [selectedCategory, searchQuery, sortBy]);

  // Live search popup results
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return petProducts.filter(
      (p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  // Cart subtotal calculations
  const rawCartSubtotal = Object.entries(cart).reduce((total, [id, qty]) => {
    const prod = petProducts.find((p) => p.id === id);
    if (prod) return total + prod.price * qty;
    if (id.includes("custom-")) {
      return total + (id.includes("6-month") ? 24.99 : 29.99) * qty;
    }
    return total + 20.0 * qty;
  }, 0);

  const discountAmount = (rawCartSubtotal * appliedDiscount) / 100;
  const cartSubtotal = Math.max(0, rawCartSubtotal - discountAmount);

  // Apply Coupon
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (code === "WELCOME20") {
      setAppliedDiscount(20);
      setCouponStatus("Code WELCOME20 applied: 20% OFF!");
      showToast("Coupon WELCOME20 applied: 20% OFF!");
    } else if (code === "SPRING30") {
      setAppliedDiscount(30);
      setCouponStatus("Code SPRING30 applied: 30% OFF!");
      showToast("Coupon SPRING30 applied: 30% OFF!");
    } else {
      setCouponStatus("Invalid code. Try WELCOME20 or SPRING30");
      showToast("Invalid promo code");
    }
  };

  // Keyboard escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCartOpen(false);
        setIsWishlistOpen(false);
        setMobileMenuOpen(false);
        setSelectedProduct(null);
        setActiveGuideModal(null);
        setIsSearchActive(false);
      }
    };
    if (isCartOpen || isWishlistOpen || mobileMenuOpen || selectedProduct || activeGuideModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isCartOpen, isWishlistOpen, mobileMenuOpen, selectedProduct, activeGuideModal]);

  return (
    <main className="pp-site" id="top" tabIndex={-1}>
      <style>{pageStyles}</style>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="pp-toast" role="alert">
          <Sparkles size={16} className="text-yellow" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Announcement Bar */}
      <div className="pp-topbar">
        <div className="pp-wrap pp-topbar-inner">
          <div className="pp-topbar-left">
            <span className="pp-topbar-badge">SPRING EVENT</span>
            <span>JOIN TODAY AND GET YOUR FIRST PAWPARCEL 20% OFF! Code: <strong>WELCOME20</strong></span>
          </div>
          <div className="pp-topbar-right">
            <span>Free Shipping on Orders $35+</span>
            <span className="pp-dot-sep">•</span>
            <span>100% Tail-Wagging Guarantee</span>
          </div>
        </div>
      </div>

      {/* Sticky Main Header Navbar */}
      <header className="pp-header">
        <div className="pp-wrap pp-header-inner">
          {/* Brand Logo */}
          <a href="#top" className="pp-brand" aria-label="PawParcel Pets Home">
            <div className="pp-brand-group">
              <PawParcelLogo size={28} />
              <div className="pp-brand-text">
                <span className="pp-brand-title">PawParcel</span>
                <span className="pp-brand-sub">Tailored Pet Essentials</span>
              </div>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="pp-nav-links" aria-label="Main Navigation">
            <a href="#builder" className="pp-nav-link pp-nav-highlight">
              <Gift size={14} /> Build Your Box
            </a>
            <a href="#collections" className="pp-nav-link">Our Boxes</a>
            <a href="#catalog" className="pp-nav-link">Pet Shop</a>
            <a href="#promo" className="pp-nav-link">Spring Offer</a>
            <a href="#wellness" className="pp-nav-link">Pet Wellness</a>
            <a href="#reviews" className="pp-nav-link">Reviews</a>
          </nav>

          {/* Utility Actions */}
          <div className="pp-nav-actions">
            {/* Search Input */}
            <div className="pp-search-container">
              <div className={`pp-search-bar ${isSearchActive ? "active" : ""}`}>
                <Search size={15} className="pp-search-icon" />
                <input
                  type="text"
                  placeholder="Search toys, chews, catnip..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsSearchActive(true);
                  }}
                  onFocus={() => setIsSearchActive(true)}
                  aria-label="Search pet products"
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
                    <span>Found {searchResults.length} Products</span>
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

            {/* Wishlist Button (Desktop) */}
            <button
              className="pp-icon-btn pp-desktop-action"
              onClick={() => setIsWishlistOpen(true)}
              aria-label={`Wishlist with ${totalWishlistCount} items`}
            >
              <div className="pp-badge-wrap">
                <Heart size={20} />
                {totalWishlistCount > 0 && <span className="pp-badge">{totalWishlistCount}</span>}
              </div>
            </button>

            {/* Cart Button (Desktop) */}
            <button
              className="pp-cart-pill-btn pp-desktop-action"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Shopping cart with ${totalCartCount} items`}
            >
              <ShoppingBag size={18} />
              <span className="pp-cart-pill-text">Cart</span>
              <span className="pp-cart-pill-count">{totalCartCount}</span>
            </button>

            {/* Mobile Search Toggle */}
            <button
              className="pp-mobile-search-toggle"
              onClick={() => {
                const el = document.getElementById("catalog");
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
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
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
          <div className="pp-brand-group">
            <PawParcelLogo size={24} />
            <span className="pp-brand-title">PawParcel</span>
          </div>
          <button className="pp-close-btn" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
            <X size={22} />
          </button>
        </div>

        <div className="pp-mobile-promo-banner">
          <span className="pp-badge-pill">WELCOME20</span>
          <strong>20% OFF YOUR FIRST BOX</strong>
          <small>Free surprise welcome toy included!</small>
        </div>

        <div className="pp-drawer-links">
          {[
            { label: "Build Your Custom Box", href: "#builder" },
            { label: "Our Curated Boxes", href: "#collections" },
            { label: "A La Carte Pet Shop", href: "#catalog" },
            { label: "Spring Adventure Box (30% Off)", href: "#promo" },
            { label: "Pet Wellness & Nutrition Guides", href: "#wellness" },
            { label: "Verified Pet Parent Reviews", href: "#reviews" },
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
            <ShieldCheck size={16} className="text-yellow" />
            <span>100% Non-Toxic & Vet-Approved</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="pp-hero-section">
        <div className="pp-hero-bg">
          <img
            src={heroPetsImg}
            alt="Adorable happy golden beagle pup smiling brightly"
            loading="eager"
          />
          <div className="pp-hero-overlay" />
        </div>

        <div className="pp-wrap pp-hero-content">
          <div className="pp-hero-pill">
            <Sparkles size={14} /> TAILORED MONTHLY HAPPINESS
          </div>

          <h1 className="pp-hero-title">
            PawParcel: Tailored <br />
            Essentials For Your <br />
            Best Friend. Delivered.
          </h1>

          <p className="pp-hero-sub">
            Curated monthly boxes packed with veterinarian-approved toys, organic wholesome treats, and healthy chews. Unbox pure joy every month.
          </p>

          <div className="pp-hero-cta-group">
            <a href="#builder" className="pp-btn-yellow">
              BUILD MY PAWPARCEL <ArrowRight size={16} />
            </a>
            <a href="#catalog" className="pp-btn-outline-white">
              EXPLORE PET SHOP
            </a>
          </div>

          <div className="pp-hero-trust-chips">
            <div className="pp-trust-chip">
              <CheckCircle2 size={16} className="text-yellow" />
              <span>100% Non-Toxic Chews</span>
            </div>
            <div className="pp-trust-chip">
              <CheckCircle2 size={16} className="text-yellow" />
              <span>Free Shipping on Boxes</span>
            </div>
            <div className="pp-trust-chip">
              <CheckCircle2 size={16} className="text-yellow" />
              <span>Skip or Cancel Anytime</span>
            </div>
          </div>
        </div>
      </section>

      {/* CLEAR COLLECTIONS (3 Category Cards) */}
      <section className="pp-section pp-collections-section" id="collections">
        <div className="pp-wrap">
          <div className="pp-section-head text-center">
            <span className="pp-eyebrow">CURATED PET HAPPINESS</span>
            <h2 className="pp-section-title">CLEAR COLLECTIONS</h2>
            <p className="pp-sub">Select the experience made specifically for your dog or cat, or browse individual restock favorites.</p>
          </div>

          <div className="pp-collections-grid">
            {clearCollections.map((col) => (
              <div key={col.id} className="pp-collection-card">
                <div className="pp-col-img-wrap">
                  <img src={col.img} alt={col.title} loading="lazy" />
                  <div className="pp-col-badge">Tailored Goodies</div>
                </div>

                <div className="pp-col-body">
                  <h3>{col.title}</h3>
                  <p>{col.subtitle}</p>
                  <button
                    onClick={() => {
                      if (col.targetPet === "dog") {
                        setBuilderPetType("dog");
                        const el = document.getElementById("builder");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      } else if (col.targetPet === "cat") {
                        setBuilderPetType("cat");
                        const el = document.getElementById("builder");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      } else {
                        const el = document.getElementById("catalog");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="pp-btn-yellow-sm"
                  >
                    {col.btnText} <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE PAWPARCEL BOX BUILDER STUDIO */}
      <section className="pp-section pp-builder-section" id="builder">
        <div className="pp-wrap">
          <div className="pp-section-head text-center">
            <span className="pp-eyebrow">INTERACTIVE SUBSCRIPTION CONFIGURATOR</span>
            <h2 className="pp-section-title">BUILD YOUR PET'S DREAM PAWPARCEL</h2>
            <p className="pp-sub">Tell us about your pet. We personalize toys for chewing strength and treats for dietary sensitivities.</p>
          </div>

          <div className="pp-builder-card">
            {/* Step 1: Pet Type */}
            <div className="pp-builder-step">
              <span className="pp-step-num">STEP 1</span>
              <h3>Choose Your Pet</h3>
              <div className="pp-pet-toggle-row">
                <button
                  className={`pp-pet-toggle-btn ${builderPetType === "dog" ? "active" : ""}`}
                  onClick={() => setBuilderPetType("dog")}
                >
                  <span className="pp-pet-emoji">🐶</span>
                  <strong>Dog PawParcel</strong>
                  <small>Toys, chews & dental bones</small>
                </button>
                <button
                  className={`pp-pet-toggle-btn ${builderPetType === "cat" ? "active" : ""}`}
                  onClick={() => setBuilderPetType("cat")}
                >
                  <span className="pp-pet-emoji">🐱</span>
                  <strong>Cat PawParcel</strong>
                  <small>Feathers, catnip & purée treats</small>
                </button>
              </div>
            </div>

            {/* Step 2: Pet Size / Life Stage */}
            <div className="pp-builder-step">
              <span className="pp-step-num">STEP 2</span>
              <h3>Pet Size & Weight Class</h3>
              <div className="pp-size-chips">
                {[
                  "Puppy / Kitten (Under 6 mos)",
                  "Small (0-20 lbs)",
                  "Medium (20-50 lbs)",
                  "Large / Giant (50+ lbs)",
                ].map((size) => (
                  <button
                    key={size}
                    className={`pp-size-chip ${builderPetSize === size ? "active" : ""}`}
                    onClick={() => setBuilderPetSize(size)}
                  >
                    <CheckCircle2 size={15} className="pp-chip-check" />
                    <span>{size}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Box Style & Theme */}
            <div className="pp-builder-step">
              <span className="pp-step-num">STEP 3</span>
              <h3>Select Box Theme</h3>
              <div className="pp-theme-cards-grid">
                {[
                  {
                    name: "Play & Chew (Toys + Treats)",
                    desc: "2 interactive toys, 2 bags of treats, and 1 natural chew stick.",
                  },
                  {
                    name: "Extreme Chewer (Super Durable)",
                    desc: "Ultra-tough rubber & nylon toys designed for heavy chewing jaws.",
                  },
                  {
                    name: "Sensitive Tummy (Grain-Free)",
                    desc: "Hypoallergenic single-protein treats free from chicken, corn, or wheat.",
                  },
                ].map((thm) => (
                  <div
                    key={thm.name}
                    className={`pp-theme-choice ${builderTheme === thm.name ? "active" : ""}`}
                    onClick={() => setBuilderTheme(thm.name)}
                  >
                    <h4>{thm.name}</h4>
                    <p>{thm.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 4: Plan Choice & Summary Bar */}
            <div className="pp-builder-summary-bar">
              <div className="pp-plan-selector">
                <button
                  className={`pp-plan-pill ${builderPlan === "6-month" ? "active" : ""}`}
                  onClick={() => setBuilderPlan("6-month")}
                >
                  <span className="pp-plan-tag">BEST VALUE</span>
                  <strong>6-Month Plan</strong>
                  <span>$24.99 / mo</span>
                </button>
                <button
                  className={`pp-plan-pill ${builderPlan === "monthly" ? "active" : ""}`}
                  onClick={() => setBuilderPlan("monthly")}
                >
                  <strong>Monthly Flexible</strong>
                  <span>$29.99 / mo</span>
                </button>
              </div>

              <div className="pp-builder-action-box">
                <div className="pp-builder-price-group">
                  <span className="pp-builder-total-price">
                    ${builderPlan === "6-month" ? "24.99" : "29.99"}
                    <small>/month</small>
                  </span>
                  <span className="pp-builder-free-ship">Free Shipping & Free First Toy</span>
                </div>

                <button onClick={handleAddCustomBox} className="pp-btn-yellow-lg">
                  START MY SUBSCRIPTION <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST CUES (3 Horizontal Cards) */}
      <section className="pp-trust-section">
        <div className="pp-wrap">
          <div className="pp-section-head text-center">
            <span className="pp-eyebrow">OUR COMMITMENT</span>
            <h2 className="pp-section-title">TRUST CUES</h2>
          </div>

          <div className="pp-trust-grid">
            <div className="pp-trust-card">
              <div className="pp-trust-icon-box gold">
                <Award size={26} />
              </div>
              <div className="pp-trust-info">
                <h3>EXPERT CURATED</h3>
                <p>Boxes hand-picked by certified veterinarians & pet nutritionists for safety, engagement, and wellness.</p>
              </div>
            </div>

            <div className="pp-trust-card">
              <div className="pp-trust-icon-box blue">
                <Calendar size={26} />
              </div>
              <div className="pp-trust-info">
                <h3>FLEXIBLE SUBSCRIPTION</h3>
                <p>Adjust your delivery schedule, pause during vacations, or cancel anytime with 1 click. Zero sneaky fees.</p>
              </div>
            </div>

            <div className="pp-trust-card">
              <div className="pp-trust-icon-box navy">
                <Smile size={26} />
              </div>
              <div className="pp-trust-info">
                <h3>SATISFACTION GUARANTEED</h3>
                <p>We'll make it right. If your dog or cat doesn't genuinely adore an item, we'll replace it 100% free.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROMOTIONAL RHYTHM / SEASONAL SNEAK PEEK BANNER */}
      <section className="pp-promo-section" id="promo">
        <div className="pp-wrap">
          <div className="pp-promo-card">
            <div className="pp-promo-grid">
              <div className="pp-promo-media">
                <img
                  src={promoSpringImg}
                  alt="Spring outdoor dog playing in sunny park with frisbee"
                  loading="lazy"
                />
                <div className="pp-promo-badge">30% OFF FIRST 3 BOXES</div>
              </div>

              <div className="pp-promo-body">
                <span className="pp-promo-eyebrow">PROMOTIONAL RHYTHM</span>
                <span className="pp-promo-subtitle">SEASONAL SNEAK PEEK</span>
                <h2>THE SPRING ADVENTURE BOX</h2>
                <p className="pp-promo-desc">
                  Spring is for sniffing! Unpack our outdoor-themed seasonal box loaded with waterproof flying discs, portable trail water bowls, tick-defense balms, and oven-baked duck treats.
                </p>

                <div className="pp-promo-action-row">
                  <div className="pp-promo-price-box">
                    <span className="pp-promo-main-price">$29.99</span>
                    <span className="pp-promo-orig-price">$42.00</span>
                    <span className="pp-promo-deal-pill">Code: SPRING30</span>
                  </div>

                  <button
                    onClick={() => {
                      setCart((prev) => ({ ...prev, "spring-adventure-box": (prev["spring-adventure-box"] || 0) + 1 }));
                      showToast("Added Spring Adventure Box ($29.99) to cart!");
                      setIsCartOpen(true);
                    }}
                    className="pp-btn-yellow"
                  >
                    GET THE OFFER <Sparkles size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS & A LA CARTE CATALOG */}
      <section className="pp-section pp-featured-section" id="catalog">
        <div className="pp-wrap">
          <div className="pp-section-head text-center">
            <span className="pp-eyebrow">A LA CARTE PET STORE</span>
            <h2 className="pp-section-title">FEATURED PRODUCTS</h2>
            <p className="pp-sub">Restock your pet's everyday favorites or send a one-time gift box with free delivery on $35+.</p>
          </div>

          {/* Catalog Controls */}
          <div className="pp-catalog-controls">
            <div className="pp-category-chips">
              {["All", "Dog Favorites", "Cat Toys & Treats", "Natural Chews"].map((cat) => (
                <button
                  key={cat}
                  className={`pp-cat-chip ${selectedCategory === cat ? "active" : ""}`}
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
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          <div className="pp-products-grid">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                className="pp-product-card"
                onClick={() => setSelectedProduct(prod)}
              >
                <div className="pp-prod-img-wrap">
                  <img src={prod.img} alt={prod.title} loading="lazy" />
                  {prod.badge && <span className="pp-prod-badge">{prod.badge}</span>}

                  <button
                    className={`pp-wish-btn ${wishlist[prod.id] ? "active" : ""}`}
                    onClick={(e) => handleToggleWishlist(prod.id, e)}
                    aria-label={`Save ${prod.title} to wishlist`}
                  >
                    <Heart
                      size={15}
                      fill={wishlist[prod.id] ? "#f5a623" : "none"}
                      color={wishlist[prod.id] ? "#f5a623" : "#64748b"}
                    />
                  </button>

                  <button
                    className="pp-quick-view-overlay-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProduct(prod);
                    }}
                  >
                    <Eye size={13} /> Quick View
                  </button>
                </div>

                <div className="pp-prod-body">
                  <div className="pp-prod-meta-row">
                    <span className="pp-prod-category">{prod.category}</span>
                    <span className="pp-prod-pet-tag">{prod.pet === "dog" ? "🐕 Dog" : "🐈 Cat"}</span>
                  </div>

                  <h3 className="pp-prod-title">{prod.title}</h3>
                  <p className="pp-prod-desc">{prod.subtitle}</p>

                  <div className="pp-prod-rating-row">
                    <div className="pp-rating-stars">
                      <Star size={13} fill="#f5a623" color="#f5a623" />
                      <strong>{prod.rating.toFixed(1)}</strong>
                    </div>
                    <span className="pp-reviews-count">({prod.reviews} pet parents)</span>
                  </div>

                  <div className="pp-prod-footer">
                    <div className="pp-prod-price-wrap">
                      <strong className="pp-prod-price">${prod.price.toFixed(2)}</strong>
                      {prod.origPrice > prod.price && (
                        <span className="pp-prod-orig">${prod.origPrice.toFixed(2)}</span>
                      )}
                    </div>

                    <button
                      className="pp-btn-add-cart"
                      onClick={(e) => handleAddToCart(prod.id, e)}
                      aria-label={`Add ${prod.title} to cart`}
                    >
                      ADD TO CART
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="pp-empty-state">
              <Package size={48} className="text-muted" />
              <h3>No pet products match your search</h3>
              <p>Try resetting filters or searching for "chews", "balls", or "catnip".</p>
              <button
                className="pp-btn-yellow-sm mt-3"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
              >
                Reset Search
              </button>
            </div>
          )}
        </div>
      </section>

      {/* PET WELLNESS GUIDES & EDITORIAL ARTICLES */}
      <section className="pp-section pp-wellness-section" id="wellness">
        <div className="pp-wrap">
          <div className="pp-section-head text-center">
            <span className="pp-eyebrow">EXPERT VET ADVICE</span>
            <h2 className="pp-section-title">PET WELLNESS GUIDES</h2>
            <p className="pp-sub">Evidence-backed enrichment, training psychology, and healthy nutrition routines.</p>
          </div>

          <div className="pp-guides-grid">
            {wellnessGuides.map((guide) => (
              <div key={guide.id} className="pp-guide-card">
                <div className="pp-guide-img-wrap">
                  <img src={guide.img} alt={guide.title} loading="lazy" />
                  <span className="pp-guide-read-tag">{guide.readTime}</span>
                </div>

                <div className="pp-guide-body">
                  <span className="pp-guide-eyebrow">{guide.eyebrow}</span>
                  <h3>{guide.title}</h3>
                  <p>{guide.desc}</p>
                  <button
                    onClick={() => setActiveGuideModal(guide)}
                    className="pp-btn-guide-link"
                  >
                    READ GUIDE <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY REVIEWS */}
      <section className="pp-section pp-reviews-section" id="reviews">
        <div className="pp-wrap">
          <div className="pp-section-head text-center">
            <span className="pp-eyebrow">40,000+ TAILS WAGGING</span>
            <h2 className="pp-section-title">LOVED BY PETS AND THEIR HUMANS</h2>
          </div>

          <div className="pp-reviews-grid">
            {[
              {
                quote: "My French Bulldog Milo knows the exact blue PawParcel box when the mail carrier drops it. The durable chew toys are the only ones he hasn't shredded in 10 minutes!",
                author: "Sarah K. & Milo (Frenchie)",
                rating: 5,
                verified: true,
              },
              {
                quote: "The cat puzzle feeder was a game changer for our indoor tabby Luna. She used to scarf down her food and get sick; now she plays for 20 minutes happily hunting treats.",
                author: "David M. & Luna (Tabby)",
                rating: 5,
                verified: true,
              },
              {
                quote: "Being able to pause our subscription when traveling without customer service phone runarounds is why PawParcel is the only subscription we've kept for 2 years straight.",
                author: "Jessica T. & Cooper (Golden)",
                rating: 5,
                verified: true,
              },
            ].map((rev, i) => (
              <div key={i} className="pp-review-card">
                <div className="pp-review-stars">
                  {[...Array(rev.rating)].map((_, s) => (
                    <Star key={s} size={14} fill="#f5a623" color="#f5a623" />
                  ))}
                </div>
                <p className="pp-review-quote">"{rev.quote}"</p>
                <div className="pp-review-author-row">
                  <strong>{rev.author}</strong>
                  {rev.verified && (
                    <span className="pp-verified-badge">
                      <CheckCircle2 size={12} className="text-yellow" /> Verified Pet Parent
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pp-footer">
        <div className="pp-wrap pp-footer-grid">
          {/* Col 1 */}
          <div className="pp-footer-brand-col">
            <div className="pp-brand-group">
              <PawParcelLogo size={26} />
              <span className="pp-brand-title">PawParcel</span>
            </div>
            <h4>JOIN THE PAWPARCEL PACK:</h4>
            <p>Get 10% off your first order, seasonal theme sneaks, and expert pet wellness tips!</p>
            <form
              className="pp-news-form"
              onSubmit={(e) => {
                e.preventDefault();
                showToast("Welcome to the PawParcel Pack! Code PACK10 activated.");
                setNewsletterEmail("");
              }}
            >
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                aria-label="Email for pet pack newsletter"
              />
              <button type="submit">SUBMIT</button>
            </form>
          </div>

          {/* Col 2 */}
          <div className="pp-footer-col">
            <h4>CUSTOMER SERVICE</h4>
            <a href="#faq" onClick={(e) => { e.preventDefault(); showToast("FAQs & 100% Replacement Policy"); }}>FAQs</a>
            <a href="#shipping" onClick={(e) => { e.preventDefault(); showToast("Free 2-Day Shipping Policies"); }}>Shipping Policy</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); showToast("Contact Paw Concierge Support"); }}>Contact Us</a>
            <a href="#account" onClick={(e) => { e.preventDefault(); showToast("Manage Subscription Portal"); }}>My Account</a>
          </div>

          {/* Col 3 */}
          <div className="pp-footer-col">
            <h4>ABOUT PAWPARCEL</h4>
            <a href="#mission" onClick={(e) => { e.preventDefault(); showToast("Our Clean Pet Ingredient Mission"); }}>Our Mission</a>
            <a href="#shelters" onClick={(e) => { e.preventDefault(); showToast("PawParcel Animal Shelter Donation Fund"); }}>Rescue Giving</a>
            <a href="#careers" onClick={(e) => { e.preventDefault(); showToast("Pet Loving Careers"); }}>Careers</a>
            <a href="#partner" onClick={(e) => { e.preventDefault(); showToast("Artisan Toy & Treat Makers Portal"); }}>Partner With Us</a>
          </div>

          {/* Col 4 */}
          <div className="pp-footer-col">
            <h4>SOCIAL</h4>
            <p className="pp-footer-muted">Tag @PawParcelPets to be featured in our monthly box unboxings!</p>
            <div className="pp-social-icons">
              <a href="#instagram" aria-label="Instagram" onClick={(e) => { e.preventDefault(); showToast("Instagram @pawparcelpets"); }}>📷</a>
              <a href="#facebook" aria-label="Facebook" onClick={(e) => { e.preventDefault(); showToast("Facebook @pawparcelpets"); }}>f</a>
              <a href="#tiktok" aria-label="TikTok" onClick={(e) => { e.preventDefault(); showToast("TikTok @pawparcelpets"); }}>🎵</a>
            </div>
          </div>
        </div>

        <div className="pp-subfooter">
          <div className="pp-wrap pp-subfooter-inner">
            <p>© {new Date().getFullYear()} PawParcel Pets Co. All Rights Reserved.</p>
            <div className="pp-subfooter-links">
              <a href="#privacy" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
              <span>•</span>
              <a href="#terms" onClick={(e) => e.preventDefault()}>Terms of Service</a>
              <span>•</span>
              <a href="#recall" onClick={(e) => e.preventDefault()}>Safety Guarantees</a>
            </div>
          </div>
        </div>
      </footer>

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <nav className="pp-bottom-nav" aria-label="Mobile Bottom Navigation">
        <button
          className="pp-bottom-nav-item"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Pet Home"
        >
          <Compass size={20} />
          <span>Explore</span>
        </button>

        <button
          className="pp-bottom-nav-item"
          onClick={() => {
            const el = document.getElementById("builder");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          aria-label="Build Box"
        >
          <Gift size={20} />
          <span>Build Box</span>
        </button>

        <button
          className="pp-bottom-nav-item"
          onClick={() => {
            const el = document.getElementById("catalog");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          aria-label="Pet Shop"
        >
          <Layers size={20} />
          <span>Shop</span>
        </button>

        <button
          className="pp-bottom-nav-item"
          onClick={() => setIsWishlistOpen(true)}
          aria-label="Saved Pet Items"
        >
          <div className="pp-badge-wrap">
            <Heart size={20} />
            {totalWishlistCount > 0 && <span className="pp-badge">{totalWishlistCount}</span>}
          </div>
          <span>Saved</span>
        </button>

        <button
          className="pp-bottom-nav-item pp-bottom-cart"
          onClick={() => setIsCartOpen(true)}
          aria-label="Pet Cart"
        >
          <div className="pp-badge-wrap">
            <ShoppingBag size={20} />
            {totalCartCount > 0 && <span className="pp-badge">{totalCartCount}</span>}
          </div>
          <span>Cart</span>
        </button>
      </nav>

      {/* Slide-out Cart Drawer */}
      <div
        className={`pp-drawer-overlay ${isCartOpen ? "open" : ""}`}
        onClick={() => setIsCartOpen(false)}
      />
      <div className={`pp-cart-drawer ${isCartOpen ? "open" : ""}`} role="dialog" aria-label="Pet Supplies Cart">
        <div className="pp-cart-head">
          <div className="pp-cart-head-title">
            <ShoppingBag size={20} className="text-navy" />
            <h3>YOUR PAWPARCEL CART ({totalCartCount})</h3>
          </div>
          <button onClick={() => setIsCartOpen(false)} aria-label="Close cart drawer">
            <X size={20} />
          </button>
        </div>

        {/* Free Shipping Progress Meter */}
        <div className="pp-shipping-meter-box">
          <div className="pp-meter-text">
            {rawCartSubtotal >= 35 ? (
              <span className="text-green">
                <CheckCircle2 size={14} /> You unlocked <strong>FREE Fast Shipping!</strong>
              </span>
            ) : (
              <span>
                Add <strong>${(35 - rawCartSubtotal).toFixed(2)}</strong> more for <strong>Free Shipping</strong>
              </span>
            )}
          </div>
          <div className="pp-meter-track">
            <div
              className="pp-meter-fill"
              style={{ width: `${Math.min(100, (rawCartSubtotal / 35) * 100)}%` }}
            />
          </div>
        </div>

        <div className="pp-cart-body">
          {totalCartCount > 0 ? (
            <div className="pp-cart-list">
              {Object.entries(cart).map(([id, qty]) => {
                const prod = petProducts.find((p) => p.id === id);

                let title = prod
                  ? prod.title
                  : id.includes("custom-dog")
                  ? "Tailored Dog PawParcel Monthly Box"
                  : id.includes("custom-cat")
                  ? "Tailored Cat PawParcel Monthly Box"
                  : "PawParcel Subscription Box";

                let price = prod
                  ? prod.price
                  : id.includes("6-month")
                  ? 24.99
                  : 29.99;

                let img = prod
                  ? prod.img
                  : id.includes("cat")
                  ? collCatImg
                  : collDogImg;

                return (
                  <div key={id} className="pp-cart-item">
                    <img src={img} alt={title} />
                    <div className="pp-cart-item-info">
                      <div className="pp-cart-title-row">
                        <h4>{title}</h4>
                        <button
                          className="pp-trash-link"
                          onClick={() => handleRemoveFromCart(id)}
                          aria-label={`Remove ${title} from cart`}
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
              <h4>Your PawParcel is empty</h4>
              <p>Tailor a monthly surprise box for your pup or cat, or pick up a la carte chew treats.</p>
              <button
                className="pp-btn-yellow-sm mt-3"
                onClick={() => {
                  setIsCartOpen(false);
                  const el = document.getElementById("builder");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Build a PawParcel
              </button>
            </div>
          )}
        </div>

        {totalCartCount > 0 && (
          <div className="pp-cart-foot">
            <form className="pp-coupon-form" onSubmit={handleApplyCoupon}>
              <input
                type="text"
                placeholder="Promo code (WELCOME20 / SPRING30)"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                aria-label="Coupon code"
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
                <span>Shipping:</span>
                <span>{rawCartSubtotal >= 35 ? "FREE" : "$4.99"}</span>
              </div>
              <div className="pp-cart-final-total">
                <span>Total:</span>
                <strong>
                  ${(cartSubtotal + (rawCartSubtotal >= 35 ? 0 : 4.99)).toFixed(2)}
                </strong>
              </div>
            </div>

            <button
              onClick={() => {
                setIsCartOpen(false);
                showToast("Proceeding to pet checkout...");
              }}
              className="pp-btn-navy-full"
            >
              PROCEED TO CHECKOUT • ${(cartSubtotal + (rawCartSubtotal >= 35 ? 0 : 4.99)).toFixed(2)}
            </button>
          </div>
        )}
      </div>

      {/* Wishlist Drawer */}
      <div
        className={`pp-drawer-overlay ${isWishlistOpen ? "open" : ""}`}
        onClick={() => setIsWishlistOpen(false)}
      />
      <div className={`pp-cart-drawer ${isWishlistOpen ? "open" : ""}`} role="dialog" aria-label="Pet Wishlist">
        <div className="pp-cart-head">
          <div className="pp-cart-head-title">
            <Heart size={20} className="text-yellow" />
            <h3>SAVED FOR LATER ({totalWishlistCount})</h3>
          </div>
          <button onClick={() => setIsWishlistOpen(false)} aria-label="Close wishlist drawer">
            <X size={20} />
          </button>
        </div>

        <div className="pp-cart-body">
          {totalWishlistCount > 0 ? (
            <div className="pp-cart-list">
              {Object.entries(wishlist)
                .filter(([_, a]) => a)
                .map(([id]) => {
                  const prod = petProducts.find((p) => p.id === id);
                  if (!prod) return null;
                  return (
                    <div key={id} className="pp-cart-item">
                      <img src={prod.img} alt={prod.title} />
                      <div className="pp-cart-item-info">
                        <h4>{prod.title}</h4>
                        <strong className="pp-cart-item-price">${prod.price.toFixed(2)}</strong>
                        <button
                          className="pp-btn-yellow-sm mt-2"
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
            <div className="pp-empty-cart">
              <Heart size={44} className="text-muted" />
              <h4>No favorites saved yet</h4>
              <p>Tap the heart icon on any toy or chew while browsing to save it to your pet's wishlist.</p>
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
                <span className="pp-modal-badge">{selectedProduct.category}</span>
                <h2>{selectedProduct.title}</h2>
                <p className="pp-modal-desc">{selectedProduct.subtitle}</p>

                <div className="pp-modal-price-row">
                  <strong>${selectedProduct.price.toFixed(2)}</strong>
                  {selectedProduct.origPrice > selectedProduct.price && (
                    <span>${selectedProduct.origPrice.toFixed(2)}</span>
                  )}
                </div>

                <div className="pp-modal-specs">
                  <div><CheckCircle2 size={15} className="text-yellow" /> 100% Non-Toxic & Pet-Safe Materials</div>
                  <div><CheckCircle2 size={15} className="text-yellow" /> Backed by PawParcel 100% Free Replacement Guarantee</div>
                  <div><CheckCircle2 size={15} className="text-yellow" /> Ships in recyclable eco-friendly packaging</div>
                </div>

                <div className="pp-modal-actions">
                  <button
                    className="pp-btn-navy-full"
                    onClick={() => {
                      handleAddToCart(selectedProduct.id);
                      setSelectedProduct(null);
                    }}
                  >
                    ADD TO CART • ${selectedProduct.price.toFixed(2)}
                  </button>
                  <button
                    className="pp-modal-wish-btn"
                    onClick={(e) => handleToggleWishlist(selectedProduct.id, e)}
                    aria-label="Save to wishlist"
                  >
                    <Heart
                      size={18}
                      fill={wishlist[selectedProduct.id] ? "#f5a623" : "none"}
                      color={wishlist[selectedProduct.id] ? "#f5a623" : "#1b3b6f"}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Wellness Guide Detailed Modal */}
      {activeGuideModal && (
        <div className="pp-modal-backdrop" onClick={() => setActiveGuideModal(null)}>
          <div className="pp-guide-modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="pp-modal-close" onClick={() => setActiveGuideModal(null)} aria-label="Close guide reader">
              <X size={20} />
            </button>

            <div className="pp-guide-modal-grid">
              <div className="pp-guide-modal-img">
                <img src={activeGuideModal.img} alt={activeGuideModal.title} />
              </div>

              <div className="pp-guide-modal-body">
                <span className="pp-modal-badge">{activeGuideModal.eyebrow}</span>
                <h2>{activeGuideModal.title}</h2>
                <p className="pp-guide-modal-desc">{activeGuideModal.desc}</p>

                <div className="pp-guide-tips-box">
                  <h4>Key Takeaways & Enrichment Routine:</h4>
                  <ul>
                    {activeGuideModal.tips.map((tip: string, idx: number) => (
                      <li key={idx}><CheckCircle2 size={14} className="text-yellow flex-shrink-0" /> {tip}</li>
                    ))}
                  </ul>
                </div>

                <div className="pp-guide-rec-box">
                  <div>
                    <small>Recommended by PawParcel Specialists:</small>
                    <strong>{activeGuideModal.recommendedProduct}</strong>
                  </div>
                  <button
                    className="pp-btn-yellow"
                    onClick={() => {
                      const found = petProducts.find((p) => p.title.includes(activeGuideModal.recommendedProduct) || p.title === activeGuideModal.recommendedProduct);
                      if (found) {
                        handleAddToCart(found.id);
                      } else {
                        showToast(`Added ${activeGuideModal.recommendedProduct} to cart!`);
                      }
                      setActiveGuideModal(null);
                      setIsCartOpen(true);
                    }}
                  >
                    SHOP THIS ITEM <ArrowRight size={14} />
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

export default PawParcelPets;

const pageStyles = `
/* ==========================================================================
   PAWPARCEL PETS - PET ESSENTIALS SUBSCRIPTION STOREFRONT
   Deep Royal Navy (#1b3b6f), Sunshine Amber Gold (#f5a623), Linen Cream (#faf8f5)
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
  --pp-navy: #1b3b6f;
  --pp-navy-dark: #0e274d;
  --pp-navy-light: #e8f1fa;
  --pp-yellow: #f5a623;
  --pp-yellow-hover: #e69516;
  --pp-yellow-light: #fef8ee;
  --pp-cream-bg: #faf8f5;
  --pp-sand-card: #f3eee6;
  --pp-card-bg: #ffffff;
  --pp-border: #e5e0d8;
  --pp-border-light: #f0ebe2;
  --pp-text-main: #1a202c;
  --pp-text-muted: #64748b;
  --pp-text-light: #94a3b8;
  --pp-shadow-sm: 0 2px 8px rgba(27, 59, 111, 0.06);
  --pp-shadow-md: 0 8px 24px rgba(27, 59, 111, 0.10);
  --pp-shadow-lg: 0 16px 36px rgba(27, 59, 111, 0.16);
  --pp-radius-pill: 9999px;
  --pp-radius-lg: 16px;
  --pp-radius-md: 10px;
  --pp-radius-sm: 6px;
  --pp-font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --pp-font-display: "Outfit", "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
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
.text-navy { color: var(--pp-navy) !important; }
.text-yellow { color: var(--pp-yellow) !important; }
.text-green { color: #16a34a !important; }
.text-muted { color: var(--pp-text-muted) !important; }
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
  background: var(--pp-navy-dark);
  color: #ffffff;
  border: 1px solid rgba(245, 166, 35, 0.4);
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
  background: var(--pp-navy);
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

.pp-topbar-badge {
  background: var(--pp-yellow);
  color: #1a202c;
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

.pp-brand-group {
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
  font-size: 23px;
  font-weight: 900;
  color: var(--pp-navy);
  letter-spacing: -0.4px;
  line-height: 1.1;
}

.pp-brand-sub {
  font-size: 9.5px;
  font-weight: 700;
  color: var(--pp-yellow);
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
  color: var(--pp-navy);
}

.pp-nav-highlight {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--pp-navy-light);
  color: var(--pp-navy);
  padding: 6px 12px;
  border-radius: var(--pp-radius-pill);
  font-weight: 700;
}

.pp-nav-highlight:hover {
  background: var(--pp-yellow-light);
  color: var(--pp-yellow-hover);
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
  border-color: var(--pp-navy);
  box-shadow: 0 0 0 3px rgba(27, 59, 111, 0.12);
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
  color: var(--pp-navy);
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
  background: var(--pp-navy);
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
  color: var(--pp-navy);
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
  color: #1a202c;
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
  background: var(--pp-navy);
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
  background: var(--pp-navy-dark);
  transform: translateY(-1px);
}

.pp-cart-pill-count {
  background: var(--pp-yellow);
  color: #1a202c;
  font-size: 11px;
  font-weight: 900;
  padding: 1px 7px;
  border-radius: var(--pp-radius-pill);
}

.pp-mobile-search-toggle {
  display: none;
  background: none;
  border: none;
  color: var(--pp-navy);
  cursor: pointer;
  padding: 6px;
}

.pp-mobile-toggle {
  display: none;
  background: none;
  border: none;
  color: var(--pp-navy);
  cursor: pointer;
  padding: 6px;
}

.pp-bottom-nav {
  display: none;
}

/* ==========================================================================
   OFF-CANVAS MOBILE DRAWER
   ========================================================================== */
.pp-drawer-overlay {
  position: fixed;
  inset: 0;
  background: rgba(27, 59, 111, 0.45);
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
  background: var(--pp-navy-light);
  padding: 14px 20px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.pp-badge-pill {
  display: inline-block;
  background: var(--pp-yellow);
  color: #1a202c;
  font-size: 10px;
  font-weight: 800;
  padding: 2px 8px;
  border-radius: var(--pp-radius-pill);
  align-self: flex-start;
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
  object-position: center 30%;
}

.pp-hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(250, 248, 245, 0.96) 0%,
    rgba(250, 248, 245, 0.88) 48%,
    rgba(250, 248, 245, 0.20) 100%
  );
}

.pp-hero-content {
  position: relative;
  z-index: 2;
  max-width: 620px;
}

.pp-hero-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--pp-yellow-light);
  border: 1px solid rgba(245, 166, 35, 0.4);
  color: #a16207;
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
  font-weight: 900;
  line-height: 1.12;
  letter-spacing: -0.6px;
  color: var(--pp-navy);
  margin: 0 0 16px;
  text-transform: uppercase;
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
  color: #1a202c;
  border: none;
  padding: 13px 28px;
  border-radius: var(--pp-radius-pill);
  font-size: 13.5px;
  font-weight: 900;
  letter-spacing: 0.4px;
  text-decoration: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s ease;
  box-shadow: 0 4px 14px rgba(245, 166, 35, 0.4);
}

.pp-btn-yellow:hover {
  background: var(--pp-yellow-hover);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(245, 166, 35, 0.5);
}

.pp-btn-outline-white {
  background: var(--pp-card-bg);
  color: var(--pp-navy);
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
  border-color: var(--pp-navy);
}

.pp-hero-trust-chips {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}

.pp-trust-chip {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--pp-navy);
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
  font-weight: 900;
  color: var(--pp-navy);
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
   CLEAR COLLECTIONS (3 Cards)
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
  border-color: rgba(27, 59, 111, 0.35);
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
  color: var(--pp-navy);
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
  font-weight: 800;
  color: var(--pp-navy);
  margin: 0 0 8px;
}

.pp-col-body p {
  font-size: 13.5px;
  color: var(--pp-text-muted);
  line-height: 1.5;
  margin: 0 0 20px;
  flex: 1;
}

.pp-btn-yellow-sm {
  background: var(--pp-yellow);
  color: #1a202c;
  border: none;
  padding: 9px 18px;
  border-radius: var(--pp-radius-pill);
  font-size: 12.5px;
  font-weight: 800;
  cursor: pointer;
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
}

.pp-btn-yellow-sm:hover {
  background: var(--pp-yellow-hover);
  transform: translateY(-1px);
}

/* ==========================================================================
   INTERACTIVE BOX BUILDER STUDIO
   ========================================================================== */
.pp-builder-section {
  background: linear-gradient(180deg, var(--pp-cream-bg) 0%, var(--pp-sand-card) 100%);
}

.pp-builder-card {
  background: var(--pp-card-bg);
  border: 1px solid var(--pp-border);
  border-radius: var(--pp-radius-lg);
  padding: 40px;
  box-shadow: var(--pp-shadow-md);
  max-width: 960px;
  margin: 0 auto;
}

.pp-builder-step {
  padding-bottom: 28px;
  margin-bottom: 28px;
  border-bottom: 1px solid var(--pp-border-light);
}

.pp-step-num {
  font-size: 11px;
  font-weight: 900;
  letter-spacing: 1px;
  color: var(--pp-yellow);
  text-transform: uppercase;
}

.pp-builder-step h3 {
  font-family: var(--pp-font-display);
  font-size: 20px;
  font-weight: 800;
  color: var(--pp-navy);
  margin: 4px 0 16px;
}

.pp-pet-toggle-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.pp-pet-toggle-btn {
  background: var(--pp-cream-bg);
  border: 2px solid var(--pp-border);
  border-radius: var(--pp-radius-md);
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.pp-pet-toggle-btn:hover {
  border-color: var(--pp-navy);
}

.pp-pet-toggle-btn.active {
  background: var(--pp-card-bg);
  border-color: var(--pp-navy);
  box-shadow: 0 0 0 3px rgba(27, 59, 111, 0.15);
}

.pp-pet-emoji {
  font-size: 32px;
  margin-bottom: 6px;
}

.pp-pet-toggle-btn strong {
  font-size: 16px;
  color: var(--pp-navy);
  font-weight: 800;
}

.pp-pet-toggle-btn small {
  font-size: 12px;
  color: var(--pp-text-muted);
  margin-top: 4px;
}

.pp-size-chips {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.pp-size-chip {
  background: var(--pp-cream-bg);
  border: 1.5px solid var(--pp-border);
  padding: 10px 18px;
  border-radius: var(--pp-radius-pill);
  font-size: 13px;
  font-weight: 700;
  color: var(--pp-text-main);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s ease;
}

.pp-size-chip:hover {
  border-color: var(--pp-navy);
}

.pp-size-chip.active {
  background: var(--pp-navy);
  color: #ffffff;
  border-color: var(--pp-navy);
}

.pp-size-chip.active .pp-chip-check {
  color: var(--pp-yellow);
}

.pp-chip-check {
  color: transparent;
}

.pp-theme-cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.pp-theme-choice {
  background: var(--pp-cream-bg);
  border: 1.5px solid var(--pp-border);
  border-radius: var(--pp-radius-md);
  padding: 16px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.pp-theme-choice:hover {
  border-color: var(--pp-navy);
}

.pp-theme-choice.active {
  background: var(--pp-card-bg);
  border-color: var(--pp-yellow);
  box-shadow: 0 0 0 3px rgba(245, 166, 35, 0.2);
}

.pp-theme-choice h4 {
  font-size: 14px;
  font-weight: 800;
  color: var(--pp-navy);
  margin: 0 0 4px;
}

.pp-theme-choice p {
  font-size: 12px;
  color: var(--pp-text-muted);
  margin: 0;
  line-height: 1.4;
}

.pp-builder-summary-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

.pp-plan-selector {
  display: flex;
  gap: 10px;
}

.pp-plan-pill {
  background: var(--pp-cream-bg);
  border: 1.5px solid var(--pp-border);
  border-radius: var(--pp-radius-md);
  padding: 10px 16px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  text-align: left;
  position: relative;
  transition: all 0.2s ease;
}

.pp-plan-pill.active {
  background: var(--pp-card-bg);
  border-color: var(--pp-navy);
  box-shadow: 0 0 0 2px rgba(27, 59, 111, 0.15);
}

.pp-plan-tag {
  position: absolute;
  top: -8px;
  right: 8px;
  background: var(--pp-yellow);
  color: #1a202c;
  font-size: 9px;
  font-weight: 900;
  padding: 1px 6px;
  border-radius: var(--pp-radius-pill);
}

.pp-plan-pill strong {
  font-size: 13px;
  color: var(--pp-navy);
}

.pp-plan-pill span {
  font-size: 11.5px;
  color: var(--pp-text-muted);
}

.pp-builder-action-box {
  display: flex;
  align-items: center;
  gap: 20px;
}

.pp-builder-price-group {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.pp-builder-total-price {
  font-size: 24px;
  font-weight: 900;
  color: var(--pp-navy);
}

.pp-builder-total-price small {
  font-size: 13px;
  font-weight: 600;
  color: var(--pp-text-muted);
}

.pp-builder-free-ship {
  font-size: 11.5px;
  color: #16a34a;
  font-weight: 700;
}

.pp-btn-yellow-lg {
  background: var(--pp-yellow);
  color: #1a202c;
  border: none;
  padding: 14px 28px;
  border-radius: var(--pp-radius-pill);
  font-size: 13.5px;
  font-weight: 900;
  letter-spacing: 0.5px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s ease;
  box-shadow: 0 4px 14px rgba(245, 166, 35, 0.4);
}

.pp-btn-yellow-lg:hover {
  background: var(--pp-yellow-hover);
  transform: translateY(-2px);
}

/* ==========================================================================
   TRUST CUES (3 Cards)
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

.pp-trust-icon-box.gold {
  background: var(--pp-yellow-light);
  color: var(--pp-yellow);
}

.pp-trust-icon-box.blue {
  background: var(--pp-navy-light);
  color: var(--pp-navy);
}

.pp-trust-icon-box.navy {
  background: #f1f5f9;
  color: var(--pp-navy);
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
   PROMOTIONAL RHYTHM / SEASONAL SNEAK PEEK
   ========================================================================== */
.pp-promo-section {
  padding: 10px 0 60px;
}

.pp-promo-card {
  background: linear-gradient(135deg, var(--pp-navy) 0%, var(--pp-navy-dark) 100%);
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

.pp-promo-badge {
  position: absolute;
  top: 14px;
  left: 14px;
  background: var(--pp-yellow);
  color: #1a202c;
  font-size: 11px;
  font-weight: 900;
  padding: 6px 12px;
  border-radius: var(--pp-radius-pill);
}

.pp-promo-eyebrow {
  display: block;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.5px;
  color: var(--pp-yellow);
  text-transform: uppercase;
  margin-bottom: 4px;
}

.pp-promo-subtitle {
  display: block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
  color: #93c5fd;
  text-transform: uppercase;
  margin-bottom: 8px;
}

.pp-promo-body h2 {
  font-family: var(--pp-font-display);
  font-size: clamp(24px, 3.2vw, 36px);
  font-weight: 900;
  margin: 0 0 14px;
  line-height: 1.2;
}

.pp-promo-desc {
  font-size: 14.5px;
  color: #e2e8f0;
  line-height: 1.6;
  margin: 0 0 28px;
  max-width: 600px;
}

.pp-promo-action-row {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}

.pp-promo-price-box {
  display: flex;
  align-items: center;
  gap: 12px;
}

.pp-promo-main-price {
  font-size: 28px;
  font-weight: 900;
  color: var(--pp-yellow);
}

.pp-promo-orig-price {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.6);
  text-decoration: line-through;
}

.pp-promo-deal-pill {
  background: rgba(245, 166, 35, 0.2);
  color: var(--pp-yellow);
  font-size: 11px;
  font-weight: 800;
  padding: 4px 8px;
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

.pp-cat-chip {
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

.pp-cat-chip:hover {
  border-color: var(--pp-navy);
  color: var(--pp-navy);
}

.pp-cat-chip.active {
  background: var(--pp-navy);
  color: #ffffff;
  border-color: var(--pp-navy);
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
  border-color: rgba(27, 59, 111, 0.35);
}

.pp-prod-img-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  background: var(--pp-sand-card);
  overflow: hidden;
}

.pp-prod-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.pp-product-card:hover .pp-prod-img-wrap img {
  transform: scale(1.05);
}

.pp-prod-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: var(--pp-navy);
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

.pp-quick-view-overlay-btn {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%) translateY(16px);
  background: var(--pp-card-bg);
  backdrop-filter: blur(8px);
  border: 1px solid var(--pp-border);
  color: var(--pp-navy);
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

.pp-product-card:hover .pp-quick-view-overlay-btn {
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
  margin-bottom: 6px;
}

.pp-prod-category {
  font-weight: 700;
  color: var(--pp-navy);
}

.pp-prod-pet-tag {
  color: var(--pp-text-muted);
}

.pp-prod-title {
  font-size: 14.5px;
  font-weight: 800;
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

.pp-prod-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid var(--pp-border-light);
}

.pp-prod-price-wrap {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.pp-prod-price {
  font-size: 17px;
  font-weight: 900;
  color: var(--pp-navy);
}

.pp-prod-orig {
  font-size: 12px;
  color: var(--pp-text-muted);
  text-decoration: line-through;
}

.pp-btn-add-cart {
  background: var(--pp-yellow);
  color: #1a202c;
  border: none;
  padding: 7px 14px;
  border-radius: var(--pp-radius-pill);
  font-size: 11.5px;
  font-weight: 900;
  letter-spacing: 0.4px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.pp-btn-add-cart:hover {
  background: var(--pp-yellow-hover);
  transform: translateY(-1px);
}

.pp-empty-state {
  text-align: center;
  padding: 60px 20px;
  background: var(--pp-card-bg);
  border-radius: var(--pp-radius-lg);
  border: 1px solid var(--pp-border);
}

/* ==========================================================================
   PET WELLNESS GUIDES
   ========================================================================== */
.pp-wellness-section {
  background: var(--pp-sand-card);
}

.pp-guides-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 28px;
}

.pp-guide-card {
  background: var(--pp-card-bg);
  border: 1px solid var(--pp-border);
  border-radius: var(--pp-radius-lg);
  overflow: hidden;
  box-shadow: var(--pp-shadow-sm);
  display: grid;
  grid-template-columns: 220px 1fr;
  transition: all 0.3s ease;
}

.pp-guide-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--pp-shadow-md);
}

.pp-guide-img-wrap {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 200px;
}

.pp-guide-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.pp-guide-read-tag {
  position: absolute;
  top: 10px;
  left: 10px;
  background: var(--pp-card-bg);
  color: var(--pp-navy);
  font-size: 10px;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: var(--pp-radius-pill);
}

.pp-guide-body {
  padding: 24px;
  display: flex;
  flex-direction: column;
}

.pp-guide-eyebrow {
  font-size: 10px;
  font-weight: 800;
  color: var(--pp-yellow);
  letter-spacing: 1px;
  margin-bottom: 4px;
}

.pp-guide-body h3 {
  font-family: var(--pp-font-display);
  font-size: 18px;
  font-weight: 800;
  color: var(--pp-navy);
  margin: 0 0 8px;
  line-height: 1.3;
}

.pp-guide-body p {
  font-size: 13px;
  color: var(--pp-text-muted);
  line-height: 1.5;
  margin: 0 0 16px;
  flex: 1;
}

.pp-btn-guide-link {
  background: none;
  border: none;
  color: var(--pp-navy);
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.5px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0;
  align-self: flex-start;
  transition: color 0.2s ease;
}

.pp-btn-guide-link:hover {
  color: var(--pp-yellow-hover);
}

/* ==========================================================================
   REVIEWS GRID
   ========================================================================== */
.pp-reviews-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.pp-review-card {
  background: var(--pp-card-bg);
  border: 1px solid var(--pp-border);
  border-radius: var(--pp-radius-md);
  padding: 24px;
  box-shadow: var(--pp-shadow-sm);
  display: flex;
  flex-direction: column;
}

.pp-review-stars {
  display: flex;
  gap: 3px;
  margin-bottom: 12px;
}

.pp-review-quote {
  font-size: 13.5px;
  color: var(--pp-text-main);
  line-height: 1.6;
  font-style: italic;
  margin: 0 0 16px;
  flex: 1;
}

.pp-review-author-row {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.pp-review-author-row strong {
  font-size: 13px;
  color: var(--pp-navy);
}

.pp-verified-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: var(--pp-text-muted);
}

/* ==========================================================================
   FOOTER
   ========================================================================== */
.pp-footer {
  background: var(--pp-card-bg);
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
  color: var(--pp-navy);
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
  background: var(--pp-cream-bg);
}

.pp-news-form button {
  background: var(--pp-navy);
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
  background: var(--pp-navy-dark);
}

.pp-footer-col h4 {
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.8px;
  color: var(--pp-navy);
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
  color: var(--pp-navy);
}

.pp-footer-muted {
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
  background: var(--pp-cream-bg);
  border: 1px solid var(--pp-border);
  display: grid;
  place-items: center;
  font-size: 14px;
  color: var(--pp-navy);
  transition: all 0.2s ease;
}

.pp-social-icons a:hover {
  background: var(--pp-navy);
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
  color: var(--pp-navy);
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
  color: var(--pp-navy);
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
  color: var(--pp-navy);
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
  color: var(--pp-navy);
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
  background: var(--pp-navy);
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
  color: var(--pp-navy);
  padding-top: 8px;
  border-top: 1px solid var(--pp-border-light);
  margin-top: 6px;
}

.pp-btn-navy-full {
  width: 100%;
  background: var(--pp-navy);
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

.pp-btn-navy-full:hover {
  background: var(--pp-navy-dark);
  transform: translateY(-1px);
}

/* ==========================================================================
   MODALS: QUICK VIEW & WELLNESS GUIDE
   ========================================================================== */
.pp-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(14, 39, 77, 0.6);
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

.pp-modal-badge {
  display: inline-block;
  background: var(--pp-navy-light);
  color: var(--pp-navy);
  font-size: 11px;
  font-weight: 800;
  padding: 3px 10px;
  border-radius: var(--pp-radius-pill);
  margin-bottom: 8px;
}

.pp-modal-info h2 {
  font-family: var(--pp-font-display);
  font-size: 22px;
  font-weight: 900;
  color: var(--pp-navy);
  margin: 0 0 6px;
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
  color: var(--pp-navy);
}

.pp-modal-price-row span {
  font-size: 14px;
  color: var(--pp-text-muted);
  text-decoration: line-through;
}

.pp-modal-specs {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12.5px;
  margin-bottom: 22px;
  color: var(--pp-text-main);
}

.pp-modal-specs div {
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

/* Guide Modal */
.pp-guide-modal-card {
  background: var(--pp-card-bg);
  border-radius: var(--pp-radius-lg);
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  box-shadow: var(--pp-shadow-lg);
  animation: ppSlideUp 0.3s ease;
}

.pp-guide-modal-grid {
  display: grid;
  grid-template-columns: 320px 1fr;
}

.pp-guide-modal-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  min-height: 380px;
}

.pp-guide-modal-body {
  padding: 32px;
}

.pp-guide-modal-body h2 {
  font-family: var(--pp-font-display);
  font-size: 22px;
  font-weight: 800;
  color: var(--pp-navy);
  margin: 0 0 10px;
}

.pp-guide-modal-desc {
  font-size: 14px;
  color: var(--pp-text-muted);
  margin-bottom: 18px;
}

.pp-guide-tips-box {
  margin-bottom: 20px;
}

.pp-guide-tips-box h4 {
  font-size: 13.5px;
  font-weight: 800;
  color: var(--pp-navy);
  margin: 0 0 8px;
}

.pp-guide-tips-box ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
  color: var(--pp-text-main);
}

.pp-guide-tips-box li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.pp-guide-rec-box {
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

.pp-guide-rec-box small {
  display: block;
  font-size: 11px;
  color: var(--pp-text-muted);
}

.pp-guide-rec-box strong {
  font-size: 14px;
  color: var(--pp-navy);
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
  .pp-guides-grid,
  .pp-reviews-grid {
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

  .pp-promo-action-row {
    justify-content: center;
  }

  .pp-guide-card {
    grid-template-columns: 1fr;
  }

  .pp-guide-img-wrap {
    height: 180px;
  }

  .pp-guide-modal-grid {
    grid-template-columns: 1fr;
  }

  .pp-guide-modal-img img {
    height: 220px;
    min-height: auto;
  }

  .pp-theme-cards-grid {
    grid-template-columns: 1fr;
  }

  .pp-pet-toggle-row {
    grid-template-columns: 1fr;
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
    background: var(--pp-card-bg);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-top: 1px solid var(--pp-border);
    z-index: 1050;
    padding-bottom: max(4px, env(safe-area-inset-bottom));
    box-shadow: 0 -4px 20px rgba(27, 59, 111, 0.12);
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
    color: var(--pp-navy);
    transition: transform 0.2s ease;
  }

  .pp-bottom-nav-item:hover,
  .pp-bottom-nav-item:focus {
    color: var(--pp-navy);
  }

  .pp-bottom-nav-item:hover svg {
    transform: translateY(-2px);
  }

  .pp-bottom-cart svg {
    color: var(--pp-navy-dark);
  }

  .pp-bottom-cart span {
    color: var(--pp-navy-dark);
    font-weight: 800;
  }

  .pp-products-grid {
    grid-template-columns: repeat(2, 1fr);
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
      rgba(250, 248, 245, 0.95) 0%,
      rgba(250, 248, 245, 0.88) 60%,
      rgba(250, 248, 245, 0.40) 100%
    );
  }

  .pp-hero-content {
    max-width: 100%;
    text-align: center;
  }

  .pp-hero-cta-group {
    justify-content: center;
  }

  .pp-hero-trust-chips {
    justify-content: center;
  }

  .pp-topbar-right {
    display: none;
  }

  .pp-products-grid {
    grid-template-columns: 1fr;
  }

  .pp-builder-card {
    padding: 24px 18px;
  }

  .pp-builder-summary-bar {
    flex-direction: column;
    align-items: stretch;
  }

  .pp-plan-selector {
    flex-direction: column;
  }

  .pp-builder-action-box {
    flex-direction: column;
    align-items: stretch;
  }

  .pp-builder-price-group {
    align-items: center;
  }

  .pp-footer-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .pp-modal-card {
    padding: 24px 18px;
  }

  .pp-guide-modal-body {
    padding: 20px;
  }
}
`;
