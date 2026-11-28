import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  Box,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CreditCard,
  Eye,
  Gift,
  Heart,
  HelpCircle,
  Layers,
  Leaf,
  Minus,
  Package,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Star,
  Trash2,
  Truck,
  User,
  X,
} from "lucide-react";

// Photo Assets
import heroGiftBoxImg from "../../assets/optimized/ecommerce/cartbloom/hero-gift-box.webp";
import catGiftsImg from "../../assets/optimized/ecommerce/cartbloom/cat-gifts.webp";
import catHomeImg from "../../assets/optimized/ecommerce/cartbloom/cat-home.webp";
import catBeautyImg from "../../assets/optimized/ecommerce/cartbloom/cat-beauty.webp";
import catFoodImg from "../../assets/optimized/ecommerce/cartbloom/cat-food.webp";
import catOfficeImg from "../../assets/optimized/ecommerce/cartbloom/cat-office.webp";
import catNewImg from "../../assets/optimized/ecommerce/cartbloom/cat-new.webp";

import prodCandleImg from "../../assets/optimized/ecommerce/cartbloom/prod-candle.webp";
import prodMugImg from "../../assets/optimized/ecommerce/cartbloom/prod-mug.webp";
import prodTeaImg from "../../assets/optimized/ecommerce/cartbloom/prod-tea.webp";
import prodSkincareImg from "../../assets/optimized/ecommerce/cartbloom/prod-skincare.webp";
import prodJournalImg from "../../assets/optimized/ecommerce/cartbloom/prod-journal.webp";
import prodNutsImg from "../../assets/optimized/ecommerce/cartbloom/prod-nuts.webp";

import bannerBuildBoxImg from "../../assets/optimized/ecommerce/cartbloom/banner-build-box.webp";
import bannerBundleSaveImg from "../../assets/optimized/ecommerce/cartbloom/banner-bundle-save.webp";
import bannerFreeShippingImg from "../../assets/optimized/ecommerce/cartbloom/banner-free-shipping.webp";
import newsletterGiftImg from "../../assets/optimized/ecommerce/cartbloom/newsletter-gift.webp";

import avatarSarahImg from "../../assets/optimized/ecommerce/cartbloom/avatar-sarah.webp";
import avatarJasonImg from "../../assets/optimized/ecommerce/cartbloom/avatar-jason.webp";
import avatarPriyaImg from "../../assets/optimized/ecommerce/cartbloom/avatar-priya.webp";

// CartBloom Plant Pot Logo SVG
function CartBloomLogo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
      <path
        d="M14 24H22L20.5 32H15.5L14 24Z"
        fill="var(--cb-olive-light, #8c9a6f)"
        stroke="var(--cb-olive-text, var(--cb-olive, #4a5538))"
        strokeWidth="1.5"
      />
      <path
        d="M18 24V11"
        stroke="var(--cb-olive-text, var(--cb-olive, #4a5538))"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M18 16C14 14 11 9 13 5C17 5 18 11 18 16Z"
        fill="var(--cb-olive-text, var(--cb-olive, #4a5538))"
      />
      <path
        d="M18 14C22 12 25 7 23 3C19 3 18 9 18 14Z"
        fill="var(--cb-olive-light, #8c9a6f)"
      />
      <path
        d="M18 20C13 18 10 14 12 10C15 11 17 16 18 20Z"
        fill="var(--cb-olive-text, var(--cb-olive, #4a5538))"
        opacity="0.82"
      />
      <path
        d="M18 19C23 17 26 13 24 9C21 10 19 15 18 19Z"
        fill="var(--cb-olive-light, #8c9a6f)"
        opacity="0.82"
      />
    </svg>
  );
}

// Categories Dataset
const categoriesData = [
  { id: "gifts", name: "Gifts", count: "120+ Items", img: catGiftsImg },
  { id: "home", name: "Home & Living", count: "200+ Items", img: catHomeImg },
  { id: "beauty", name: "Beauty & Wellness", count: "180+ Items", img: catBeautyImg },
  { id: "food", name: "Food & Beverages", count: "150+ Items", img: catFoodImg },
  { id: "office", name: "Office & Stationery", count: "160+ Items", img: catOfficeImg },
  { id: "new", name: "New Arrivals", count: "50+ Items", img: catNewImg },
];

// Best Deals Products Dataset
const dealsProducts = [
  {
    id: "candle",
    title: "Aromatherapy Soy Candle",
    subtitle: "Lavender Calm",
    salePrice: 18.99,
    origPrice: 24.99,
    rating: 4.7,
    reviews: 220,
    img: prodCandleImg,
    category: "Home & Living",
    tag: "Bestseller",
    description: "100% natural hand-poured soy wax candle infused with calming French lavender, soothing vanilla, and natural cotton wick for a 50-hour clean burn.",
  },
  {
    id: "mug",
    title: "Premium Ceramic Mug",
    subtitle: "Minimalist Beige",
    salePrice: 14.99,
    origPrice: 19.99,
    rating: 4.6,
    reviews: 210,
    img: prodMugImg,
    category: "Home & Living",
    tag: "Popular",
    description: "Handcrafted stoneware coffee and tea mug with ergonomic comfort handle, lead-free matte speckle glaze finish, and 14oz capacity.",
  },
  {
    id: "tea",
    title: "Herbal Tea Collection",
    subtitle: "Assorted Pack (30 Bags)",
    salePrice: 16.99,
    origPrice: 22.99,
    rating: 4.8,
    reviews: 340,
    img: prodTeaImg,
    category: "Food & Beverages",
    tag: "Staff Pick",
    description: "Organic hand-harvested blend of Egyptian chamomile, Moroccan peppermint, and golden lemon ginger in biodegradable pyramid sachets.",
  },
  {
    id: "skincare",
    title: "Skincare Gift Set",
    subtitle: "Radiance Routine",
    salePrice: 34.99,
    origPrice: 49.99,
    rating: 4.7,
    reviews: 180,
    img: prodSkincareImg,
    category: "Beauty & Wellness",
    tag: "Save 30%",
    description: "Gentle daily botanical cleanser, rosewater hydrating toner, and vitamin C antioxidant glow serum in a sustainable keepsake gift box.",
  },
  {
    id: "journal",
    title: "Eco Friendly Journal",
    subtitle: "Lined Notebook",
    salePrice: 12.99,
    origPrice: 14.99,
    rating: 4.8,
    reviews: 95,
    img: prodJournalImg,
    category: "Office & Stationery",
    tag: "Eco Choice",
    description: "Hardcover linen notebook made with 100% recycled acid-free ivory paper, satin ribbon bookmark, inner pocket, and lay-flat binding.",
  },
  {
    id: "nuts",
    title: "Gourmet Nuts Jar",
    subtitle: "Honey Roasted Mix",
    salePrice: 15.99,
    origPrice: 21.99,
    rating: 4.6,
    reviews: 310,
    img: prodNutsImg,
    category: "Food & Beverages",
    tag: "Gourmet",
    description: "Artisan small-batch honey-glazed roasted cashews, California almonds, and Georgia pecans in a reusable airtight glass apothecary jar.",
  },
];

// Custom Gift Box Items Options
const boxOptions = [
  { id: "box-kraft", name: "Natural Kraft Linen", price: 6.0, color: "#d2b48c" },
  { id: "box-olive", name: "Botanical Sage Olive", price: 8.0, color: "#424b33" },
  { id: "box-blush", name: "Rosewood Blush", price: 8.0, color: "#e8b4b8" },
  { id: "box-midnight", name: "Midnight Navy & Gold", price: 10.0, color: "#1e293b" },
];

const customizableItems = [
  { id: "c-candle", name: "Lavender Soy Candle", price: 14.0, img: prodCandleImg },
  { id: "c-tea", name: "Chamomile Herbal Tea", price: 12.0, img: prodTeaImg },
  { id: "c-mug", name: "Stoneware Ceramic Mug", price: 12.0, img: prodMugImg },
  { id: "c-skincare", name: "Botanical Radiance Set", price: 24.0, img: prodSkincareImg },
  { id: "c-journal", name: "Linen Pocket Journal", price: 10.0, img: prodJournalImg },
  { id: "c-nuts", name: "Honey Glazed Nut Jar", price: 12.0, img: prodNutsImg },
];

// FAQs Dataset
const cartBloomFaqs = [
  {
    q: "Can I include a handwritten gift message?",
    a: "Absolutely! Every gift box includes a complimentary heavy-cardstock greeting card. During checkout, type your personal message, and our team will handwrite it in elegant calligraphy.",
  },
  {
    q: "Can I schedule a delivery date for a specific birthday or holiday?",
    a: "Yes. In the shopping cart or checkout page, select 'Hold for Specific Delivery Date' and choose your recipient's target date. We hold and ship so it arrives within 1-2 days of the date.",
  },
  {
    q: "Do you ship internationally?",
    a: "We currently ship throughout the United States and Canada. Standard shipping takes 2–5 business days, and expedited overnight shipping is available at checkout.",
  },
  {
    q: "What is your return & satisfaction guarantee?",
    a: "We offer a 100% Love-It Guarantee. If anything arrives damaged or you or your recipient are not completely thrilled, we will replace the box or issue a full refund within 30 days.",
  },
  {
    q: "Do you offer corporate or bulk client gifting?",
    a: "Yes! We specialize in custom branded corporate boxes with your logo ribbon, custom cards, and bulk address upload. Contact our concierge team for orders over 15 boxes.",
  },
  {
    q: "How are your products packaged and sustained?",
    a: "100% of our gift boxes, shred fill, and shipping tape are plastic-free, recyclable, or biodegradable. We also plant a tree for every order placed through our partner One Tree Planted.",
  },
];

export function CartBloomMarket() {
  // Cart & Wishlist State
  const [cart, setCart] = useState<{ [id: string]: number }>({
    candle: 1,
    tea: 1,
  });
  const [wishlist, setWishlist] = useState<{ [id: string]: boolean }>({
    skincare: true,
  });

  // Modal & Drawer State
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);
  const [isFaqOpen, setIsFaqOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>("all");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Custom Box Builder State
  const [selectedBoxStyle, setSelectedBoxStyle] = useState(boxOptions[1]);
  const [selectedBoxItems, setSelectedBoxItems] = useState<string[]>([
    "c-candle",
    "c-tea",
    "c-mug",
  ]);
  const [cardMessage, setCardMessage] = useState(
    "Wishing you the happiest celebration and relaxation!"
  );
  const [cardOccasion, setCardOccasion] = useState("Happy Birthday");

  // Cart calculation
  const totalCartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const totalWishlistCount = Object.values(wishlist).filter(Boolean).length;

  const cartSubtotal = Object.entries(cart).reduce((total, [id, qty]) => {
    const prod = dealsProducts.find((p) => p.id === id);
    return total + (prod ? prod.salePrice * qty : 0);
  }, 0);

  const freeShippingThreshold = 50.0;
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);
  const freeShippingProgress = Math.min(
    100,
    (cartSubtotal / freeShippingThreshold) * 100
  );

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
    const p = dealsProducts.find((item) => item.id === productId);
    showToast(`Added ${p ? p.title : "item"} to cart!`);
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[productId];
      return next;
    });
  };

  const handleUpdateQty = (productId: string, delta: number) => {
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

  const handleToggleWishlist = (productId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setWishlist((prev) => {
      const state = !prev[productId];
      showToast(state ? "Added to wishlist ♡" : "Removed from wishlist");
      return { ...prev, [productId]: state };
    });
  };

  const toggleCustomBoxItem = (id: string) => {
    if (selectedBoxItems.includes(id)) {
      if (selectedBoxItems.length <= 2) {
        showToast("Please choose at least 2 items for your box.");
        return;
      }
      setSelectedBoxItems(selectedBoxItems.filter((i) => i !== id));
    } else {
      if (selectedBoxItems.length >= 6) {
        showToast("Maximum 6 items per gift box.");
        return;
      }
      setSelectedBoxItems([...selectedBoxItems, id]);
    }
  };

  const customBoxTotal =
    selectedBoxStyle.price +
    selectedBoxItems.reduce((acc, itemId) => {
      const itm = customizableItems.find((i) => i.id === itemId);
      return acc + (itm ? itm.price : 0);
    }, 0);

  const handleAddCustomBoxToCart = () => {
    showToast(
      `Custom Gift Box (${selectedBoxStyle.name} + ${selectedBoxItems.length} items) added to cart!`
    );
    setIsBuilderOpen(false);
    setIsCartOpen(true);
  };

  // Filter products by category or search query
  const filteredProducts = dealsProducts.filter((p) => {
    const matchesSearch =
      searchQuery === "" ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());

    if (selectedCategoryFilter === "all") return matchesSearch;
    if (selectedCategoryFilter === "gifts")
      return (
        matchesSearch && (p.id === "candle" || p.id === "skincare" || p.id === "tea")
      );
    if (selectedCategoryFilter === "home")
      return (
        matchesSearch && (p.category === "Home & Living" || p.id === "mug" || p.id === "candle")
      );
    if (selectedCategoryFilter === "beauty")
      return (
        matchesSearch && (p.category === "Beauty & Wellness" || p.id === "skincare")
      );
    if (selectedCategoryFilter === "food")
      return (
        matchesSearch && (p.category === "Food & Beverages" || p.id === "tea" || p.id === "nuts")
      );
    if (selectedCategoryFilter === "office")
      return (
        matchesSearch && (p.category === "Office & Stationery" || p.id === "journal")
      );
    if (selectedCategoryFilter === "new") return matchesSearch;
    return matchesSearch;
  });

  // Key & Scroll locks
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCartOpen(false);
        setIsWishlistOpen(false);
        setIsBuilderOpen(false);
        setIsFaqOpen(false);
        setMobileMenuOpen(false);
        setSelectedProduct(null);
      }
    };
    if (
      isCartOpen ||
      isWishlistOpen ||
      isBuilderOpen ||
      isFaqOpen ||
      mobileMenuOpen ||
      selectedProduct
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
    isFaqOpen,
    mobileMenuOpen,
    selectedProduct,
  ]);

  return (
    <main className="cb-site" id="top" tabIndex={-1}>
      <style>{pageStyles}</style>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="cb-toast" role="alert">
          <CheckCircle2 size={16} className="text-olive" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. TOP ANNOUNCEMENT BAR */}
      <div className="cb-topbar">
        <div className="cb-wrap cb-topbar-inner">
          <div className="cb-topbar-item">
            <Truck size={14} />
            <span>Free shipping on orders $50+</span>
          </div>

          <div className="cb-topbar-center">
            <Heart size={13} />
            <span>Curated essentials. Thoughtful choices.</span>
          </div>

          <div className="cb-topbar-right">
            <a
              href="#tracking"
              onClick={(e) => {
                e.preventDefault();
                showToast("Order tracking lookup active");
              }}
            >
              <Package size={13} />
              <span>Track Order</span>
            </a>
            <span className="cb-topbar-sep">|</span>
            <a
              href="#help"
              onClick={(e) => {
                e.preventDefault();
                setIsFaqOpen(true);
              }}
            >
              <HelpCircle size={13} />
              <span>Help</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER NAVBAR */}
      <header className="cb-header">
        <div className="cb-wrap cb-header-main">
          {/* Brand Logo */}
          <a href="#top" className="cb-brand">
            <CartBloomLogo size={36} />
            <div className="cb-brand-text">
              <span className="cb-brand-title">CartBloom</span>
              <span className="cb-brand-sub">MARKET</span>
            </div>
          </a>

          {/* Search Bar */}
          <div className="cb-search-bar">
            <input
              type="text"
              placeholder="Search for gifts, home, beauty, and more..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="cb-search-btn" aria-label="Search">
              <Search size={16} />
            </button>
          </div>

          {/* User Actions */}
          <div className="cb-nav-actions">
            <button
              className="cb-action-btn"
              onClick={() => showToast("Account & order history")}
              aria-label="Account"
            >
              <User size={19} />
              <span className="action-text">Account</span>
            </button>

            <button
              className="cb-action-btn"
              onClick={() => setIsWishlistOpen(true)}
              aria-label="Wishlist"
            >
              <div className="cb-badge-wrap">
                <Heart size={19} />
                {totalWishlistCount > 0 && (
                  <span className="cb-badge">{totalWishlistCount}</span>
                )}
              </div>
              <span className="action-text">Wishlist</span>
            </button>

            <button
              className="cb-action-btn cb-cart-btn"
              onClick={() => setIsCartOpen(true)}
              aria-label="Shopping Cart"
            >
              <div className="cb-badge-wrap">
                <ShoppingBag size={19} />
                <span className="cb-badge">{totalCartCount}</span>
              </div>
            </button>

            {/* Mobile Toggle */}
            <button
              className="cb-mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              <span className="cb-hamburger-line" />
              <span className="cb-hamburger-line" />
              <span className="cb-hamburger-line" />
            </button>
          </div>
        </div>

        {/* Mobile Search Row (visible on mobile screens <= 640px) */}
        <div className="cb-header-search-mobile">
          <div className="cb-wrap">
            <div className="cb-mobile-search-inner">
              <Search size={15} className="cb-mob-search-icon" />
              <input
                type="text"
                placeholder="Search products, gifts, candles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search products"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="cb-mob-search-clear"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Subnav */}
        <nav className="cb-subnav">
          <div className="cb-wrap cb-subnav-inner">
            <button
              className={`cb-subnav-btn ${selectedCategoryFilter === "all" ? "active" : ""}`}
              onClick={() => setSelectedCategoryFilter("all")}
            >
              Shop All
            </button>
            <button
              className={`cb-subnav-btn ${selectedCategoryFilter === "gifts" ? "active" : ""}`}
              onClick={() => setSelectedCategoryFilter("gifts")}
            >
              Gifts
            </button>
            <button
              className={`cb-subnav-btn has-dropdown ${selectedCategoryFilter === "home" ? "active" : ""}`}
              onClick={() => setSelectedCategoryFilter("home")}
            >
              <span>Home & Living</span>
              <ChevronDown size={14} />
            </button>
            <button
              className={`cb-subnav-btn has-dropdown ${selectedCategoryFilter === "beauty" ? "active" : ""}`}
              onClick={() => setSelectedCategoryFilter("beauty")}
            >
              <span>Beauty & Wellness</span>
              <ChevronDown size={14} />
            </button>
            <button
              className={`cb-subnav-btn has-dropdown ${selectedCategoryFilter === "food" ? "active" : ""}`}
              onClick={() => setSelectedCategoryFilter("food")}
            >
              <span>Food & Beverages</span>
              <ChevronDown size={14} />
            </button>
            <button
              className={`cb-subnav-btn has-dropdown ${selectedCategoryFilter === "office" ? "active" : ""}`}
              onClick={() => setSelectedCategoryFilter("office")}
            >
              <span>Office & Stationery</span>
              <ChevronDown size={14} />
            </button>
            <button
              className="cb-subnav-btn text-rose"
              onClick={() => setSelectedCategoryFilter("all")}
            >
              Sale
            </button>
            <button
              className={`cb-subnav-btn ${selectedCategoryFilter === "new" ? "active" : ""}`}
              onClick={() => setSelectedCategoryFilter("new")}
            >
              New Arrivals
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`cb-drawer-overlay ${mobileMenuOpen ? "open" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
      />
      <div className={`cb-mobile-drawer ${mobileMenuOpen ? "open" : ""}`}>
        <div className="cb-drawer-head">
          <div className="cb-brand">
            <CartBloomLogo size={30} />
            <span className="cb-brand-title">CartBloom</span>
          </div>
          <button
            className="cb-close-btn"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="cb-drawer-search">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="cb-drawer-links">
          {[
            { id: "all", label: "Shop All" },
            { id: "gifts", label: "Gifts" },
            { id: "home", label: "Home & Living" },
            { id: "beauty", label: "Beauty & Wellness" },
            { id: "food", label: "Food & Beverages" },
            { id: "office", label: "Office & Stationery" },
            { id: "new", label: "New Arrivals" },
          ].map((item) => (
            <button
              key={item.id}
              className="cb-drawer-link"
              onClick={() => {
                setSelectedCategoryFilter(item.id);
                setMobileMenuOpen(false);
              }}
            >
              <span>{item.label}</span>
              <ChevronRight size={16} />
            </button>
          ))}
          <button
            className="cb-drawer-link text-olive-bold"
            onClick={() => {
              setMobileMenuOpen(false);
              setIsBuilderOpen(true);
            }}
          >
            <span>🎁 Build a Gift Box</span>
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="cb-drawer-footer">
          <button
            className="cb-drawer-foot-btn"
            onClick={() => {
              setMobileMenuOpen(false);
              setIsCartOpen(true);
            }}
          >
            <ShoppingBag size={16} />
            <span>Cart ({totalCartCount})</span>
          </button>
          <button
            className="cb-drawer-foot-btn"
            onClick={() => {
              setMobileMenuOpen(false);
              setIsWishlistOpen(true);
            }}
          >
            <Heart size={16} />
            <span>Wishlist ({totalWishlistCount})</span>
          </button>
          <button
            className="cb-drawer-foot-btn"
            onClick={() => {
              setMobileMenuOpen(false);
              setIsFaqOpen(true);
            }}
          >
            <HelpCircle size={16} />
            <span>Help & FAQs</span>
          </button>
        </div>
      </div>

      {/* 3. HERO SECTION */}
      <section className="cb-hero-section">
        <div className="cb-wrap cb-hero-container">
          {/* Left Hero Copy */}
          <div className="cb-hero-copy">
            <h1 className="cb-hero-title">
              Curated essentials <br />
              that make gifting <br />
              and everyday <br />
              shopping easier.
            </h1>

            <p className="cb-hero-desc">
              Thoughtful picks, beautiful packaging and fast delivery — all in one
              place.
            </p>

            <div className="cb-hero-buttons">
              <a href="#deals" className="cb-btn-olive">
                Shop All Products
              </a>
              <button
                onClick={() => setIsBuilderOpen(true)}
                className="cb-btn-outline"
              >
                <span>Explore Gift Sets</span>
                <Box size={16} />
              </button>
            </div>

            {/* 3 Trust Chips below Hero */}
            <div className="cb-hero-trust-chips">
              <div className="cb-trust-chip">
                <Truck size={18} className="text-olive" />
                <div>
                  <strong>Fast Shipping</strong>
                  <small>2–5 business days</small>
                </div>
              </div>

              <div className="cb-trust-chip">
                <RefreshCw size={18} className="text-olive" />
                <div>
                  <strong>Easy Returns</strong>
                  <small>30-day return policy</small>
                </div>
              </div>

              <div className="cb-trust-chip">
                <ShieldCheck size={18} className="text-olive" />
                <div>
                  <strong>Secure Checkout</strong>
                  <small>100% secure payments</small>
                </div>
              </div>
            </div>
          </div>

          {/* Right Hero Image + Curated Badge */}
          <div className="cb-hero-visual">
            <div className="cb-hero-img-wrap">
              <img
                src={heroGiftBoxImg}
                alt="Curated gift box with candle, mug, herbal tea and thank you note"
              />
              <div className="cb-curated-badge">
                <Heart size={12} fill="#ffffff" />
                <span>Curated with care</span>
                <Heart size={12} fill="#ffffff" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. VALUE PILLARS BAR */}
      <section className="cb-pillars-bar">
        <div className="cb-wrap cb-pillars-grid">
          <div className="cb-pillar-item">
            <div className="cb-pillar-icon">
              <Leaf size={18} />
            </div>
            <div>
              <strong>Curated with Care</strong>
              <span>Handpicked quality products</span>
            </div>
          </div>

          <div className="cb-pillar-item">
            <div className="cb-pillar-icon">
              <Gift size={18} />
            </div>
            <div>
              <strong>Perfect for Gifting</strong>
              <span>Beautiful packaging options</span>
            </div>
          </div>

          <div className="cb-pillar-item">
            <div className="cb-pillar-icon">
              <Layers size={18} />
            </div>
            <div>
              <strong>Bundles &amp; Savings</strong>
              <span>More value on every order</span>
            </div>
          </div>

          <div className="cb-pillar-item">
            <div className="cb-pillar-icon">
              <Star size={18} />
            </div>
            <div>
              <strong>Loved by Customers</strong>
              <span>4.8 ★ average rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SHOP BY CATEGORY (6 TILES) */}
      <section className="cb-section cb-cat-section" id="categories">
        <div className="cb-wrap">
          <div className="cb-section-head">
            <h2 className="cb-section-title">Shop by Category</h2>
            <a
              href="#deals"
              className="cb-link-arrow"
              onClick={(e) => {
                e.preventDefault();
                setSelectedCategoryFilter("all");
                document.getElementById("deals")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <span>Browse all categories</span>
              <ArrowRight size={15} />
            </a>
          </div>

          <div className="cb-category-grid">
            {categoriesData.map((cat) => (
              <div
                key={cat.id}
                className={`cb-cat-card ${selectedCategoryFilter === cat.id ? "active" : ""}`}
                onClick={() => {
                  setSelectedCategoryFilter(cat.id);
                  showToast(`Showing ${cat.name}`);
                  document.getElementById("deals")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <div className="cb-cat-img-box">
                  <img src={cat.img} alt={cat.name} loading="lazy" />
                </div>
                <h3>{cat.name}</h3>
                <span className="cb-cat-count">{cat.count}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BEST DEALS OF THE WEEK (6 PRODUCT CARDS) */}
      <section className="cb-section cb-deals-section" id="deals">
        <div className="cb-wrap">
          <div className="cb-section-head">
            <div className="cb-title-with-pill">
              <h2 className="cb-section-title">Best Deals of the Week</h2>
              <span className="cb-pill-badge">Limited time offers</span>
            </div>
            <button
              onClick={() => {
                setSelectedCategoryFilter("all");
                setSearchQuery("");
              }}
              className="cb-link-arrow"
            >
              <span>View all deals</span>
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="cb-deals-grid">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                className="cb-prod-card"
                onClick={() => setSelectedProduct(prod)}
              >
                {/* Product Thumbnail + Wishlist Button */}
                <div className="cb-prod-img-box">
                  <img src={prod.img} alt={prod.title} loading="lazy" />
                  <button
                    className={`cb-wishlist-toggle ${wishlist[prod.id] ? "active" : ""}`}
                    onClick={(e) => handleToggleWishlist(prod.id, e)}
                    aria-label="Toggle Wishlist"
                  >
                    <Heart
                      size={15}
                      fill={wishlist[prod.id] ? "var(--cb-rose, #e11d48)" : "none"}
                      color={wishlist[prod.id] ? "var(--cb-rose, #e11d48)" : "var(--cb-olive-text, var(--cb-olive, #4a5538))"}
                    />
                  </button>
                </div>

                {/* Product Info */}
                <div className="cb-prod-body">
                  <h3 className="cb-prod-title">{prod.title}</h3>
                  <span className="cb-prod-sub">{prod.subtitle}</span>

                  <div className="cb-price-row">
                    <strong className="cb-sale-price">
                      ${prod.salePrice.toFixed(2)}
                    </strong>
                    <span className="cb-orig-price">
                      ${prod.origPrice.toFixed(2)}
                    </span>
                  </div>

                  <div className="cb-rating-row">
                    <Star size={12} fill="#f59e0b" color="#f59e0b" />
                    <strong>{prod.rating}</strong>
                    <small>({prod.reviews})</small>
                  </div>

                  <button
                    className="cb-btn-add-cart"
                    onClick={(e) => handleAddToCart(prod.id, e)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PROMOTION BANNERS (3 CARDS) */}
      <section className="cb-section cb-promo-section">
        <div className="cb-wrap cb-promo-grid">
          {/* Promo 1: Build your own Gift Box */}
          <div
            className="cb-promo-card card-pink"
            onClick={() => setIsBuilderOpen(true)}
          >
            <div className="cb-promo-text">
              <h3>Build your own Gift Box</h3>
              <p>Pick your favorites and we'll pack with love.</p>
              <div className="cb-promo-link">
                <span>Shop Now</span>
                <ArrowRight size={14} />
              </div>
            </div>
            <div className="cb-promo-img">
              <img
                src={bannerBuildBoxImg}
                alt="Custom gift box setup"
                loading="lazy"
              />
            </div>
          </div>

          {/* Promo 2: Bundle & Save Up to 20% off */}
          <div
            className="cb-promo-card card-sand"
            onClick={() => {
              showToast("Bundle discounts automatically applied in cart!");
              setIsCartOpen(true);
            }}
          >
            <div className="cb-promo-text">
              <h3>Bundle &amp; Save Up to 20% off</h3>
              <p>Curated bundles for every occasion and budget.</p>
              <div className="cb-promo-link">
                <span>Explore Bundles</span>
                <ArrowRight size={14} />
              </div>
            </div>
            <div className="cb-promo-img">
              <img
                src={bannerBundleSaveImg}
                alt="Stacked kraft gift boxes"
                loading="lazy"
              />
            </div>
          </div>

          {/* Promo 3: Free Shipping on orders $50+ */}
          <div
            className="cb-promo-card card-cream"
            onClick={() => {
              showToast("Free standard delivery on all orders over $50!");
            }}
          >
            <div className="cb-promo-text">
              <h3>Free Shipping on orders $50+</h3>
              <p>Fast delivery to your doorstep, no minimum hassle.</p>
              <div className="cb-promo-link">
                <span>Learn More</span>
                <ArrowRight size={14} />
              </div>
            </div>
            <div className="cb-promo-img">
              <img
                src={bannerFreeShippingImg}
                alt="Cardboard box with eucalyptus leaves"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. TRUSTED BY THOUSANDS OF HAPPY CUSTOMERS */}
      <section className="cb-section cb-reviews-section">
        <div className="cb-wrap">
          <h2 className="cb-section-title cb-reviews-title">
            Trusted by thousands of happy customers
          </h2>

          <div className="cb-trust-container">
            {/* Left 4 Stats */}
            <div className="cb-stats-4col">
              <div className="cb-stat-box">
                <div className="cb-stat-icon-wrap">
                  <Star size={20} className="text-olive" />
                </div>
                <strong>4.8 ★</strong>
                <span>Average Rating</span>
              </div>

              <div className="cb-stat-box">
                <div className="cb-stat-icon-wrap">
                  <Truck size={20} className="text-olive" />
                </div>
                <strong>15K+</strong>
                <span>Orders Delivered</span>
              </div>

              <div className="cb-stat-box">
                <div className="cb-stat-icon-wrap">
                  <CheckCircle2 size={20} className="text-olive" />
                </div>
                <strong>98%</strong>
                <span>Satisfaction Rate</span>
              </div>

              <div className="cb-stat-box">
                <div className="cb-stat-icon-wrap">
                  <RefreshCw size={20} className="text-olive" />
                </div>
                <strong>30 Days</strong>
                <span>Easy Returns</span>
              </div>
            </div>

            {/* Right 3 Testimonial Cards */}
            <div className="cb-reviews-3col">
              <div className="cb-review-card">
                <div className="cb-review-avatar-wrap">
                  <img src={avatarSarahImg} alt="Sarah K." />
                </div>
                <p>
                  “Beautiful products and super fast delivery. My go-to store for gifts!”
                </p>
                <strong>— Sarah K.</strong>
              </div>

              <div className="cb-review-card">
                <div className="cb-review-avatar-wrap">
                  <img src={avatarJasonImg} alt="Jason M." />
                </div>
                <p>
                  “Loved the packaging and quality. Highly recommend CartBloom Market.”
                </p>
                <strong>— Jason M.</strong>
              </div>

              <div className="cb-review-card">
                <div className="cb-review-avatar-wrap">
                  <img src={avatarPriyaImg} alt="Priya S." />
                </div>
                <p>
                  “Great bundles and amazing customer service. Will shop again!”
                </p>
                <strong>— Priya S.</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. SHOPPING MADE SIMPLE (4 STEPS) */}
      <section className="cb-section cb-steps-section">
        <div className="cb-wrap">
          <h2 className="cb-section-title text-center">Shopping made simple</h2>

          <div className="cb-steps-flow">
            <div className="cb-step-item">
              <div className="cb-step-icon">
                <Search size={20} />
              </div>
              <div className="cb-step-text">
                <h4>1. Browse</h4>
                <p>Explore categories and find what you love.</p>
              </div>
            </div>

            <div className="cb-step-dots" />

            <div className="cb-step-item">
              <div className="cb-step-icon">
                <ShoppingCart size={20} />
              </div>
              <div className="cb-step-text">
                <h4>2. Add to Cart</h4>
                <p>Add items to your cart and review your order.</p>
              </div>
            </div>

            <div className="cb-step-dots" />

            <div className="cb-step-item">
              <div className="cb-step-icon">
                <CreditCard size={20} />
              </div>
              <div className="cb-step-text">
                <h4>3. Checkout</h4>
                <p>Secure payment and easy checkout.</p>
              </div>
            </div>

            <div className="cb-step-dots" />

            <div className="cb-step-item">
              <div className="cb-step-icon">
                <Truck size={20} />
              </div>
              <div className="cb-step-text">
                <h4>4. We Deliver</h4>
                <p>Fast &amp; reliable delivery right to your door.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. STAY IN THE LOOP (NEWSLETTER BANNER) */}
      <section className="cb-newsletter-section">
        <div className="cb-wrap cb-newsletter-box">
          <div className="cb-news-left">
            <img
              src={newsletterGiftImg}
              alt="Artisanal gift box"
              className="cb-news-img"
            />
            <div className="cb-news-copy">
              <h3>Stay in the loop</h3>
              <p>Get exclusive deals, new arrivals, and gifting inspiration.</p>
            </div>
          </div>

          <form
            className="cb-news-form"
            onSubmit={(e) => {
              e.preventDefault();
              setNewsletterSubscribed(true);
              showToast("Thank you for subscribing! Check your email for $10 off.");
            }}
          >
            <input
              type="email"
              required
              placeholder="Enter your email address"
            />
            <button type="submit" className="cb-btn-subscribe">
              {newsletterSubscribed ? "Subscribed!" : "Subscribe"}
            </button>
          </form>
        </div>
      </section>

      {/* 11. FOOTER */}
      <footer className="cb-footer">
        <div className="cb-wrap cb-footer-grid">
          {/* Col 1: Brand Info */}
          <div className="cb-footer-brand-col">
            <div className="cb-brand">
              <CartBloomLogo size={32} />
              <div className="cb-brand-text">
                <span className="cb-brand-title">CartBloom</span>
                <span className="cb-brand-sub">MARKET</span>
              </div>
            </div>

            <p className="cb-footer-desc">
              Curated essentials that make gifting and everyday shopping easier.
              Thoughtful picks, beautiful packaging, fast delivery.
            </p>

            <div className="cb-social-links">
              <a href="#instagram" aria-label="Instagram" onClick={(e) => e.preventDefault()}>
                📷
              </a>
              <a href="#facebook" aria-label="Facebook" onClick={(e) => e.preventDefault()}>
                f
              </a>
              <a href="#pinterest" aria-label="Pinterest" onClick={(e) => e.preventDefault()}>
                📌
              </a>
              <a href="#tiktok" aria-label="TikTok" onClick={(e) => e.preventDefault()}>
                ♪
              </a>
            </div>
          </div>

          {/* Col 2: Shop */}
          <div className="cb-footer-col">
            <h4>Shop</h4>
            <a href="#deals" onClick={() => setSelectedCategoryFilter("all")}>
              Shop All
            </a>
            <a href="#gifts" onClick={() => setSelectedCategoryFilter("gifts")}>
              Gifts
            </a>
            <a href="#home" onClick={() => setSelectedCategoryFilter("home")}>
              Home &amp; Living
            </a>
            <a href="#beauty" onClick={() => setSelectedCategoryFilter("beauty")}>
              Beauty &amp; Wellness
            </a>
            <a href="#food" onClick={() => setSelectedCategoryFilter("food")}>
              Food &amp; Beverages
            </a>
            <a href="#office" onClick={() => setSelectedCategoryFilter("office")}>
              Office &amp; Stationery
            </a>
            <a href="#sale" onClick={() => setSelectedCategoryFilter("all")}>
              Sale
            </a>
          </div>

          {/* Col 3: Customer Care */}
          <div className="cb-footer-col">
            <h4>Customer Care</h4>
            <a
              href="#tracking"
              onClick={(e) => {
                e.preventDefault();
                showToast("Order tracking lookup");
              }}
            >
              Track Order
            </a>
            <a
              href="#returns"
              onClick={(e) => {
                e.preventDefault();
                showToast("30-day hassle-free returns");
              }}
            >
              Returns &amp; Refunds
            </a>
            <a
              href="#shipping"
              onClick={(e) => {
                e.preventDefault();
                showToast("Free shipping on orders over $50");
              }}
            >
              Shipping Information
            </a>
            <a
              href="#faqs"
              onClick={(e) => {
                e.preventDefault();
                setIsFaqOpen(true);
              }}
            >
              FAQs
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                showToast("Contact support: support@cartbloom.market");
              }}
            >
              Contact Us
            </a>
            <a
              href="#size-guide"
              onClick={(e) => {
                e.preventDefault();
                showToast("Gift Box Size Guide");
              }}
            >
              Size Guide
            </a>
          </div>

          {/* Col 4: About */}
          <div className="cb-footer-col">
            <h4>About</h4>
            <a
              href="#story"
              onClick={(e) => {
                e.preventDefault();
                showToast("Our Story & Mission");
              }}
            >
              Our Story
            </a>
            <a
              href="#careers"
              onClick={(e) => {
                e.preventDefault();
                showToast("We are hiring!");
              }}
            >
              Careers
            </a>
            <a
              href="#sustainability"
              onClick={(e) => {
                e.preventDefault();
                showToast("100% recyclable, plastic-free packaging");
              }}
            >
              Sustainability
            </a>
            <a
              href="#press"
              onClick={(e) => {
                e.preventDefault();
                showToast("Press inquiries: press@cartbloom.market");
              }}
            >
              Press
            </a>
            <a
              href="#blog"
              onClick={(e) => {
                e.preventDefault();
                showToast("CartBloom Journal & Gifting Guides");
              }}
            >
              Blog
            </a>
          </div>

          {/* Col 5: Secure Payments */}
          <div className="cb-footer-col cb-footer-payments">
            <h4>Secure Payments</h4>
            <div className="cb-payment-badges">
              <span className="cb-pay-badge visa">VISA</span>
              <span className="cb-pay-badge mc">
                <span className="mc-circle-red" />
                <span className="mc-circle-yellow" />
              </span>
              <span className="cb-pay-badge paypal">PayPal</span>
              <span className="cb-pay-badge applepay"> Pay</span>
            </div>
            <p className="cb-pay-text">
              We accept all major credit cards and secure payment methods.
            </p>
          </div>
        </div>

        {/* Subfooter */}
        <div className="cb-subfooter">
          <div className="cb-wrap cb-subfooter-inner">
            <p>© 2024 CartBloom Market. All rights reserved.</p>

            <div className="cb-policy-links">
              <a href="#privacy" onClick={(e) => e.preventDefault()}>
                Privacy Policy
              </a>
              <span>|</span>
              <a href="#terms" onClick={(e) => e.preventDefault()}>
                Terms of Service
              </a>
              <span>|</span>
              <a href="#accessibility" onClick={(e) => e.preventDefault()}>
                Accessibility
              </a>
            </div>

            <div className="cb-subfooter-selectors">
              <span className="cb-lang-select">🇺🇸 English ▾</span>
              <span className="cb-currency-select">USD $ ▾</span>
            </div>
          </div>
        </div>
      </footer>

      {/* 12. SLIDE-OVER CART DRAWER */}
      <div
        className={`cb-drawer-overlay ${isCartOpen ? "open" : ""}`}
        onClick={() => setIsCartOpen(false)}
      />
      <div className={`cb-cart-drawer ${isCartOpen ? "open" : ""}`}>
        <div className="cb-cart-head">
          <div className="cb-cart-head-title">
            <ShoppingBag size={20} className="text-olive" />
            <h3>Your Shopping Cart ({totalCartCount})</h3>
          </div>
          <button
            className="cb-close-btn"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        {/* Free Shipping Meter */}
        <div className="cb-shipping-meter">
          {amountToFreeShipping > 0 ? (
            <p>
              Add <strong>${amountToFreeShipping.toFixed(2)}</strong> more for{" "}
              <strong className="text-olive">FREE Standard Shipping!</strong>
            </p>
          ) : (
            <p className="text-olive-bold">
              🎉 Congratulations! You qualify for <strong>FREE Shipping!</strong>
            </p>
          )}
          <div className="cb-meter-track">
            <div
              className="cb-meter-fill"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Cart Item List */}
        <div className="cb-cart-items-list">
          {Object.keys(cart).length === 0 ? (
            <div className="cb-cart-empty">
              <ShoppingBag size={48} className="cb-empty-icon" />
              <h4>Your cart is empty</h4>
              <p>Explore our curated artisanal essentials and handcrafted gift boxes.</p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="cb-btn-olive"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            Object.entries(cart).map(([id, qty]) => {
              const prod = dealsProducts.find((p) => p.id === id);
              if (!prod) return null;
              return (
                <div key={id} className="cb-cart-item-row">
                  <img src={prod.img} alt={prod.title} className="cb-cart-thumb" />
                  <div className="cb-cart-item-info">
                    <h4>{prod.title}</h4>
                    <span className="cb-cart-sub">{prod.subtitle}</span>
                    <strong className="cb-cart-price">
                      ${(prod.salePrice * qty).toFixed(2)}
                    </strong>
                    <div className="cb-cart-qty-ctrls">
                      <button
                        onClick={() => handleUpdateQty(id, -1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>
                      <span>{qty}</span>
                      <button
                        onClick={() => handleUpdateQty(id, 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                  <button
                    className="cb-cart-remove-btn"
                    onClick={() => handleRemoveFromCart(id)}
                    aria-label="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Cart Drawer Footer */}
        {Object.keys(cart).length > 0 && (
          <div className="cb-cart-foot">
            <div className="cb-cart-subtotal-row">
              <span>Subtotal</span>
              <strong>${cartSubtotal.toFixed(2)}</strong>
            </div>
            <p className="cb-cart-note">
              Taxes and shipping calculated at checkout.
            </p>
            <button
              className="cb-btn-olive cb-checkout-btn"
              onClick={() => {
                showToast("Order placed successfully! Thank you for supporting artisans.");
                setCart({});
                setIsCartOpen(false);
              }}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>

      {/* 13. SLIDE-OVER WISHLIST DRAWER */}
      <div
        className={`cb-drawer-overlay ${isWishlistOpen ? "open" : ""}`}
        onClick={() => setIsWishlistOpen(false)}
      />
      <div className={`cb-cart-drawer ${isWishlistOpen ? "open" : ""}`}>
        <div className="cb-cart-head">
          <div className="cb-cart-head-title">
            <Heart size={20} className="text-rose" />
            <h3>Your Saved Items ({totalWishlistCount})</h3>
          </div>
          <button
            className="cb-close-btn"
            onClick={() => setIsWishlistOpen(false)}
            aria-label="Close wishlist"
          >
            <X size={20} />
          </button>
        </div>

        <div className="cb-cart-items-list">
          {totalWishlistCount === 0 ? (
            <div className="cb-cart-empty">
              <Heart size={48} className="cb-empty-icon" />
              <h4>Your wishlist is empty</h4>
              <p>Save your favorite candles, ceramics, and gourmet gifts here.</p>
              <button
                onClick={() => setIsWishlistOpen(false)}
                className="cb-btn-olive"
              >
                Explore Items
              </button>
            </div>
          ) : (
            dealsProducts
              .filter((p) => wishlist[p.id])
              .map((prod) => (
                <div key={prod.id} className="cb-cart-item-row">
                  <img src={prod.img} alt={prod.title} className="cb-cart-thumb" />
                  <div className="cb-cart-item-info">
                    <h4>{prod.title}</h4>
                    <span className="cb-cart-sub">{prod.subtitle}</span>
                    <strong className="cb-cart-price">
                      ${prod.salePrice.toFixed(2)}
                    </strong>
                    <button
                      className="cb-btn-move-cart"
                      onClick={() => {
                        handleAddToCart(prod.id);
                        handleToggleWishlist(prod.id);
                      }}
                    >
                      Move to Cart
                    </button>
                  </div>
                  <button
                    className="cb-cart-remove-btn"
                    onClick={() => handleToggleWishlist(prod.id)}
                    aria-label="Remove from wishlist"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))
          )}
        </div>
      </div>

      {/* 14. QUICK VIEW PRODUCT MODAL */}
      {selectedProduct && (
        <div className="cb-modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div
            className="cb-modal-card cb-quickview-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="cb-modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <div className="cb-quickview-grid">
              <div className="cb-quickview-img">
                <img src={selectedProduct.img} alt={selectedProduct.title} />
              </div>

              <div className="cb-quickview-body">
                <span className="cb-qv-cat">{selectedProduct.category}</span>
                <h2>{selectedProduct.title}</h2>
                <span className="cb-qv-sub">{selectedProduct.subtitle}</span>

                <div className="cb-qv-rating">
                  <div className="stars">★★★★★</div>
                  <strong>{selectedProduct.rating}</strong>
                  <small>({selectedProduct.reviews} customer reviews)</small>
                </div>

                <div className="cb-qv-price-row">
                  <strong className="sale-price">
                    ${selectedProduct.salePrice.toFixed(2)}
                  </strong>
                  <span className="orig-price">
                    ${selectedProduct.origPrice.toFixed(2)}
                  </span>
                  <span className="cb-save-badge">
                    Save $
                    {(selectedProduct.origPrice - selectedProduct.salePrice).toFixed(
                      2
                    )}
                  </span>
                </div>

                <p className="cb-qv-desc">{selectedProduct.description}</p>

                <div className="cb-qv-actions">
                  <button
                    className="cb-btn-olive cb-qv-add-btn"
                    onClick={() => {
                      handleAddToCart(selectedProduct.id);
                      setSelectedProduct(null);
                      setIsCartOpen(true);
                    }}
                  >
                    <ShoppingBag size={18} />
                    <span>Add to Cart — ${selectedProduct.salePrice.toFixed(2)}</span>
                  </button>

                  <button
                    className={`cb-qv-wish-btn ${wishlist[selectedProduct.id] ? "active" : ""}`}
                    onClick={() => handleToggleWishlist(selectedProduct.id)}
                    aria-label="Save to wishlist"
                  >
                    <Heart
                      size={20}
                      fill={wishlist[selectedProduct.id] ? "var(--cb-rose, #e11d48)" : "none"}
                      color={wishlist[selectedProduct.id] ? "var(--cb-rose, #e11d48)" : "var(--cb-olive-text, var(--cb-olive, #4a5538))"}
                    />
                  </button>
                </div>

                <div className="cb-qv-perks">
                  <div>
                    <Truck size={15} className="text-olive" />
                    <span>Ships within 24 hours in gift-ready box</span>
                  </div>
                  <div>
                    <ShieldCheck size={15} className="text-olive" />
                    <span>100% Love-It Guarantee or hassle-free refund</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 15. INTERACTIVE "BUILD YOUR OWN GIFT BOX" MODAL */}
      {isBuilderOpen && (
        <div className="cb-modal-overlay" onClick={() => setIsBuilderOpen(false)}>
          <div
            className="cb-modal-card cb-builder-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="cb-modal-close"
              onClick={() => setIsBuilderOpen(false)}
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <div className="cb-builder-modal-head">
              <span className="cb-eyebrow text-olive">CUSTOM GIFTING STUDIO</span>
              <h2>Build Your Own Gift Box</h2>
              <p>
                Pick your box style, handpick 3 to 6 curated artisan items, and
                personalize your handwritten card.
              </p>
            </div>

            <div className="cb-builder-grid">
              {/* Left Controls */}
              <div className="cb-builder-controls">
                {/* Step 1 */}
                <div className="cb-builder-step">
                  <div className="cb-step-label">
                    <span className="cb-step-num">1</span>
                    <h4>Select Box Style</h4>
                  </div>
                  <div className="cb-box-style-options">
                    {boxOptions.map((opt) => (
                      <button
                        key={opt.id}
                        className={`cb-style-btn ${selectedBoxStyle.id === opt.id ? "active" : ""}`}
                        onClick={() => setSelectedBoxStyle(opt)}
                      >
                        <span
                          className="cb-color-dot"
                          style={{ backgroundColor: opt.color }}
                        />
                        <div className="cb-style-name">
                          <strong>{opt.name}</strong>
                          <small>+${opt.price.toFixed(2)}</small>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 2 */}
                <div className="cb-builder-step">
                  <div className="cb-step-label">
                    <span className="cb-step-num">2</span>
                    <h4>Select Items ({selectedBoxItems.length}/6 Selected)</h4>
                  </div>
                  <div className="cb-items-selection-grid">
                    {customizableItems.map((itm) => {
                      const isSelected = selectedBoxItems.includes(itm.id);
                      return (
                        <div
                          key={itm.id}
                          className={`cb-item-pick-card ${isSelected ? "selected" : ""}`}
                          onClick={() => toggleCustomBoxItem(itm.id)}
                        >
                          <div className="cb-pick-img-box">
                            <img src={itm.img} alt={itm.name} />
                            <span className="cb-pick-check">
                              {isSelected ? <Check size={12} /> : <Plus size={12} />}
                            </span>
                          </div>
                          <div className="cb-pick-info">
                            <strong>{itm.name}</strong>
                            <span>+${itm.price.toFixed(2)}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3 */}
                <div className="cb-builder-step">
                  <div className="cb-step-label">
                    <span className="cb-step-num">3</span>
                    <h4>Personalize Your Handwritten Card</h4>
                  </div>
                  <div className="cb-card-options-row">
                    <select
                      value={cardOccasion}
                      onChange={(e) => setCardOccasion(e.target.value)}
                      className="cb-select-input"
                    >
                      <option value="Happy Birthday">🎂 Happy Birthday</option>
                      <option value="Thank You So Much">💐 Thank You So Much</option>
                      <option value="Thinking of You">🕊️ Thinking of You / Warm Hugs</option>
                      <option value="Congratulations!">🎉 Congratulations!</option>
                      <option value="Sending Love">❤️ Sending Love &amp; Comfort</option>
                    </select>

                    <input
                      type="text"
                      className="cb-text-input"
                      placeholder="Type your personal message for our calligrapher..."
                      value={cardMessage}
                      onChange={(e) => setCardMessage(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Right Summary */}
              <div className="cb-builder-summary-card">
                <div className="cb-summary-header">
                  <h3>Your Custom Gift Box</h3>
                  <span className="cb-summary-badge">Hand-Packed with Love</span>
                </div>

                <div className="cb-box-mockup-visual">
                  <div
                    className="cb-box-lid-bar"
                    style={{ backgroundColor: selectedBoxStyle.color }}
                  >
                    <span>{selectedBoxStyle.name} Edition</span>
                  </div>
                  <div className="cb-box-items-preview">
                    {selectedBoxItems.map((id) => {
                      const item = customizableItems.find((i) => i.id === id);
                      if (!item) return null;
                      return (
                        <div key={id} className="cb-mini-item-chip">
                          <img src={item.img} alt={item.name} />
                          <span>{item.name}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="cb-card-note-preview">
                    <small>Card: {cardOccasion}</small>
                    <p>“{cardMessage || "Your custom note here..."}”</p>
                  </div>
                </div>

                <div className="cb-summary-pricing">
                  <div className="cb-price-breakdown">
                    <div className="breakdown-row">
                      <span>Box Packaging ({selectedBoxStyle.name})</span>
                      <span>${selectedBoxStyle.price.toFixed(2)}</span>
                    </div>
                    <div className="breakdown-row">
                      <span>Artisan Items ({selectedBoxItems.length})</span>
                      <span>
                        ${(customBoxTotal - selectedBoxStyle.price).toFixed(2)}
                      </span>
                    </div>
                    <div className="breakdown-row">
                      <span>Handwritten Greeting Card &amp; Ribbon</span>
                      <span className="text-olive">FREE</span>
                    </div>
                  </div>

                  <div className="cb-summary-total-row">
                    <div>
                      <small>Total Price</small>
                      <strong>${customBoxTotal.toFixed(2)}</strong>
                    </div>
                    <button
                      onClick={handleAddCustomBoxToCart}
                      className="cb-btn-olive"
                    >
                      Add Gift Box to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 16. FAQ & SUPPORT MODAL */}
      {isFaqOpen && (
        <div className="cb-modal-overlay" onClick={() => setIsFaqOpen(false)}>
          <div
            className="cb-modal-card cb-faq-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="cb-modal-close"
              onClick={() => setIsFaqOpen(false)}
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <div className="cb-modal-header text-center">
              <span className="cb-eyebrow text-olive">HELP &amp; SUPPORT</span>
              <h2>Frequently Asked Questions</h2>
              <p>Everything you need to know about our products, shipping, and gifting.</p>
            </div>

            <div className="cb-faq-grid">
              {cartBloomFaqs.map((faq, idx) => (
                <div
                  key={faq.q}
                  className={`cb-faq-card ${openFaq === idx ? "open" : ""}`}
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                >
                  <div className="cb-faq-q">
                    <span>{faq.q}</span>
                    <span className="cb-faq-plus">{openFaq === idx ? "−" : "+"}</span>
                  </div>
                  {openFaq === idx && (
                    <div className="cb-faq-a">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

const pageStyles = `
/* ==========================================================================
   CARTBLOOM MARKET - CURATED ESSENTIALS & ARTISANAL GIFTING
   Pixel-perfect design system matching master mockup cartbloom.png
   ========================================================================== */

.cb-site,
.cb-site *,
.cb-site *::before,
.cb-site *::after {
  box-sizing: border-box;
}

.cb-site {
  --cb-olive: #4a5538;
  --cb-olive-dark: #374028;
  --cb-olive-light: #7a8860;
  --cb-olive-text: var(--cb-olive);
  --cb-olive-soft: rgba(74, 85, 56, 0.08);
  --cb-btn-contrast: #ffffff;
  --cb-cream-bg: #faf8f5;
  --cb-card-bg: #ffffff;
  --cb-sand: #f5f2eb;
  --cb-sand-light: #f7f5ef;
  --cb-terracotta: #c2410c;
  --cb-rose: #be123c;
  --cb-text-main: #1f241a;
  --cb-text-muted: #5e6853;
  --cb-text-light: #737e69;
  --cb-border: #e8e4dc;
  --cb-border-soft: #f0ece4;
  --cb-radius-pill: 9999px;
  --cb-radius-lg: 16px;
  --cb-radius-md: 10px;
  --cb-radius-sm: 6px;
  --cb-font: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --cb-serif: "Playfair Display", Georgia, "Times New Roman", serif;
  background-color: var(--cb-cream-bg);
  color: var(--cb-text-main);
  color-scheme: light;
  font-family: var(--cb-font);
  min-height: 100vh;
  width: 100%;
  overflow-x: clip;
  position: relative;
  outline: none;
  font-size: 15px;
  line-height: 1.6;
}

.cb-wrap {
  width: min(1200px, calc(100% - 48px));
  max-width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}

.cb-site .text-olive { color: var(--cb-olive-text, var(--cb-olive)) !important; }
.cb-site .text-olive-bold { color: var(--cb-olive-text, var(--cb-olive)) !important; font-weight: 800 !important; }
.cb-site .text-rose { color: var(--cb-rose) !important; }
.cb-site .text-terracotta { color: var(--cb-terracotta) !important; }

/* ==========================================================================
   TOAST NOTIFICATION
   ========================================================================== */
.cb-toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  background: var(--cb-card-bg);
  color: var(--cb-text-main);
  border: 1px solid var(--cb-border);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
  padding: 12px 20px;
  border-radius: var(--cb-radius-pill);
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13.5px;
  font-weight: 700;
  z-index: 2100;
  animation: cbSlideUp 0.3s ease;
}

@keyframes cbSlideUp {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* ==========================================================================
   1. TOP ANNOUNCEMENT BAR
   ========================================================================== */
.cb-topbar {
  background: var(--cb-olive);
  color: #ffffff;
  font-size: 12px;
  font-weight: 500;
  padding: 8px 0;
  letter-spacing: 0.2px;
}

.cb-topbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.cb-topbar-item,
.cb-topbar-center,
.cb-topbar-right {
  display: flex;
  align-items: center;
  gap: 6px;
}

.cb-topbar-right a {
  color: #ffffff;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  transition: opacity 0.2s ease;
}

.cb-topbar-right a:hover {
  opacity: 0.85;
}

.cb-topbar-sep {
  opacity: 0.4;
  margin: 0 4px;
}

/* ==========================================================================
   2. MAIN HEADER NAVBAR
   ========================================================================== */
.cb-header {
  background: var(--cb-card-bg);
  border-bottom: 1px solid var(--cb-border);
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
}

.cb-header-main {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  padding: 14px 0 10px;
}

.cb-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  flex-shrink: 0;
}

.cb-brand-text {
  display: flex;
  flex-direction: column;
}

.cb-brand-title {
  font-size: 22px;
  font-weight: 900;
  color: var(--cb-text-main);
  font-family: var(--cb-serif);
  line-height: 1;
}

.cb-brand-sub {
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 2px;
  color: var(--cb-olive);
  margin-top: 2px;
}

.cb-search-bar {
  flex: 1;
  max-width: 520px;
  display: flex;
  align-items: center;
  background: var(--cb-sand);
  border: 1px solid var(--cb-border);
  border-radius: var(--cb-radius-pill);
  padding: 4px 6px 4px 16px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.cb-search-bar:focus-within {
  border-color: var(--cb-olive);
  box-shadow: 0 0 0 3px var(--cb-olive-soft);
  background: var(--cb-card-bg);
}

.cb-search-bar input {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  font-size: 13.5px;
  color: var(--cb-text-main);
  padding: 6px 0;
}

.cb-search-bar input::placeholder {
  color: var(--cb-text-light);
}

.cb-search-btn {
  background: transparent;
  border: none;
  color: var(--cb-text-muted);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.cb-search-btn:hover {
  background: var(--cb-olive);
  color: #ffffff;
}

.cb-nav-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.cb-action-btn {
  background: none;
  border: none;
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--cb-text-main);
  cursor: pointer;
  font-size: 13.5px;
  font-weight: 600;
  padding: 6px 8px;
  border-radius: var(--cb-radius-sm);
  transition: color 0.2s ease;
}

.cb-action-btn:hover {
  color: var(--cb-olive);
}

.cb-badge-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.cb-badge {
  position: absolute;
  top: -8px;
  right: -10px;
  background: var(--cb-olive);
  color: #ffffff;
  font-size: 10px;
  font-weight: 800;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  display: grid;
  place-items: center;
}

.cb-mobile-toggle {
  display: none;
  background: none;
  border: none;
  flex-direction: column;
  gap: 4px;
  padding: 6px;
  cursor: pointer;
}

.cb-hamburger-line {
  width: 20px;
  height: 2px;
  background: var(--cb-text-main);
  border-radius: 2px;
}

/* Category Subnav */
.cb-subnav {
  border-top: 1px solid var(--cb-border-soft);
  background: var(--cb-card-bg);
}

.cb-subnav-inner {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 28px;
  padding: 8px 0;
  overflow-x: auto;
  scrollbar-width: none;
}

.cb-subnav-inner::-webkit-scrollbar {
  display: none;
}

.cb-subnav-btn {
  background: none;
  border: none;
  color: var(--cb-text-main);
  font-size: 13px;
  font-weight: 500;
  padding: 6px 4px;
  cursor: pointer;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: all 0.2s ease;
}

.cb-subnav-btn:hover,
.cb-subnav-btn.active {
  color: var(--cb-olive);
  font-weight: 700;
}

/* Mobile Navigation Drawer */
.cb-drawer-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(4px);
  z-index: 1200;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
}

.cb-drawer-overlay.open {
  opacity: 1;
  visibility: visible;
}

.cb-mobile-drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: min(320px, 86vw);
  height: 100vh;
  background: var(--cb-card-bg);
  z-index: 1300;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.3s ease;
  padding: 24px;
  overflow-y: auto;
}

.cb-mobile-drawer.open {
  transform: translateX(0);
}

.cb-drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.cb-close-btn {
  background: none;
  border: none;
  color: var(--cb-text-muted);
  cursor: pointer;
  padding: 6px;
}

.cb-drawer-search {
  margin-bottom: 18px;
}

.cb-drawer-search input {
  width: 100%;
  background: var(--cb-sand);
  border: 1px solid var(--cb-border);
  padding: 10px 14px;
  border-radius: var(--cb-radius-pill);
  font-size: 13.5px;
  outline: none;
}

.cb-drawer-links {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.cb-drawer-link {
  background: none;
  border: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  color: var(--cb-text-main);
  text-align: left;
  font-size: 14.5px;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s ease;
}

.cb-drawer-link:hover {
  background: var(--cb-sand);
  color: var(--cb-olive);
}

/* ==========================================================================
   3. HERO STUDIO SECTION
   ========================================================================== */
.cb-hero-section {
  padding: 56px 0 68px;
  background: var(--cb-card-bg);
  border-bottom: 1px solid var(--cb-border);
}

.cb-hero-container {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 48px;
  align-items: center;
}

.cb-hero-title {
  font-size: clamp(34px, 4.4vw, 48px);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.5px;
  color: var(--cb-text-main);
  font-family: var(--cb-serif);
  margin: 0 0 18px;
}

.cb-hero-desc {
  font-size: 16px;
  color: var(--cb-text-muted);
  line-height: 1.6;
  margin: 0 0 28px;
  max-width: 440px;
}

.cb-hero-buttons {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 40px;
}

.cb-btn-olive {
  background: var(--cb-olive);
  color: #ffffff;
  border: none;
  padding: 12px 24px;
  border-radius: var(--cb-radius-sm);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  text-decoration: none;
  transition: all 0.2s ease;
}

.cb-btn-olive:hover {
  background: var(--cb-olive-dark);
  transform: translateY(-1px);
  box-shadow: 0 4px 14px rgba(74, 85, 56, 0.25);
}

.cb-btn-outline {
  background: var(--cb-card-bg);
  color: var(--cb-text-main);
  border: 1px solid var(--cb-border);
  padding: 12px 24px;
  border-radius: var(--cb-radius-sm);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  text-decoration: none;
  transition: all 0.2s ease;
}

.cb-btn-outline:hover {
  background: var(--cb-sand);
  border-color: var(--cb-olive);
}

.cb-hero-trust-chips {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  border-top: 1px solid var(--cb-border-soft);
  padding-top: 24px;
}

.cb-trust-chip {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.cb-trust-chip strong {
  display: block;
  font-size: 13px;
  font-weight: 800;
  color: var(--cb-text-main);
  line-height: 1.2;
}

.cb-trust-chip small {
  display: block;
  font-size: 11px;
  color: var(--cb-text-muted);
  margin-top: 2px;
}

/* Hero Visual Box */
.cb-hero-visual {
  position: relative;
}

.cb-hero-img-wrap {
  position: relative;
  border-radius: var(--cb-radius-lg);
  overflow: hidden;
  box-shadow: 0 16px 40px rgba(74, 85, 56, 0.12);
  background: var(--cb-card-bg);
}

.cb-hero-img-wrap img {
  width: 100%;
  height: 420px;
  object-fit: cover;
  display: block;
}

.cb-curated-badge {
  position: absolute;
  top: 22px;
  left: 22px;
  background: var(--cb-olive);
  color: #ffffff;
  padding: 10px 16px;
  border-radius: var(--cb-radius-pill);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  font-size: 11px;
  font-weight: 800;
  gap: 3px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.15);
}

/* ==========================================================================
   4. VALUE PILLARS BAR
   ========================================================================== */
.cb-pillars-bar {
  background: var(--cb-card-bg);
  border-bottom: 1px solid var(--cb-border);
  padding: 20px 0;
}

.cb-pillars-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.cb-pillar-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cb-pillar-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--cb-sand);
  color: var(--cb-olive);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.cb-pillar-item strong {
  display: block;
  font-size: 13.5px;
  font-weight: 800;
  color: var(--cb-text-main);
  line-height: 1.2;
}

.cb-pillar-item span {
  display: block;
  font-size: 11.5px;
  color: var(--cb-text-muted);
  margin-top: 2px;
}

/* ==========================================================================
   5. SHOP BY CATEGORY (6 TILES)
   ========================================================================== */
.cb-section {
  padding: 68px 0;
}

.cb-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
}

.cb-section-title {
  font-size: clamp(24px, 3vw, 30px);
  font-weight: 900;
  color: var(--cb-text-main);
  font-family: var(--cb-serif);
  margin: 0;
}

.cb-link-arrow {
  background: none;
  border: none;
  color: var(--cb-olive);
  font-size: 13.5px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  text-decoration: none;
  transition: gap 0.2s ease;
  padding: 0;
}

.cb-link-arrow:hover {
  gap: 9px;
}

.cb-category-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 16px;
}

.cb-cat-card {
  background: var(--cb-card-bg);
  border: 1px solid var(--cb-border);
  border-radius: var(--cb-radius-lg);
  padding: 14px 10px;
  text-align: center;
  cursor: pointer;
  transition: all 0.25s ease;
}

.cb-cat-card:hover,
.cb-cat-card.active {
  transform: translateY(-4px);
  border-color: var(--cb-olive);
  box-shadow: 0 10px 24px rgba(74, 85, 56, 0.08);
}

.cb-cat-img-box {
  width: 100%;
  aspect-ratio: 1;
  background: #f7f5ef;
  border-radius: var(--cb-radius-md);
  overflow: hidden;
  margin-bottom: 10px;
}

.cb-cat-img-box img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.cb-cat-card:hover .cb-cat-img-box img {
  transform: scale(1.08);
}

.cb-cat-card h3 {
  font-size: 13.5px;
  font-weight: 800;
  color: var(--cb-text-main);
  margin: 0 0 2px;
}

.cb-cat-count {
  font-size: 11px;
  color: var(--cb-text-muted);
}

/* ==========================================================================
   6. BEST DEALS OF THE WEEK (6 PRODUCTS)
   ========================================================================== */
.cb-deals-section {
  background: var(--cb-cream-bg);
}

.cb-title-with-pill {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cb-pill-badge {
  background: var(--cb-card-bg);
  color: var(--cb-olive);
  font-size: 11px;
  font-weight: 800;
  padding: 4px 10px;
  border-radius: var(--cb-radius-pill);
  border: 1px solid var(--cb-border);
}

.cb-deals-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 16px;
}

.cb-prod-card {
  background: var(--cb-card-bg);
  border: 1px solid var(--cb-border);
  border-radius: var(--cb-radius-md);
  padding: 10px;
  display: flex;
  flex-direction: column;
  transition: all 0.25s ease;
  position: relative;
  cursor: pointer;
}

.cb-prod-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(74, 85, 56, 0.1);
  border-color: var(--cb-olive-light);
}

.cb-prod-img-box {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  background: #f7f6f3;
  border-radius: var(--cb-radius-sm);
  overflow: hidden;
  margin-bottom: 10px;
}

.cb-prod-img-box img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.cb-prod-card:hover .cb-prod-img-box img {
  transform: scale(1.06);
}

.cb-wishlist-toggle {
  position: absolute;
  top: 6px;
  right: 6px;
  background: var(--cb-card-bg);
  border: 1px solid var(--cb-border);
  width: 26px;
  height: 26px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s ease;
}

.cb-wishlist-toggle:hover {
  transform: scale(1.15);
}

.cb-prod-body {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.cb-prod-title {
  font-size: 13px;
  font-weight: 800;
  color: var(--cb-text-main);
  margin: 0 0 2px;
  line-height: 1.25;
}

.cb-prod-sub {
  font-size: 10.5px;
  color: var(--cb-text-muted);
  margin-bottom: 8px;
  display: block;
}

.cb-price-row {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin-bottom: 4px;
}

.cb-sale-price {
  font-size: 14.5px;
  font-weight: 900;
  color: var(--cb-rose);
}

.cb-orig-price {
  font-size: 11.5px;
  color: var(--cb-text-light);
  text-decoration: line-through;
}

.cb-rating-row {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: var(--cb-text-muted);
  margin-bottom: 12px;
}

.cb-rating-row strong {
  color: var(--cb-text-main);
}

.cb-btn-add-cart {
  background: var(--cb-card-bg);
  border: 1px solid var(--cb-border);
  color: var(--cb-text-main);
  font-size: 12px;
  font-weight: 700;
  padding: 7px;
  border-radius: var(--cb-radius-sm);
  cursor: pointer;
  transition: all 0.2s ease;
  margin-top: auto;
  width: 100%;
}

.cb-btn-add-cart:hover {
  background: var(--cb-olive);
  color: #ffffff;
  border-color: var(--cb-olive);
}

/* ==========================================================================
   7. PROMOTION BANNERS (3 CARDS)
   ========================================================================== */
.cb-promo-section {
  padding: 48px 0 68px;
}

.cb-promo-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.cb-promo-card {
  border: 1px solid var(--cb-border);
  border-radius: var(--cb-radius-lg);
  padding: 22px 20px;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 14px;
  align-items: center;
  transition: all 0.25s ease;
  cursor: pointer;
}

.cb-promo-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.06);
}

.cb-promo-card.card-pink {
  background: #faece7;
  border-color: #f4ded6;
}

.cb-promo-card.card-sand {
  background: #f5ede2;
  border-color: #ebdfce;
}

.cb-promo-card.card-cream {
  background: #f6f2e8;
  border-color: #ede5d5;
}

.cb-promo-text h3 {
  font-size: 16.5px;
  font-weight: 900;
  color: var(--cb-text-main);
  font-family: var(--cb-serif);
  margin: 0 0 6px;
  line-height: 1.25;
}

.cb-promo-text p {
  font-size: 12px;
  color: var(--cb-text-muted);
  line-height: 1.45;
  margin: 0 0 14px;
}

.cb-promo-link {
  color: var(--cb-olive);
  font-size: 12.5px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  transition: gap 0.2s ease;
}

.cb-promo-card:hover .cb-promo-link {
  gap: 8px;
}

.cb-promo-img {
  width: 100%;
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.cb-promo-img img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.cb-promo-card:hover .cb-promo-img img {
  transform: scale(1.05);
}

/* ==========================================================================
   8. REVIEWS & TRUST
   ========================================================================== */
.cb-reviews-section {
  background: var(--cb-card-bg);
  border-top: 1px solid var(--cb-border);
  border-bottom: 1px solid var(--cb-border);
}

.cb-reviews-title {
  text-align: left;
  margin-bottom: 32px;
}

.cb-trust-container {
  display: grid;
  grid-template-columns: 1fr 1.6fr;
  gap: 32px;
  align-items: stretch;
}

.cb-stats-4col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.cb-stat-box {
  background: var(--cb-sand-light);
  border: 1px solid var(--cb-border);
  border-radius: var(--cb-radius-md);
  padding: 20px 16px;
  text-align: left;
}

.cb-stat-icon-wrap {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--cb-card-bg);
  display: grid;
  place-items: center;
  margin-bottom: 10px;
}

.cb-stat-box strong {
  display: block;
  font-size: 20px;
  font-weight: 900;
  color: var(--cb-text-main);
  line-height: 1.1;
  margin-bottom: 4px;
}

.cb-stat-box span {
  font-size: 11.5px;
  color: var(--cb-text-muted);
}

.cb-reviews-3col {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.cb-review-card {
  background: var(--cb-sand-light);
  border: 1px solid var(--cb-border);
  border-radius: var(--cb-radius-md);
  padding: 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.cb-review-avatar-wrap {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  overflow: hidden;
  margin-bottom: 12px;
  border: 1px solid var(--cb-border);
}

.cb-review-avatar-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cb-review-card p {
  font-size: 12.5px;
  color: var(--cb-text-main);
  line-height: 1.5;
  margin: 0 0 14px;
  font-style: italic;
}

.cb-review-card strong {
  font-size: 12px;
  color: var(--cb-olive);
}

/* ==========================================================================
   9. SHOPPING MADE SIMPLE (4 STEPS)
   ========================================================================== */
.cb-steps-section {
  background: var(--cb-card-bg);
  border-bottom: 1px solid var(--cb-border);
}

.cb-steps-flow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 36px;
}

.cb-step-item {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 14px;
}

.cb-step-icon {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--cb-sand);
  color: var(--cb-olive);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.cb-step-text h4 {
  font-size: 13.5px;
  font-weight: 800;
  color: var(--cb-text-main);
  margin: 0 0 2px;
}

.cb-step-text p {
  font-size: 11.5px;
  color: var(--cb-text-muted);
  margin: 0;
  line-height: 1.35;
}

.cb-step-dots {
  width: 36px;
  height: 2px;
  border-top: 2px dotted var(--cb-border);
  flex-shrink: 0;
}

/* ==========================================================================
   10. NEWSLETTER BANNER
   ========================================================================== */
.cb-newsletter-section {
  padding: 44px 0 64px;
}

.cb-newsletter-box {
  background: #f6f1e8;
  border: 1px solid var(--cb-border);
  border-radius: var(--cb-radius-lg);
  padding: 24px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

.cb-news-left {
  display: flex;
  align-items: center;
  gap: 18px;
}

.cb-news-img {
  width: 80px;
  height: 60px;
  object-fit: contain;
  flex-shrink: 0;
}

.cb-news-copy h3 {
  font-size: 18px;
  font-weight: 900;
  color: var(--cb-text-main);
  font-family: var(--cb-serif);
  margin: 0 0 2px;
}

.cb-news-copy p {
  font-size: 12.5px;
  color: var(--cb-text-muted);
  margin: 0;
}

.cb-news-form {
  display: flex;
  gap: 8px;
  min-width: 340px;
}

.cb-news-form input {
  flex: 1;
  background: var(--cb-card-bg);
  border: 1px solid var(--cb-border);
  padding: 10px 16px;
  border-radius: var(--cb-radius-pill);
  font-size: 13px;
  outline: none;
}

.cb-btn-subscribe {
  background: var(--cb-olive);
  color: #ffffff;
  border: none;
  padding: 10px 20px;
  border-radius: var(--cb-radius-pill);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.cb-btn-subscribe:hover {
  background: var(--cb-olive-dark);
}

/* ==========================================================================
   11. FOOTER
   ========================================================================== */
.cb-footer {
  background: var(--cb-card-bg);
  border-top: 1px solid var(--cb-border);
  padding: 56px 0 0;
}

.cb-footer-grid {
  display: grid;
  grid-template-columns: 1.4fr repeat(3, 1fr) 1.2fr;
  gap: 32px;
  margin-bottom: 48px;
}

.cb-footer-desc {
  font-size: 12.5px;
  color: var(--cb-text-muted);
  line-height: 1.5;
  margin: 12px 0 16px;
  max-width: 260px;
}

.cb-social-links {
  display: flex;
  gap: 12px;
}

.cb-social-links a {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--cb-sand);
  color: var(--cb-text-main);
  display: grid;
  place-items: center;
  font-size: 12px;
  text-decoration: none;
  transition: background 0.2s ease;
}

.cb-social-links a:hover {
  background: var(--cb-olive);
  color: #ffffff;
}

.cb-footer-col h4 {
  font-size: 13.5px;
  font-weight: 800;
  color: var(--cb-text-main);
  margin: 0 0 14px;
}

.cb-footer-col a {
  display: block;
  font-size: 12.5px;
  color: var(--cb-text-muted);
  text-decoration: none;
  margin-bottom: 8px;
  transition: color 0.2s ease;
}

.cb-footer-col a:hover {
  color: var(--cb-olive);
}

.cb-payment-badges {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 10px;
}

.cb-pay-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--cb-card-bg);
  border: 1px solid var(--cb-border);
  border-radius: 4px;
  padding: 4px 8px;
  font-size: 10px;
  font-weight: 800;
  color: #1e293b;
  min-width: 42px;
  height: 26px;
}

.cb-pay-badge.visa {
  color: #1e3a8a;
  font-style: italic;
}

.cb-pay-badge.mc {
  display: flex;
  align-items: center;
  gap: 2px;
}

.mc-circle-red {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #ef4444;
}

.mc-circle-yellow {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #f59e0b;
  margin-left: -5px;
}

.cb-pay-badge.paypal {
  color: #0284c7;
}

.cb-pay-text {
  font-size: 11px;
  color: var(--cb-text-muted);
  margin: 0;
  line-height: 1.4;
}

.cb-subfooter {
  border-top: 1px solid var(--cb-border-soft);
  padding: 18px 0;
}

.cb-subfooter-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11.5px;
  color: var(--cb-text-light);
}

.cb-policy-links {
  display: flex;
  align-items: center;
  gap: 8px;
}

.cb-policy-links a {
  color: var(--cb-text-light);
  text-decoration: none;
}

.cb-subfooter-selectors {
  display: flex;
  gap: 12px;
}

/* ==========================================================================
   12. SLIDE-OVER CART DRAWER
   ========================================================================== */
.cb-cart-drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: min(380px, 92vw);
  height: 100vh;
  background: var(--cb-card-bg);
  z-index: 1500;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: -10px 0 40px rgba(0, 0, 0, 0.15);
}

.cb-cart-drawer.open {
  transform: translateX(0);
}

.cb-cart-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 20px;
  border-bottom: 1px solid var(--cb-border);
}

.cb-cart-head-title {
  display: flex;
  align-items: center;
  gap: 8px;
}

.cb-cart-head-title h3 {
  font-size: 16px;
  font-weight: 800;
  margin: 0;
}

.cb-shipping-meter {
  background: var(--cb-sand-light);
  padding: 12px 20px;
  border-bottom: 1px solid var(--cb-border);
  font-size: 12px;
}

.cb-shipping-meter p {
  margin: 0 0 6px;
}

.cb-meter-track {
  height: 6px;
  background: var(--cb-border);
  border-radius: 3px;
  overflow: hidden;
}

.cb-meter-fill {
  height: 100%;
  background: var(--cb-olive);
  border-radius: 3px;
  transition: width 0.3s ease;
}

.cb-cart-items-list {
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.cb-cart-empty {
  text-align: center;
  padding: 48px 16px;
}

.cb-empty-icon {
  color: var(--cb-text-light);
  margin-bottom: 12px;
}

.cb-cart-empty h4 {
  font-size: 16px;
  font-weight: 800;
  margin: 0 0 6px;
}

.cb-cart-empty p {
  font-size: 12.5px;
  color: var(--cb-text-muted);
  margin: 0 0 18px;
}

.cb-cart-item-row {
  display: flex;
  gap: 12px;
  align-items: center;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--cb-border-soft);
}

.cb-cart-thumb {
  width: 56px;
  height: 56px;
  border-radius: var(--cb-radius-sm);
  background: var(--cb-sand);
  object-fit: contain;
}

.cb-cart-item-info {
  flex: 1;
}

.cb-cart-item-info h4 {
  font-size: 13px;
  font-weight: 800;
  margin: 0;
  line-height: 1.2;
}

.cb-cart-sub {
  font-size: 10.5px;
  color: var(--cb-text-muted);
  display: block;
  margin: 2px 0 4px;
}

.cb-cart-price {
  font-size: 13px;
  font-weight: 900;
  color: var(--cb-text-main);
}

.cb-cart-qty-ctrls {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--cb-border);
  border-radius: var(--cb-radius-pill);
  background: var(--cb-sand);
  margin-top: 6px;
}

.cb-cart-qty-ctrls button {
  background: none;
  border: none;
  padding: 2px 8px;
  cursor: pointer;
  display: grid;
  place-items: center;
}

.cb-cart-qty-ctrls span {
  font-size: 11px;
  font-weight: 800;
  padding: 0 4px;
}

.cb-cart-remove-btn {
  background: none;
  border: none;
  color: var(--cb-text-light);
  cursor: pointer;
  padding: 6px;
  transition: color 0.2s ease;
}

.cb-cart-remove-btn:hover {
  color: var(--cb-rose);
}

.cb-btn-move-cart {
  background: var(--cb-sand);
  border: 1px solid var(--cb-border);
  color: var(--cb-olive);
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: var(--cb-radius-pill);
  cursor: pointer;
  margin-top: 6px;
}

.cb-cart-foot {
  padding: 18px 20px;
  border-top: 1px solid var(--cb-border);
  background: var(--cb-card-bg);
}

.cb-cart-subtotal-row {
  display: flex;
  justify-content: space-between;
  font-size: 15px;
  font-weight: 800;
  margin-bottom: 6px;
}

.cb-cart-note {
  font-size: 11px;
  color: var(--cb-text-muted);
  margin: 0 0 14px;
}

.cb-checkout-btn {
  width: 100%;
}

/* ==========================================================================
   13. MODALS
   ========================================================================== */
.cb-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 2000;
  display: grid;
  place-items: center;
  padding: 20px;
  animation: cbFadeIn 0.25s ease;
}

@keyframes cbFadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.cb-modal-card {
  background: var(--cb-card-bg);
  border-radius: var(--cb-radius-lg);
  position: relative;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.2);
  animation: cbScaleUp 0.25s ease;
}

@keyframes cbScaleUp {
  from { transform: scale(0.96); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.cb-modal-close {
  position: absolute;
  top: 16px;
  right: 16px;
  background: var(--cb-sand);
  border: 1px solid var(--cb-border);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  cursor: pointer;
  z-index: 10;
}

/* Quick View */
.cb-quickview-card {
  width: min(780px, 94vw);
  padding: 24px;
}

.cb-quickview-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 28px;
  align-items: center;
}

.cb-quickview-img {
  aspect-ratio: 1;
  background: #f7f6f3;
  border-radius: var(--cb-radius-md);
  overflow: hidden;
}

.cb-quickview-img img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.cb-qv-cat {
  font-size: 11px;
  font-weight: 800;
  color: var(--cb-olive);
  text-transform: uppercase;
}

.cb-quickview-body h2 {
  font-size: 24px;
  font-weight: 900;
  font-family: var(--cb-serif);
  margin: 4px 0 2px;
}

.cb-qv-sub {
  font-size: 13px;
  color: var(--cb-text-muted);
  display: block;
  margin-bottom: 12px;
}

.cb-qv-rating {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--cb-text-muted);
  margin-bottom: 14px;
}

.cb-qv-rating .stars {
  color: #f59e0b;
}

.cb-qv-price-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.cb-qv-price-row .sale-price {
  font-size: 20px;
  font-weight: 900;
  color: var(--cb-rose);
}

.cb-qv-price-row .orig-price {
  font-size: 14px;
  color: var(--cb-text-light);
  text-decoration: line-through;
}

.cb-save-badge {
  background: #fef2f2;
  color: var(--cb-rose);
  font-size: 10.5px;
  font-weight: 800;
  padding: 2px 8px;
  border-radius: var(--cb-radius-pill);
}

.cb-qv-desc {
  font-size: 13.5px;
  color: var(--cb-text-muted);
  line-height: 1.55;
  margin: 0 0 20px;
}

.cb-qv-actions {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}

.cb-qv-add-btn {
  flex: 1;
}

.cb-qv-wish-btn {
  width: 44px;
  height: 44px;
  border-radius: var(--cb-radius-sm);
  border: 1px solid var(--cb-border);
  background: var(--cb-card-bg);
  display: grid;
  place-items: center;
  cursor: pointer;
}

.cb-qv-perks {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 11.5px;
  color: var(--cb-text-muted);
  border-top: 1px solid var(--cb-border-soft);
  padding-top: 14px;
}

.cb-qv-perks div {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* Custom Box Builder Modal */
.cb-builder-modal-card {
  width: min(1000px, 94vw);
  padding: 32px 28px;
}

.cb-builder-modal-head {
  text-align: center;
  margin-bottom: 28px;
}

.cb-builder-modal-head h2 {
  font-size: 26px;
  font-weight: 900;
  font-family: var(--cb-serif);
  margin: 4px 0 6px;
}

.cb-builder-modal-head p {
  font-size: 13.5px;
  color: var(--cb-text-muted);
  margin: 0;
}

.cb-builder-grid {
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 28px;
  align-items: start;
}

.cb-builder-controls {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.cb-builder-step {
  background: var(--cb-sand-light);
  border: 1px solid var(--cb-border);
  border-radius: var(--cb-radius-md);
  padding: 18px;
}

.cb-step-label {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.cb-step-num {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--cb-olive);
  color: #ffffff;
  font-size: 12px;
  font-weight: 900;
  display: grid;
  place-items: center;
}

.cb-step-label h4 {
  font-size: 14px;
  font-weight: 800;
  margin: 0;
}

.cb-box-style-options {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.cb-style-btn {
  background: var(--cb-card-bg);
  border: 1px solid var(--cb-border);
  border-radius: var(--cb-radius-sm);
  padding: 10px 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;
}

.cb-style-btn.active {
  border-color: var(--cb-olive);
  background: #f7f9f2;
  box-shadow: 0 2px 8px rgba(74, 85, 56, 0.15);
}

.cb-color-dot {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  flex-shrink: 0;
  border: 1px solid rgba(0, 0, 0, 0.15);
}

.cb-style-name strong {
  display: block;
  font-size: 12px;
}

.cb-style-name small {
  font-size: 10.5px;
  color: var(--cb-olive);
  font-weight: 700;
}

.cb-items-selection-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.cb-item-pick-card {
  background: var(--cb-card-bg);
  border: 1px solid var(--cb-border);
  border-radius: var(--cb-radius-sm);
  padding: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.cb-item-pick-card.selected {
  border-color: var(--cb-olive);
  background: #f7f9f2;
}

.cb-pick-img-box {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  background: #f7f6f3;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 6px;
}

.cb-pick-img-box img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.cb-pick-check {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--cb-olive);
  color: #ffffff;
  display: grid;
  place-items: center;
}

.cb-pick-info strong {
  display: block;
  font-size: 11px;
  line-height: 1.2;
}

.cb-pick-info span {
  font-size: 10px;
  color: var(--cb-text-muted);
}

.cb-card-options-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cb-select-input,
.cb-text-input {
  width: 100%;
  background: var(--cb-card-bg);
  border: 1px solid var(--cb-border);
  border-radius: var(--cb-radius-sm);
  padding: 8px 12px;
  font-size: 12.5px;
  outline: none;
}

.cb-builder-summary-card {
  background: var(--cb-sand-light);
  border: 1px solid var(--cb-border);
  border-radius: var(--cb-radius-md);
  padding: 20px;
}

.cb-summary-header {
  margin-bottom: 14px;
}

.cb-summary-header h3 {
  font-size: 16px;
  font-weight: 800;
  margin: 0 0 4px;
}

.cb-summary-badge {
  font-size: 10.5px;
  font-weight: 800;
  color: var(--cb-olive);
}

.cb-box-mockup-visual {
  background: var(--cb-card-bg);
  border: 1px solid var(--cb-border);
  border-radius: var(--cb-radius-sm);
  padding: 14px;
  margin-bottom: 16px;
}

.cb-box-lid-bar {
  color: #ffffff;
  padding: 6px 10px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 800;
  text-align: center;
  margin-bottom: 12px;
}

.cb-box-items-preview {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 6px;
  margin-bottom: 12px;
}

.cb-mini-item-chip {
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--cb-sand-light);
  padding: 4px 6px;
  border-radius: 4px;
  font-size: 10px;
}

.cb-mini-item-chip img {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.cb-card-note-preview {
  background: #fffef7;
  border: 1px solid #fef08a;
  border-radius: 4px;
  padding: 8px;
  font-size: 10.5px;
}

.cb-card-note-preview small {
  font-weight: 800;
  color: var(--cb-olive);
  display: block;
}

.cb-card-note-preview p {
  margin: 2px 0 0;
  font-style: italic;
  color: var(--cb-text-muted);
}

.cb-price-breakdown {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 11.5px;
  color: var(--cb-text-muted);
  border-bottom: 1px solid var(--cb-border);
  padding-bottom: 10px;
  margin-bottom: 12px;
}

.breakdown-row {
  display: flex;
  justify-content: space-between;
}

.cb-summary-total-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.cb-summary-total-row strong {
  font-size: 18px;
  font-weight: 900;
  color: var(--cb-olive);
}

/* FAQ Modal */
.cb-faq-modal-card {
  width: min(720px, 94vw);
  padding: 28px;
}

.cb-faq-modal-card .cb-modal-header {
  text-align: center;
  margin-bottom: 24px;
}

.cb-faq-modal-card .cb-modal-header h2 {
  font-size: 24px;
  font-weight: 900;
  font-family: var(--cb-serif);
  margin: 4px 0 6px;
}

.cb-faq-modal-card .cb-modal-header p {
  font-size: 13px;
  color: var(--cb-text-muted);
  margin: 0;
}

.cb-faq-grid {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.cb-faq-card {
  background: var(--cb-sand-light);
  border: 1px solid var(--cb-border);
  border-radius: var(--cb-radius-sm);
  cursor: pointer;
  transition: border-color 0.2s ease;
}

.cb-faq-card.open {
  border-color: var(--cb-olive);
  background: var(--cb-card-bg);
}

.cb-faq-q {
  padding: 14px 18px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13.5px;
  font-weight: 700;
}

.cb-faq-plus {
  font-size: 16px;
  color: var(--cb-olive);
}

.cb-faq-a {
  padding: 0 18px 14px;
  font-size: 12.5px;
  color: var(--cb-text-muted);
  line-height: 1.5;
}

/* ==========================================================================
   14. DRAWER OVERLAYS & MOBILE NAVIGATION DRAWER
   ========================================================================== */
.cb-drawer-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 10, 0.45);
  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);
  z-index: 1400;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.28s ease;
}

.cb-drawer-overlay.open {
  opacity: 1;
  pointer-events: auto;
}

.cb-mobile-drawer {
  position: fixed;
  top: 0;
  left: 0;
  width: min(340px, 86vw);
  height: 100vh;
  background: var(--cb-card-bg);
  z-index: 1500;
  display: flex;
  flex-direction: column;
  transform: translateX(-100%);
  transition: transform 0.32s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 12px 0 40px rgba(0, 0, 0, 0.16);
  overflow-y: auto;
}

.cb-mobile-drawer.open {
  transform: translateX(0);
}

.cb-drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid var(--cb-border);
  background: var(--cb-sand-light);
}

.cb-drawer-search {
  padding: 14px 20px;
  background: var(--cb-card-bg);
  border-bottom: 1px solid var(--cb-border-soft);
}

.cb-drawer-search input {
  width: 100%;
  padding: 9px 14px;
  background: var(--cb-sand);
  border: 1px solid var(--cb-border);
  border-radius: var(--cb-radius-pill);
  font-size: 13.5px;
  outline: none;
  color: var(--cb-text-main);
  transition: border-color 0.2s ease, background 0.2s ease;
}

.cb-drawer-search input:focus {
  border-color: var(--cb-olive);
  background: var(--cb-card-bg);
}

.cb-drawer-links {
  display: flex;
  flex-direction: column;
  padding: 8px 0;
  flex: 1;
}

.cb-drawer-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 13px 22px;
  background: none;
  border: none;
  border-bottom: 1px solid var(--cb-border-soft);
  text-align: left;
  font-size: 14px;
  font-weight: 600;
  color: var(--cb-text-main);
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.cb-drawer-link:hover,
.cb-drawer-link:active {
  background: var(--cb-sand-light);
  color: var(--cb-olive);
}

.cb-drawer-footer {
  padding: 16px 20px;
  border-top: 1px solid var(--cb-border);
  background: var(--cb-sand-light);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cb-drawer-foot-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--cb-card-bg);
  border: 1px solid var(--cb-border);
  border-radius: var(--cb-radius-pill);
  padding: 9px 16px;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--cb-text-main);
  cursor: pointer;
  transition: all 0.2s ease;
}

.cb-drawer-foot-btn:hover {
  background: var(--cb-olive);
  color: #ffffff;
  border-color: var(--cb-olive);
}

/* Header Mobile Search Row */
.cb-header-search-mobile {
  display: none;
  padding: 8px 0 10px;
  background: var(--cb-card-bg);
  border-top: 1px solid var(--cb-border-soft);
}

.cb-mobile-search-inner {
  display: flex;
  align-items: center;
  background: var(--cb-sand);
  border: 1px solid var(--cb-border);
  border-radius: var(--cb-radius-pill);
  padding: 4px 12px;
  gap: 8px;
}

.cb-mob-search-icon {
  color: var(--cb-text-muted);
  flex-shrink: 0;
}

.cb-mobile-search-inner input {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  font-size: 13px;
  padding: 6px 0;
  color: var(--cb-text-main);
}

.cb-mob-search-clear {
  background: none;
  border: none;
  color: var(--cb-text-light);
  cursor: pointer;
  padding: 4px;
  display: grid;
  place-items: center;
}

/* ==========================================================================
   15. RESPONSIVE BREAKPOINTS (DESKTOP, TABLET, MOBILE)
   ========================================================================== */

/* Large Tablets & Medium Desktops (<= 1100px) */
@media (max-width: 1100px) {
  .cb-category-grid,
  .cb-deals-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .cb-footer-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .cb-footer-payments {
    grid-column: span 3;
  }
}

/* Standard Tablets & Small Desktops (<= 900px) */
@media (max-width: 900px) {
  .cb-subnav {
    display: none;
  }

  .cb-mobile-toggle {
    display: flex;
  }

  .cb-hero-section {
    padding: 32px 0 44px;
  }

  .cb-hero-container {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .cb-hero-visual {
    order: -1;
  }

  .cb-hero-title {
    font-size: clamp(30px, 5.2vw, 42px);
    line-height: 1.18;
  }

  .cb-hero-img-wrap {
    max-width: 520px;
    margin: 0 auto;
  }

  .cb-hero-img-wrap img {
    height: auto;
    max-height: 380px;
    object-fit: contain;
  }

  .cb-pillars-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .cb-promo-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .cb-trust-container {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .cb-builder-grid,
  .cb-quickview-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}

/* Mobile & Portrait Tablets (<= 768px) */
@media (max-width: 768px) {
  .cb-action-btn .action-text {
    display: none;
  }

  .cb-action-btn {
    padding: 6px;
  }

  .cb-category-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }

  .cb-deals-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  /* Quick View button accessible on touch without hover */
  .cb-quick-view-btn {
    opacity: 0.95;
    transform: translateY(0);
    bottom: 8px;
    font-size: 11px;
    padding: 6px 10px;
  }

  .cb-reviews-3col {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .cb-steps-flow {
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
  }

  .cb-step-dots {
    display: none;
  }

  .cb-step-item {
    background: var(--cb-sand-light);
    border: 1px solid var(--cb-border);
    border-radius: var(--cb-radius-md);
    padding: 14px 16px;
  }

  .cb-newsletter-box {
    flex-direction: column;
    text-align: center;
    padding: 24px 20px;
  }

  .cb-news-left {
    flex-direction: column;
    gap: 12px;
  }

  .cb-news-form {
    width: 100%;
    min-width: 0;
    flex-direction: column;
  }

  .cb-btn-subscribe {
    width: 100%;
    padding: 12px;
  }

  .cb-footer-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
  }

  .cb-footer-payments {
    grid-column: span 2;
  }

  .cb-subfooter-inner {
    flex-direction: column;
    gap: 12px;
    text-align: center;
  }

  .cb-policy-links {
    flex-wrap: wrap;
    justify-content: center;
  }
}

/* Phones & Small Screens (<= 640px) */
@media (max-width: 640px) {
  .cb-topbar-center {
    display: none;
  }

  .cb-search-bar {
    display: none;
  }

  .cb-header-search-mobile {
    display: block;
  }

  .cb-header-main {
    padding: 10px 0 8px;
    gap: 14px;
  }

  .cb-hero-title {
    font-size: clamp(26px, 6.2vw, 34px);
  }

  .cb-hero-desc {
    font-size: 13.5px;
  }

  .cb-hero-buttons {
    flex-direction: column;
    gap: 10px;
  }

  .cb-hero-buttons .cb-btn-olive,
  .cb-hero-buttons .cb-btn-outline {
    width: 100%;
    justify-content: center;
    text-align: center;
    padding: 12px 18px;
  }

  .cb-hero-trust-chips {
    grid-template-columns: 1fr;
    gap: 8px;
  }

  .cb-pillars-grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }
}

/* Compact Mobile (<= 520px) */
@media (max-width: 520px) {
  .cb-wrap {
    width: min(1200px, calc(100% - 28px));
  }

  /* 2 clean, large, touch-friendly columns for categories on phones */
  .cb-category-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }

  .cb-category-card {
    padding: 12px 8px;
  }

  .cb-cat-img-box {
    width: 100px;
    height: 100px;
  }

  .cb-cat-name {
    font-size: 12px;
  }

  .cb-deals-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }

  .cb-deal-card {
    padding: 10px;
  }

  .cb-deal-info h3 {
    font-size: 13px;
    min-height: 32px;
  }

  .cb-deal-sub {
    font-size: 10px;
  }

  .cb-sale-price {
    font-size: 13.5px;
  }

  /* Promo card layout becomes clean single-column */
  .cb-promo-card {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 18px 16px;
    text-align: left;
  }

  .cb-promo-img {
    max-width: 180px;
    margin: 0 auto;
  }

  .cb-stats-4col {
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }

  .cb-stat-box {
    padding: 14px 12px;
  }

  .cb-stat-box strong {
    font-size: 17px;
  }

  .cb-footer-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .cb-footer-payments {
    grid-column: span 1;
  }

  /* Full-width Drawers on small screens */
  .cb-cart-drawer {
    width: 100vw;
    max-width: 100%;
  }

  .cb-mobile-drawer {
    width: min(320px, 90vw);
  }

  .cb-quickview-card,
  .cb-faq-modal-card {
    padding: 18px 16px;
  }

  .cb-builder-card {
    padding: 16px 14px;
  }

  .cb-builder-items-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
  }

  .cb-toast {
    left: 14px;
    right: 14px;
    bottom: 14px;
    justify-content: center;
    font-size: 12.5px;
    padding: 10px 16px;
  }
}

/* Extra Small Phones (<= 380px) */
@media (max-width: 380px) {
  .cb-topbar-inner {
    flex-direction: column;
    gap: 4px;
    text-align: center;
  }

  .cb-brand-title {
    font-size: 18px;
  }

  .cb-brand-sub {
    font-size: 8px;
  }

  .cb-deals-grid {
    grid-template-columns: 1fr;
  }

  .cb-stats-4col {
    grid-template-columns: 1fr;
  }

  .cb-hero-curated-badge {
    position: static;
    margin-top: 10px;
    display: inline-flex;
  }
}

/* ==========================================================================
   BASE FORM OPTIONS & FLOATING TOOLBAR CLEARANCE
   ========================================================================== */
.cb-site .cb-select-input option {
  background: var(--cb-card-bg);
  color: var(--cb-text-main);
}

.cb-site .cb-subfooter {
  padding-bottom: 92px;
}

.cb-site .cb-toast {
  bottom: 84px;
}

@media (max-width: 768px) {
  .cb-site .cb-subfooter {
    padding-bottom: 100px;
  }
}

/* ==========================================================================
   LIGHT MOOD POLISH & EXPLICIT DAYLIGHT TOKENS
   ========================================================================== */
:root[data-theme-mood="light"] .cb-site,
:root[data-theme-mood="light"] .demo-canvas .cb-site,
html.light .cb-site,
html.light .demo-canvas .cb-site {
  --cb-olive: #4a5538;
  --cb-olive-dark: #374028;
  --cb-olive-light: #7a8860;
  --cb-olive-text: #4a5538;
  --cb-olive-soft: rgba(74, 85, 56, 0.1);
  --cb-btn-contrast: #ffffff;
  --cb-cream-bg: var(--theme-bg-base, #faf8f5);
  --cb-card-bg: var(--theme-bg-card, #ffffff);
  --cb-sand: var(--theme-bg-surface, #f5f2eb);
  --cb-sand-light: var(--theme-bg-surface, #f7f5ef);
  --cb-terracotta: #c2410c;
  --cb-rose: #be123c;
  --cb-text-main: var(--theme-text-primary, #1f241a);
  --cb-text-muted: var(--theme-text-secondary, #4b5542);
  --cb-text-light: var(--theme-text-muted, #647059);
  --cb-border: var(--theme-border, #e5e0d6);
  --cb-border-soft: #eee9e0;
  color-scheme: light;
  background-color: var(--cb-cream-bg);
  color: var(--cb-text-main);
}

:root[data-theme-mood="light"] .cb-site .cb-header,
:root[data-theme-mood="light"] .demo-canvas .cb-site .cb-header,
html.light .cb-site .cb-header {
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(10px);
  border-bottom-color: var(--cb-border);
  box-shadow: 0 2px 12px rgba(31, 36, 26, 0.04);
}

:root[data-theme-mood="light"] .cb-site .cb-btn-outline,
:root[data-theme-mood="light"] .demo-canvas .cb-site .cb-btn-outline,
html.light .cb-site .cb-btn-outline {
  background: var(--cb-card-bg);
  color: var(--cb-text-main);
  border-color: var(--cb-border);
}

:root[data-theme-mood="light"] .cb-site .cb-search-bar input,
:root[data-theme-mood="light"] .demo-canvas .cb-site .cb-search-bar input,
:root[data-theme-mood="light"] .cb-site .cb-mobile-search-inner input,
:root[data-theme-mood="light"] .demo-canvas .cb-site .cb-mobile-search-inner input,
html.light .cb-site .cb-search-bar input,
html.light .cb-site .cb-mobile-search-inner input {
  background: transparent;
  color: var(--cb-text-main);
}

/* ==========================================================================
   DARK MOOD SUPPORT (BOTANICAL CHARCOAL & LUMINOUS SAGE)
   ========================================================================== */
:root[data-theme-mood="dark"] .cb-site,
:root[data-theme-mood="dark"] .demo-canvas .cb-site,
html.dark .cb-site,
html.dark .demo-canvas .cb-site {
  --cb-olive: #5f7042;
  --cb-olive-dark: #4c5b34;
  --cb-olive-light: #9cb574;
  --cb-olive-text: #b2cc88;
  --cb-olive-soft: rgba(178, 204, 136, 0.16);
  --cb-btn-contrast: #ffffff;
  --cb-cream-bg: var(--theme-bg-base, #0b0e0a);
  --cb-card-bg: var(--theme-bg-surface, #131812);
  --cb-sand: var(--theme-bg-card, #1a2118);
  --cb-sand-light: var(--theme-bg-card, #161c15);
  --cb-terracotta: #fb923c;
  --cb-rose: #fb7185;
  --cb-text-main: var(--theme-text-primary, #f4f6f1);
  --cb-text-muted: var(--theme-text-secondary, #b8c2ae);
  --cb-text-light: var(--theme-text-muted, #8e9a84);
  --cb-border: var(--theme-border, rgba(255, 255, 255, 0.12));
  --cb-border-soft: rgba(255, 255, 255, 0.08);
  color-scheme: dark;
  background-color: var(--cb-cream-bg);
  color: var(--cb-text-main);
}

/* Luminous accent text & icons on dark surfaces */
:root[data-theme-mood="dark"] .cb-site .cb-brand-sub,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-brand-sub,
:root[data-theme-mood="dark"] .cb-site .cb-action-btn:hover,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-action-btn:hover,
:root[data-theme-mood="dark"] .cb-site .cb-subnav-btn:hover,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-subnav-btn:hover,
:root[data-theme-mood="dark"] .cb-site .cb-subnav-btn.active,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-subnav-btn.active,
:root[data-theme-mood="dark"] .cb-site .cb-drawer-link:hover,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-drawer-link:hover,
:root[data-theme-mood="dark"] .cb-site .cb-pillar-icon,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-pillar-icon,
:root[data-theme-mood="dark"] .cb-site .cb-link-arrow,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-link-arrow,
:root[data-theme-mood="dark"] .cb-site .cb-pill-badge,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-pill-badge,
:root[data-theme-mood="dark"] .cb-site .cb-promo-link,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-promo-link,
:root[data-theme-mood="dark"] .cb-site .cb-review-card strong,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-review-card strong,
:root[data-theme-mood="dark"] .cb-site .cb-step-icon,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-step-icon,
:root[data-theme-mood="dark"] .cb-site .cb-footer-col a:hover,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-footer-col a:hover,
:root[data-theme-mood="dark"] .cb-site .cb-btn-move-cart,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-btn-move-cart,
:root[data-theme-mood="dark"] .cb-site .cb-qv-cat,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-qv-cat,
:root[data-theme-mood="dark"] .cb-site .cb-style-name small,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-style-name small,
:root[data-theme-mood="dark"] .cb-site .cb-summary-badge,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-summary-badge,
:root[data-theme-mood="dark"] .cb-site .cb-card-note-preview small,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-card-note-preview small,
:root[data-theme-mood="dark"] .cb-site .cb-summary-total-row strong,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-summary-total-row strong,
:root[data-theme-mood="dark"] .cb-site .cb-faq-plus,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-faq-plus,
html.dark .cb-site .cb-brand-sub,
html.dark .cb-site .cb-pillar-icon,
html.dark .cb-site .cb-link-arrow,
html.dark .cb-site .cb-pill-badge,
html.dark .cb-site .cb-promo-link,
html.dark .cb-site .cb-review-card strong,
html.dark .cb-site .cb-step-icon,
html.dark .cb-site .cb-btn-move-cart,
html.dark .cb-site .cb-qv-cat,
html.dark .cb-site .cb-style-name small,
html.dark .cb-site .cb-summary-badge,
html.dark .cb-site .cb-card-note-preview small,
html.dark .cb-site .cb-summary-total-row strong,
html.dark .cb-site .cb-faq-plus {
  color: var(--cb-olive-text);
}

/* Dark Header, Search Inputs & Drawers */
:root[data-theme-mood="dark"] .cb-site .cb-header,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-header,
html.dark .cb-site .cb-header {
  background: color-mix(in srgb, var(--cb-card-bg) 94%, transparent);
  backdrop-filter: blur(12px);
  border-bottom-color: var(--cb-border);
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.35);
}

:root[data-theme-mood="dark"] .cb-site .cb-subnav,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-subnav,
:root[data-theme-mood="dark"] .cb-site .cb-header-search-mobile,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-header-search-mobile,
html.dark .cb-site .cb-subnav,
html.dark .cb-site .cb-header-search-mobile {
  background: var(--cb-card-bg);
  border-top-color: var(--cb-border-soft);
}

:root[data-theme-mood="dark"] .cb-site .cb-search-bar,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-search-bar,
:root[data-theme-mood="dark"] .cb-site .cb-mobile-search-inner,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-mobile-search-inner,
html.dark .cb-site .cb-search-bar,
html.dark .cb-site .cb-mobile-search-inner {
  background: var(--cb-sand);
  border-color: var(--cb-border);
}

:root[data-theme-mood="dark"] .cb-site .cb-search-bar input,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-search-bar input,
:root[data-theme-mood="dark"] .cb-site .cb-mobile-search-inner input,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-mobile-search-inner input,
html.dark .cb-site .cb-search-bar input,
html.dark .cb-site .cb-mobile-search-inner input {
  background: transparent !important;
  border: none !important;
  color: var(--cb-text-main);
}

:root[data-theme-mood="dark"] .cb-site .cb-hero-img-wrap,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-hero-img-wrap,
html.dark .cb-site .cb-hero-img-wrap {
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.48);
  border: 1px solid var(--cb-border);
}

/* Warm curated gallery frames for studio product photography in Dark Mood */
:root[data-theme-mood="dark"] .cb-site .cb-cat-img-box,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-cat-img-box,
:root[data-theme-mood="dark"] .cb-site .cb-prod-img-box,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-prod-img-box,
:root[data-theme-mood="dark"] .cb-site .cb-quickview-img,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-quickview-img,
:root[data-theme-mood="dark"] .cb-site .cb-pick-img-box,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-pick-img-box,
html.dark .cb-site .cb-cat-img-box,
html.dark .cb-site .cb-prod-img-box,
html.dark .cb-site .cb-quickview-img,
html.dark .cb-site .cb-pick-img-box {
  background: #e9e6de;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

:root[data-theme-mood="dark"] .cb-site .cb-wishlist-toggle,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-wishlist-toggle,
html.dark .cb-site .cb-wishlist-toggle {
  background: rgba(19, 24, 18, 0.9);
  border-color: rgba(255, 255, 255, 0.22);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
}

:root[data-theme-mood="dark"] .cb-site .cb-cat-card:hover,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-cat-card:hover,
:root[data-theme-mood="dark"] .cb-site .cb-cat-card.active,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-cat-card.active,
:root[data-theme-mood="dark"] .cb-site .cb-prod-card:hover,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-prod-card:hover,
html.dark .cb-site .cb-cat-card:hover,
html.dark .cb-site .cb-cat-card.active,
html.dark .cb-site .cb-prod-card:hover {
  border-color: var(--cb-olive-light);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.42);
}

/* Dark Promo Banners & Newsletter Box */
:root[data-theme-mood="dark"] .cb-site .cb-promo-card.card-pink,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-promo-card.card-pink,
html.dark .cb-site .cb-promo-card.card-pink {
  background: linear-gradient(135deg, #251a19 0%, #1d1514 100%);
  border-color: rgba(244, 162, 146, 0.22);
}

:root[data-theme-mood="dark"] .cb-site .cb-promo-card.card-sand,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-promo-card.card-sand,
html.dark .cb-site .cb-promo-card.card-sand {
  background: linear-gradient(135deg, #231f18 0%, #1a1712 100%);
  border-color: rgba(222, 198, 158, 0.22);
}

:root[data-theme-mood="dark"] .cb-site .cb-promo-card.card-cream,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-promo-card.card-cream,
html.dark .cb-site .cb-promo-card.card-cream {
  background: linear-gradient(135deg, #1a2118 0%, #141a13 100%);
  border-color: rgba(178, 204, 136, 0.22);
}

:root[data-theme-mood="dark"] .cb-site .cb-promo-card:hover,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-promo-card:hover,
html.dark .cb-site .cb-promo-card:hover {
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.42);
}

:root[data-theme-mood="dark"] .cb-site .cb-newsletter-box,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-newsletter-box,
html.dark .cb-site .cb-newsletter-box {
  background: linear-gradient(135deg, var(--cb-sand) 0%, var(--cb-card-bg) 100%);
  border-color: var(--cb-border);
}

:root[data-theme-mood="dark"] .cb-site .cb-news-form input,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-news-form input,
:root[data-theme-mood="dark"] .cb-site .cb-drawer-search input,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-drawer-search input,
:root[data-theme-mood="dark"] .cb-site .cb-select-input,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-select-input,
:root[data-theme-mood="dark"] .cb-site .cb-text-input,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-text-input,
html.dark .cb-site .cb-news-form input,
html.dark .cb-site .cb-drawer-search input,
html.dark .cb-site .cb-select-input,
html.dark .cb-site .cb-text-input {
  background: var(--cb-cream-bg);
  color: var(--cb-text-main);
  border-color: var(--cb-border);
}

:root[data-theme-mood="dark"] .cb-site .cb-select-input option,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-select-input option,
html.dark .cb-site .cb-select-input option {
  background: var(--cb-card-bg);
  color: var(--cb-text-main);
}

/* Dark Footer Payment Badges */
:root[data-theme-mood="dark"] .cb-site .cb-pay-badge,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-pay-badge,
html.dark .cb-site .cb-pay-badge {
  background: var(--cb-sand);
  border-color: var(--cb-border);
  color: var(--cb-text-main);
}

:root[data-theme-mood="dark"] .cb-site .cb-pay-badge.visa,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-pay-badge.visa,
html.dark .cb-site .cb-pay-badge.visa {
  color: #93c5fd;
}

:root[data-theme-mood="dark"] .cb-site .cb-pay-badge.paypal,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-pay-badge.paypal,
html.dark .cb-site .cb-pay-badge.paypal {
  color: #38bdf8;
}

/* Dark Cart Drawer, Modals & Gift Box Builder */
:root[data-theme-mood="dark"] .cb-site .cb-drawer-overlay,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-drawer-overlay,
:root[data-theme-mood="dark"] .cb-site .cb-modal-overlay,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-modal-overlay,
html.dark .cb-site .cb-drawer-overlay,
html.dark .cb-site .cb-modal-overlay {
  background: rgba(4, 7, 4, 0.76);
}

:root[data-theme-mood="dark"] .cb-site .cb-modal-card,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-modal-card,
:root[data-theme-mood="dark"] .cb-site .cb-cart-drawer,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-cart-drawer,
:root[data-theme-mood="dark"] .cb-site .cb-mobile-drawer,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-mobile-drawer,
html.dark .cb-site .cb-modal-card,
html.dark .cb-site .cb-cart-drawer,
html.dark .cb-site .cb-mobile-drawer {
  background: var(--cb-card-bg);
  border: 1px solid var(--cb-border);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
}

:root[data-theme-mood="dark"] .cb-site .cb-modal-close,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-modal-close,
:root[data-theme-mood="dark"] .cb-site .cb-close-btn,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-close-btn,
:root[data-theme-mood="dark"] .cb-site .cb-cart-qty-ctrls button,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-cart-qty-ctrls button,
:root[data-theme-mood="dark"] .cb-site .cb-cart-qty-ctrls span,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-cart-qty-ctrls span,
:root[data-theme-mood="dark"] .cb-site .cb-style-name strong,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-style-name strong,
:root[data-theme-mood="dark"] .cb-site .cb-pick-info strong,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-pick-info strong,
:root[data-theme-mood="dark"] .cb-site .cb-mini-item-chip,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-mini-item-chip,
html.dark .cb-site .cb-modal-close,
html.dark .cb-site .cb-close-btn,
html.dark .cb-site .cb-cart-qty-ctrls button,
html.dark .cb-site .cb-cart-qty-ctrls span,
html.dark .cb-site .cb-style-name strong,
html.dark .cb-site .cb-pick-info strong,
html.dark .cb-site .cb-mini-item-chip {
  color: var(--cb-text-main);
}

:root[data-theme-mood="dark"] .cb-site .cb-save-badge,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-save-badge,
html.dark .cb-site .cb-save-badge {
  background: rgba(251, 113, 133, 0.16);
  color: #fda4af;
}

:root[data-theme-mood="dark"] .cb-site .cb-style-btn.active,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-style-btn.active,
:root[data-theme-mood="dark"] .cb-site .cb-item-pick-card.selected,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-item-pick-card.selected,
html.dark .cb-site .cb-style-btn.active,
html.dark .cb-site .cb-item-pick-card.selected {
  background: color-mix(in srgb, var(--cb-olive) 22%, var(--cb-card-bg));
  border-color: var(--cb-olive-light);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.32);
}

:root[data-theme-mood="dark"] .cb-site .cb-card-note-preview,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-card-note-preview,
html.dark .cb-site .cb-card-note-preview {
  background: rgba(234, 179, 8, 0.1);
  border-color: rgba(250, 204, 21, 0.28);
}

:root[data-theme-mood="dark"] .cb-site .cb-toast,
:root[data-theme-mood="dark"] .demo-canvas .cb-site .cb-toast,
html.dark .cb-site .cb-toast {
  background: var(--cb-sand);
  border-color: var(--cb-border);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
}

/* ==========================================================================
   THEME SELECTOR (PRESETS, QUICK BRAND COLORS & CUSTOM ACCENTS)
   ========================================================================== */
:root[data-theme-preset]:not([data-theme-preset="original"]) .cb-site,
:root[data-theme-preset]:not([data-theme-preset="original"]) .demo-canvas .cb-site {
  --cb-olive: var(--theme-accent-primary, #4a5538);
  --cb-olive-dark: var(--theme-accent-primary-hover, #374028);
  --cb-olive-light: var(--theme-accent-primary-light, var(--theme-accent-secondary, #7a8860));
  --cb-olive-text: var(--theme-accent-primary, #4a5538);
  --cb-olive-soft: color-mix(in srgb, var(--theme-accent-primary, #4a5538) 13%, transparent);
  --cb-btn-contrast: var(--theme-accent-contrast, #ffffff);
}

:root[data-theme-mood="dark"][data-theme-preset]:not([data-theme-preset="original"]) .cb-site,
:root[data-theme-mood="dark"][data-theme-preset]:not([data-theme-preset="original"]) .demo-canvas .cb-site {
  --cb-olive-text: var(--theme-accent-primary-light, var(--theme-accent-primary, #b2cc88));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .cb-site .cb-topbar,
:root[data-theme-preset]:not([data-theme-preset="original"]) .cb-site .cb-btn-olive,
:root[data-theme-preset]:not([data-theme-preset="original"]) .cb-site .cb-curated-badge,
:root[data-theme-preset]:not([data-theme-preset="original"]) .cb-site .cb-btn-subscribe,
:root[data-theme-preset]:not([data-theme-preset="original"]) .cb-site .cb-meter-fill {
  background: var(--theme-accent-gradient, var(--cb-olive));
  color: var(--cb-btn-contrast, #ffffff);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .cb-site .cb-topbar-right a,
:root[data-theme-preset]:not([data-theme-preset="original"]) .cb-site .cb-badge,
:root[data-theme-preset]:not([data-theme-preset="original"]) .cb-site .cb-step-num,
:root[data-theme-preset]:not([data-theme-preset="original"]) .cb-site .cb-pick-check,
:root[data-theme-preset]:not([data-theme-preset="original"]) .cb-site .cb-search-btn:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .cb-site .cb-btn-add-cart:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .cb-site .cb-social-links a:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .cb-site .cb-drawer-foot-btn:hover {
  color: var(--cb-btn-contrast, #ffffff);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .cb-site .cb-btn-olive:hover {
  background: var(--cb-olive-dark);
  box-shadow: 0 6px 18px var(--theme-accent-glow, rgba(74, 85, 56, 0.28));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .cb-site .cb-hero-img-wrap {
  box-shadow: 0 18px 42px color-mix(in srgb, var(--cb-olive) 18%, rgba(0, 0, 0, 0.12));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .cb-site .cb-cat-card:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .cb-site .cb-cat-card.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .cb-site .cb-prod-card:hover {
  border-color: var(--cb-olive);
  box-shadow: 0 12px 26px color-mix(in srgb, var(--cb-olive) 16%, transparent);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .cb-site .cb-style-btn.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .cb-site .cb-item-pick-card.selected {
  border-color: var(--cb-olive);
  background: color-mix(in srgb, var(--cb-olive) 10%, var(--cb-card-bg));
  box-shadow: 0 3px 10px color-mix(in srgb, var(--cb-olive) 20%, transparent);
}

/* ==========================================================================
   CUSTOM / IMMERSIVE BACKGROUND SUPPORT
   ========================================================================== */
:root[data-theme-bg-mode="custom"] .cb-site,
:root[data-theme-bg-mode="custom"] .demo-canvas .cb-site,
:root[data-theme-bg-immersive="true"] .cb-site,
:root[data-theme-bg-immersive="true"] .demo-canvas .cb-site {
  --cb-cream-bg: var(--theme-bg-base, var(--cb-cream-bg));
  --cb-card-bg: var(--theme-bg-card, var(--cb-card-bg));
  --cb-sand: var(--theme-bg-surface, var(--cb-sand));
  --cb-sand-light: var(--theme-bg-surface, var(--cb-sand-light));
  --cb-border: var(--theme-border, var(--cb-border));
  background-color: var(--cb-cream-bg);
}

:root[data-theme-bg-mode="custom"] .cb-site .cb-hero-section,
:root[data-theme-bg-mode="custom"] .cb-site .cb-pillars-bar,
:root[data-theme-bg-mode="custom"] .cb-site .cb-reviews-section,
:root[data-theme-bg-mode="custom"] .cb-site .cb-steps-section,
:root[data-theme-bg-mode="custom"] .cb-site .cb-footer,
:root[data-theme-bg-immersive="true"] .cb-site .cb-hero-section,
:root[data-theme-bg-immersive="true"] .cb-site .cb-pillars-bar,
:root[data-theme-bg-immersive="true"] .cb-site .cb-reviews-section,
:root[data-theme-bg-immersive="true"] .cb-site .cb-steps-section,
:root[data-theme-bg-immersive="true"] .cb-site .cb-footer {
  background: var(--cb-sand);
}
`;
