import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { LaunchGridLogo } from "./LaunchGridIcons";

interface LaunchGridLayoutProps {
  children: React.ReactNode;
}

export function LaunchGridLayout({ children }: LaunchGridLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productDropdownOpen, setProductDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    setProductDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  const isCurrent = (path: string) => {
    return (
      location.pathname === path ||
      location.pathname === `/saas/launchgrid-pm${path}` ||
      (path === "" && (location.pathname === "/saas/launchgrid-pm" || location.pathname === "/launchgrid"))
    );
  };

  return (
    <div className="launchgrid-theme min-h-screen font-sans antialiased flex flex-col">
      <style>{`
        /* ===================================================================== */
        /* LAUNCHGRID PM THEME ENGINE — LIGHT, DARK & THEME SELECTOR SUPPORT     */
        /* ===================================================================== */
        .launchgrid-theme {
          --lg-bg: #fafcff;
          --lg-surface: #ffffff;
          --lg-surface-alt: #f4f7fc;
          --lg-card: #ffffff;
          --lg-border: rgba(15, 23, 42, 0.1);

          --lg-text: #0f172a;
          --lg-text-secondary: #334155;
          --lg-text-muted: #64748b;

          --lg-accent: #2563eb;
          --lg-accent-hover: #1d4ed8;
          --lg-accent-secondary: #4f46e5;
          --lg-accent-fg: #ffffff;
          --lg-accent-soft: color-mix(in srgb, var(--lg-accent) 10%, transparent);
          --lg-accent-border: color-mix(in srgb, var(--lg-accent) 28%, transparent);
          --lg-accent-glow: color-mix(in srgb, var(--lg-accent) 24%, transparent);

          color-scheme: light;
          background-color: var(--lg-bg);
          color: var(--lg-text);
          transition: background-color 0.25s ease, color 0.25s ease;
        }

        /* ThemeSelector Non-Original Accent Presets */
        :root[data-theme-preset]:not([data-theme-preset="original"]) .launchgrid-theme {
          --lg-accent: var(--theme-accent-primary, #2563eb);
          --lg-accent-hover: var(--theme-accent-primary-hover, #1d4ed8);
          --lg-accent-secondary: var(--theme-accent-secondary, #4f46e5);
          --lg-accent-glow: var(--theme-accent-glow, rgba(37, 99, 235, 0.25));
        }

        /* ThemeSelector Custom / Immersive Background Modes (Light) */
        :root[data-theme-bg-mode="custom"] .launchgrid-theme,
        :root[data-theme-bg-immersive="true"] .launchgrid-theme {
          --lg-bg: var(--theme-bg-base, #fafcff);
          --lg-surface: var(--theme-bg-surface, #ffffff);
          --lg-surface-alt: var(--theme-bg-card, #f4f7fc);
          --lg-card: var(--theme-bg-surface, #ffffff);
          --lg-border: var(--theme-border, rgba(15, 23, 42, 0.1));
          --lg-text: var(--theme-text-primary, #0f172a);
          --lg-text-secondary: var(--theme-text-primary, #334155);
          --lg-text-muted: var(--theme-text-muted, #64748b);
        }

        /* DARK MODE */
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme {
          --lg-bg: #070b14;
          --lg-surface: #0d1424;
          --lg-surface-alt: #111b30;
          --lg-card: #121c31;
          --lg-border: rgba(148, 163, 184, 0.16);

          --lg-text: #f1f5f9;
          --lg-text-secondary: #cbd5e1;
          --lg-text-muted: #94a3b8;

          --lg-accent: #3b82f6;
          --lg-accent-hover: #60a5fa;
          --lg-accent-secondary: #818cf8;
          --lg-accent-fg: #ffffff;
          --lg-accent-soft: color-mix(in srgb, var(--lg-accent) 16%, transparent);
          --lg-accent-border: color-mix(in srgb, var(--lg-accent) 36%, transparent);
          --lg-accent-glow: color-mix(in srgb, var(--lg-accent) 30%, transparent);

          color-scheme: dark;
        }

        :root[data-theme-mood="dark"][data-theme-preset]:not([data-theme-preset="original"]) .launchgrid-theme {
          --lg-accent: var(--theme-accent-primary, #3b82f6);
          --lg-accent-hover: var(--theme-accent-primary-hover, #60a5fa);
          --lg-accent-secondary: var(--theme-accent-secondary, #818cf8);
        }

        :root[data-theme-mood="dark"][data-theme-bg-mode="custom"] .launchgrid-theme,
        :root[data-theme-mood="dark"][data-theme-bg-immersive="true"] .launchgrid-theme {
          --lg-bg: var(--theme-bg-base, #070b14);
          --lg-surface: var(--theme-bg-surface, #0d1424);
          --lg-surface-alt: var(--theme-bg-card, #111b30);
          --lg-card: var(--theme-bg-card, #121c31);
          --lg-border: var(--theme-border, rgba(148, 163, 184, 0.16));
        }

        /* ThemeSelector-Aware Primary Accent Overrides across all LaunchGrid pages */
        .launchgrid-theme .bg-blue-600 {
          background-color: var(--lg-accent) !important;
          color: var(--lg-accent-fg) !important;
        }
        .launchgrid-theme .hover\\:bg-blue-700:hover {
          background-color: var(--lg-accent-hover) !important;
        }
        .launchgrid-theme .text-blue-600,
        .launchgrid-theme .text-blue-700,
        .launchgrid-theme .text-blue-500 {
          color: var(--lg-accent) !important;
        }
        .launchgrid-theme .hover\\:text-blue-600:hover,
        .launchgrid-theme .hover\\:text-blue-700:hover {
          color: var(--lg-accent-hover) !important;
        }
        .launchgrid-theme .bg-blue-50,
        .launchgrid-theme .bg-blue-50\\/70,
        .launchgrid-theme .bg-blue-50\\/80,
        .launchgrid-theme .bg-blue-100,
        .launchgrid-theme .bg-blue-100\\/70 {
          background-color: var(--lg-accent-soft) !important;
        }
        .launchgrid-theme .hover\\:bg-blue-100\\/70:hover {
          background-color: color-mix(in srgb, var(--lg-accent) 20%, transparent) !important;
        }
        .launchgrid-theme .border-blue-100,
        .launchgrid-theme .border-blue-200,
        .launchgrid-theme .border-blue-200\\/60,
        .launchgrid-theme .border-blue-200\\/80,
        .launchgrid-theme .border-blue-300,
        .launchgrid-theme .border-blue-400,
        .launchgrid-theme .border-blue-500,
        .launchgrid-theme .hover\\:border-blue-300:hover,
        .launchgrid-theme .focus\\:border-blue-500:focus {
          border-color: var(--lg-accent-border) !important;
        }
        .launchgrid-theme .accent-blue-600 {
          accent-color: var(--lg-accent) !important;
        }
        .launchgrid-theme .bg-clip-text.bg-gradient-to-r.from-blue-600 {
          background-image: linear-gradient(90deg, var(--lg-accent) 0%, var(--lg-accent-secondary) 100%) !important;
        }

        /* Adaptive Header / Banner Gradients (Light, Dark & Custom BG) */
        .launchgrid-theme .bg-gradient-to-b.from-blue-50\\/70,
        .launchgrid-theme .bg-gradient-to-b.from-blue-50\\/60 {
          background: linear-gradient(
            180deg,
            color-mix(in srgb, var(--lg-accent) 10%, var(--lg-bg)) 0%,
            var(--lg-surface) 100%
          ) !important;
        }
        .launchgrid-theme .bg-gradient-to-r.from-blue-100 {
          background: linear-gradient(
            90deg,
            color-mix(in srgb, var(--lg-accent) 16%, var(--lg-surface)) 0%,
            color-mix(in srgb, var(--lg-accent-secondary) 16%, var(--lg-surface)) 50%,
            color-mix(in srgb, var(--lg-accent) 16%, var(--lg-surface)) 100%
          ) !important;
        }

        /* Custom Background Surface Overrides (Light) */
        :root[data-theme-bg-mode="custom"] .launchgrid-theme .bg-white,
        :root[data-theme-bg-immersive="true"] .launchgrid-theme .bg-white {
          background-color: var(--lg-surface) !important;
        }
        :root[data-theme-bg-mode="custom"] .launchgrid-theme .bg-\\[\\#F9FBFE\\],
        :root[data-theme-bg-immersive="true"] .launchgrid-theme .bg-\\[\\#F9FBFE\\],
        :root[data-theme-bg-mode="custom"] .launchgrid-theme .bg-\\[\\#F8FAFC\\],
        :root[data-theme-bg-immersive="true"] .launchgrid-theme .bg-\\[\\#F8FAFC\\] {
          background-color: var(--lg-surface-alt) !important;
        }

        /* Dark Mode Surface, Card, Text & Border Cascade */
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .bg-white,
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .bg-white\\/90 {
          background-color: var(--lg-surface) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .bg-\\[\\#FAFCFF\\],
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .bg-\\[\\#F9FBFE\\],
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .bg-\\[\\#F8FAFC\\],
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .bg-slate-50 {
          background-color: var(--lg-surface-alt) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .bg-slate-100,
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .bg-slate-200 {
          background-color: rgba(255, 255, 255, 0.08) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .hover\\:bg-slate-50:hover,
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .hover\\:bg-slate-100:hover {
          background-color: rgba(255, 255, 255, 0.07) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .text-slate-900,
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .text-slate-800 {
          color: var(--lg-text) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .text-slate-700,
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .text-slate-600 {
          color: var(--lg-text-secondary) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .text-slate-500,
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .text-slate-400 {
          color: var(--lg-text-muted) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .border-slate-100,
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .border-slate-200,
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .border-slate-200\\/80,
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .border-slate-200\\/70,
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .border-slate-300 {
          border-color: var(--lg-border) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .bg-emerald-50,
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .bg-emerald-100 {
          background-color: rgba(16, 185, 129, 0.16) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .text-emerald-700,
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .text-emerald-600 {
          color: #6ee7b7 !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .bg-amber-50 {
          background-color: rgba(245, 158, 11, 0.16) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .text-amber-700 {
          color: #fcd34d !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .bg-indigo-50,
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .bg-purple-50 {
          background-color: rgba(129, 140, 248, 0.16) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .text-indigo-600,
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .text-indigo-700,
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .text-purple-600,
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .text-purple-700 {
          color: #a5b4fc !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .bg-rose-50 {
          background-color: rgba(244, 63, 94, 0.16) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme .text-rose-700 {
          color: #fda4af !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme input,
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme select,
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme textarea {
          background-color: var(--lg-bg) !important;
          color: var(--lg-text) !important;
          border-color: var(--lg-border) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .launchgrid-theme select option {
          background-color: #0d1424;
          color: #f1f5f9;
        }
      `}</style>

      {/* Top Navigation (z-40 clears ShowcaseToolbar) */}
      <header
        className="sticky top-0 z-40 backdrop-blur-md border-b"
        style={{
          backgroundColor: "color-mix(in srgb, var(--lg-surface) 90%, transparent)",
          borderColor: "var(--lg-border)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/saas/launchgrid-pm"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <LaunchGridLogo className="w-8 h-8 transition-transform group-hover:scale-105" />
            <span className="font-extrabold text-xl tracking-tight text-[var(--lg-text)]">
              LaunchGrid{" "}
              <span className="text-[var(--lg-accent)] font-bold text-sm bg-[var(--lg-accent-soft)] px-1.5 py-0.5 rounded border border-[var(--lg-accent-border)]">
                PM
              </span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[var(--lg-text-secondary)]">
            {/* Product Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setProductDropdownOpen(!productDropdownOpen)}
                onMouseEnter={() => setProductDropdownOpen(true)}
                className="flex items-center gap-1 hover:text-[var(--lg-accent)] transition-colors py-2 focus:outline-none cursor-pointer"
              >
                <span>Product</span>
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    productDropdownOpen ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>

              {productDropdownOpen && (
                <div
                  onMouseLeave={() => setProductDropdownOpen(false)}
                  className="absolute left-0 top-full mt-1 w-64 rounded-xl border shadow-xl py-2 z-50"
                  style={{
                    backgroundColor: "var(--lg-surface)",
                    borderColor: "var(--lg-border)",
                  }}
                >
                  <Link
                    to="/saas/launchgrid-pm/features"
                    className="block px-4 py-2.5 hover:bg-[var(--lg-accent-soft)] transition-colors"
                  >
                    <div className="font-semibold text-[var(--lg-text)] text-sm">Sprint &amp; Kanban Boards</div>
                    <div className="text-xs text-[var(--lg-text-muted)]">Visualize workflows &amp; backlogs</div>
                  </Link>
                  <Link
                    to="/saas/launchgrid-pm/demo"
                    className="block px-4 py-2.5 hover:bg-[var(--lg-accent-soft)] transition-colors"
                  >
                    <div className="font-semibold text-[var(--lg-text)] text-sm">Interactive Product Tour</div>
                    <div className="text-xs text-[var(--lg-text-muted)]">Watch full platform walkthrough</div>
                  </Link>
                  <Link
                    to="/saas/launchgrid-pm/trial"
                    className="block px-4 py-2.5 hover:bg-[var(--lg-accent-soft)] transition-colors"
                  >
                    <div className="font-semibold text-[var(--lg-text)] text-sm">14-Day Free Sandbox</div>
                    <div className="text-xs text-[var(--lg-text-muted)]">Instant test workspace, no card</div>
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/saas/launchgrid-pm/features"
              className={`hover:text-[var(--lg-accent)] transition-colors ${
                isCurrent("/features") ? "text-[var(--lg-accent)] font-semibold" : ""
              }`}
            >
              Features
            </Link>
            <Link
              to="/saas/launchgrid-pm/integrations"
              className={`hover:text-[var(--lg-accent)] transition-colors ${
                isCurrent("/integrations") ? "text-[var(--lg-accent)] font-semibold" : ""
              }`}
            >
              Integrations
            </Link>
            <Link
              to="/saas/launchgrid-pm/pricing"
              className={`hover:text-[var(--lg-accent)] transition-colors ${
                isCurrent("/pricing") ? "text-[var(--lg-accent)] font-semibold" : ""
              }`}
            >
              Pricing
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/saas/launchgrid-pm/demo"
              className="text-sm font-semibold text-[var(--lg-text-secondary)] hover:text-[var(--lg-accent)] transition-colors"
            >
              Watch Demo
            </Link>
            <Link
              to="/saas/launchgrid-pm/trial"
              className="inline-flex items-center justify-center px-4.5 py-2.5 rounded-lg bg-[var(--lg-accent)] hover:bg-[var(--lg-accent-hover)] text-[var(--lg-accent-fg)] text-sm font-semibold shadow-sm transition-all hover:shadow-md active:scale-[0.98]"
            >
              Get Started Free
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[var(--lg-text)] hover:text-[var(--lg-accent)] focus:outline-none cursor-pointer"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div
            className="md:hidden border-b px-4 py-5 space-y-3"
            style={{ backgroundColor: "var(--lg-surface)", borderColor: "var(--lg-border)" }}
          >
            <Link
              to="/saas/launchgrid-pm"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-semibold text-[var(--lg-text)] text-sm py-1.5"
            >
              Home
            </Link>
            <Link
              to="/saas/launchgrid-pm/features"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-semibold text-[var(--lg-text)] text-sm py-1.5"
            >
              Features &amp; Simulator
            </Link>
            <Link
              to="/saas/launchgrid-pm/integrations"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-semibold text-[var(--lg-text)] text-sm py-1.5"
            >
              Integrations (50+)
            </Link>
            <Link
              to="/saas/launchgrid-pm/pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-semibold text-[var(--lg-text)] text-sm py-1.5"
            >
              Pricing
            </Link>
            <Link
              to="/saas/launchgrid-pm/demo"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-semibold text-[var(--lg-text)] text-sm py-1.5"
            >
              Watch Demo
            </Link>
            <div className="pt-2">
              <Link
                to="/saas/launchgrid-pm/trial"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[var(--lg-accent)] hover:bg-[var(--lg-accent-hover)] text-[var(--lg-accent-fg)] text-sm font-semibold shadow-sm"
              >
                Get Started Free
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Page Content */}
      <main className="flex-1">{children}</main>

      {/* Footer (with bottom clearance for floating 100Web hub button) */}
      <footer
        className="border-t pt-10 pb-24 mt-20"
        style={{ backgroundColor: "var(--lg-surface)", borderColor: "var(--lg-border)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            {/* Left: Brand & Links */}
            <div className="flex flex-wrap items-center gap-6">
              <Link to="/saas/launchgrid-pm" className="flex items-center gap-2">
                <LaunchGridLogo className="w-6 h-6" />
                <span className="font-extrabold text-[var(--lg-text)] tracking-tight text-sm">
                  LaunchGrid PM
                </span>
              </Link>

              <div className="flex items-center gap-5 text-sm text-[var(--lg-text-muted)] font-medium">
                <Link to="/saas/launchgrid-pm/features" className="hover:text-[var(--lg-accent)] transition-colors">
                  Features
                </Link>
                <Link to="/saas/launchgrid-pm/integrations" className="hover:text-[var(--lg-accent)] transition-colors">
                  Integrations
                </Link>
                <Link to="/saas/launchgrid-pm/pricing" className="hover:text-[var(--lg-accent)] transition-colors">
                  Pricing
                </Link>
                <Link to="/saas/launchgrid-pm/demo" className="hover:text-[var(--lg-accent)] transition-colors">
                  Product Tour
                </Link>
              </div>
            </div>

            {/* Right: Social icons, Top & copyright */}
            <div className="flex items-center gap-5 text-[var(--lg-text-muted)]">
              <span className="text-xs">
                &copy; {new Date().getFullYear()} LaunchGrid PM Inc. All rights reserved.
              </span>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="px-2.5 py-1 rounded-full border border-[var(--lg-border)] hover:border-[var(--lg-accent)] hover:text-[var(--lg-text)] text-xs font-semibold transition-colors cursor-pointer"
              >
                Top &uarr;
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
