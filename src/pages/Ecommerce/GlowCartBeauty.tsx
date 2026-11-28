import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Droplet,
  Eye,
  Feather,
  Filter,
  Heart,
  HelpCircle,
  Layers,
  Leaf,
  Menu,
  Minus,
  Package,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Send,
  Share2,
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
  Zap,
} from "lucide-react";

// 16:9 Hero Carousel Photography Assets
import heroDewy1Img from "../../assets/optimized/ecommerce/glowcart/hero-dewy-1.webp";
import heroDewy2Img from "../../assets/optimized/ecommerce/glowcart/hero-dewy-2.webp";
import heroDewy3Img from "../../assets/optimized/ecommerce/glowcart/hero-dewy-3.webp";
import heroDewy4Img from "../../assets/optimized/ecommerce/glowcart/hero-dewy-4.webp";

// 1:1 Square Product Photography Assets
import prodSerumImg from "../../assets/optimized/ecommerce/glowcart/prod-serum.webp";
import prodFoundationImg from "../../assets/optimized/ecommerce/glowcart/prod-foundation.webp";
import prodTintImg from "../../assets/optimized/ecommerce/glowcart/prod-tint.webp";
import prodBlushImg from "../../assets/optimized/ecommerce/glowcart/prod-blush.webp";
import prodLipOilImg from "../../assets/optimized/ecommerce/glowcart/prod-lipoil.webp";
import prodPrimerImg from "../../assets/optimized/ecommerce/glowcart/prod-primer.webp";

// Promo & Spotlight Assets
import promoBalmImg from "../../assets/optimized/ecommerce/glowcart/promo-balm.webp";
import spotlightElixirImg from "../../assets/optimized/ecommerce/glowcart/spotlight-elixir.webp";

// 3:4 Vertical Editorial Look Assets
import lookEverydayImg from "../../assets/optimized/ecommerce/glowcart/look-everyday.webp";
import lookSculptedImg from "../../assets/optimized/ecommerce/glowcart/look-sculpted.webp";
import lookNightoutImg from "../../assets/optimized/ecommerce/glowcart/look-nightout.webp";
import lookEditorialImg from "../../assets/optimized/ecommerce/glowcart/look-editorial.webp";

// 1:1 Community UGC Assets
import ugc1Img from "../../assets/optimized/ecommerce/glowcart/ugc-1.webp";
import ugc2Img from "../../assets/optimized/ecommerce/glowcart/ugc-2.webp";
import ugc3Img from "../../assets/optimized/ecommerce/glowcart/ugc-3.webp";
import ugc4Img from "../../assets/optimized/ecommerce/glowcart/ugc-4.webp";

// 4 Hero Carousel Slides Dataset
const heroSlides = [
  {
    id: "slide-1",
    badge: "HERO COMPLEXION LAUNCH",
    title: "THE DEWY ELIXIR COLLECTION",
    subtitle:
      "The botanical secret to unretouched, second-skin glass luminosity with 5% Niacinamide, cold-pressed Squalane, and Kakadu Plum.",
    ctaPrimary: "SHOP THE LAUNCH",
    ctaSecondary: "FIND YOUR SHADE",
    targetHref: "#highlights",
    img: heroDewy1Img,
    stats: [
      { label: "Clean Actives", value: "100%" },
      { label: "Radiance Boost", value: "+96%" },
      { label: "Verified Reviews", value: "4.9★ (3.4k)" },
    ],
  },
  {
    id: "slide-2",
    badge: "CLINICALLY PROVEN FORMULA",
    title: "LIQUID LIGHT & GLASS SKIN",
    subtitle:
      "Ultra-concentrated multi-depth hydration drops that restore bounce, blur pores, and lock in moisture for 24 continuous hours.",
    ctaPrimary: "EXPLORE ELIXIR",
    ctaSecondary: "VIEW CLINICALS",
    targetHref: "#highlights",
    img: heroDewy2Img,
    stats: [
      { label: "Niacinamide Active", value: "5.0%" },
      { label: "Barrier Moisture Lock", value: "72h" },
      { label: "Non-Comedogenic", value: "100%" },
    ],
  },
  {
    id: "slide-3",
    badge: "RADIANTSILK COMPLEXION",
    title: "SECOND-SKIN COVERAGE",
    subtitle:
      "SilkGlow breathable medium coverage foundation with pure hyaluronic infusion across 24 true-to-life skin undertones.",
    ctaPrimary: "FIND YOUR SHADE",
    ctaSecondary: "SHOP FOUNDATION",
    targetHref: "#highlights",
    img: heroDewy3Img,
    stats: [
      { label: "True Undertones", value: "24 Shades" },
      { label: "Weightless Wear", value: "16h" },
      { label: "Mineral Defense", value: "SPF 30" },
    ],
  },
  {
    id: "slide-4",
    badge: "CUSTOM BEAUTY STUDIO",
    title: "THE GLOW-GETTER REGIMEN",
    subtitle:
      "Curate your 4-step glass skin routine. Enjoy 20% bundle savings and receive a free Mini Glow Balm on all $75+ orders.",
    ctaPrimary: "BUILD YOUR REGIMEN",
    ctaSecondary: "EXPLORE EDITORIAL",
    targetHref: "#routine-studio",
    img: heroDewy4Img,
    stats: [
      { label: "Bundle Discount", value: "20% OFF" },
      { label: "Gift on $75+", value: "Free Balm" },
      { label: "Leaping Bunny", value: "Cruelty-Free" },
    ],
  },
];

// Product Highlights Dataset (6 Products)
export interface ProductItem {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  origPrice: number;
  rating: number;
  reviews: number;
  img: string;
  badge: string;
  category: string;
  shade?: string;
  description?: string;
  benefits?: string[];
}

const productHighlights: ProductItem[] = [
  {
    id: "serum",
    title: "The Dewy Elixir Serum",
    subtitle: "Hydrating multi-depth serum with 5% Niacinamide and Botanical Squalane",
    price: 38.0,
    origPrice: 48.0,
    rating: 4.9,
    reviews: 318,
    img: prodSerumImg,
    badge: "Hero Product",
    category: "Serums & Elixirs",
    description:
      "A concentrated, bouncy serum that drenches skin in multi-molecular weight hyaluronic acid and botanical squalane for that effortless glass-skin gleam.",
    benefits: [
      "5% Niacinamide refines skin texture and minimizes enlarged pores",
      "Triple hyaluronic complex binds 1,000x its weight in deep hydration",
      "Australian Kakadu Plum supplies 55x more Vitamin C than oranges",
    ],
  },
  {
    id: "foundation",
    title: "SilkGlow Radiant Foundation",
    subtitle: "Medium buildable luminous coverage with hyaluronic acid infusion",
    price: 44.0,
    origPrice: 54.0,
    rating: 4.8,
    reviews: 245,
    img: prodFoundationImg,
    badge: "Bestseller",
    category: "Face & Complexion",
    description:
      "Weightless, serum-infused foundation that melts undetectable into skin, evening out tone while diffusing fine lines with light-bending microspheres.",
    benefits: [
      "16-hour breathable wear without creasing or caking",
      "Infused with hyaluronic acid for all-day skin conditioning",
      "Available in 24 skin-adaptive undertones",
    ],
  },
  {
    id: "tint",
    title: "Skin Perfecting Tint SPF 30",
    subtitle: "Lightweight sheer perfecting tint with non-nano mineral sun defense",
    price: 32.0,
    origPrice: 40.0,
    rating: 4.9,
    reviews: 190,
    img: prodTintImg,
    badge: "SPF 30 Defense",
    category: "Skin Tints",
    description:
      "Your effortless weekend skin. Blurs redness, calms the skin barrier with aloe hydrosol, and shields against photo-aging with clean zinc oxide.",
    benefits: [
      "Non-nano zinc oxide mineral broad spectrum SPF 30",
      "Antioxidant-rich Green Tea extract protects against environmental stressors",
      "Gives a fresh, just-walked-out-of-a-facial dewy sheen",
    ],
  },
  {
    id: "blush",
    title: "FlushVibe Silk Blush",
    subtitle: "Airbrushed velvet powder blush with pearlescent light-diffusing mica",
    price: 28.0,
    origPrice: 34.0,
    rating: 4.8,
    reviews: 164,
    img: prodBlushImg,
    badge: "Customer Fave",
    category: "Cheeks & Glow",
    description:
      "A silky, micro-milled cheek pigment infused with squalane that mimics the natural healthy flush of energized, radiant circulation.",
    benefits: [
      "Zero talc, micro-milled botanical pigments for seamless blending",
      "Layerable from a whisper-soft blush to bold sunset cheeks",
      "Ethically sourced shimmer adds multidimensional warmth",
    ],
  },
  {
    id: "lipoil",
    title: "Glaze Peptide Lip Oil",
    subtitle: "High-shine plumping treatment with biomimetic collagen & berry oils",
    price: 24.0,
    origPrice: 30.0,
    rating: 4.9,
    reviews: 182,
    img: prodLipOilImg,
    badge: "New Drop",
    category: "Lips & Balms",
    description:
      "A luxurious hybrid lip oil and plumping gloss that drapes lips in cushiony hydration, reducing fine lines and enhancing natural lip contour.",
    benefits: [
      "Maxi-Lip peptide complex boosts natural volume and contour",
      "Cold-pressed cranberry and camellia seed oils deeply nourish",
      "Non-sticky high-gloss finish with subtle natural vanilla scent",
    ],
  },
  {
    id: "primer",
    title: "Glow Grip Hydrating Primer",
    subtitle: "Illuminating water-gel primer that locks in makeup for 16-hour radiance",
    price: 32.0,
    origPrice: 38.0,
    rating: 4.8,
    reviews: 140,
    img: prodPrimerImg,
    badge: "Essential Prep",
    category: "Prep & Prime",
    description:
      "The ultimate glass-skin canvas. Grips your foundation and skin tint without silicone heaviness, keeping complexion fresh and luminous.",
    benefits: [
      "Formulated with Blue Agave extract for weightless all-day makeup grip",
      "Cannabis sativa seed oil and aloe leaf juice soothe and hydrate",
      "Pore-refining finish with natural pearl luminosity",
    ],
  },
];

// Curated Collections Dataset (4 Looks)
const curatedCollections = [
  {
    id: "everyday",
    title: "THE EVERYDAY GLOW",
    subtitle: "Effortless sheer hydration & naturally radiant dewy finish for everyday wear.",
    tag: "Minimalist Complexion",
    products: "Skin Perfecting Tint + Dewy Elixir + Glaze Lip Oil",
    img: lookEverydayImg,
    btnText: "EXPLORE LOOK",
  },
  {
    id: "sculpted",
    title: "SCULPTED & DEFINED",
    subtitle: "Golden hour warmth, dimensional cheekbones & lifted sun-kissed contours.",
    tag: "Warm Dimensionality",
    products: "SilkGlow Foundation + FlushVibe Blush + Glow Primer",
    img: lookSculptedImg,
    btnText: "EXPLORE LOOK",
  },
  {
    id: "nightout",
    title: "NIGHT OUT VIBE",
    subtitle: "High-impact luminous glass skin, smoldering definition & plumping high-shine lips.",
    tag: "High-Impact Luster",
    products: "The Dewy Elixir + SilkGlow Foundation + Glaze Lip Oil",
    img: lookNightoutImg,
    btnText: "EXPLORE LOOK",
  },
  {
    id: "editorial",
    title: "EDITORIAL LUMINOUS",
    subtitle: "High-fashion dewy glass highlight, wet-look eyelids & sculpted glass reflection.",
    tag: "Studio Luminary",
    products: "Full Glass Skin 4-Step Regimen + Silk Blush",
    img: lookEditorialImg,
    btnText: "EXPLORE LOOK",
  },
];

// UGC Community Reviews Dataset
const ugcReviews = [
  {
    id: "ugc1",
    handle: "@elena.glow",
    name: "Elena R.",
    product: "The Dewy Elixir Serum",
    comment:
      "Gives my skin that real glass-skin hydration without feeling oily or heavy. I get compliments daily on how radiant my complexion looks!",
    img: ugc1Img,
    rating: 5,
    verified: true,
  },
  {
    id: "ugc2",
    handle: "@maya_beauty",
    name: "Maya K.",
    product: "SilkGlow Foundation",
    comment:
      "The shade match is undetectable. It looks like my natural bare skin on its absolute best day. Plus, it never settles into fine lines.",
    img: ugc2Img,
    rating: 5,
    verified: true,
  },
  {
    id: "ugc3",
    handle: "@chloe_vibes",
    name: "Chloe M.",
    product: "FlushVibe Silk Blush",
    comment:
      "Blends like butter into my cheeks. The soft luminous rose tone gives the healthiest youthful flush without glitter chunks.",
    img: ugc3Img,
    rating: 5,
    verified: true,
  },
  {
    id: "ugc4",
    handle: "@sophia.makeup",
    name: "Sophia T.",
    product: "Glow Mini Balm & Routine",
    comment:
      "Obsessed with the routine bundle! The Dewy Elixir under foundation keeps me glowing from 8 AM meetings to late night dinner.",
    img: ugc4Img,
    rating: 5,
    verified: true,
  },
];

// Foundation Shade Swatches
export interface ShadeItem {
  id: string;
  name: string;
  hex: string;
  undertone: "Warm" | "Neutral" | "Olive" | "Rich";
  depth: string;
}

const shadeOptions: ShadeItem[] = [
  { id: "s10", name: "Fair Neutral 10", hex: "#fbe8dc", undertone: "Neutral", depth: "Fair" },
  { id: "s20", name: "Light Warm 20", hex: "#f4dac4", undertone: "Warm", depth: "Light" },
  { id: "s30", name: "Medium Olive 30", hex: "#deb897", undertone: "Olive", depth: "Medium" },
  { id: "s40", name: "Tan Warm Honey 40", hex: "#c49267", undertone: "Warm", depth: "Tan" },
  { id: "s50", name: "Deep Rich Bronze 50", hex: "#8c5636", undertone: "Rich", depth: "Deep" },
  { id: "s60", name: "Espresso Rich 60", hex: "#543321", undertone: "Rich", depth: "Rich" },
];

export function GlowCartBeauty() {
  // Shopping Cart & Wishlist State
  const [cart, setCart] = useState<{ [id: string]: number }>({
    serum: 1,
    blush: 1,
  });
  const [wishlist, setWishlist] = useState<{ [id: string]: boolean }>({
    foundation: true,
  });

  // Hero Carousel State
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);

  // UI state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [isShadeModalOpen, setIsShadeModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [selectedShade, setSelectedShade] = useState<ShadeItem>(shadeOptions[1]);
  const [activeUndertoneFilter, setActiveUndertoneFilter] = useState<string>("All");

  // Interactive Glass Skin Routine Builder
  const [bundlePrimer, setBundlePrimer] = useState(true);
  const [bundleSerum, setBundleSerum] = useState(true);
  const [bundleFoundation, setBundleFoundation] = useState(true);
  const [bundleBlush, setBundleBlush] = useState(true);

  // Hero Carousel auto-advance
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
    const p = productHighlights.find((item) => item.id === productId);
    showToast(`Added ${p ? p.title : "item"} to your beauty bag!`);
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
      const nextVal = !prev[productId];
      const p = productHighlights.find((item) => item.id === productId);
      if (nextVal) {
        showToast(`Saved ${p ? p.title : "item"} to wishlist!`);
      } else {
        showToast(`Removed from wishlist`);
      }
      return { ...prev, [productId]: nextVal };
    });
  };

  // Routine calculations
  const routineSelectedProducts = [
    { selected: bundlePrimer, price: 32.0, name: "Glow Grip Primer", icon: "💧" },
    { selected: bundleSerum, price: 38.0, name: "The Dewy Elixir Serum", icon: "✨" },
    { selected: bundleFoundation, price: 44.0, name: "SilkGlow Foundation", icon: "🎨" },
    { selected: bundleBlush, price: 28.0, name: "FlushVibe Silk Blush", icon: "🌸" },
  ];

  const routineItemsCount = routineSelectedProducts.filter((p) => p.selected).length;
  const routineOriginalPrice = routineSelectedProducts
    .filter((p) => p.selected)
    .reduce((sum, p) => sum + p.price, 0);
  const routineDiscount = routineItemsCount >= 3 ? 0.2 : 0;
  const routineDiscountedPrice = routineOriginalPrice * (1 - routineDiscount);

  // Cart subtotal calculation
  const cartSubtotal = Object.entries(cart).reduce((sum, [id, qty]) => {
    const prod = productHighlights.find((p) => p.id === id);
    if (prod) return sum + prod.price * qty;
    if (id === "glass-routine") return sum + 113.6 * qty;
    if (id === "mini-balm") return sum + 0;
    return sum;
  }, 0);

  // Modal ESC key & scroll locking
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCartOpen(false);
        setIsWishlistOpen(false);
        setMobileMenuOpen(false);
        setSelectedProduct(null);
        setIsShadeModalOpen(false);
        setIsSearchModalOpen(false);
      }
    };
    const isAnyModalOpen =
      isCartOpen ||
      isWishlistOpen ||
      mobileMenuOpen ||
      selectedProduct !== null ||
      isShadeModalOpen ||
      isSearchModalOpen;

    if (isAnyModalOpen) {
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
    isShadeModalOpen,
    isSearchModalOpen,
  ]);

  // Filtered shades
  const filteredShades =
    activeUndertoneFilter === "All"
      ? shadeOptions
      : shadeOptions.filter((s) => s.undertone === activeUndertoneFilter);

  // Search filtered products
  const searchedProducts = productHighlights.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="gc-site" id="top" tabIndex={-1}>
      <style>{pageStyles}</style>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="gc-toast" role="alert">
          <Sparkles size={16} className="text-gold" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Announcement Bar */}
      <div className="gc-announcement-bar">
        <div className="gc-wrap gc-announcement-inner">
          <Link to="/e-commerce" className="gc-announcement-back">
            ← <span>Directory</span>
          </Link>
          <div className="gc-announcement-center">
            <Sparkles size={13} className="text-gold inline mr-1" />
            <span>
              <strong>GLOW SOCIETY EXCLUSIVE:</strong> Complimentary Mini Glow Balm + Free US
              Shipping on $75+ orders
            </span>
          </div>
          <button
            className="gc-announcement-pill"
            onClick={() => setIsShadeModalOpen(true)}
          >
            Find My Shade ✦
          </button>
        </div>
      </div>

      {/* Main Header Navbar */}
      <header className="gc-header">
        <div className="gc-wrap gc-header-top">
          {/* Mobile Menu Toggle */}
          <button
            className="gc-header-btn gc-mobile-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Centered Brand Title */}
          <a href="#top" className="gc-brand">
            <span className="gc-brand-title">GlowCart</span>
            <span className="gc-brand-sub">Beauty • Glass Skin</span>
          </a>

          {/* Right Utility Actions (Clean on desktop; deduplicated on mobile) */}
          <div className="gc-nav-actions">
            <button
              className="gc-header-btn gc-header-search"
              onClick={() => setIsSearchModalOpen(true)}
              aria-label="Search cosmetics & skincare"
            >
              <Search size={19} />
            </button>

            <button
              className="gc-header-shades-btn"
              onClick={() => setIsShadeModalOpen(true)}
              aria-label="Shade Finder"
            >
              <span>Shade Lab</span>
            </button>

            <button
              className="gc-header-btn gc-header-wishlist"
              onClick={() => setIsWishlistOpen(true)}
              aria-label="Saved Items"
            >
              <div className="gc-badge-wrap">
                <Heart size={19} />
                {totalWishlistCount > 0 && <span className="gc-badge">{totalWishlistCount}</span>}
              </div>
            </button>

            <button
              className="gc-header-btn gc-header-cart"
              onClick={() => setIsCartOpen(true)}
              aria-label="Shopping Bag"
            >
              <div className="gc-badge-wrap">
                <ShoppingBag size={19} />
                <span className="gc-badge">{totalCartCount}</span>
              </div>
            </button>
          </div>
        </div>

        {/* Subnav Category Links (Desktop) */}
        <nav className="gc-subnav">
          <div className="gc-wrap gc-subnav-inner">
            <a href="#highlights" className="gc-sublink">New Arrivals</a>
            <a
              href="#shade-finder"
              className="gc-sublink"
              onClick={(e) => {
                e.preventDefault();
                setIsShadeModalOpen(true);
              }}
            >
              Complexion Lab
            </a>
            <a href="#routine-studio" className="gc-sublink">Glass Skin Regimen</a>
            <a href="#collections" className="gc-sublink">Curated Looks</a>
            <a href="#spotlight" className="gc-sublink">The Dewy Elixir</a>
            <a href="#society" className="gc-sublink">#GlowCartSociety</a>
          </div>
        </nav>
      </header>

      {/* Off-Canvas Mobile Drawer */}
      <div
        className={`gc-drawer-overlay ${mobileMenuOpen ? "open" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
      />
      <div className={`gc-mobile-drawer ${mobileMenuOpen ? "open" : ""}`}>
        <div className="gc-drawer-head">
          <div className="gc-brand">
            <span className="gc-brand-title">GlowCart</span>
            <span className="gc-brand-sub">Beauty</span>
          </div>
          <button className="gc-close-btn" onClick={() => setMobileMenuOpen(false)}>
            <X size={22} />
          </button>
        </div>

        <div className="gc-drawer-links">
          <a
            href="#highlights"
            className="gc-drawer-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>New Arrivals & Bestsellers</span>
            <ChevronRight size={16} />
          </a>
          <button
            className="gc-drawer-link gc-drawer-btn-link"
            onClick={() => {
              setMobileMenuOpen(false);
              setIsShadeModalOpen(true);
            }}
          >
            <span>SilkGlow Shade Matcher</span>
            <ChevronRight size={16} />
          </button>
          <a
            href="#routine-studio"
            className="gc-drawer-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>Glass Skin Routine Studio</span>
            <ChevronRight size={16} />
          </a>
          <a
            href="#collections"
            className="gc-drawer-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>Curated Editorial Looks</span>
            <ChevronRight size={16} />
          </a>
          <a
            href="#spotlight"
            className="gc-drawer-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>The Dewy Elixir Spotlight</span>
            <ChevronRight size={16} />
          </a>
          <a
            href="#society"
            className="gc-drawer-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>Community Gallery (#GlowCartSociety)</span>
            <ChevronRight size={16} />
          </a>
        </div>

        <div className="gc-drawer-footer">
          <button
            className="gc-btn-black full-w"
            onClick={() => {
              setMobileMenuOpen(false);
              setIsShadeModalOpen(true);
            }}
          >
            Take Complexion Diagnostic
          </button>
        </div>
      </div>

      {/* =========================================================================
         INTERACTIVE HEADER HERO CAROUSEL (4 Botanical Luxury Slides)
         ========================================================================= */}
      <section
        className="gc-hero-carousel-section"
        onMouseEnter={() => setIsCarouselPaused(true)}
        onMouseLeave={() => setIsCarouselPaused(false)}
        onTouchStart={() => setIsCarouselPaused(true)}
        onTouchEnd={() => setIsCarouselPaused(false)}
      >
        <div className="gc-carousel-viewport">
          {heroSlides.map((slide, idx) => {
            const isActive = idx === currentHeroSlide;
            return (
              <div
                key={slide.id}
                className={`gc-carousel-slide ${isActive ? "active" : ""}`}
                aria-hidden={!isActive}
              >
                <div className="gc-carousel-bg-visual">
                  <img src={slide.img} alt={slide.title} />
                  <div className="gc-carousel-vignette" />
                </div>

                <div className="gc-wrap gc-carousel-content">
                  <div className="gc-carousel-copy-card">
                    <span className="gc-hero-badge">
                      <Sparkles size={13} className="text-gold" />
                      {slide.badge}
                    </span>

                    <h1 className="gc-hero-title">{slide.title}</h1>
                    <p className="gc-hero-sub">{slide.subtitle}</p>

                    <div className="gc-hero-actions">
                      <a href={slide.targetHref} className="gc-btn-black">
                        {slide.ctaPrimary}
                      </a>
                      <button
                        onClick={() => setIsShadeModalOpen(true)}
                        className="gc-btn-secondary"
                      >
                        {slide.ctaSecondary}
                      </button>
                    </div>

                    <div className="gc-hero-stats-row">
                      {slide.stats.map((st, sIdx) => (
                        <div key={sIdx} className="gc-hero-stat-item">
                          <strong className="gc-stat-val">{st.value}</strong>
                          <span className="gc-stat-lbl">{st.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Floating Glassmorphic Navigation Arrows */}
          <button
            className="gc-carousel-arrow left"
            onClick={prevHeroSlide}
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            className="gc-carousel-arrow right"
            onClick={nextHeroSlide}
            aria-label="Next slide"
          >
            <ChevronRight size={24} />
          </button>

          {/* Indicator Progress Dots */}
          <div className="gc-carousel-pagination">
            {heroSlides.map((_, dotIdx) => (
              <button
                key={dotIdx}
                className={`gc-carousel-dot ${dotIdx === currentHeroSlide ? "active" : ""}`}
                onClick={() => setCurrentHeroSlide(dotIdx)}
                aria-label={`Go to slide ${dotIdx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CORE TRUST & VALUE (3 Icon Badges) */}
      <section className="gc-trust-section">
        <div className="gc-wrap">
          <div className="gc-trust-grid">
            <div className="gc-trust-card">
              <div className="gc-trust-icon-box">
                <Leaf size={26} />
              </div>
              <div>
                <h3>100% CLEAN & BOTANICAL</h3>
                <p>Formulated without parabens, phthalates, synthetic fragrance, or silicones.</p>
              </div>
            </div>

            <div className="gc-trust-card">
              <div className="gc-trust-icon-box">
                <ShieldCheck size={26} />
              </div>
              <div>
                <h3>DERMATOLOGIST CLINICALS</h3>
                <p>96% reported immediate dewy bounce and improved moisture barrier retention.</p>
              </div>
            </div>

            <div className="gc-trust-card">
              <div className="gc-trust-icon-box">
                <RefreshCw size={26} />
              </div>
              <div>
                <h3>SUSTAINABLE LUXURY</h3>
                <p>100% recyclable frosted amber glass bottles with FSC certified paper cartons.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT HIGHLIGHTS (6 Products Catalog Grid) */}
      <section className="gc-section gc-highlights-section" id="highlights">
        <div className="gc-wrap">
          <div className="gc-section-head text-center">
            <span className="gc-eyebrow">CURATED HERO ROSTER</span>
            <h2 className="gc-section-title">Clean Beauty & Glass-Skin Formulations</h2>
            <p className="gc-sub">
              Dermatologist-tested skincare-makeup hybrids designed for natural luminosity and skin health.
            </p>
          </div>

          <div className="gc-products-grid">
            {productHighlights.map((prod) => (
              <div
                key={prod.id}
                className="gc-product-card"
                onClick={() => setSelectedProduct(prod)}
              >
                <div className="gc-prod-img-box">
                  <span className="gc-prod-badge">{prod.badge}</span>
                  <img src={prod.img} alt={prod.title} loading="lazy" />
                  <button
                    className={`gc-wish-btn ${wishlist[prod.id] ? "active" : ""}`}
                    onClick={(e) => handleToggleWishlist(prod.id, e)}
                    aria-label="Add to wishlist"
                  >
                    <Heart
                      size={16}
                      fill={wishlist[prod.id] ? "var(--gc-heart-active, #181a1b)" : "none"}
                      color={wishlist[prod.id] ? "var(--gc-heart-active, #181a1b)" : "var(--gc-text-muted, #78716c)"}
                    />
                  </button>
                </div>

                <div className="gc-prod-body">
                  <span className="gc-prod-cat">{prod.category}</span>
                  <h3 className="gc-prod-title">{prod.title}</h3>
                  <p className="gc-prod-desc">{prod.subtitle}</p>

                  <div className="gc-prod-rating-row">
                    <span className="gc-stars">★★★★★</span>
                    <span className="gc-rating-val">{prod.rating}</span>
                    <span className="gc-rating-count">({prod.reviews})</span>
                  </div>

                  <div className="gc-prod-price-row">
                    <strong className="gc-prod-price">${prod.price.toFixed(2)}</strong>
                    <span className="gc-prod-orig">${prod.origPrice.toFixed(2)}</span>
                  </div>

                  <div className="gc-prod-action-row">
                    <button
                      className="gc-btn-quick-add"
                      onClick={(e) => handleAddToCart(prod.id, e)}
                    >
                      ADD TO BAG
                    </button>
                    <button
                      className="gc-btn-quick-view"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProduct(prod);
                      }}
                    >
                      DETAILS
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROMOTIONAL RHYTHM / LAUNCH OFFER BANNER */}
      <section className="gc-promo-section">
        <div className="gc-wrap">
          <div className="gc-promo-card">
            <div className="gc-promo-copy">
              <span className="gc-promo-eyebrow">✦ LIMITED EDITION LAUNCH GIFT</span>
              <h2>Complimentary Mini Glow Balm on Orders $75+</h2>
              <p>
                Infused with rosehip oil and shea butter, this multitasking balm delivers instant dewy
                luminosity to cheekbones, lips, and dry cuticles.
              </p>
              <div className="gc-promo-actions">
                <button
                  onClick={() => {
                    showToast("Added Mini Glow Balm gift to bag!");
                    setCart((prev) => ({ ...prev, "mini-balm": 1 }));
                    setIsCartOpen(true);
                  }}
                  className="gc-btn-black-sm"
                >
                  CLAIM GIFT IN BAG
                </button>
                <a href="#routine-studio" className="gc-btn-outline-dark">
                  VIEW BUNDLE DEALS
                </a>
              </div>
            </div>

            <div className="gc-promo-visual">
              <img src={promoBalmImg} alt="Mini Glow Balm jar and boxed set" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* CURATED EDITORIAL LOOKS (4 Vertical Cards) */}
      <section className="gc-section gc-collections-section" id="collections">
        <div className="gc-wrap">
          <div className="gc-section-head text-center">
            <span className="gc-eyebrow">THE EDITORIAL PORTFOLIO</span>
            <h2 className="gc-section-title">Curated Glass-Skin Looks</h2>
            <p className="gc-sub">
              Tap any look to discover the exact shade pairings and application techniques used by our artists.
            </p>
          </div>

          <div className="gc-curated-grid">
            {curatedCollections.map((col) => (
              <div key={col.id} className="gc-curated-card">
                <div className="gc-curated-img-wrap">
                  <img src={col.img} alt={col.title} loading="lazy" />
                  <div className="gc-curated-gradient" />
                </div>

                <div className="gc-curated-overlay">
                  <span className="gc-curated-tag">{col.tag}</span>
                  <h3>{col.title}</h3>
                  <p className="gc-curated-p">{col.subtitle}</p>
                  <small className="gc-curated-products">{col.products}</small>
                  <button
                    onClick={() => {
                      showToast(`Added ${col.title} bundle essentials to your bag!`);
                      handleAddToCart("serum");
                      handleAddToCart("blush");
                      setIsCartOpen(true);
                    }}
                    className="gc-btn-outline-white"
                  >
                    SHOP THIS LOOK
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCT SPOTLIGHT */}
      <section className="gc-section gc-spotlight-section" id="spotlight">
        <div className="gc-wrap">
          <div className="gc-spotlight-card">
            <div className="gc-spotlight-img">
              <img
                src={spotlightElixirImg}
                alt="The Dewy Elixir Serum on luminous silk surface"
                loading="lazy"
              />
            </div>

            <div className="gc-spotlight-body">
              <span className="gc-eyebrow">FORMULA SPOTLIGHT</span>
              <h3 className="gc-spotlight-title">The Dewy Elixir Serum</h3>
              <p className="gc-spotlight-desc">
                Our flagship liquid light concentrate formulated with 5% Niacinamide, multi-depth hyaluronic
                acid, and cold-pressed sugarcane squalane. Clinically proven to increase epidermal hydration by
                +148% in under 30 minutes.
              </p>

              <div className="gc-spotlight-ingredients-grid">
                <div className="gc-ing-pill">✓ Hyaluronic Acid Multi-Depth Complex</div>
                <div className="gc-ing-pill">✓ Niacinamide 5% Pore Refiner</div>
                <div className="gc-ing-pill">✓ Plant-Derived Sugarcane Squalane</div>
                <div className="gc-ing-pill">✓ Australian Kakadu Plum (Vit C)</div>
              </div>

              <div className="gc-spotlight-price-row">
                <strong className="gc-spotlight-price">$38.00</strong>
                <span className="gc-spotlight-subtext">Free shipping on orders $50+</span>
              </div>

              <div className="gc-spotlight-buttons">
                <button
                  onClick={() => {
                    handleAddToCart("serum");
                    setIsCartOpen(true);
                  }}
                  className="gc-btn-black"
                >
                  ADD ELIXIR TO BAG • $38.00
                </button>
                <button
                  onClick={() => setSelectedProduct(productHighlights[0])}
                  className="gc-btn-outline-dark"
                >
                  VIEW FORMULA SPECS
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE GLASS SKIN ROUTINE BUNDLE BUILDER */}
      <section className="gc-section gc-bundle-section" id="routine-studio">
        <div className="gc-wrap">
          <div className="gc-section-head text-center">
            <span className="gc-eyebrow">CUSTOM RADIANCE LAB</span>
            <h2 className="gc-section-title">Build Your 4-Step Glass Skin Regimen</h2>
            <p className="gc-sub">
              Select your customized formula layers. Select 3 or more products to receive an automatic{" "}
              <strong>20% bundle discount</strong>.
            </p>
          </div>

          <div className="gc-bundle-grid">
            {/* Left Steps Selection */}
            <div className="gc-bundle-steps">
              <label className={`gc-bundle-item ${bundlePrimer ? "active" : ""}`}>
                <input
                  type="checkbox"
                  checked={bundlePrimer}
                  onChange={(e) => setBundlePrimer(e.target.checked)}
                />
                <div className="gc-bundle-item-content">
                  <div className="gc-bundle-item-header">
                    <strong>Step 1: Glow Grip Hydrating Primer</strong>
                    <span className="gc-bundle-item-price">$32.00</span>
                  </div>
                  <small>Preps skin barrier and locks in dewy foundation for 16h wear.</small>
                </div>
              </label>

              <label className={`gc-bundle-item ${bundleSerum ? "active" : ""}`}>
                <input
                  type="checkbox"
                  checked={bundleSerum}
                  onChange={(e) => setBundleSerum(e.target.checked)}
                />
                <div className="gc-bundle-item-content">
                  <div className="gc-bundle-item-header">
                    <strong>Step 2: The Dewy Elixir Serum</strong>
                    <span className="gc-bundle-item-price">$38.00</span>
                  </div>
                  <small>5% Niacinamide + Kakadu Plum extract for instant bounce & moisture.</small>
                </div>
              </label>

              <label className={`gc-bundle-item ${bundleFoundation ? "active" : ""}`}>
                <input
                  type="checkbox"
                  checked={bundleFoundation}
                  onChange={(e) => setBundleFoundation(e.target.checked)}
                />
                <div className="gc-bundle-item-content">
                  <div className="gc-bundle-item-header">
                    <strong>Step 3: SilkGlow Radiant Foundation</strong>
                    <span className="gc-bundle-item-price">$44.00</span>
                  </div>
                  <small>
                    Shade: {selectedShade.name} ({selectedShade.undertone}) • Weightless second-skin luminosity.
                  </small>
                </div>
              </label>

              <label className={`gc-bundle-item ${bundleBlush ? "active" : ""}`}>
                <input
                  type="checkbox"
                  checked={bundleBlush}
                  onChange={(e) => setBundleBlush(e.target.checked)}
                />
                <div className="gc-bundle-item-content">
                  <div className="gc-bundle-item-header">
                    <strong>Step 4: FlushVibe Silk Blush</strong>
                    <span className="gc-bundle-item-price">$28.00</span>
                  </div>
                  <small>Shade: Soft Petal • Light-reflecting pearlescent cheek tint.</small>
                </div>
              </label>
            </div>

            {/* Right Summary & Tray */}
            <div className="gc-bundle-summary">
              <h3>YOUR CUSTOM RADIANCE SPEC</h3>

              <div className="gc-bundle-tray">
                <span className="gc-tray-label">Selected Layer Tray:</span>
                <div className="gc-tray-items">
                  {routineSelectedProducts.map((p, i) => (
                    <span
                      key={i}
                      className={`gc-tray-tag ${p.selected ? "active" : "inactive"}`}
                    >
                      {p.icon} {p.name.split(" ")[0]}
                    </span>
                  ))}
                </div>
              </div>

              <div className="gc-sum-row">
                <span>Selected Items:</span>
                <strong>{routineItemsCount} of 4 Products</strong>
              </div>
              <div className="gc-sum-row">
                <span>Total Retail Value:</span>
                <span className="gc-strike">${routineOriginalPrice.toFixed(2)}</span>
              </div>
              <div className={`gc-sum-row ${routineItemsCount >= 3 ? "highlight" : ""}`}>
                <span>Bundle Savings (20%):</span>
                <span>
                  {routineItemsCount >= 3
                    ? `-$${(routineOriginalPrice * 0.2).toFixed(2)}`
                    : "Select 3+ items for 20% off"}
                </span>
              </div>
              <div className="gc-sum-total-row">
                <span>Bundle Total:</span>
                <strong>${routineDiscountedPrice.toFixed(2)}</strong>
              </div>

              <button
                disabled={routineItemsCount === 0}
                onClick={() => {
                  setCart((prev) => ({
                    ...prev,
                    "glass-routine": (prev["glass-routine"] || 0) + 1,
                  }));
                  showToast("Glass Skin Routine Bundle added to your beauty bag!");
                  setIsCartOpen(true);
                }}
                className="gc-btn-black full-w mt-3"
              >
                ADD COMPLETE ROUTINE ({routineItemsCount} ITEMS)
              </button>

              <p className="gc-bundle-guarantee">
                ✓ 30-Day Happiness Guarantee • Free Returns • Clean Beauty Certified
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AS SEEN ON YOU / COMMUNITY GALLERY */}
      <section className="gc-section gc-ugc-section" id="society">
        <div className="gc-wrap">
          <div className="gc-section-head text-center">
            <span className="gc-eyebrow">#GLOWCARTSOCIETY</span>
            <h2 className="gc-section-title">Real Skin, Unretouched Dew</h2>
            <p className="gc-sub">
              Explore authentic selfies, daily layering rituals, and unfiltered wear tests from our clean beauty
              community.
            </p>
          </div>

          <div className="gc-ugc-grid">
            {ugcReviews.map((rev) => (
              <div key={rev.id} className="gc-ugc-card">
                <div className="gc-ugc-img">
                  <img src={rev.img} alt={rev.name} loading="lazy" />
                  <span className="gc-ugc-verified">Verified Buyer</span>
                </div>
                <div className="gc-ugc-body">
                  <div className="gc-stars-row">{"★★★★★"}</div>
                  <strong className="gc-ugc-handle">{rev.handle}</strong>
                  <span className="gc-ugc-product">{rev.product}</span>
                  <p>"{rev.comment}"</p>
                  <button
                    onClick={() => {
                      showToast(`Matching routine used by ${rev.name}`);
                      handleAddToCart("serum");
                    }}
                    className="gc-btn-ugc-shop"
                  >
                    SHOP THIS GLOW
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="gc-footer">
        <div className="gc-wrap gc-footer-grid">
          {/* Col 1: Brand & Bio */}
          <div className="gc-footer-col">
            <span className="gc-brand-title">GLOWCART</span>
            <span className="gc-brand-sub">Beauty</span>
            <p className="gc-footer-bio">
              Clean, botanical skincare-makeup hybrids crafted with clinical actives and ethical ingredients
              for healthy, luminous glass skin.
            </p>
            <p className="gc-footer-handle">@GlowCartSociety • #GlassSkinRoutine</p>
          </div>

          {/* Col 2: Newsletter */}
          <div className="gc-footer-col">
            <h4>JOIN THE GLOW SOCIETY</h4>
            <p className="gc-footer-desc">
              Subscribe for early access to product drops, shade consultations, and private 15% VIP discounts.
            </p>
            <form
              className="gc-news-form"
              onSubmit={(e) => {
                e.preventDefault();
                showToast("Welcome to Glow Society! Use code GLOW15 for 15% off.");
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

          {/* Col 3: Customer Care */}
          <div className="gc-footer-col">
            <h4>CUSTOMER CARE</h4>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                showToast("Support team: care@glowcartbeauty.com");
              }}
            >
              Contact Support
            </a>
            <button
              className="gc-footer-link-btn"
              onClick={() => setIsShadeModalOpen(true)}
            >
              Virtual Shade Consultation
            </button>
            <a
              href="#shipping"
              onClick={(e) => {
                e.preventDefault();
                showToast("Free 2-day delivery on orders $75+");
              }}
            >
              Shipping & Track Order
            </a>
            <a
              href="#returns"
              onClick={(e) => {
                e.preventDefault();
                showToast("Free 30-day returns with pre-paid labels");
              }}
            >
              30-Day Happiness Guarantee
            </a>
          </div>
        </div>

        {/* Subfooter */}
        <div className="gc-subfooter">
          <div className="gc-wrap gc-subfooter-inner">
            <p>Copyright © 2026 GlowCart Beauty Inc. All Rights Reserved. Clean & Cruelty-Free.</p>
            <div className="gc-subfooter-links">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
              <span>Accessibility</span>
            </div>
          </div>
        </div>
      </footer>

      {/* =========================================================================
         STICKY MOBILE BOTTOM NAVIGATION BAR (Thumb-Accessible Controls)
         ========================================================================= */}
      <nav className="gc-mobile-bottom-nav" aria-label="Mobile Bottom Navigation">
        <a href="#highlights" className="gc-bottom-item" aria-label="Shop All Products">
          <Package size={20} />
          <span>Shop</span>
        </a>

        <button
          className="gc-bottom-item"
          onClick={() => setIsShadeModalOpen(true)}
          aria-label="Find Your Foundation Shade"
        >
          <Sparkles size={20} />
          <span>Shades</span>
        </button>

        <a
          href="#routine-studio"
          className="gc-bottom-item gc-bottom-highlight"
          aria-label="Build Glass Skin Regimen"
        >
          <Sliders size={20} />
          <span>Routine</span>
        </a>

        <button
          className="gc-bottom-item"
          onClick={() => setIsWishlistOpen(true)}
          aria-label="View Saved Items"
        >
          <div className="gc-bottom-badge-wrap">
            <Heart size={20} />
            {totalWishlistCount > 0 && <span className="gc-bottom-badge">{totalWishlistCount}</span>}
          </div>
          <span>Saved</span>
        </button>

        <button
          className="gc-bottom-item"
          onClick={() => setIsCartOpen(true)}
          aria-label="View Shopping Bag"
        >
          <div className="gc-bottom-badge-wrap">
            <ShoppingBag size={20} />
            {totalCartCount > 0 && <span className="gc-bottom-badge">{totalCartCount}</span>}
          </div>
          <span>Bag</span>
        </button>
      </nav>

      {/* =========================================================================
         SLIDE-OUT CART DRAWER
         ========================================================================= */}
      <div
        className={`gc-drawer-overlay ${isCartOpen ? "open" : ""}`}
        onClick={() => setIsCartOpen(false)}
      />
      <div className={`gc-cart-drawer ${isCartOpen ? "open" : ""}`}>
        <div className="gc-cart-head">
          <h3>SHOPPING BAG ({totalCartCount})</h3>
          <button onClick={() => setIsCartOpen(false)} aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        {/* Free Gift / Shipping Progress Tracker */}
        <div className="gc-cart-progress-box">
          <div className="gc-cart-progress-label">
            {cartSubtotal >= 75 ? (
              <span className="text-green">
                <CheckCircle2 size={14} className="inline mr-1" />
                You unlocked FREE Shipping & Mini Glow Balm!
              </span>
            ) : (
              <span>
                Add <strong>${(75 - cartSubtotal).toFixed(2)}</strong> more for Free Gift & Shipping!
              </span>
            )}
          </div>
          <div className="gc-cart-progress-bar">
            <div
              className="gc-cart-progress-fill"
              style={{ width: `${Math.min(100, (cartSubtotal / 75) * 100)}%` }}
            />
          </div>
        </div>

        <div className="gc-cart-body">
          {totalCartCount > 0 ? (
            <div className="gc-cart-list">
              {Object.entries(cart).map(([id, qty]) => {
                const prod = productHighlights.find((p) => p.id === id);
                const isMiniBalm = id === "mini-balm";
                const isBundle = id === "glass-routine";

                let title = prod
                  ? prod.title
                  : isMiniBalm
                  ? "Mini Glow Balm (Launch Gift)"
                  : "Glass Skin Routine Bundle (4 Items)";
                let price = prod ? prod.price : isMiniBalm ? 0 : 113.6;
                let img = prod ? prod.img : isMiniBalm ? promoBalmImg : heroDewy1Img;

                return (
                  <div key={id} className="gc-cart-item">
                    <img src={img} alt={title} />
                    <div className="gc-cart-item-info">
                      <h4>{title}</h4>
                      <strong>{price === 0 ? "FREE" : `$${(price * qty).toFixed(2)}`}</strong>

                      {!isMiniBalm ? (
                        <div className="gc-cart-qty-row">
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
                            className="gc-trash-link"
                            onClick={() => handleRemoveFromCart(id)}
                            aria-label="Remove item"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ) : (
                        <button
                          className="gc-trash-link mt-1"
                          onClick={() => handleRemoveFromCart(id)}
                        >
                          Remove gift
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="gc-empty-cart">
              <ShoppingBag size={48} className="text-muted" />
              <h4>Your beauty bag is empty</h4>
              <p>Explore The Dewy Elixir serum and SilkGlow radiant foundation.</p>
              <button
                className="gc-btn-black-sm mt-3"
                onClick={() => {
                  setIsCartOpen(false);
                  handleAddToCart("serum");
                }}
              >
                Add The Dewy Elixir
              </button>
            </div>
          )}
        </div>

        {totalCartCount > 0 && (
          <div className="gc-cart-foot">
            <div className="gc-cart-total-row">
              <span>Estimated Subtotal:</span>
              <strong>${cartSubtotal.toFixed(2)}</strong>
            </div>
            <p className="gc-shipping-calc">
              Tax calculated at checkout. 30-Day risk-free return guarantee.
            </p>
            <button
              onClick={() => {
                setIsCartOpen(false);
                showToast("Proceeding to Secure Beauty Checkout...");
              }}
              className="gc-btn-black full-w"
            >
              PROCEED TO CHECKOUT • ${cartSubtotal.toFixed(2)}
            </button>
          </div>
        )}
      </div>

      {/* =========================================================================
         WISHLIST DRAWER
         ========================================================================= */}
      <div
        className={`gc-drawer-overlay ${isWishlistOpen ? "open" : ""}`}
        onClick={() => setIsWishlistOpen(false)}
      />
      <div className={`gc-cart-drawer ${isWishlistOpen ? "open" : ""}`}>
        <div className="gc-cart-head">
          <h3>SAVED BEAUTY ({totalWishlistCount})</h3>
          <button onClick={() => setIsWishlistOpen(false)} aria-label="Close wishlist">
            <X size={20} />
          </button>
        </div>

        <div className="gc-cart-body">
          {totalWishlistCount > 0 ? (
            <div className="gc-cart-list">
              {Object.entries(wishlist)
                .filter(([_, active]) => active)
                .map(([id]) => {
                  const prod = productHighlights.find((p) => p.id === id);
                  if (!prod) return null;
                  return (
                    <div key={id} className="gc-cart-item">
                      <img src={prod.img} alt={prod.title} />
                      <div className="gc-cart-item-info">
                        <h4>{prod.title}</h4>
                        <strong>${prod.price.toFixed(2)}</strong>
                        <div className="gc-wishlist-action-row">
                          <button
                            className="gc-btn-black-sm"
                            onClick={() => {
                              handleAddToCart(id);
                              handleToggleWishlist(id);
                            }}
                          >
                            MOVE TO BAG
                          </button>
                          <button
                            className="gc-trash-link"
                            onClick={() => handleToggleWishlist(id)}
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
            <div className="gc-empty-cart">
              <Heart size={48} className="text-muted" />
              <h4>No items saved yet</h4>
              <p>Tap the heart icon on any product to save it to your wishlist.</p>
            </div>
          )}
        </div>
      </div>

      {/* =========================================================================
         QUICK VIEW PRODUCT MODAL
         ========================================================================= */}
      {selectedProduct && (
        <div className="gc-modal-backdrop" onClick={() => setSelectedProduct(null)}>
          <div className="gc-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              className="gc-modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
            >
              <X size={20} />
            </button>

            <div className="gc-modal-grid">
              <div className="gc-modal-img">
                <img src={selectedProduct.img} alt={selectedProduct.title} />
              </div>

              <div className="gc-modal-info">
                <span className="gc-pill">{selectedProduct.category}</span>
                <h2>{selectedProduct.title}</h2>
                <p className="gc-modal-desc">{selectedProduct.subtitle}</p>

                <div className="gc-modal-price-row">
                  <strong>${selectedProduct.price.toFixed(2)}</strong>
                  <span>${selectedProduct.origPrice.toFixed(2)}</span>
                  <span className="gc-modal-discount-pill">
                    Save $
                    {(selectedProduct.origPrice - selectedProduct.price).toFixed(2)}
                  </span>
                </div>

                <p className="gc-modal-body-text">
                  {selectedProduct.description ||
                    "Clinically proven clean beauty formulation infused with botanical squalane and active antioxidants."}
                </p>

                <div className="gc-features-list">
                  {selectedProduct.benefits ? (
                    selectedProduct.benefits.map((b, bIdx) => (
                      <div key={bIdx}>
                        <Check size={14} className="text-gold" /> {b}
                      </div>
                    ))
                  ) : (
                    <>
                      <div>
                        <Check size={14} className="text-gold" /> Clean, Plant-Powered Active Formula
                      </div>
                      <div>
                        <Check size={14} className="text-gold" /> Non-Comedogenic & Dermatologist
                        Tested
                      </div>
                      <div>
                        <Check size={14} className="text-gold" /> 100% Recyclable Glass & FSC
                        Cartons
                      </div>
                    </>
                  )}
                </div>

                <div className="gc-modal-action-row">
                  <button
                    className="gc-btn-black full-w"
                    onClick={() => {
                      handleAddToCart(selectedProduct.id);
                      setSelectedProduct(null);
                    }}
                  >
                    ADD TO BAG • ${selectedProduct.price.toFixed(2)}
                  </button>
                  <button
                    className="gc-btn-wishlist-toggle"
                    onClick={(e) => handleToggleWishlist(selectedProduct.id, e)}
                  >
                    <Heart
                      size={18}
                      fill={wishlist[selectedProduct.id] ? "var(--gc-heart-active, #181a1b)" : "none"}
                      color={wishlist[selectedProduct.id] ? "var(--gc-heart-active, #181a1b)" : "var(--gc-text-muted, #78716c)"}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
         SILKGLOW SHADE FINDER LAB MODAL
         ========================================================================= */}
      {isShadeModalOpen && (
        <div className="gc-modal-backdrop" onClick={() => setIsShadeModalOpen(false)}>
          <div
            className="gc-modal-card gc-shade-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="gc-modal-close"
              onClick={() => setIsShadeModalOpen(false)}
              aria-label="Close shade matcher"
            >
              <X size={20} />
            </button>

            <div className="gc-shade-content">
              <span className="gc-eyebrow">GLOWCART COMPLEXION LAB</span>
              <h2>FIND YOUR SILKGLOW SHADE</h2>
              <p>
                Select your skin tone and undertone profile for an undetectable, second-skin match.
              </p>

              {/* Undertone Filter Pills */}
              <div className="gc-undertone-filter-bar">
                {["All", "Neutral", "Warm", "Olive", "Rich"].map((tab) => (
                  <button
                    key={tab}
                    className={`gc-filter-tab ${activeUndertoneFilter === tab ? "active" : ""}`}
                    onClick={() => setActiveUndertoneFilter(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="gc-swatches-grid">
                {filteredShades.map((s) => (
                  <div
                    key={s.id}
                    className={`gc-swatch-card ${selectedShade.id === s.id ? "active" : ""}`}
                    onClick={() => setSelectedShade(s)}
                  >
                    <span className="gc-color-circle" style={{ backgroundColor: s.hex }} />
                    <strong>{s.name}</strong>
                    <small>
                      {s.depth} • {s.undertone}
                    </small>
                  </div>
                ))}
              </div>

              <div className="gc-shade-selected-box">
                <span
                  className="gc-color-circle inline mr-2"
                  style={{ backgroundColor: selectedShade.hex }}
                />
                <div>
                  <strong>Active Selection: {selectedShade.name}</strong>
                  <p>
                    Optimal formulation for {selectedShade.undertone} undertones with natural radiant finish.
                  </p>
                </div>
              </div>

              <button
                className="gc-btn-black full-w mt-3"
                onClick={() => {
                  setIsShadeModalOpen(false);
                  showToast(`Matched: ${selectedShade.name}! Applied to your beauty profile.`);
                }}
              >
                CONFIRM SHADE SELECTION
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
         LIVE PRODUCT SEARCH MODAL
         ========================================================================= */}
      {isSearchModalOpen && (
        <div className="gc-modal-backdrop" onClick={() => setIsSearchModalOpen(false)}>
          <div
            className="gc-modal-card gc-search-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="gc-modal-close"
              onClick={() => setIsSearchModalOpen(false)}
              aria-label="Close search"
            >
              <X size={20} />
            </button>

            <div className="gc-search-head">
              <span className="gc-eyebrow">QUICK FINDER</span>
              <h2>Search GlowCart Beauty</h2>
              <div className="gc-search-input-wrap">
                <Search size={18} className="text-muted" />
                <input
                  type="text"
                  placeholder="Search serum, foundation, tint, blush, lip oil..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery("")}>
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>

            <div className="gc-search-results">
              {searchedProducts.length > 0 ? (
                searchedProducts.map((p) => (
                  <div
                    key={p.id}
                    className="gc-search-item"
                    onClick={() => {
                      setIsSearchModalOpen(false);
                      setSelectedProduct(p);
                    }}
                  >
                    <img src={p.img} alt={p.title} />
                    <div className="gc-search-item-info">
                      <h4>{p.title}</h4>
                      <small>{p.subtitle}</small>
                      <strong>${p.price.toFixed(2)}</strong>
                    </div>
                    <button
                      className="gc-btn-black-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(p.id);
                        setIsSearchModalOpen(false);
                      }}
                    >
                      ADD
                    </button>
                  </div>
                ))
              ) : (
                <div className="gc-search-empty">
                  <p>No cosmetics found matching "{searchQuery}". Try "serum" or "blush".</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default GlowCartBeauty;

const pageStyles = `
/* ==========================================================================
   GLOWCART BEAUTY - LUXURY COSMETICS & DEWY GLASS-SKIN DESIGN SYSTEM
   Warm nude, champagne gold, porcelain ivory, soft blush & crisp editorial black
   ========================================================================== */

.gc-site,
.gc-site *,
.gc-site *::before,
.gc-site *::after {
  box-sizing: border-box;
}

.gc-site {
  --gc-black: #181a1b;
  --gc-black-hover: #292d30;
  --gc-nude-bg: #fbf8f5;
  --gc-nude-card: #f5eee6;
  --gc-nude-dark: #e8dccf;
  --gc-card-bg: #ffffff;
  --gc-border: #e8ded2;
  --gc-border-light: rgba(232, 222, 210, 0.6);
  --gc-gold: #c9925a;
  --gc-gold-ink: #9c6831;
  --gc-gold-light: #f7ede2;
  --gc-rose: #d9486c;
  --gc-green: #16a34a;
  --gc-heart-active: #181a1b;
  --gc-btn-contrast: #ffffff;
  --gc-text-main: #1c1917;
  --gc-text-muted: #6b635b;
  --gc-radius-pill: 9999px;
  --gc-radius-lg: 16px;
  --gc-radius-md: 10px;
  --gc-radius-sm: 6px;
  --gc-shadow-sm: 0 2px 8px rgba(24, 26, 27, 0.04);
  --gc-shadow-md: 0 8px 24px rgba(24, 26, 27, 0.08);
  --gc-shadow-lg: 0 16px 40px rgba(24, 26, 27, 0.12);
  --gc-font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --gc-font-serif: "Playfair Display", Georgia, "Times New Roman", serif;
  background-color: var(--gc-nude-bg);
  color: var(--gc-text-main);
  color-scheme: light;
  font-family: var(--gc-font-sans);
  min-height: 100vh;
  width: 100%;
  overflow-x: clip;
  position: relative;
  outline: none;
  font-size: 16px;
  line-height: 1.6;
}

.gc-wrap {
  width: min(1200px, calc(100% - 48px));
  max-width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}

.gc-site .text-gold { color: var(--gc-gold) !important; }
.gc-site .text-green { color: var(--gc-green, #16a34a) !important; }
.gc-site .text-muted { color: var(--gc-text-muted) !important; }
.gc-site .mt-1 { margin-top: 4px !important; }
.gc-site .mt-2 { margin-top: 8px !important; }
.gc-site .mt-3 { margin-top: 14px !important; }
.gc-site .mt-4 { margin-top: 20px !important; }
.gc-site .mr-1 { margin-right: 6px !important; }
.gc-site .mr-2 { margin-right: 10px !important; }
.gc-site .inline { display: inline !important; }
.gc-site .full-w { width: 100% !important; }
.gc-site .text-center { text-align: center; }

/* ==========================================================================
   TOAST NOTIFICATION
   ========================================================================== */
.gc-toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  background: var(--gc-black);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
  padding: 12px 24px;
  border-radius: var(--gc-radius-pill);
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  font-weight: 600;
  z-index: 2100;
  animation: gcSlideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes gcSlideUp {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* ==========================================================================
   TOP ANNOUNCEMENT BAR
   ========================================================================== */
.gc-announcement-bar {
  background: var(--gc-black);
  color: #f7ede2;
  font-size: 12px;
  letter-spacing: 0.3px;
  padding: 8px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.gc-announcement-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.gc-announcement-back {
  color: #f7ede2;
  text-decoration: none;
  font-weight: 600;
  font-size: 11.5px;
  display: flex;
  align-items: center;
  gap: 4px;
  opacity: 0.85;
  transition: opacity 0.2s ease;
  white-space: nowrap;
}

.gc-announcement-back:hover {
  opacity: 1;
}

.gc-announcement-center {
  text-align: center;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.gc-announcement-pill {
  background: rgba(255, 255, 255, 0.15);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: var(--gc-radius-pill);
  padding: 3px 12px;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s ease;
}

.gc-announcement-pill:hover {
  background: var(--gc-card-bg);
  color: var(--gc-black);
}

/* ==========================================================================
   MAIN HEADER NAVBAR
   ========================================================================== */
.gc-header {
  background: var(--gc-card-bg);
  border-bottom: 1px solid var(--gc-border);
  position: sticky;
  top: 0;
  z-index: 1000;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.gc-header-top {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  height: 68px;
}

.gc-header-btn {
  background: none;
  border: none;
  color: var(--gc-text-main);
  cursor: pointer;
  padding: 8px;
  border-radius: var(--gc-radius-pill);
  display: grid;
  place-items: center;
  transition: background-color 0.2s ease, opacity 0.2s ease;
}

.gc-header-btn:hover {
  background-color: var(--gc-nude-card);
}

.gc-header-shades-btn {
  background: var(--gc-gold-light);
  color: var(--gc-text-main);
  border: 1px solid var(--gc-gold);
  border-radius: var(--gc-radius-pill);
  padding: 6px 14px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.5px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
}

.gc-header-shades-btn:hover {
  background: var(--gc-gold);
  color: #ffffff;
}

.gc-brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-decoration: none;
}

.gc-brand-title {
  font-family: var(--gc-font-serif);
  font-size: 26px;
  font-weight: 700;
  color: var(--gc-black);
  letter-spacing: -0.5px;
  line-height: 1;
}

.gc-brand-sub {
  font-size: 10px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--gc-text-muted);
  margin-top: 3px;
}

.gc-nav-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
}

.gc-badge-wrap {
  position: relative;
  display: inline-flex;
}

.gc-badge {
  position: absolute;
  top: -8px;
  right: -10px;
  background: var(--gc-black);
  color: #ffffff;
  font-size: 10px;
  font-weight: 800;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  display: grid;
  place-items: center;
}

.gc-mobile-btn {
  display: none;
}

/* SUBNAV CATEGORIES */
.gc-subnav {
  border-top: 1px solid var(--gc-border-light);
  padding: 10px 0;
  background: #faf7f3;
}

.gc-subnav-inner {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  overflow-x: auto;
}

.gc-sublink {
  color: var(--gc-text-main);
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: 0.3px;
  white-space: nowrap;
  transition: color 0.2s ease;
}

.gc-sublink:hover {
  color: var(--gc-gold);
}

/* ==========================================================================
   OFF-CANVAS MOBILE DRAWER
   ========================================================================== */
.gc-drawer-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(4px);
  z-index: 1200;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
}

.gc-drawer-overlay.open {
  opacity: 1;
  visibility: visible;
}

.gc-mobile-drawer {
  position: fixed;
  top: 0;
  left: 0;
  width: min(340px, 86vw);
  height: 100vh;
  height: 100dvh;
  background: var(--gc-card-bg);
  z-index: 1300;
  display: flex;
  flex-direction: column;
  transform: translateX(-100%);
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  padding: 24px;
}

.gc-mobile-drawer.open {
  transform: translateX(0);
}

.gc-drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--gc-border);
}

.gc-close-btn {
  background: none;
  border: none;
  color: var(--gc-text-muted);
  cursor: pointer;
  padding: 6px;
  border-radius: 50%;
}

.gc-drawer-links {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  overflow-y: auto;
}

.gc-drawer-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  color: var(--gc-text-main);
  text-decoration: none;
  font-size: 14.5px;
  font-weight: 600;
  border-radius: var(--gc-radius-sm);
  background: none;
  border: none;
  text-align: left;
  cursor: pointer;
  width: 100%;
  transition: background 0.2s ease;
}

.gc-drawer-link:hover {
  background: var(--gc-nude-card);
}

.gc-drawer-footer {
  margin-top: auto;
  padding-top: 16px;
  border-top: 1px solid var(--gc-border);
}

/* ==========================================================================
   INTERACTIVE HEADER HERO CAROUSEL
   ========================================================================= */
.gc-hero-carousel-section {
  position: relative;
  width: 100%;
  background: var(--gc-black);
  overflow: hidden;
}

.gc-carousel-viewport {
  position: relative;
  width: 100%;
  min-height: 580px;
  display: flex;
  align-items: center;
}

.gc-carousel-slide {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.8s;
  display: flex;
  align-items: center;
}

.gc-carousel-slide.active {
  opacity: 1;
  visibility: visible;
  position: relative;
}

.gc-carousel-bg-visual {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}

.gc-carousel-bg-visual img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 30%;
  transform: scale(1.02);
  transition: transform 7s ease-out;
}

.gc-carousel-slide.active .gc-carousel-bg-visual img {
  transform: scale(1);
}

.gc-carousel-vignette {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(24, 26, 27, 0.88) 0%,
    rgba(24, 26, 27, 0.72) 45%,
    rgba(24, 26, 27, 0.35) 75%,
    rgba(24, 26, 27, 0.5) 100%
  );
}

.gc-carousel-content {
  position: relative;
  z-index: 2;
  padding: 60px 0;
}

.gc-carousel-copy-card {
  max-width: 580px;
  background: rgba(24, 26, 27, 0.65);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: var(--gc-radius-lg);
  padding: 40px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
}

.gc-hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #f7ede2;
  padding: 4px 12px;
  border-radius: var(--gc-radius-pill);
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 1.5px;
  margin-bottom: 16px;
  text-transform: uppercase;
}

.gc-hero-title {
  font-family: var(--gc-font-serif);
  font-size: clamp(32px, 4.5vw, 48px);
  font-weight: 700;
  line-height: 1.15;
  color: #ffffff;
  margin: 0 0 16px;
  letter-spacing: -0.5px;
}

.gc-hero-sub {
  font-size: clamp(14.5px, 1.8vw, 16.5px);
  line-height: 1.6;
  color: #e2ded9;
  margin-bottom: 24px;
}

.gc-hero-actions {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 28px;
  flex-wrap: wrap;
}

.gc-btn-black {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--gc-black);
  color: #ffffff;
  border: 1px solid #ffffff;
  padding: 14px 26px;
  font-size: 13.5px;
  font-weight: 700;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  border-radius: var(--gc-radius-pill);
  transition: all 0.2s ease;
}

.gc-btn-black:hover {
  background: var(--gc-card-bg);
  color: var(--gc-black);
}

.gc-btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 14px 24px;
  font-size: 13.5px;
  font-weight: 700;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  border-radius: var(--gc-radius-pill);
  transition: all 0.2s ease;
}

.gc-btn-secondary:hover {
  background: rgba(255, 255, 255, 0.25);
  border-color: #ffffff;
}

.gc-hero-stats-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
}

.gc-hero-stat-item {
  display: flex;
  flex-direction: column;
}

.gc-stat-val {
  font-family: var(--gc-font-serif);
  font-size: 18px;
  font-weight: 700;
  color: var(--gc-gold);
}

.gc-stat-lbl {
  font-size: 11px;
  color: #c9c3bc;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* Floating Carousel Arrows */
.gc-carousel-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: rgba(24, 26, 27, 0.65);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: #ffffff;
  display: grid;
  place-items: center;
  cursor: pointer;
  z-index: 10;
  transition: all 0.25s ease;
}

.gc-carousel-arrow.left { left: 24px; }
.gc-carousel-arrow.right { right: 24px; }

.gc-carousel-arrow:hover {
  background: var(--gc-card-bg);
  color: var(--gc-black);
}

/* Carousel Progress Dots */
.gc-carousel-pagination {
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 8px;
  z-index: 10;
}

.gc-carousel-dot {
  width: 10px;
  height: 10px;
  border-radius: var(--gc-radius-pill);
  background: rgba(255, 255, 255, 0.35);
  border: none;
  cursor: pointer;
  padding: 0;
  transition: all 0.3s ease;
}

.gc-carousel-dot.active {
  width: 32px;
  background: var(--gc-gold);
}

/* ==========================================================================
   CORE TRUST & VALUE
   ========================================================================== */
.gc-trust-section {
  background: var(--gc-card-bg);
  border-bottom: 1px solid var(--gc-border);
  padding: 36px 0;
}

.gc-trust-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
}

.gc-trust-card {
  display: flex;
  align-items: center;
  gap: 18px;
}

.gc-trust-icon-box {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: var(--gc-gold-light);
  color: var(--gc-gold);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.gc-trust-card h3 {
  font-size: 13.5px;
  font-weight: 800;
  letter-spacing: 0.8px;
  margin: 0 0 4px;
  color: var(--gc-black);
}

.gc-trust-card p {
  font-size: 13px;
  color: var(--gc-text-muted);
  margin: 0;
  line-height: 1.45;
}

/* ==========================================================================
   SECTION HEADINGS & COMMONS
   ========================================================================== */
.gc-section {
  padding: 72px 0;
}

.gc-section-head {
  max-width: 680px;
  margin: 0 auto 48px;
}

.gc-eyebrow {
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 2px;
  color: var(--gc-gold);
  text-transform: uppercase;
  display: block;
  margin-bottom: 8px;
}

.gc-section-title {
  font-family: var(--gc-font-serif);
  font-size: clamp(28px, 3.5vw, 38px);
  font-weight: 700;
  color: var(--gc-black);
  line-height: 1.2;
  margin: 0 0 12px;
}

.gc-sub {
  font-size: 15px;
  color: var(--gc-text-muted);
  line-height: 1.6;
  margin: 0;
}

/* ==========================================================================
   PRODUCT HIGHLIGHTS GRID (6 Products)
   ========================================================================== */
.gc-highlights-section {
  background: var(--gc-nude-bg);
}

.gc-products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.gc-product-card {
  background: var(--gc-card-bg);
  border: 1px solid var(--gc-border);
  border-radius: var(--gc-radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.gc-product-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--gc-shadow-md);
}

.gc-prod-img-box {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  background: #fbf8f5;
  overflow: hidden;
}

.gc-prod-img-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.gc-product-card:hover .gc-prod-img-box img {
  transform: scale(1.05);
}

.gc-prod-badge {
  position: absolute;
  top: 14px;
  left: 14px;
  background: var(--gc-black);
  color: #ffffff;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.5px;
  padding: 4px 10px;
  border-radius: var(--gc-radius-pill);
  z-index: 2;
  text-transform: uppercase;
}

.gc-wish-btn {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--gc-card-bg);
  border: 1px solid rgba(0, 0, 0, 0.08);
  display: grid;
  place-items: center;
  cursor: pointer;
  z-index: 2;
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.gc-wish-btn:hover {
  transform: scale(1.1);
  background: var(--gc-card-bg);
}

.gc-prod-body {
  padding: 22px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.gc-prod-cat {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: var(--gc-gold);
  margin-bottom: 6px;
}

.gc-prod-title {
  font-family: var(--gc-font-serif);
  font-size: 19px;
  font-weight: 700;
  color: var(--gc-black);
  margin: 0 0 6px;
}

.gc-prod-desc {
  font-size: 13px;
  color: var(--gc-text-muted);
  line-height: 1.5;
  margin: 0 0 14px;
  flex: 1;
}

.gc-prod-rating-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 12px;
  font-size: 12px;
}

.gc-stars {
  color: var(--gc-gold);
  letter-spacing: 1px;
}

.gc-rating-val {
  font-weight: 700;
  color: var(--gc-black);
}

.gc-rating-count {
  color: var(--gc-text-muted);
}

.gc-prod-price-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 16px;
}

.gc-prod-price {
  font-size: 20px;
  font-weight: 800;
  color: var(--gc-black);
}

.gc-prod-orig {
  font-size: 13.5px;
  color: var(--gc-text-muted);
  text-decoration: line-through;
}

.gc-prod-action-row {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 8px;
}

.gc-btn-quick-add {
  background: var(--gc-black);
  color: #ffffff;
  border: 1px solid var(--gc-black);
  padding: 10px 16px;
  border-radius: var(--gc-radius-pill);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s ease;
}

.gc-btn-quick-add:hover {
  background: var(--gc-card-bg);
  color: var(--gc-black);
}

.gc-btn-quick-view {
  background: var(--gc-nude-card);
  color: var(--gc-text-main);
  border: 1px solid var(--gc-border);
  padding: 10px 14px;
  border-radius: var(--gc-radius-pill);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s ease;
}

.gc-btn-quick-view:hover {
  background: var(--gc-border);
}

/* ==========================================================================
   PROMOTIONAL RHYTHM / LAUNCH OFFER BANNER
   ========================================================================= */
.gc-promo-section {
  padding: 24px 0 72px;
}

.gc-promo-card {
  background: var(--gc-nude-card);
  border: 1px solid var(--gc-border);
  border-radius: var(--gc-radius-lg);
  overflow: hidden;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
  box-shadow: var(--gc-shadow-sm);
}

.gc-promo-copy {
  padding: clamp(32px, 5vw, 60px);
}

.gc-promo-eyebrow {
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 2px;
  color: var(--gc-gold);
  display: block;
  margin-bottom: 12px;
}

.gc-promo-copy h2 {
  font-family: var(--gc-font-serif);
  font-size: clamp(26px, 3.2vw, 36px);
  font-weight: 700;
  color: var(--gc-black);
  line-height: 1.2;
  margin: 0 0 16px;
}

.gc-promo-copy p {
  font-size: 15px;
  color: var(--gc-text-muted);
  line-height: 1.6;
  margin-bottom: 24px;
}

.gc-promo-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.gc-btn-black-sm {
  background: var(--gc-black);
  color: #ffffff;
  border: 1px solid var(--gc-black);
  padding: 10px 20px;
  border-radius: var(--gc-radius-pill);
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s ease;
}

.gc-btn-black-sm:hover {
  background: var(--gc-card-bg);
  color: var(--gc-black);
}

.gc-btn-outline-dark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: var(--gc-black);
  border: 1.5px solid var(--gc-black);
  padding: 10px 20px;
  border-radius: var(--gc-radius-pill);
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

.gc-btn-outline-dark:hover {
  background: var(--gc-black);
  color: #ffffff;
}

.gc-promo-visual {
  height: 100%;
  min-height: 320px;
  overflow: hidden;
}

.gc-promo-visual img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* ==========================================================================
   CURATED EDITORIAL LOOKS (4 Vertical Cards)
   ========================================================================= */
.gc-collections-section {
  background: var(--gc-card-bg);
  border-top: 1px solid var(--gc-border);
  border-bottom: 1px solid var(--gc-border);
}

.gc-curated-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.gc-curated-card {
  position: relative;
  border-radius: var(--gc-radius-md);
  overflow: hidden;
  aspect-ratio: 3 / 4;
  box-shadow: var(--gc-shadow-sm);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.gc-curated-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--gc-shadow-lg);
}

.gc-curated-img-wrap {
  width: 100%;
  height: 100%;
  position: relative;
}

.gc-curated-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.gc-curated-card:hover .gc-curated-img-wrap img {
  transform: scale(1.06);
}

.gc-curated-gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.05) 0%, rgba(24, 26, 27, 0.85) 100%);
}

.gc-curated-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 24px;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.gc-curated-tag {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.5px;
  color: var(--gc-gold);
  text-transform: uppercase;
}

.gc-curated-overlay h3 {
  font-family: var(--gc-font-serif);
  font-size: 19px;
  font-weight: 700;
  margin: 0;
  color: #ffffff;
}

.gc-curated-p {
  font-size: 12.5px;
  color: #e2ded9;
  line-height: 1.4;
  margin: 0;
}

.gc-curated-products {
  font-size: 11px;
  color: #c9c3bc;
  margin-bottom: 8px;
}

.gc-btn-outline-white {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(8px);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: var(--gc-radius-pill);
  padding: 8px 16px;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.gc-btn-outline-white:hover {
  background: var(--gc-card-bg);
  color: var(--gc-black);
}

/* ==========================================================================
   FEATURED PRODUCT SPOTLIGHT
   ========================================================================= */
.gc-spotlight-section {
  background: var(--gc-nude-bg);
}

.gc-spotlight-card {
  background: var(--gc-card-bg);
  border: 1px solid var(--gc-border);
  border-radius: var(--gc-radius-lg);
  overflow: hidden;
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  box-shadow: var(--gc-shadow-md);
}

.gc-spotlight-img {
  width: 100%;
  height: 100%;
  min-height: 380px;
}

.gc-spotlight-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gc-spotlight-body {
  padding: clamp(32px, 5vw, 56px);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.gc-spotlight-title {
  font-family: var(--gc-font-serif);
  font-size: clamp(28px, 3.5vw, 36px);
  font-weight: 700;
  color: var(--gc-black);
  margin: 4px 0 14px;
}

.gc-spotlight-desc {
  font-size: 15px;
  color: var(--gc-text-muted);
  line-height: 1.65;
  margin-bottom: 20px;
}

.gc-spotlight-ingredients-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-bottom: 24px;
}

.gc-ing-pill {
  background: var(--gc-nude-card);
  border: 1px solid var(--gc-border);
  padding: 8px 12px;
  border-radius: var(--gc-radius-pill);
  font-size: 12.5px;
  font-weight: 600;
  color: var(--gc-text-main);
}

.gc-spotlight-price-row {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 24px;
}

.gc-spotlight-price {
  font-size: 28px;
  font-weight: 800;
  color: var(--gc-black);
}

.gc-spotlight-subtext {
  font-size: 13px;
  color: var(--gc-text-muted);
}

.gc-spotlight-buttons {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

/* ==========================================================================
   INTERACTIVE GLASS SKIN ROUTINE BUNDLE BUILDER
   ========================================================================= */
.gc-bundle-section {
  background: var(--gc-nude-card);
  border-top: 1px solid var(--gc-border);
  border-bottom: 1px solid var(--gc-border);
}

.gc-bundle-grid {
  display: grid;
  grid-template-columns: 1.3fr 0.9fr;
  gap: 32px;
  align-items: start;
}

.gc-bundle-steps {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.gc-bundle-item {
  background: var(--gc-card-bg);
  border: 1.5px solid var(--gc-border);
  border-radius: var(--gc-radius-md);
  padding: 18px 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.gc-bundle-item.active {
  border-color: var(--gc-black);
  box-shadow: var(--gc-shadow-sm);
}

.gc-bundle-item input[type="checkbox"] {
  width: 20px;
  height: 20px;
  accent-color: var(--gc-black);
  cursor: pointer;
}

.gc-bundle-item-content {
  flex: 1;
}

.gc-bundle-item-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
}

.gc-bundle-item-header strong {
  font-size: 15px;
  color: var(--gc-black);
}

.gc-bundle-item-price {
  font-weight: 700;
  color: var(--gc-gold);
  font-size: 14px;
}

.gc-bundle-item-content small {
  font-size: 13px;
  color: var(--gc-text-muted);
  display: block;
}

.gc-bundle-summary {
  background: var(--gc-card-bg);
  border: 1.5px solid var(--gc-border);
  border-radius: var(--gc-radius-md);
  padding: 28px;
  box-shadow: var(--gc-shadow-sm);
  position: sticky;
  top: 90px;
}

.gc-bundle-summary h3 {
  font-family: var(--gc-font-serif);
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: var(--gc-black);
  margin: 0 0 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--gc-border);
}

.gc-bundle-tray {
  margin-bottom: 16px;
  background: var(--gc-nude-bg);
  padding: 12px;
  border-radius: var(--gc-radius-sm);
}

.gc-tray-label {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: var(--gc-text-muted);
  display: block;
  margin-bottom: 8px;
}

.gc-tray-items {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.gc-tray-tag {
  font-size: 11.5px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: var(--gc-radius-pill);
  transition: all 0.2s ease;
}

.gc-tray-tag.active {
  background: var(--gc-black);
  color: #ffffff;
}

.gc-tray-tag.inactive {
  background: #e8ded2;
  color: #8c827a;
  text-decoration: line-through;
  opacity: 0.6;
}

.gc-sum-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  color: var(--gc-text-muted);
  margin-bottom: 10px;
}

.gc-sum-row.highlight {
  color: #16a34a;
  font-weight: 700;
}

.gc-strike {
  text-decoration: line-through;
}

.gc-sum-total-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1.5px dashed var(--gc-border);
  font-size: 16px;
  color: var(--gc-black);
}

.gc-sum-total-row strong {
  font-size: 24px;
  font-weight: 800;
}

.gc-bundle-guarantee {
  font-size: 11.5px;
  color: var(--gc-text-muted);
  text-align: center;
  margin-top: 14px;
  line-height: 1.4;
}

/* ==========================================================================
   AS SEEN ON YOU / COMMUNITY GALLERY
   ========================================================================= */
.gc-ugc-section {
  background: var(--gc-card-bg);
}

.gc-ugc-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.gc-ugc-card {
  background: var(--gc-nude-bg);
  border: 1px solid var(--gc-border);
  border-radius: var(--gc-radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.gc-ugc-img {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
}

.gc-ugc-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.gc-ugc-card:hover .gc-ugc-img img {
  transform: scale(1.05);
}

.gc-ugc-verified {
  position: absolute;
  bottom: 10px;
  left: 10px;
  background: rgba(24, 26, 27, 0.85);
  backdrop-filter: blur(6px);
  color: #ffffff;
  font-size: 10px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: var(--gc-radius-pill);
}

.gc-ugc-body {
  padding: 18px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.gc-stars-row {
  color: var(--gc-gold);
  font-size: 13px;
  letter-spacing: 1px;
  margin-bottom: 4px;
}

.gc-ugc-handle {
  font-size: 14px;
  font-weight: 700;
  color: var(--gc-black);
}

.gc-ugc-product {
  font-size: 11.5px;
  color: var(--gc-gold);
  font-weight: 600;
  margin-bottom: 8px;
}

.gc-ugc-body p {
  font-size: 13px;
  color: var(--gc-text-muted);
  line-height: 1.5;
  margin: 0 0 14px;
  flex: 1;
}

.gc-btn-ugc-shop {
  background: var(--gc-nude-card);
  border: 1px solid var(--gc-border);
  color: var(--gc-black);
  padding: 8px 14px;
  border-radius: var(--gc-radius-pill);
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.gc-btn-ugc-shop:hover {
  background: var(--gc-black);
  color: #ffffff;
}

/* ==========================================================================
   FOOTER
   ========================================================================= */
.gc-footer {
  background: var(--gc-nude-card);
  border-top: 1px solid var(--gc-border);
  padding: 64px 0 0;
}

.gc-footer-grid {
  display: grid;
  grid-template-columns: 1.2fr 1.3fr 1fr;
  gap: 48px;
  margin-bottom: 48px;
}

.gc-footer-col h4 {
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 1.5px;
  color: var(--gc-black);
  text-transform: uppercase;
  margin: 0 0 16px;
}

.gc-footer-bio {
  font-size: 13.5px;
  color: var(--gc-text-muted);
  line-height: 1.6;
  margin: 12px 0 14px;
}

.gc-footer-handle {
  font-size: 12.5px;
  font-weight: 700;
  color: var(--gc-gold);
}

.gc-footer-desc {
  font-size: 13.5px;
  color: var(--gc-text-muted);
  margin-bottom: 16px;
}

.gc-news-form {
  display: flex;
  gap: 8px;
}

.gc-news-form input {
  flex: 1;
  background: var(--gc-card-bg);
  border: 1px solid var(--gc-border);
  border-radius: var(--gc-radius-pill);
  padding: 12px 18px;
  font-size: 13.5px;
  color: var(--gc-text-main);
  outline: none;
}

.gc-news-form input:focus {
  border-color: var(--gc-black);
}

.gc-news-form button {
  background: var(--gc-black);
  color: #ffffff;
  border: none;
  border-radius: var(--gc-radius-pill);
  padding: 12px 24px;
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.8px;
  cursor: pointer;
  transition: background 0.2s ease;
}

.gc-news-form button:hover {
  background: var(--gc-black-hover);
}

.gc-footer-col a {
  display: block;
  color: var(--gc-text-muted);
  text-decoration: none;
  font-size: 13.5px;
  margin-bottom: 10px;
  transition: color 0.2s ease;
}

.gc-footer-col a:hover {
  color: var(--gc-black);
}

.gc-footer-link-btn {
  background: none;
  border: none;
  padding: 0;
  color: var(--gc-text-muted);
  font-size: 13.5px;
  font-family: inherit;
  cursor: pointer;
  display: block;
  margin-bottom: 10px;
  text-align: left;
  transition: color 0.2s ease;
}

.gc-footer-link-btn:hover {
  color: var(--gc-black);
}

.gc-subfooter {
  border-top: 1px solid var(--gc-border);
  padding: 24px 0;
}

.gc-subfooter-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12.5px;
  color: var(--gc-text-muted);
}

.gc-subfooter-links {
  display: flex;
  gap: 20px;
}

/* ==========================================================================
   STICKY MOBILE BOTTOM NAVIGATION BAR
   ========================================================================= */
.gc-mobile-bottom-nav {
  display: none;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: var(--gc-card-bg);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-top: 1px solid var(--gc-border);
  padding: 6px 12px max(6px, env(safe-area-inset-bottom));
  z-index: 1050;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.08);
}

.gc-bottom-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  background: none;
  border: none;
  color: var(--gc-text-main);
  text-decoration: none;
  padding: 6px 8px;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.3px;
  cursor: pointer;
  flex: 1;
  transition: color 0.2s ease;
}

.gc-bottom-item:hover {
  color: var(--gc-gold);
}

.gc-bottom-highlight {
  position: relative;
  background: var(--gc-black);
  color: #ffffff !important;
  border-radius: var(--gc-radius-pill);
  padding: 8px 12px;
  transform: translateY(-8px);
  box-shadow: 0 4px 14px rgba(24, 26, 27, 0.3);
}

.gc-bottom-highlight:hover {
  background: var(--gc-gold);
}

.gc-bottom-badge-wrap {
  position: relative;
  display: inline-flex;
}

.gc-bottom-badge {
  position: absolute;
  top: -6px;
  right: -8px;
  background: var(--gc-black);
  color: #ffffff;
  font-size: 9px;
  font-weight: 800;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  display: grid;
  place-items: center;
}

/* ==========================================================================
   SLIDE-OUT DRAWERS (Cart & Wishlist)
   ========================================================================= */
.gc-cart-drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: min(400px, 92vw);
  height: 100vh;
  height: 100dvh;
  background: var(--gc-card-bg);
  z-index: 1300;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: -10px 0 40px rgba(0, 0, 0, 0.2);
}

.gc-cart-drawer.open {
  transform: translateX(0);
}

.gc-cart-head {
  padding: 20px 24px;
  border-bottom: 1px solid var(--gc-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.gc-cart-head h3 {
  font-family: var(--gc-font-serif);
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.8px;
  margin: 0;
}

.gc-cart-head button {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--gc-text-muted);
}

.gc-cart-progress-box {
  background: var(--gc-nude-bg);
  padding: 12px 24px;
  border-bottom: 1px solid var(--gc-border);
}

.gc-cart-progress-label {
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 6px;
}

.gc-cart-progress-bar {
  width: 100%;
  height: 6px;
  background: var(--gc-border);
  border-radius: var(--gc-radius-pill);
  overflow: hidden;
}

.gc-cart-progress-fill {
  height: 100%;
  background: #16a34a;
  border-radius: var(--gc-radius-pill);
  transition: width 0.3s ease;
}

.gc-cart-body {
  flex: 1;
  overflow-y: auto;
  padding: 20px 24px;
}

.gc-cart-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.gc-cart-item {
  display: flex;
  gap: 14px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--gc-border-light);
}

.gc-cart-item img {
  width: 72px;
  height: 72px;
  border-radius: var(--gc-radius-sm);
  object-fit: cover;
  background: var(--gc-nude-card);
}

.gc-cart-item-info {
  flex: 1;
}

.gc-cart-item-info h4 {
  font-size: 14px;
  font-weight: 700;
  margin: 0 0 4px;
  color: var(--gc-black);
}

.gc-cart-item-info strong {
  font-size: 14px;
  color: var(--gc-text-main);
}

.gc-cart-qty-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 8px;
}

.gc-cart-qty-row button {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 1px solid var(--gc-border);
  background: var(--gc-card-bg);
  display: grid;
  place-items: center;
  cursor: pointer;
}

.gc-trash-link {
  background: none !important;
  border: none !important;
  color: #dc2626 !important;
  cursor: pointer;
  padding: 4px !important;
  margin-left: auto;
}

.gc-wishlist-action-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}

.gc-empty-cart {
  text-align: center;
  padding: 60px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.gc-empty-cart h4 {
  font-size: 17px;
  margin: 16px 0 6px;
}

.gc-empty-cart p {
  font-size: 13px;
  color: var(--gc-text-muted);
}

.gc-cart-foot {
  padding: 20px 24px;
  border-top: 1px solid var(--gc-border);
  background: #faf7f3;
}

.gc-cart-total-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 16px;
  margin-bottom: 6px;
}

.gc-cart-total-row strong {
  font-size: 22px;
  font-weight: 800;
}

.gc-shipping-calc {
  font-size: 11.5px;
  color: var(--gc-text-muted);
  margin-bottom: 14px;
}

/* ==========================================================================
   MODALS (Product Quick View, Shade Finder, Search)
   ========================================================================= */
.gc-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  z-index: 1400;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.gc-modal-card {
  background: var(--gc-card-bg);
  border-radius: var(--gc-radius-lg);
  max-width: 680px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  padding: 32px;
  position: relative;
  box-shadow: var(--gc-shadow-lg);
  animation: gcModalIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes gcModalIn {
  from { transform: scale(0.96); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.gc-modal-close {
  position: absolute;
  top: 18px;
  right: 18px;
  background: var(--gc-nude-card);
  border: 1px solid var(--gc-border);
  border-radius: 50%;
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  cursor: pointer;
  color: var(--gc-text-main);
  transition: all 0.2s ease;
  z-index: 5;
}

.gc-modal-close:hover {
  background: var(--gc-black);
  color: #ffffff;
}

.gc-modal-grid {
  display: grid;
  grid-template-columns: 1fr 1.25fr;
  gap: 28px;
  align-items: center;
}

.gc-modal-img img {
  width: 100%;
  border-radius: var(--gc-radius-md);
  aspect-ratio: 1;
  object-fit: cover;
  box-shadow: var(--gc-shadow-sm);
}

.gc-pill {
  display: inline-block;
  background: var(--gc-gold-light);
  color: var(--gc-gold);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  padding: 3px 10px;
  border-radius: var(--gc-radius-pill);
  margin-bottom: 8px;
}

.gc-modal-info h2 {
  font-family: var(--gc-font-serif);
  font-size: 24px;
  font-weight: 700;
  margin: 0 0 6px;
}

.gc-modal-desc {
  font-size: 13.5px;
  color: var(--gc-text-muted);
  line-height: 1.5;
  margin-bottom: 12px;
}

.gc-modal-price-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.gc-modal-price-row strong {
  font-size: 24px;
  font-weight: 800;
}

.gc-modal-price-row span {
  font-size: 14px;
  color: var(--gc-text-muted);
  text-decoration: line-through;
}

.gc-modal-discount-pill {
  background: #dcfce7 !important;
  color: #166534 !important;
  font-size: 11px !important;
  font-weight: 800 !important;
  padding: 2px 8px !important;
  border-radius: var(--gc-radius-pill) !important;
  text-decoration: none !important;
}

.gc-modal-body-text {
  font-size: 13px;
  color: var(--gc-text-main);
  line-height: 1.55;
  margin-bottom: 16px;
}

.gc-features-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12.5px;
  margin-bottom: 22px;
}

.gc-features-list div {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.gc-modal-action-row {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 10px;
}

.gc-btn-wishlist-toggle {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 1.5px solid var(--gc-border);
  background: var(--gc-card-bg);
  display: grid;
  place-items: center;
  cursor: pointer;
}

/* SHADE MODAL */
.gc-shade-modal-card {
  max-width: 580px;
}

.gc-shade-content h2 {
  font-family: var(--gc-font-serif);
  font-size: 22px;
  font-weight: 700;
  margin: 4px 0 8px;
}

.gc-undertone-filter-bar {
  display: flex;
  gap: 8px;
  margin: 16px 0;
  overflow-x: auto;
}

.gc-filter-tab {
  background: var(--gc-nude-bg);
  border: 1px solid var(--gc-border);
  border-radius: var(--gc-radius-pill);
  padding: 6px 14px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s ease;
}

.gc-filter-tab.active {
  background: var(--gc-black);
  color: #ffffff;
  border-color: var(--gc-black);
}

.gc-swatches-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-top: 14px;
}

.gc-swatch-card {
  background: var(--gc-nude-bg);
  border: 1.5px solid var(--gc-border);
  border-radius: var(--gc-radius-sm);
  padding: 12px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 6px;
  transition: all 0.2s ease;
}

.gc-swatch-card.active {
  border-color: var(--gc-black);
  background: var(--gc-card-bg);
  box-shadow: var(--gc-shadow-sm);
}

.gc-color-circle {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.gc-swatch-card strong {
  font-size: 12.5px;
}

.gc-swatch-card small {
  font-size: 11px;
  color: var(--gc-text-muted);
}

.gc-shade-selected-box {
  display: flex;
  align-items: center;
  background: var(--gc-nude-card);
  border: 1px solid var(--gc-border);
  border-radius: var(--gc-radius-sm);
  padding: 14px;
  margin-top: 18px;
}

.gc-shade-selected-box strong {
  display: block;
  font-size: 13.5px;
  margin-bottom: 2px;
}

.gc-shade-selected-box p {
  font-size: 12px;
  color: var(--gc-text-muted);
  margin: 0;
}

/* SEARCH MODAL */
.gc-search-modal-card {
  max-width: 540px;
}

.gc-search-head h2 {
  font-family: var(--gc-font-serif);
  font-size: 22px;
  font-weight: 700;
  margin: 4px 0 16px;
}

.gc-search-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
  background: var(--gc-nude-bg);
  border: 1.5px solid var(--gc-border);
  border-radius: var(--gc-radius-pill);
  padding: 0 16px;
  height: 48px;
}

.gc-search-input-wrap input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  font-size: 14px;
  padding-left: 10px;
  color: var(--gc-text-main);
}

.gc-search-input-wrap button {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--gc-text-muted);
}

.gc-search-results {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-height: 380px;
  overflow-y: auto;
}

.gc-search-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px;
  border-radius: var(--gc-radius-sm);
  background: var(--gc-nude-bg);
  border: 1px solid var(--gc-border);
  cursor: pointer;
  transition: background 0.2s ease;
}

.gc-search-item:hover {
  background: var(--gc-nude-card);
}

.gc-search-item img {
  width: 52px;
  height: 52px;
  border-radius: 4px;
  object-fit: cover;
}

.gc-search-item-info {
  flex: 1;
}

.gc-search-item-info h4 {
  font-size: 13.5px;
  margin: 0 0 2px;
}

.gc-search-item-info small {
  display: block;
  font-size: 11.5px;
  color: var(--gc-text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 240px;
}

.gc-search-empty {
  text-align: center;
  padding: 40px 0;
  color: var(--gc-text-muted);
  font-size: 13.5px;
}

/* ==========================================================================
   RESPONSIVE BREAKPOINTS & MOBILE MENU DEDUPLICATION
   ========================================================================== */
@media (max-width: 1100px) {
  .gc-products-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .gc-curated-grid,
  .gc-ugc-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .gc-bundle-grid {
    grid-template-columns: 1fr;
  }

  .gc-bundle-summary {
    position: static;
  }
}

@media (max-width: 900px) {
  .gc-promo-card,
  .gc-spotlight-card,
  .gc-footer-grid {
    grid-template-columns: 1fr;
  }

  .gc-trust-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .gc-carousel-viewport {
    min-height: 520px;
  }

  .gc-carousel-content {
    padding: 40px 0;
  }
}

@media (max-width: 768px) {
  /* Offset body for fixed mobile bottom navigation */
  .gc-site {
    padding-bottom: 74px;
  }

  /* Show sticky mobile bottom bar */
  .gc-mobile-bottom-nav {
    display: flex;
  }

  /* Hide desktop subnav */
  .gc-subnav {
    display: none;
  }

  /* Show mobile hamburger toggle */
  .gc-mobile-btn {
    display: block;
  }

  /* CRITICAL: Remove top header items that are duplicated in bottom navigation bar */
  .gc-nav-actions .gc-header-search,
  .gc-nav-actions .gc-header-shades-btn,
  .gc-nav-actions .gc-header-wishlist,
  .gc-nav-actions .gc-header-cart {
    display: none !important;
  }

  .gc-carousel-arrow {
    display: none;
  }

  .gc-carousel-copy-card {
    padding: 24px;
  }

  .gc-hero-stats-row {
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
  }

  .gc-stat-val {
    font-size: 15px;
  }

  .gc-stat-lbl {
    font-size: 9.5px;
  }

  .gc-modal-grid {
    grid-template-columns: 1fr;
  }

  .gc-subfooter-inner {
    flex-direction: column;
    gap: 12px;
    text-align: center;
  }

  .gc-announcement-pill {
    display: none;
  }
}

@media (max-width: 560px) {
  .gc-wrap {
    width: calc(100% - 32px);
  }

  .gc-products-grid,
  .gc-curated-grid,
  .gc-ugc-grid,
  .gc-swatches-grid {
    grid-template-columns: 1fr;
  }

  .gc-hero-title {
    font-size: 28px;
  }

  .gc-carousel-viewport {
    min-height: 480px;
  }

  .gc-spotlight-ingredients-grid {
    grid-template-columns: 1fr;
  }

  .gc-news-form {
    flex-direction: column;
  }
}

/* ==========================================================================
   FLOATING TOOLBAR CLEARANCE
   ========================================================================== */
.gc-site .gc-subfooter {
  padding-bottom: 92px;
}

.gc-site .gc-toast {
  bottom: 84px;
}

@media (max-width: 768px) {
  .gc-site .gc-subfooter {
    padding-bottom: 112px;
  }
}

/* ==========================================================================
   LIGHT MOOD POLISH & EXPLICIT DAYLIGHT TOKENS
   ========================================================================== */
:root[data-theme-mood="light"] .gc-site,
:root[data-theme-mood="light"] .demo-canvas .gc-site,
html.light .gc-site,
html.light .demo-canvas .gc-site {
  --gc-black: #181a1b;
  --gc-black-hover: #292d30;
  --gc-nude-bg: var(--theme-bg-base, #fbf8f5);
  --gc-nude-card: var(--theme-bg-surface, #f5eee6);
  --gc-nude-dark: #e8dccf;
  --gc-card-bg: var(--theme-bg-card, #ffffff);
  --gc-border: var(--theme-border, #e5dad0);
  --gc-border-light: rgba(229, 218, 208, 0.65);
  --gc-gold: #c9925a;
  --gc-gold-ink: #9c6831;
  --gc-gold-light: #f7ede2;
  --gc-rose: #d9486c;
  --gc-green: #15803d;
  --gc-heart-active: #181a1b;
  --gc-btn-contrast: #ffffff;
  --gc-text-main: var(--theme-text-primary, #1c1917);
  --gc-text-muted: var(--theme-text-secondary, #59514a);
  color-scheme: light;
  background-color: var(--gc-nude-bg);
  color: var(--gc-text-main);
}

:root[data-theme-mood="light"] .gc-site .gc-header,
:root[data-theme-mood="light"] .demo-canvas .gc-site .gc-header,
html.light .gc-site .gc-header {
  background: rgba(255, 255, 255, 0.96);
}

:root[data-theme-mood="light"] .gc-site .gc-eyebrow,
:root[data-theme-mood="light"] .demo-canvas .gc-site .gc-eyebrow,
:root[data-theme-mood="light"] .gc-site .gc-prod-cat,
:root[data-theme-mood="light"] .demo-canvas .gc-site .gc-prod-cat,
:root[data-theme-mood="light"] .gc-site .gc-promo-eyebrow,
:root[data-theme-mood="light"] .demo-canvas .gc-site .gc-promo-eyebrow,
:root[data-theme-mood="light"] .gc-site .gc-bundle-item-price,
:root[data-theme-mood="light"] .demo-canvas .gc-site .gc-bundle-item-price,
:root[data-theme-mood="light"] .gc-site .gc-ugc-product,
:root[data-theme-mood="light"] .demo-canvas .gc-site .gc-ugc-product,
:root[data-theme-mood="light"] .gc-site .gc-footer-handle,
:root[data-theme-mood="light"] .demo-canvas .gc-site .gc-footer-handle,
:root[data-theme-mood="light"] .gc-site .gc-pill,
:root[data-theme-mood="light"] .demo-canvas .gc-site .gc-pill,
html.light .gc-site .gc-eyebrow,
html.light .gc-site .gc-prod-cat,
html.light .gc-site .gc-promo-eyebrow,
html.light .gc-site .gc-bundle-item-price,
html.light .gc-site .gc-ugc-product,
html.light .gc-site .gc-footer-handle,
html.light .gc-site .gc-pill {
  color: var(--gc-gold-ink);
}

:root[data-theme-mood="light"] .gc-site .gc-search-input-wrap input,
:root[data-theme-mood="light"] .demo-canvas .gc-site .gc-search-input-wrap input,
html.light .gc-site .gc-search-input-wrap input {
  background: transparent;
  color: var(--gc-text-main);
}

/* ==========================================================================
   DARK MOOD SUPPORT (VELVET ESPRESSO & LUMINOUS CHAMPAGNE GOLD)
   ========================================================================== */
:root[data-theme-mood="dark"] .gc-site,
:root[data-theme-mood="dark"] .demo-canvas .gc-site,
html.dark .gc-site,
html.dark .demo-canvas .gc-site {
  --gc-black: var(--theme-text-primary, #faf5f2);
  --gc-black-hover: #f0e3d8;
  --gc-nude-bg: var(--theme-bg-base, #110d0d);
  --gc-nude-card: var(--theme-bg-card, #1b1515);
  --gc-nude-dark: #282020;
  --gc-card-bg: var(--theme-bg-surface, #171212);
  --gc-border: var(--theme-border, rgba(255, 255, 255, 0.12));
  --gc-border-light: rgba(255, 255, 255, 0.08);
  --gc-gold: #e0a96e;
  --gc-gold-ink: #e0a96e;
  --gc-gold-light: rgba(224, 169, 110, 0.15);
  --gc-rose: #fb7185;
  --gc-green: #4ade80;
  --gc-heart-active: var(--gc-gold);
  --gc-btn-contrast: #140f0f;
  --gc-text-main: var(--theme-text-primary, #faf5f2);
  --gc-text-muted: var(--theme-text-secondary, #cbbdb5);
  --gc-shadow-sm: 0 4px 14px rgba(0, 0, 0, 0.32);
  --gc-shadow-md: 0 12px 28px rgba(0, 0, 0, 0.44);
  --gc-shadow-lg: 0 22px 54px rgba(0, 0, 0, 0.6);
  color-scheme: dark;
  background-color: var(--gc-nude-bg);
  color: var(--gc-text-main);
}

/* Dark Announcement Bar, Header & Subnav */
:root[data-theme-mood="dark"] .gc-site .gc-announcement-bar,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-announcement-bar,
html.dark .gc-site .gc-announcement-bar {
  background: #0a0707;
  color: #f7ede2;
  border-bottom-color: var(--gc-border-light);
}

:root[data-theme-mood="dark"] .gc-site .gc-announcement-pill:hover,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-announcement-pill:hover,
:root[data-theme-mood="dark"] .gc-site .gc-carousel-arrow:hover,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-carousel-arrow:hover,
:root[data-theme-mood="dark"] .gc-site .gc-btn-outline-white:hover,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-btn-outline-white:hover,
html.dark .gc-site .gc-announcement-pill:hover,
html.dark .gc-site .gc-carousel-arrow:hover,
html.dark .gc-site .gc-btn-outline-white:hover {
  background: #ffffff;
  color: #110d0d;
}

:root[data-theme-mood="dark"] .gc-site .gc-header,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-header,
html.dark .gc-site .gc-header {
  background: color-mix(in srgb, var(--gc-card-bg) 94%, transparent);
  border-bottom-color: var(--gc-border);
}

:root[data-theme-mood="dark"] .gc-site .gc-subnav,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-subnav,
:root[data-theme-mood="dark"] .gc-site .gc-cart-foot,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-cart-foot,
:root[data-theme-mood="dark"] .gc-site .gc-prod-img-box,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-prod-img-box,
html.dark .gc-site .gc-subnav,
html.dark .gc-site .gc-cart-foot,
html.dark .gc-site .gc-prod-img-box {
  background: var(--gc-nude-card);
  border-color: var(--gc-border-light);
}

:root[data-theme-mood="dark"] .gc-site .gc-hero-carousel-section,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-hero-carousel-section,
html.dark .gc-site .gc-hero-carousel-section {
  background: #0b0808;
}

/* Primary Buttons, Badges & Active Controls in Dark Mood */
:root[data-theme-mood="dark"] .gc-site .gc-btn-black,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-btn-black,
:root[data-theme-mood="dark"] .gc-site .gc-btn-quick-add,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-btn-quick-add,
:root[data-theme-mood="dark"] .gc-site .gc-btn-black-sm,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-btn-black-sm,
:root[data-theme-mood="dark"] .gc-site .gc-news-form button,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-news-form button,
:root[data-theme-mood="dark"] .gc-site .gc-badge,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-badge,
:root[data-theme-mood="dark"] .gc-site .gc-bottom-badge,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-bottom-badge,
:root[data-theme-mood="dark"] .gc-site .gc-bottom-highlight,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-bottom-highlight,
:root[data-theme-mood="dark"] .gc-site .gc-tray-tag.active,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-tray-tag.active,
:root[data-theme-mood="dark"] .gc-site .gc-filter-tab.active,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-filter-tab.active,
html.dark .gc-site .gc-btn-black,
html.dark .gc-site .gc-btn-quick-add,
html.dark .gc-site .gc-btn-black-sm,
html.dark .gc-site .gc-news-form button,
html.dark .gc-site .gc-badge,
html.dark .gc-site .gc-bottom-badge,
html.dark .gc-site .gc-bottom-highlight,
html.dark .gc-site .gc-tray-tag.active,
html.dark .gc-site .gc-filter-tab.active {
  background: var(--gc-gold);
  border-color: var(--gc-gold);
  color: var(--gc-btn-contrast, #140f0f) !important;
}

:root[data-theme-mood="dark"] .gc-site .gc-btn-black:hover,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-btn-black:hover,
:root[data-theme-mood="dark"] .gc-site .gc-btn-quick-add:hover,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-btn-quick-add:hover,
:root[data-theme-mood="dark"] .gc-site .gc-btn-black-sm:hover,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-btn-black-sm:hover,
:root[data-theme-mood="dark"] .gc-site .gc-news-form button:hover,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-news-form button:hover,
html.dark .gc-site .gc-btn-black:hover,
html.dark .gc-site .gc-btn-quick-add:hover,
html.dark .gc-site .gc-btn-black-sm:hover,
html.dark .gc-site .gc-news-form button:hover {
  background: #faf5f2;
  border-color: #faf5f2;
  color: #140f0f;
}

:root[data-theme-mood="dark"] .gc-site .gc-header-shades-btn:hover,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-header-shades-btn:hover,
:root[data-theme-mood="dark"] .gc-site .gc-btn-outline-dark:hover,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-btn-outline-dark:hover,
:root[data-theme-mood="dark"] .gc-site .gc-btn-ugc-shop:hover,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-btn-ugc-shop:hover,
:root[data-theme-mood="dark"] .gc-site .gc-modal-close:hover,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-modal-close:hover,
html.dark .gc-site .gc-header-shades-btn:hover,
html.dark .gc-site .gc-btn-outline-dark:hover,
html.dark .gc-site .gc-btn-ugc-shop:hover,
html.dark .gc-site .gc-modal-close:hover {
  background: var(--gc-gold);
  border-color: var(--gc-gold);
  color: var(--gc-btn-contrast, #140f0f);
}

:root[data-theme-mood="dark"] .gc-site .gc-prod-badge,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-prod-badge,
html.dark .gc-site .gc-prod-badge {
  background: rgba(17, 13, 13, 0.88);
  color: #faf5f2;
  border: 1px solid color-mix(in srgb, var(--gc-gold) 45%, transparent);
}

:root[data-theme-mood="dark"] .gc-site .gc-wish-btn,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-wish-btn,
html.dark .gc-site .gc-wish-btn {
  background: rgba(23, 18, 18, 0.88);
  border-color: rgba(255, 255, 255, 0.2);
}

:root[data-theme-mood="dark"] .gc-site .gc-tray-tag.inactive,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-tray-tag.inactive,
html.dark .gc-site .gc-tray-tag.inactive {
  background: rgba(255, 255, 255, 0.06);
  color: #9e918a;
}

:root[data-theme-mood="dark"] .gc-site .gc-sum-row.highlight,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-sum-row.highlight,
html.dark .gc-site .gc-sum-row.highlight {
  color: #4ade80;
}

:root[data-theme-mood="dark"] .gc-site .gc-modal-discount-pill,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-modal-discount-pill,
html.dark .gc-site .gc-modal-discount-pill {
  background: rgba(74, 222, 128, 0.16) !important;
  color: #86efac !important;
}

:root[data-theme-mood="dark"] .gc-site .gc-bundle-item.active,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-bundle-item.active,
:root[data-theme-mood="dark"] .gc-site .gc-swatch-card.active,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-swatch-card.active,
html.dark .gc-site .gc-bundle-item.active,
html.dark .gc-site .gc-swatch-card.active {
  border-color: var(--gc-gold);
}

:root[data-theme-mood="dark"] .gc-site .gc-bundle-item input[type="checkbox"],
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-bundle-item input[type="checkbox"],
html.dark .gc-site .gc-bundle-item input[type="checkbox"] {
  accent-color: var(--gc-gold);
}

/* Dark Modals, Drawers, Search Input Reset & Toast */
:root[data-theme-mood="dark"] .gc-site .gc-search-input-wrap input,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-search-input-wrap input,
html.dark .gc-site .gc-search-input-wrap input {
  background: transparent !important;
  border: none !important;
  color: var(--gc-text-main);
}

:root[data-theme-mood="dark"] .gc-site .gc-modal-card,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-modal-card,
:root[data-theme-mood="dark"] .gc-site .gc-cart-drawer,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-cart-drawer,
:root[data-theme-mood="dark"] .gc-site .gc-mobile-drawer,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-mobile-drawer,
html.dark .gc-site .gc-modal-card,
html.dark .gc-site .gc-cart-drawer,
html.dark .gc-site .gc-mobile-drawer {
  background: var(--gc-card-bg);
  border: 1px solid var(--gc-border);
}

:root[data-theme-mood="dark"] .gc-site .gc-cart-qty-row button,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-cart-qty-row button,
:root[data-theme-mood="dark"] .gc-site .gc-filter-tab,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-filter-tab,
:root[data-theme-mood="dark"] .gc-site .gc-swatch-card strong,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-swatch-card strong,
html.dark .gc-site .gc-cart-qty-row button,
html.dark .gc-site .gc-filter-tab,
html.dark .gc-site .gc-swatch-card strong {
  color: var(--gc-text-main);
}

:root[data-theme-mood="dark"] .gc-site .gc-toast,
:root[data-theme-mood="dark"] .demo-canvas .gc-site .gc-toast,
html.dark .gc-site .gc-toast {
  background: var(--gc-nude-card);
  color: var(--gc-text-main);
  border-color: var(--gc-border);
}

/* ==========================================================================
   THEME SELECTOR (PRESETS, QUICK BRAND COLORS & CUSTOM ACCENTS)
   ========================================================================== */
:root[data-theme-preset]:not([data-theme-preset="original"]) .gc-site,
:root[data-theme-preset]:not([data-theme-preset="original"]) .demo-canvas .gc-site {
  --gc-gold: var(--theme-accent-primary, #c9925a);
  --gc-gold-ink: var(--theme-accent-primary, #9c6831);
  --gc-gold-light: color-mix(in srgb, var(--theme-accent-primary, #c9925a) 13%, transparent);
  --gc-rose: var(--theme-accent-secondary, #d9486c);
  --gc-heart-active: var(--theme-accent-primary, #c9925a);
  --gc-btn-contrast: var(--theme-accent-contrast, #ffffff);
}

:root[data-theme-mood="dark"][data-theme-preset]:not([data-theme-preset="original"]) .gc-site,
:root[data-theme-mood="dark"][data-theme-preset]:not([data-theme-preset="original"]) .demo-canvas .gc-site {
  --gc-gold: var(--theme-accent-primary-light, var(--theme-accent-primary, #e0a96e));
  --gc-gold-ink: var(--theme-accent-primary-light, var(--theme-accent-primary, #e0a96e));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .gc-site .gc-btn-black,
:root[data-theme-preset]:not([data-theme-preset="original"]) .gc-site .gc-btn-quick-add,
:root[data-theme-preset]:not([data-theme-preset="original"]) .gc-site .gc-btn-black-sm,
:root[data-theme-preset]:not([data-theme-preset="original"]) .gc-site .gc-news-form button,
:root[data-theme-preset]:not([data-theme-preset="original"]) .gc-site .gc-badge,
:root[data-theme-preset]:not([data-theme-preset="original"]) .gc-site .gc-bottom-badge,
:root[data-theme-preset]:not([data-theme-preset="original"]) .gc-site .gc-bottom-highlight,
:root[data-theme-preset]:not([data-theme-preset="original"]) .gc-site .gc-tray-tag.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .gc-site .gc-filter-tab.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .gc-site .gc-cart-progress-fill {
  background: var(--theme-accent-gradient, var(--theme-accent-primary));
  border-color: var(--theme-accent-primary);
  color: var(--gc-btn-contrast, #ffffff) !important;
  box-shadow: 0 4px 16px var(--theme-accent-glow, rgba(201, 146, 90, 0.28));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .gc-site .gc-btn-black:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .gc-site .gc-btn-quick-add:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .gc-site .gc-btn-black-sm:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .gc-site .gc-news-form button:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .gc-site .gc-header-shades-btn:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .gc-site .gc-btn-outline-dark:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .gc-site .gc-btn-ugc-shop:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .gc-site .gc-modal-close:hover {
  background: var(--theme-accent-primary-hover, var(--theme-accent-primary));
  border-color: var(--theme-accent-primary);
  color: var(--gc-btn-contrast, #ffffff);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .gc-site .gc-bundle-item.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .gc-site .gc-swatch-card.active {
  border-color: var(--theme-accent-primary);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .gc-site .gc-bundle-item input[type="checkbox"] {
  accent-color: var(--theme-accent-primary);
}

/* ==========================================================================
   CUSTOM / IMMERSIVE BACKGROUND SUPPORT
   ========================================================================== */
:root[data-theme-bg-mode="custom"] .gc-site,
:root[data-theme-bg-mode="custom"] .demo-canvas .gc-site,
:root[data-theme-bg-immersive="true"] .gc-site,
:root[data-theme-bg-immersive="true"] .demo-canvas .gc-site {
  --gc-nude-bg: var(--theme-bg-base, var(--gc-nude-bg));
  --gc-nude-card: var(--theme-bg-surface, var(--gc-nude-card));
  --gc-card-bg: var(--theme-bg-card, var(--gc-card-bg));
  --gc-border: var(--theme-border, var(--gc-border));
  background-color: var(--gc-nude-bg);
}

:root[data-theme-bg-mode="custom"] .gc-site .gc-subnav,
:root[data-theme-bg-immersive="true"] .gc-site .gc-subnav {
  background: var(--gc-nude-card);
}
`;
