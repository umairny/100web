import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Truck,
  Zap,
  Smartphone,
  Layers,
  Check,
  ExternalLink,
  SlidersHorizontal,
  Star,
  ShoppingBag,
  RotateCcw,
  Palette,
  Heart,
} from "lucide-react";
import { AnimatedSection, Container, CTAButton } from "../../components";
import { ecommerceWebsites, WebsiteDesign } from "../../data/websites";
import { useFavorites } from "../../utils/favorites";
import { prefetchRoute } from "../../utils/routePrefetch";

// Category taxonomy for quick filtering
type FilterCategory = "all" | "shortlist" | "dtc" | "athletics" | "home" | "gourmet";

interface CategoryFilterOption {
  id: FilterCategory;
  label: string;
  count: number;
}

// Enhanced features metadata per store for the comparison matrix & tags
const storeFeatureMap: Record<
  string,
  {
    tags: string[];
    hasBuilder: boolean;
    hasQuickView: boolean;
    hasFreeShippingBar: boolean;
    hasMobileBottomNav: boolean;
    rating: string;
    reviewsCount: string;
    cluster: "dtc" | "athletics" | "home" | "gourmet";
  }
> = {
  "cartbloom-market": {
    tags: ["Bundle Builder", "Verified Reviews", "AOV Booster"],
    hasBuilder: true,
    hasQuickView: true,
    hasFreeShippingBar: true,
    hasMobileBottomNav: true,
    rating: "4.9",
    reviewsCount: "1,420+",
    cluster: "dtc",
  },
  "cyclebox-gear": {
    tags: ["Carbon Wheelsets", "Aero Gear", "Bike Studio"],
    hasBuilder: true,
    hasQuickView: true,
    hasFreeShippingBar: true,
    hasMobileBottomNav: true,
    rating: "4.9",
    reviewsCount: "890+",
    cluster: "athletics",
  },
  "desknest-supply": {
    tags: ["Solid Walnut", "Task Ergonomics", "Desk Configurator"],
    hasBuilder: true,
    hasQuickView: true,
    hasFreeShippingBar: true,
    hasMobileBottomNav: true,
    rating: "4.8",
    reviewsCount: "640+",
    cluster: "home",
  },
  "fieldnote-skincare": {
    tags: ["Kakadu Plum C", "AM/PM Rituals", "Skin Routine Matcher"],
    hasBuilder: true,
    hasQuickView: true,
    hasFreeShippingBar: true,
    hasMobileBottomNav: true,
    rating: "5.0",
    reviewsCount: "2,150+",
    cluster: "dtc",
  },
  "glowcart-beauty": {
    tags: ["Dewy Elixir", "Shade Matcher", "Launch Drop"],
    hasBuilder: true,
    hasQuickView: true,
    hasFreeShippingBar: true,
    hasMobileBottomNav: true,
    rating: "4.9",
    reviewsCount: "1,780+",
    cluster: "gourmet",
  },
  "hearth-linen": {
    tags: ["French Flax", "Mudcloth Accents", "Layering Studio"],
    hasBuilder: true,
    hasQuickView: true,
    hasFreeShippingBar: true,
    hasMobileBottomNav: true,
    rating: "4.8",
    reviewsCount: "510+",
    cluster: "home",
  },
  "little-sprout": {
    tags: ["Wooden Rainbows", "Stapelstein", "Milestone Matcher"],
    hasBuilder: true,
    hasQuickView: true,
    hasFreeShippingBar: true,
    hasMobileBottomNav: true,
    rating: "4.9",
    reviewsCount: "1,220+",
    cluster: "home",
  },
  "north-kind": {
    tags: ["GORE-TEX Pro 3L", "Layering Studio", "PFC-Free DWR"],
    hasBuilder: true,
    hasQuickView: true,
    hasFreeShippingBar: true,
    hasMobileBottomNav: true,
    rating: "5.0",
    reviewsCount: "3,400+",
    cluster: "athletics",
  },
  "pantry-pilot": {
    tags: ["Aged Balsamic", "San Marzano D.O.P.", "Refrigerated Dispatch"],
    hasBuilder: true,
    hasQuickView: true,
    hasFreeShippingBar: true,
    hasMobileBottomNav: true,
    rating: "4.9",
    reviewsCount: "980+",
    cluster: "gourmet",
  },
  "paw-parcel": {
    tags: ["Box Builder Studio", "Spring Box", "Grain-Free Treats"],
    hasBuilder: true,
    hasQuickView: true,
    hasFreeShippingBar: true,
    hasMobileBottomNav: true,
    rating: "5.0",
    reviewsCount: "1,630+",
    cluster: "dtc",
  },
};

const conversionPillars = [
  {
    icon: Sparkles,
    title: "Product-Led Merchandising",
    num: "01",
    desc: "Clear collections, dynamic bundles, and high-impact hero visual rhythm keep shoppers engaged without cognitive fatigue.",
  },
  {
    icon: Truck,
    title: "Free Shipping Momentum Engines",
    num: "02",
    desc: "Real-time interactive threshold progress bars in slide-out cart drawers motivate shoppers to add companion items.",
  },
  {
    icon: Zap,
    title: "Zero-Friction Buying Paths",
    num: "03",
    desc: "Slide-out cart drawers, quick-add buttons, instant promo code evaluation, and rich quick-view modals streamline purchase intent.",
  },
  {
    icon: Smartphone,
    title: "Thumb-Zone Mobile Bottom Menus",
    num: "04",
    desc: "Dedicated mobile bottom navigation bars keep core workflows (Explore, Builder, Saved, Cart) within natural thumb reach on phones.",
  },
  {
    icon: ShieldCheck,
    title: "Tangible Trust Cues & Proof",
    num: "05",
    desc: "Purity guarantees, certified testing badges, transparent ingredient breakdowns, and real customer testimonials erase hesitation.",
  },
  {
    icon: Layers,
    title: "Interactive Studio Customizers",
    num: "06",
    desc: "Bespoke builders (like PawParcel Box Builder, Alpine Layering Explorer, and Milestone Toy Matchers) turn passive visitors into buyers.",
  },
];

function EcommerceCard({ website }: { website: WebsiteDesign }) {
  const { isFavorited, toggle } = useFavorites(website.id);
  const meta = storeFeatureMap[website.id];
  const routePath = `/e-commerce/${website.slug}`;

  return (
    <article className="ecom-card relative">
      {/* Media Aspect Container */}
      <div className="ecom-card-media relative">
        {website.image ? (
          <img
            src={website.image}
            alt={`${website.title} website screenshot preview`}
            className="ecom-card-img"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div
            className="h-full w-full"
            style={{
              background: `linear-gradient(135deg, ${website.colors.primary}, ${website.colors.dark})`,
            }}
          />
        )}

        <div className="ecom-card-media-overlay" />

        {/* Live Status Pill */}
        <div className="ecom-card-status-pill">
          <span className="ecom-pulse-dot" />
          <span>Live Store</span>
        </div>

        {/* Shortlist Heart Button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggle();
          }}
          title={isFavorited ? "Remove from shortlist" : "Save to shortlist"}
          className={`absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md shadow-md transition hover:scale-110 active:scale-95 ${
            isFavorited
              ? "bg-rose-500 text-white shadow-rose-500/30"
              : "bg-black/50 text-white/85 hover:bg-black/70 hover:text-rose-400 border border-white/20"
          }`}
        >
          <Heart className={`h-4 w-4 ${isFavorited ? "fill-white" : ""}`} />
        </button>

        {/* Market Label Badge */}
        <div className="ecom-card-badge">
          {website.marketLabel || "E-Commerce"}
        </div>

        {/* Color Swatch Dots */}
        <div
          className="ecom-card-swatches"
          title="Curated Brand Palette"
        >
          {[
            website.colors.primary,
            website.colors.secondary,
            website.colors.accent,
            website.colors.dark,
          ].map((c, i) => (
            <span
              key={i}
              className="ecom-swatch-dot"
              style={{ backgroundColor: c }}
              title={`Color: ${c}`}
            />
          ))}
        </div>
      </div>

      {/* Card Content Body */}
      <div className="ecom-card-body">
        <div className="flex items-center justify-between gap-2">
          <span className="ecom-card-category">
            {website.marketLabel || "Retail Store"}
          </span>
          {meta?.rating && (
            <div className="flex items-center gap-1 text-xs font-black text-amber-600">
              <Star size={13} className="fill-amber-400 text-amber-400" />
              <span>{meta.rating}</span>
              <span className="text-slate-400 font-normal">
                ({meta.reviewsCount})
              </span>
            </div>
          )}
        </div>

        <h3 className="ecom-card-title">
          <Link
            to={routePath}
            onMouseEnter={() => prefetchRoute(routePath)}
            onTouchStart={() => prefetchRoute(routePath)}
          >
            {website.title}
          </Link>
        </h3>

        <p className="ecom-card-style">{website.style}</p>
        <p className="ecom-card-desc">{website.shortDescription}</p>

        {/* Feature Tags */}
        {meta?.tags && (
          <div className="ecom-card-tags">
            {meta.tags.map((tag) => (
              <span key={tag} className="ecom-tag-pill">
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Action Button */}
        <Link
          to={routePath}
          onMouseEnter={() => prefetchRoute(routePath)}
          onTouchStart={() => prefetchRoute(routePath)}
          className="ecom-card-action"
          aria-label={`Launch ${website.title} storefront`}
        >
          <span>Open Live Storefront</span>
          <ArrowRight size={17} className="ecom-card-action-icon" />
        </Link>
      </div>
    </article>
  );
}

export function EcommerceIndex() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const { favoriteIds } = useFavorites();

  // All completed websites
  const liveWebsites = useMemo(() => {
    return ecommerceWebsites.filter(
      (website) => website.status === "completed" || website.status === "live",
    );
  }, []);

  const shortlistedCount = liveWebsites.filter((w) => favoriteIds.includes(w.id)).length;

  // Filter categories with counts
  const categories: CategoryFilterOption[] = useMemo(
    () => [
      { id: "all", label: "All Storefronts", count: liveWebsites.length },
      { id: "shortlist", label: "Shortlisted", count: shortlistedCount },
      {
        id: "dtc",
        label: "DTC & Subscriptions",
        count: liveWebsites.filter(
          (w) => storeFeatureMap[w.id]?.cluster === "dtc",
        ).length,
      },
      {
        id: "athletics",
        label: "Performance & Gear",
        count: liveWebsites.filter(
          (w) => storeFeatureMap[w.id]?.cluster === "athletics",
        ).length,
      },
      {
        id: "home",
        label: "Home & Living",
        count: liveWebsites.filter(
          (w) => storeFeatureMap[w.id]?.cluster === "home",
        ).length,
      },
      {
        id: "gourmet",
        label: "Beauty & Culinary",
        count: liveWebsites.filter(
          (w) => storeFeatureMap[w.id]?.cluster === "gourmet",
        ).length,
      },
    ],
    [liveWebsites, shortlistedCount],
  );

  // Filtered websites based on category and search query
  const filteredWebsites = useMemo(() => {
    return liveWebsites.filter((website) => {
      if (activeCategory === "shortlist") {
        if (!favoriteIds.includes(website.id)) return false;
      } else {
        const cluster = storeFeatureMap[website.id]?.cluster || "dtc";
        const matchesCategory =
          activeCategory === "all" || cluster === activeCategory;

        if (!matchesCategory) return false;
      }

      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase().trim();
      const tags = storeFeatureMap[website.id]?.tags.join(" ").toLowerCase() || "";
      const matchesTitle = website.title.toLowerCase().includes(q);
      const matchesDesc = website.shortDescription.toLowerCase().includes(q);
      const matchesStyle = website.style.toLowerCase().includes(q);
      const matchesMarket = (website.marketLabel || "").toLowerCase().includes(q);
      const matchesTags = tags.includes(q);

      return matchesTitle || matchesDesc || matchesStyle || matchesMarket || matchesTags;
    });
  }, [liveWebsites, activeCategory, searchQuery, favoriteIds]);

  // Featured spotlight store (PawParcel Pets - newest launch)
  const spotlightStore = useMemo(() => {
    return (
      liveWebsites.find((w) => w.id === "paw-parcel") ||
      liveWebsites[0]
    );
  }, [liveWebsites]);

  return (
    <main className="ecom-index-main">
      <style>{pageStyles}</style>
      {/* ==================================================================
          1. HERO HEADER SECTION
          ================================================================== */}
      <section className="ecom-hero">
        <div className="ecom-hero-grid-pattern" />
        <div className="ecom-hero-ambient-glow" />

        <Container>
          <AnimatedSection>
            {/* Top Bar Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-sm font-bold text-white/70 transition hover:text-white"
              >
                <span>&larr;</span> Back to Home
              </Link>
              <div className="ecom-badge-pill">
                <span className="ecom-pulse-dot" />
                <span>10 Completed Storefronts • 100% Production Ready</span>
              </div>
            </div>

            {/* Hero Headline & Intro */}
            <div className="mt-8 max-w-4xl">
              <h1 className="ecom-hero-title">
                E-Commerce Storefronts Engineered for{" "}
                <span className="ecom-title-gradient">
                  Discovery, Trust & Checkout Velocity.
                </span>
              </h1>
              <p className="ecom-hero-subtitle">
                Explore 10 bespoke, fully interactive retail applications. Each
                storefront features curated high-resolution photography, interactive
                product studios, live cart drawers with free-shipping momentum
                engines, and thumb-friendly mobile bottom menus.
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap gap-4">
                <CTAButton
                  href="#storefronts"
                  size="lg"
                  className="bg-[#fbcfe8] text-[#2e1065] shadow-lg shadow-purple-950/40 hover:bg-white hover:text-[#2e1065]"
                >
                  Explore All 10 Stores
                </CTAButton>
                <CTAButton
                  href="#pillars"
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-white backdrop-blur-sm hover:bg-white/10"
                >
                  Conversion Architecture
                </CTAButton>
              </div>
            </div>

            {/* Metrics Ribbon */}
            <div className="ecom-stats-ribbon">
              <div className="ecom-stat-card">
                <div className="ecom-stat-val">10 / 10</div>
                <div className="ecom-stat-lbl">Live Production Stores</div>
              </div>
              <div className="ecom-stat-card">
                <div className="ecom-stat-val">100+</div>
                <div className="ecom-stat-lbl">Real High-Res Photos</div>
              </div>
              <div className="ecom-stat-card">
                <div className="ecom-stat-val">100%</div>
                <div className="ecom-stat-lbl">Mobile Responsive</div>
              </div>
              <div className="ecom-stat-card">
                <div className="ecom-stat-val">$0 / Free</div>
                <div className="ecom-stat-lbl">Shipping Engine Demos</div>
              </div>
            </div>
          </AnimatedSection>
        </Container>
      </section>

      {/* ==================================================================
          2. STICKY CONTROLS BAR (Search & Category Chips)
          ================================================================== */}
      <nav aria-label="Storefront directory filters" className="ecom-controls-bar">
        <Container>
          <div className="ecom-controls-wrap">
            {/* Category Pills */}
            <div className="ecom-filter-pills" role="tablist">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`ecom-filter-btn ${
                    activeCategory === cat.id ? "active" : ""
                  }`}
                >
                  {cat.id === "shortlist" && (
                    <Heart
                      size={13}
                      className={`mr-1 inline-block ${
                        activeCategory === "shortlist" ? "fill-white text-white" : "text-rose-500"
                      }`}
                    />
                  )}
                  <span>{cat.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-black ${
                      activeCategory === cat.id
                        ? "bg-white/20 text-white"
                        : cat.id === "shortlist"
                        ? "bg-rose-100 text-rose-700"
                        : "bg-purple-100 text-purple-800"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Live Search Input */}
            <div className="ecom-search-box">
              <Search size={17} className="ecom-search-icon" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by store name, tag, or niche..."
                className="ecom-search-input"
                aria-label="Search storefronts"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-600"
                  aria-label="Clear search"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </Container>
      </nav>

      {/* ==================================================================
          3. FEATURED STOREFRONT SPOTLIGHT (Newest Launch Highlight)
          ================================================================== */}
      {spotlightStore && activeCategory === "all" && !searchQuery && (
        <section className="pt-12 pb-6">
          <Container>
            <div className="ecom-spotlight-card">
              <div className="ecom-spotlight-grid">
                <div className="ecom-spotlight-info">
                  <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/20 px-3.5 py-1 text-xs font-black uppercase tracking-[0.16em] text-purple-200">
                    <Sparkles size={14} className="text-amber-300" />
                    <span>Featured Store Spotlight</span>
                  </div>

                  <h2 className="mt-4 text-3xl font-black md:text-5xl">
                    {spotlightStore.title}
                  </h2>

                  <p className="mt-2 text-sm font-bold uppercase tracking-wider text-purple-300">
                    {spotlightStore.marketLabel} • {spotlightStore.style}
                  </p>

                  <p className="mt-4 text-base leading-relaxed text-slate-200">
                    {spotlightStore.shortDescription}
                  </p>

                  {/* Highlights checklist */}
                  <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm font-semibold text-purple-100">
                    <div className="flex items-center gap-2">
                      <Check size={16} className="text-emerald-400" />
                      <span>Interactive Box Builder Studio</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check size={16} className="text-emerald-400" />
                      <span>Spring Adventure Box Launch Sneak Peek</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check size={16} className="text-emerald-400" />
                      <span>$35 Free Shipping Threshold Progress</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check size={16} className="text-emerald-400" />
                      <span>Ergonomic Mobile Bottom Bar</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      to={`/e-commerce/${spotlightStore.slug}`}
                      onMouseEnter={() => prefetchRoute(`/e-commerce/${spotlightStore.slug}`)}
                      onTouchStart={() => prefetchRoute(`/e-commerce/${spotlightStore.slug}`)}
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-black text-[#1e1035] shadow-lg transition hover:bg-purple-100"
                    >
                      <span>Launch {spotlightStore.title}</span>
                      <ArrowRight size={17} />
                    </Link>
                    <span className="text-xs font-bold uppercase tracking-wider text-purple-300/80">
                      12 High-Res Pet Photography Assets
                    </span>
                  </div>
                </div>

                <div className="ecom-spotlight-media">
                  {spotlightStore.image && (
                    <img
                      src={spotlightStore.image}
                      alt={`${spotlightStore.title} preview`}
                      className="ecom-spotlight-img"
                      loading="lazy"
                    />
                  )}
                  <div className="ecom-spotlight-media-overlay" />
                </div>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* ==================================================================
          4. STOREFRONTS SHOWCASE GRID
          ================================================================== */}
      <section id="storefronts" className="py-12 md:py-16">
        <Container>
          {/* Section Heading */}
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-purple-700">
                <span>The Complete Catalog</span>
              </div>
              <h2 className="mt-2 text-3xl font-black text-slate-900 md:text-4xl">
                Explore All 10 Production Storefronts
              </h2>
            </div>
            <div className="text-sm font-bold text-slate-500">
              Showing{" "}
              <span className="font-black text-purple-700">
                {filteredWebsites.length}
              </span>{" "}
              of {liveWebsites.length} stores
            </div>
          </div>

          {/* Empty Search State */}
          {filteredWebsites.length === 0 && (
            <div className="rounded-2xl border border-dashed border-purple-300 bg-purple-50/50 p-12 text-center">
              <ShoppingBag size={48} className="mx-auto text-purple-400" />
              <h3 className="mt-4 text-xl font-black text-slate-800">
                No storefronts found matching "{searchQuery}"
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Try searching for a different keyword, niche, or reset the filters.
              </p>
              <button
                onClick={() => {
                  setActiveCategory("all");
                  setSearchQuery("");
                }}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-purple-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-purple-800"
              >
                <RotateCcw size={15} />
                <span>Reset Filters</span>
              </button>
            </div>
          )}

          {/* Cards Grid */}
          <div className="ecom-cards-grid">
            {filteredWebsites.map((website) => (
              <EcommerceCard key={website.id} website={website} />
            ))}
          </div>
        </Container>
      </section>

      {/* ==================================================================
          5. CONVERSION PRINCIPLES & ARCHITECTURE SECTION
          ================================================================== */}
      <section id="pillars" className="ecom-pillars-sec">
        <Container>
          <AnimatedSection>
            <div className="max-w-2xl">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-purple-700">
                Proven E-Commerce Architecture
              </p>
              <h2 className="mt-3 text-3xl font-black text-slate-900 md:text-5xl">
                The 6 Pillars Behind High-Converting Storefronts
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Every store in this directory implements best practices derived
                from premier DTC brands, reducing friction and maximizing checkout
                momentum.
              </p>
            </div>

            <div className="ecom-pillars-grid">
              {conversionPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.num} className="ecom-pillar-card">
                    <div className="ecom-pillar-icon-box">
                      <Icon size={24} />
                    </div>
                    <div className="ecom-pillar-num">Pillar {pillar.num}</div>
                    <h3 className="ecom-pillar-title">{pillar.title}</h3>
                    <p className="ecom-pillar-text">{pillar.desc}</p>
                  </div>
                );
              })}
            </div>
          </AnimatedSection>
        </Container>
      </section>

      {/* ==================================================================
          6. INTERACTIVE FEATURE COMPARISON MATRIX
          ================================================================== */}
      <section className="ecom-matrix-sec">
        <Container>
          <AnimatedSection>
            <div className="max-w-3xl">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-purple-700">
                Technical Capabilities Matrix
              </p>
              <h2 className="mt-2 text-3xl font-black text-slate-900 md:text-4xl">
                Storefront Feature Breakdown
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Compare interactive systems, customizer studios, and responsive
                mechanisms across all 10 live e-commerce websites.
              </p>
            </div>

            <div className="ecom-matrix-table-wrap">
              <table className="ecom-matrix-table">
                <thead>
                  <tr>
                    <th>Storefront</th>
                    <th>Niche / Focus</th>
                    <th>Customizer Studio</th>
                    <th>Slide-Out Cart</th>
                    <th>Free Shipping Bar</th>
                    <th>Mobile Bottom Nav</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {liveWebsites.map((website) => {
                    const meta = storeFeatureMap[website.id];
                    return (
                      <tr key={website.id}>
                        <td className="font-extrabold text-slate-900">
                          <Link
                            to={`/e-commerce/${website.slug}`}
                            className="hover:text-purple-700"
                          >
                            {website.title}
                          </Link>
                        </td>
                        <td>
                          <span className="rounded-full bg-purple-50 px-2.5 py-1 text-xs font-bold text-purple-800">
                            {website.marketLabel || "Retail"}
                          </span>
                        </td>
                        <td>
                          {meta?.hasBuilder ? (
                            <span className="ecom-matrix-check">
                              <Check size={14} />
                            </span>
                          ) : (
                            <span className="text-slate-400">—</span>
                          )}
                        </td>
                        <td>
                          <span className="ecom-matrix-check">
                            <Check size={14} />
                          </span>
                        </td>
                        <td>
                          <span className="ecom-matrix-check">
                            <Check size={14} />
                          </span>
                        </td>
                        <td>
                          <span className="ecom-matrix-check">
                            <Check size={14} />
                          </span>
                        </td>
                        <td>
                          <Link
                            to={`/e-commerce/${website.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-black uppercase tracking-wider text-purple-700 hover:text-purple-900"
                          >
                            <span>Open</span>
                            <ArrowRight size={13} />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </AnimatedSection>
        </Container>
      </section>

      {/* ==================================================================
          7. BOTTOM CALL TO ACTION BANNER
          ================================================================== */}
      <section className="pt-4 pb-16">
        <Container>
          <div className="ecom-cta-banner">
            <div className="ecom-cta-glow" />
            <div className="relative z-10 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-white/10 px-4 py-1 text-xs font-black uppercase tracking-[0.2em] text-purple-200">
                <Sparkles size={14} className="text-amber-300" />
                <span>100 Websites Showcase</span>
              </div>
              <h2 className="mt-5 text-3xl font-black text-white md:text-5xl">
                Ready to Experience Modern E-Commerce?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-purple-100/80 md:text-lg">
                Jump into any of the 10 production-grade storefronts to test real
                interaction models, custom box builders, and seamless micro-checkouts.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <CTAButton
                  href="#storefronts"
                  size="lg"
                  className="bg-white text-[#170d2c] hover:bg-purple-100 hover:text-[#170d2c]"
                >
                  Browse Storefronts
                </CTAButton>
                <Link
                  to="/"
                  className="inline-flex items-center justify-center rounded-lg border border-white/30 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Return to Home Directory
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

export default EcommerceIndex;

const pageStyles = `
/* ==========================================================================
   ECOMMERCE DIRECTORY & INDEX — WORLD-CLASS DESIGN SYSTEM
   Theme: Midnight Onyx & Vivid Violet with Glassmorphism & High-Contrast Accents
   ========================================================================== */

:root {
  --ecom-bg-dark: #090611;
  --ecom-bg-surface: #120d22;
  --ecom-bg-card: rgba(25, 18, 46, 0.72);
  --ecom-border: rgba(168, 85, 247, 0.18);
  --ecom-border-hover: rgba(216, 180, 254, 0.45);
  --ecom-accent-purple: #9333ea;
  --ecom-accent-pink: #ec4899;
  --ecom-accent-amber: #f59e0b;
  --ecom-accent-emerald: #10b981;
  --ecom-accent-cyan: #06b6d4;
  --ecom-text-main: #f8fafc;
  --ecom-text-muted: #94a3b8;
  --ecom-shadow-glow: 0 10px 40px -10px rgba(147, 51, 234, 0.28);
}

/* Base resets & typography */
.ecom-index-main {
  background-color: #faf8fd;
  color: #0f172a;
  min-height: 100vh;
  font-family: inherit;
  overflow-x: hidden;
}

/* ==========================================================================
   HERO SECTION
   ========================================================================== */
.ecom-hero {
  position: relative;
  margin-top: -4rem;
  padding-top: 7rem;
  padding-bottom: 5.5rem;
  background: radial-gradient(circle at 18% 24%, rgba(147, 51, 234, 0.48), transparent 38%),
              radial-gradient(circle at 82% 16%, rgba(236, 72, 153, 0.32), transparent 34%),
              radial-gradient(circle at 50% 85%, rgba(6, 182, 212, 0.16), transparent 44%),
              linear-gradient(145deg, #090611 0%, #170d2c 50%, #0d081a 100%);
  color: #ffffff;
  overflow: hidden;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.ecom-hero-grid-pattern {
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  background-size: 56px 56px;
  mask-image: radial-gradient(ellipse at center, black 40%, transparent 80%);
  pointer-events: none;
}

.ecom-hero-ambient-glow {
  position: absolute;
  top: -15%;
  left: 50%;
  transform: translateX(-50%);
  width: 780px;
  height: 380px;
  background: radial-gradient(ellipse, rgba(168, 85, 247, 0.28) 0%, transparent 70%);
  filter: blur(60px);
  pointer-events: none;
}

.ecom-badge-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.4rem 1rem;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.16);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #f5d0fe;
  backdrop-filter: blur(12px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
}

.ecom-pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #10b981;
  box-shadow: 0 0 10px #10b981;
  animation: ecomPulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes ecomPulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(1.35); }
}

.ecom-hero-title {
  font-size: clamp(2.6rem, 5.5vw, 4.6rem);
  font-weight: 900;
  line-height: 1.02;
  letter-spacing: -0.03em;
  margin-top: 1.5rem;
  color: #ffffff;
}

.ecom-title-gradient {
  background: linear-gradient(135deg, #ffffff 30%, #e9d5ff 70%, #f472b6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.ecom-hero-subtitle {
  font-size: clamp(1.05rem, 1.6vw, 1.25rem);
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.78);
  margin-top: 1.4rem;
  max-width: 680px;
}

/* Hero Stats Ribbon */
.ecom-stats-ribbon {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-top: 2.8rem;
}

@media (min-width: 768px) {
  .ecom-stats-ribbon {
    grid-template-columns: repeat(4, 1fr);
    gap: 1.25rem;
  }
}

.ecom-stat-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  padding: 1.15rem 1.25rem;
  backdrop-filter: blur(14px);
  transition: transform 0.25s ease, border-color 0.25s ease, background 0.25s ease;
}

.ecom-stat-card:hover {
  transform: translateY(-3px);
  border-color: rgba(216, 180, 254, 0.4);
  background: rgba(255, 255, 255, 0.08);
}

.ecom-stat-val {
  font-size: 1.85rem;
  font-weight: 900;
  line-height: 1.1;
  background: linear-gradient(135deg, #f5d0fe, #ffffff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.ecom-stat-lbl {
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.6);
  margin-top: 0.35rem;
}

/* ==========================================================================
   CONTROLS BAR (Sticky Search & Filter Tabs)
   ========================================================================== */
.ecom-controls-bar {
  position: sticky;
  top: 0;
  z-index: 30;
  background: rgba(250, 248, 253, 0.94);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(147, 51, 234, 0.12);
  padding: 1.1rem 0;
  box-shadow: 0 4px 20px -5px rgba(0, 0, 0, 0.04);
}

.ecom-controls-wrap {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

@media (min-width: 900px) {
  .ecom-controls-wrap {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.ecom-filter-pills {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  overflow-x: auto;
  padding-bottom: 0.35rem;
  scrollbar-width: none;
}

.ecom-filter-pills::-webkit-scrollbar {
  display: none;
}

.ecom-filter-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.55rem 1.1rem;
  border-radius: 9999px;
  font-size: 0.85rem;
  font-weight: 700;
  border: 1px solid #e2d8f0;
  background: #ffffff;
  color: #4b5563;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.ecom-filter-btn:hover {
  border-color: #9333ea;
  color: #7e22ce;
  transform: translateY(-1px);
}

.ecom-filter-btn.active {
  background: #2e1065;
  color: #ffffff;
  border-color: #2e1065;
  box-shadow: 0 4px 14px rgba(46, 16, 101, 0.25);
}

.ecom-search-box {
  position: relative;
  min-width: 270px;
}

.ecom-search-input {
  width: 100%;
  padding: 0.58rem 1rem 0.58rem 2.45rem;
  border-radius: 9999px;
  border: 1px solid #dcd1ed;
  background: #ffffff;
  font-size: 0.88rem;
  color: #1e1b4b;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.ecom-search-input:focus {
  border-color: #9333ea;
  box-shadow: 0 0 0 3px rgba(147, 51, 234, 0.15);
}

.ecom-search-icon {
  position: absolute;
  left: 0.9rem;
  top: 50%;
  transform: translateY(-50%);
  color: #9333ea;
  pointer-events: none;
}

/* ==========================================================================
   FEATURED HERO SPOTLIGHT BANNER
   ========================================================================== */
.ecom-spotlight-card {
  position: relative;
  border-radius: 1.5rem;
  overflow: hidden;
  background: linear-gradient(135deg, #18112e 0%, #29124e 55%, #160d2e 100%);
  border: 1px solid rgba(168, 85, 247, 0.25);
  box-shadow: 0 20px 50px -15px rgba(24, 17, 46, 0.35);
  color: #ffffff;
  margin-bottom: 3.5rem;
}

.ecom-spotlight-grid {
  display: grid;
  grid-template-columns: 1fr;
  align-items: center;
}

@media (min-width: 960px) {
  .ecom-spotlight-grid {
    grid-template-columns: 1.1fr 0.9fr;
  }
}

.ecom-spotlight-info {
  padding: 2.25rem 2rem;
}

@media (min-width: 768px) {
  .ecom-spotlight-info {
    padding: 3.25rem;
  }
}

.ecom-spotlight-media {
  position: relative;
  min-height: 280px;
  height: 100%;
  overflow: hidden;
}

.ecom-spotlight-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.ecom-spotlight-card:hover .ecom-spotlight-img {
  transform: scale(1.04);
}

.ecom-spotlight-media-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, #18112e 0%, transparent 40%, rgba(0, 0, 0, 0.2) 100%);
}

@media (max-width: 959px) {
  .ecom-spotlight-media-overlay {
    background: linear-gradient(to top, #18112e 0%, transparent 60%);
  }
}

/* ==========================================================================
   STOREFRONTS SHOWCASE GRID
   ========================================================================== */
.ecom-cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 680px) {
  .ecom-cards-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1120px) {
  .ecom-cards-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 2.25rem;
  }
}

/* Storefront Card */
.ecom-card {
  position: relative;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border-radius: 1.25rem;
  overflow: hidden;
  border: 1px solid #e9dff7;
  box-shadow: 0 10px 30px -10px rgba(15, 23, 42, 0.08);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1),
              border-color 0.3s ease;
}

.ecom-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 40px -12px rgba(124, 58, 237, 0.18);
  border-color: #c084fc;
}

.ecom-card-media {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background-color: #1e1b4b;
}

.ecom-card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.ecom-card:hover .ecom-card-img {
  transform: scale(1.05);
}

.ecom-card-media-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.15) 0%, transparent 40%, rgba(0, 0, 0, 0.65) 100%);
  pointer-events: none;
}

.ecom-card-status-pill {
  position: absolute;
  top: 1rem;
  left: 1rem;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem 0.75rem;
  border-radius: 9999px;
  background: rgba(15, 23, 42, 0.82);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #ffffff;
}

.ecom-card-badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  padding: 0.3rem 0.75rem;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(8px);
  font-size: 0.7rem;
  font-weight: 800;
  color: #2e1065;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
}

.ecom-card-swatches {
  position: absolute;
  bottom: 0.85rem;
  left: 1rem;
  display: flex;
  align-items: center;
  gap: 0.35rem;
  z-index: 2;
}

.ecom-swatch-dot {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid #ffffff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
  transition: transform 0.2s ease;
}

.ecom-swatch-dot:hover {
  transform: scale(1.25);
}

.ecom-card-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 1.5rem;
}

.ecom-card-category {
  font-size: 0.74rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #9333ea;
}

.ecom-card-title {
  font-size: 1.45rem;
  font-weight: 900;
  color: #111827;
  margin-top: 0.35rem;
  line-height: 1.25;
  transition: color 0.2s ease;
}

.ecom-card:hover .ecom-card-title {
  color: #7e22ce;
}

.ecom-card-style {
  font-size: 0.82rem;
  font-weight: 600;
  color: #64748b;
  margin-top: 0.25rem;
  text-transform: capitalize;
}

.ecom-card-desc {
  font-size: 0.9rem;
  line-height: 1.6;
  color: #475569;
  margin-top: 0.85rem;
  flex-grow: 1;
}

.ecom-card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-top: 1.15rem;
  padding-top: 1rem;
  border-top: 1px solid #f1e9fb;
}

.ecom-tag-pill {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 0.25rem 0.65rem;
  border-radius: 9999px;
  background: #fbf7ff;
  border: 1px solid #eadcfc;
  color: #6b21a8;
}

.ecom-card-action {
  margin-top: 1.25rem;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0.75rem 1.15rem;
  border-radius: 0.75rem;
  background: #1e1b4b;
  color: #ffffff;
  font-size: 0.88rem;
  font-weight: 800;
  transition: all 0.25s ease;
  text-decoration: none;
}

.ecom-card:hover .ecom-card-action {
  background: #7c3aed;
  box-shadow: 0 8px 20px -4px rgba(124, 58, 237, 0.4);
}

.ecom-card-action-icon {
  transition: transform 0.25s ease;
}

.ecom-card:hover .ecom-card-action-icon {
  transform: translateX(4px);
}

/* ==========================================================================
   CONVERSION PRINCIPLES / UX PILLARS SECTION
   ========================================================================== */
.ecom-pillars-sec {
  background: #ffffff;
  border-top: 1px solid #eadcff;
  border-bottom: 1px solid #eadcff;
  padding: 5.5rem 0;
  margin-top: 5rem;
}

.ecom-pillars-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-top: 3rem;
}

@media (min-width: 768px) {
  .ecom-pillars-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1080px) {
  .ecom-pillars-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.ecom-pillar-card {
  padding: 2rem;
  border-radius: 1.25rem;
  background: #faf8fd;
  border: 1px solid #ede4fa;
  transition: all 0.25s ease;
}

.ecom-pillar-card:hover {
  transform: translateY(-4px);
  background: #ffffff;
  border-color: #d8b4fe;
  box-shadow: 0 14px 30px -8px rgba(147, 51, 234, 0.12);
}

.ecom-pillar-icon-box {
  width: 48px;
  height: 48px;
  border-radius: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #7c3aed, #a855f7);
  color: #ffffff;
  margin-bottom: 1.25rem;
  box-shadow: 0 6px 16px rgba(124, 58, 237, 0.25);
}

.ecom-pillar-num {
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #9333ea;
}

.ecom-pillar-title {
  font-size: 1.25rem;
  font-weight: 800;
  color: #0f172a;
  margin-top: 0.35rem;
}

.ecom-pillar-text {
  font-size: 0.92rem;
  line-height: 1.65;
  color: #475569;
  margin-top: 0.75rem;
}

/* ==========================================================================
   FEATURE COMPARISON MATRIX
   ========================================================================== */
.ecom-matrix-sec {
  padding: 5.5rem 0;
  background: #fbf9fe;
}

.ecom-matrix-table-wrap {
  margin-top: 2.5rem;
  overflow-x: auto;
  border-radius: 1.25rem;
  background: #ffffff;
  border: 1px solid #eadcff;
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.05);
}

.ecom-matrix-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  min-width: 720px;
}

.ecom-matrix-table th {
  padding: 1.15rem 1.25rem;
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  background: #2e1065;
  color: #ffffff;
  border-bottom: 2px solid #581c87;
}

.ecom-matrix-table td {
  padding: 1rem 1.25rem;
  font-size: 0.88rem;
  border-bottom: 1px solid #f1e9fb;
  color: #334155;
}

.ecom-matrix-table tr:hover td {
  background-color: #faf5ff;
}

.ecom-matrix-check {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #dcfce7;
  color: #15803d;
}

/* ==========================================================================
   CALL TO ACTION FOOTER BANNER
   ========================================================================== */
.ecom-cta-banner {
  position: relative;
  border-radius: 2rem;
  background: linear-gradient(135deg, #170d2c 0%, #3b0764 50%, #1e1035 100%);
  color: #ffffff;
  padding: 4.5rem 2rem;
  text-align: center;
  overflow: hidden;
  box-shadow: 0 25px 60px -15px rgba(23, 13, 44, 0.5);
  border: 1px solid rgba(168, 85, 247, 0.28);
  margin-top: 4rem;
  margin-bottom: 6rem;
}

.ecom-cta-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 600px;
  height: 300px;
  background: radial-gradient(ellipse, rgba(236, 72, 153, 0.22) 0%, transparent 70%);
  filter: blur(50px);
  pointer-events: none;
}
`;
