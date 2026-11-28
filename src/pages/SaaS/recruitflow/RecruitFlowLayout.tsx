import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { RecruitFlowLogo } from "./RecruitFlowIcons";

interface RecruitFlowLayoutProps {
  children: React.ReactNode;
}

export function RecruitFlowLayout({ children }: RecruitFlowLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productMenuOpen, setProductMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    setProductMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  const isCurrent = (path: string) => {
    return (
      location.pathname === path ||
      location.pathname === `/saas/recruitflow${path}` ||
      (path === "" && (location.pathname === "/saas/recruitflow" || location.pathname === "/recruitflow"))
    );
  };

  return (
    <div className="recruitflow-theme min-h-screen font-sans antialiased flex flex-col">
      <style>{`
        /* ===================================================================== */
        /* RECRUITFLOW THEME ENGINE — LIGHT, DARK & THEME SELECTOR SUPPORT       */
        /* ===================================================================== */
        .recruitflow-theme {
          --rf-bg: #ffffff;
          --rf-surface: #ffffff;
          --rf-surface-alt: #f5f8fc;
          --rf-card: #ffffff;
          --rf-border: rgba(15, 23, 42, 0.1);

          --rf-text: #0f172a;
          --rf-text-secondary: #334155;
          --rf-text-muted: #64748b;

          --rf-accent: #2563eb;
          --rf-accent-hover: #1d4ed8;
          --rf-accent-secondary: #4f46e5;
          --rf-accent-fg: #ffffff;
          --rf-accent-soft: color-mix(in srgb, var(--rf-accent) 10%, transparent);
          --rf-accent-border: color-mix(in srgb, var(--rf-accent) 28%, transparent);

          color-scheme: light;
          background-color: var(--rf-bg);
          color: var(--rf-text);
          transition: background-color 0.25s ease, color 0.25s ease;
        }

        /* ThemeSelector Non-Original Accent Presets */
        :root[data-theme-preset]:not([data-theme-preset="original"]) .recruitflow-theme {
          --rf-accent: var(--theme-accent-primary, #2563eb);
          --rf-accent-hover: var(--theme-accent-primary-hover, #1d4ed8);
          --rf-accent-secondary: var(--theme-accent-secondary, #4f46e5);
        }

        /* ThemeSelector Custom / Immersive Background Modes (Light) */
        :root[data-theme-bg-mode="custom"] .recruitflow-theme,
        :root[data-theme-bg-immersive="true"] .recruitflow-theme {
          --rf-bg: var(--theme-bg-base, #ffffff);
          --rf-surface: var(--theme-bg-surface, #ffffff);
          --rf-surface-alt: var(--theme-bg-card, #f5f8fc);
          --rf-card: var(--theme-bg-surface, #ffffff);
          --rf-border: var(--theme-border, rgba(15, 23, 42, 0.1));
          --rf-text: var(--theme-text-primary, #0f172a);
          --rf-text-secondary: var(--theme-text-primary, #334155);
          --rf-text-muted: var(--theme-text-muted, #64748b);
        }

        /* DARK MODE */
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme {
          --rf-bg: #070b14;
          --rf-surface: #0d1424;
          --rf-surface-alt: #111b30;
          --rf-card: #121c31;
          --rf-border: rgba(148, 163, 184, 0.16);

          --rf-text: #f1f5f9;
          --rf-text-secondary: #cbd5e1;
          --rf-text-muted: #94a3b8;

          --rf-accent: #3b82f6;
          --rf-accent-hover: #60a5fa;
          --rf-accent-secondary: #818cf8;
          --rf-accent-fg: #ffffff;
          --rf-accent-soft: color-mix(in srgb, var(--rf-accent) 16%, transparent);
          --rf-accent-border: color-mix(in srgb, var(--rf-accent) 36%, transparent);

          color-scheme: dark;
        }

        :root[data-theme-mood="dark"][data-theme-preset]:not([data-theme-preset="original"]) .recruitflow-theme {
          --rf-accent: var(--theme-accent-primary, #3b82f6);
          --rf-accent-hover: var(--theme-accent-primary-hover, #60a5fa);
          --rf-accent-secondary: var(--theme-accent-secondary, #818cf8);
        }

        :root[data-theme-mood="dark"][data-theme-bg-mode="custom"] .recruitflow-theme,
        :root[data-theme-mood="dark"][data-theme-bg-immersive="true"] .recruitflow-theme {
          --rf-bg: var(--theme-bg-base, #070b14);
          --rf-surface: var(--theme-bg-surface, #0d1424);
          --rf-surface-alt: var(--theme-bg-card, #111b30);
          --rf-card: var(--theme-bg-card, #121c31);
          --rf-border: var(--theme-border, rgba(148, 163, 184, 0.16));
        }

        /* Clean SVG Illustration Frame in Dark Mode */
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .rf-illustration-frame {
          background-color: rgba(255, 255, 255, 0.94);
          border-radius: 1rem;
          padding: 0.5rem;
          border: 1px solid var(--rf-border);
        }

        /* ThemeSelector-Aware Primary Accent Overrides across all RecruitFlow pages */
        .recruitflow-theme .bg-\\[\\#2563EB\\],
        .recruitflow-theme .bg-blue-600 {
          background-color: var(--rf-accent) !important;
          color: var(--rf-accent-fg) !important;
        }
        .recruitflow-theme .hover\\:bg-\\[\\#1D4ED8\\]:hover,
        .recruitflow-theme .hover\\:bg-blue-700:hover {
          background-color: var(--rf-accent-hover) !important;
        }
        .recruitflow-theme .text-blue-600,
        .recruitflow-theme .text-blue-700 {
          color: var(--rf-accent) !important;
        }
        .recruitflow-theme .hover\\:text-blue-600:hover {
          color: var(--rf-accent-hover) !important;
        }
        .recruitflow-theme .bg-blue-50,
        .recruitflow-theme .bg-blue-50\\/50,
        .recruitflow-theme .bg-blue-100 {
          background-color: var(--rf-accent-soft) !important;
        }
        .recruitflow-theme .border-blue-100,
        .recruitflow-theme .border-blue-200,
        .recruitflow-theme .border-blue-300,
        .recruitflow-theme .border-blue-600,
        .recruitflow-theme .hover\\:border-blue-300:hover,
        .recruitflow-theme .hover\\:border-blue-500:hover,
        .recruitflow-theme .focus\\:border-blue-600:focus {
          border-color: var(--rf-accent-border) !important;
        }
        .recruitflow-theme .accent-blue-600 {
          accent-color: var(--rf-accent) !important;
        }

        /* Adaptive Hero & Subpage Header Gradients */
        .recruitflow-theme .bg-gradient-to-b.from-\\[\\#F0F7FF\\] {
          background: linear-gradient(
            180deg,
            color-mix(in srgb, var(--rf-accent) 10%, var(--rf-bg)) 0%,
            var(--rf-surface) 100%
          ) !important;
        }

        /* Custom Background Surface Overrides (Light) */
        :root[data-theme-bg-mode="custom"] .recruitflow-theme .bg-white,
        :root[data-theme-bg-immersive="true"] .recruitflow-theme .bg-white {
          background-color: var(--rf-surface) !important;
        }
        :root[data-theme-bg-mode="custom"] .recruitflow-theme .bg-\\[\\#F9FBFE\\],
        :root[data-theme-bg-immersive="true"] .recruitflow-theme .bg-\\[\\#F9FBFE\\],
        :root[data-theme-bg-mode="custom"] .recruitflow-theme .bg-\\[\\#F8FAFC\\],
        :root[data-theme-bg-immersive="true"] .recruitflow-theme .bg-\\[\\#F8FAFC\\] {
          background-color: var(--rf-surface-alt) !important;
        }

        /* Dark Mode Surface, Card, Text & Border Cascade */
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .bg-white {
          background-color: var(--rf-surface) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .bg-\\[\\#F9FBFE\\],
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .bg-\\[\\#F8FAFC\\],
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .bg-slate-50,
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .bg-slate-50\\/70 {
          background-color: var(--rf-surface-alt) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .bg-slate-100,
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .bg-slate-200 {
          background-color: rgba(255, 255, 255, 0.08) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .hover\\:bg-slate-50:hover,
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .hover\\:bg-slate-100:hover,
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .hover\\:bg-slate-200:hover {
          background-color: rgba(255, 255, 255, 0.09) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .text-slate-900,
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .text-slate-800,
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .text-emerald-900,
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .text-emerald-800 {
          color: var(--rf-text) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .text-slate-700,
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .text-slate-600 {
          color: var(--rf-text-secondary) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .text-slate-500,
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .text-slate-400 {
          color: var(--rf-text-muted) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .border-slate-100,
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .border-slate-200,
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .border-slate-200\\/90,
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .border-slate-200\\/80,
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .border-slate-300 {
          border-color: var(--rf-border) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .bg-emerald-50,
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .bg-emerald-100 {
          background-color: rgba(16, 185, 129, 0.16) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .text-emerald-700,
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .text-emerald-600 {
          color: #6ee7b7 !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .bg-amber-50,
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .bg-amber-100 {
          background-color: rgba(245, 158, 11, 0.16) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .text-amber-800,
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .text-amber-600 {
          color: #fcd34d !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .border-amber-200 {
          border-color: rgba(245, 158, 11, 0.32) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .bg-purple-100 {
          background-color: rgba(168, 85, 247, 0.18) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .text-purple-800 {
          color: #d8b4fe !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .bg-rose-100 {
          background-color: rgba(244, 63, 94, 0.18) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .text-rose-800 {
          color: #fda4af !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme .text-blue-800 {
          color: #93c5fd !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme input,
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme select,
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme textarea {
          background-color: var(--rf-bg) !important;
          color: var(--rf-text) !important;
          border-color: var(--rf-border) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .recruitflow-theme select option {
          background-color: #0d1424;
          color: #f1f5f9;
        }
      `}</style>

      {/* Top Navigation (z-40 clears ShowcaseToolbar) */}
      <header
        className="sticky top-0 z-40 backdrop-blur-md border-b"
        style={{
          backgroundColor: "color-mix(in srgb, var(--rf-surface) 92%, transparent)",
          borderColor: "var(--rf-border)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          {/* Logo */}
          <Link to="/saas/recruitflow" className="flex items-center gap-2.5 group">
            <RecruitFlowLogo className="w-8 h-8 transition-transform group-hover:scale-105" />
            <span className="font-extrabold text-xl tracking-tight text-[var(--rf-text)]">
              Recruit<span className="text-[var(--rf-accent)]">Flow</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="RecruitFlow Navigation" className="hidden md:flex items-center gap-8 text-sm font-semibold text-[var(--rf-text-secondary)]">
            <Link
              to="/saas/recruitflow"
              className={`hover:text-[var(--rf-accent)] transition-colors ${
                isCurrent("") ? "text-[var(--rf-accent)] font-bold" : ""
              }`}
            >
              Overview
            </Link>

            {/* Product Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setProductMenuOpen(!productMenuOpen)}
                onMouseEnter={() => setProductMenuOpen(true)}
                className="flex items-center gap-1 hover:text-[var(--rf-accent)] transition-colors py-2 focus:outline-none cursor-pointer"
              >
                <span>Product</span>
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    productMenuOpen ? "rotate-180" : ""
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

              {productMenuOpen && (
                <div
                  onMouseLeave={() => setProductMenuOpen(false)}
                  className="absolute left-0 top-full mt-1 w-60 rounded-xl border shadow-xl py-2 z-50"
                  style={{
                    backgroundColor: "var(--rf-surface)",
                    borderColor: "var(--rf-border)",
                  }}
                >
                  <Link
                    to="/saas/recruitflow/features"
                    className="block px-4 py-2.5 hover:bg-[var(--rf-accent-soft)] text-xs font-semibold text-[var(--rf-text)] transition-colors"
                  >
                    Candidate Pipeline Simulator
                  </Link>
                  <Link
                    to="/saas/recruitflow/integrations"
                    className="block px-4 py-2.5 hover:bg-[var(--rf-accent-soft)] text-xs font-semibold text-[var(--rf-text)] transition-colors"
                  >
                    Job Boards &amp; Integrations
                  </Link>
                  <Link
                    to="/saas/recruitflow/pricing"
                    className="block px-4 py-2.5 hover:bg-[var(--rf-accent-soft)] text-xs font-semibold text-[var(--rf-text)] transition-colors"
                  >
                    Plans &amp; Pricing
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/saas/recruitflow/pricing"
              className={`hover:text-[var(--rf-accent)] transition-colors ${
                isCurrent("/pricing") ? "text-[var(--rf-accent)] font-bold" : ""
              }`}
            >
              Pricing
            </Link>

            <Link
              to="/saas/recruitflow/careers"
              className={`hover:text-[var(--rf-accent)] transition-colors ${
                isCurrent("/careers") ? "text-[var(--rf-accent)] font-bold" : ""
              }`}
            >
              Careers
            </Link>
          </nav>

          {/* Right Action */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/saas/recruitflow/trial"
              className="text-sm font-semibold text-[var(--rf-text-secondary)] hover:text-[var(--rf-accent)] transition-colors"
            >
              Log in
            </Link>
            <Link
              to="/saas/recruitflow/features"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[var(--rf-accent)] hover:bg-[var(--rf-accent-hover)] text-[var(--rf-accent-fg)] text-xs font-black uppercase tracking-wider shadow-sm transition-all hover:shadow-md active:scale-[0.98]"
            >
              REQUEST A DEMO
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[var(--rf-text)] hover:text-[var(--rf-accent)] focus:outline-none cursor-pointer"
            aria-label="Toggle navigation"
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

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div
            className="md:hidden border-b px-4 py-5 space-y-3"
            style={{ backgroundColor: "var(--rf-surface)", borderColor: "var(--rf-border)" }}
          >
            <Link
              to="/saas/recruitflow"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-semibold text-[var(--rf-text)] text-sm py-1"
            >
              Overview
            </Link>
            <Link
              to="/saas/recruitflow/features"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-semibold text-[var(--rf-text)] text-sm py-1"
            >
              Pipeline Simulator
            </Link>
            <Link
              to="/saas/recruitflow/integrations"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-semibold text-[var(--rf-text)] text-sm py-1"
            >
              Integrations (25+)
            </Link>
            <Link
              to="/saas/recruitflow/pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-semibold text-[var(--rf-text)] text-sm py-1"
            >
              Pricing
            </Link>
            <Link
              to="/saas/recruitflow/careers"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-semibold text-[var(--rf-text)] text-sm py-1"
            >
              Careers Portal
            </Link>
            <div className="pt-2">
              <Link
                to="/saas/recruitflow/features"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[var(--rf-accent)] hover:bg-[var(--rf-accent-hover)] text-[var(--rf-accent-fg)] text-xs font-black uppercase tracking-wider shadow-sm"
              >
                REQUEST A DEMO
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer (with bottom clearance for floating 100Web hub button) */}
      <footer
        className="border-t pt-10 pb-24 mt-20"
        style={{ backgroundColor: "var(--rf-surface-alt)", borderColor: "var(--rf-border)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            {/* Left Brand */}
            <div className="flex items-center gap-3">
              <RecruitFlowLogo className="w-6 h-6" />
              <div>
                <span className="font-extrabold text-[var(--rf-text)] text-sm tracking-tight">RecruitFlow</span>
                <p className="text-[11px] text-[var(--rf-text-muted)]">&copy; {new Date().getFullYear()} RecruitFlow ATS. All rights reserved.</p>
              </div>
            </div>

            {/* Middle Links */}
            <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-[var(--rf-text-muted)] font-semibold">
              <Link to="/saas/recruitflow" className="hover:text-[var(--rf-accent)] transition-colors">Overview</Link>
              <Link to="/saas/recruitflow/features" className="hover:text-[var(--rf-accent)] transition-colors">Pipeline</Link>
              <Link to="/saas/recruitflow/integrations" className="hover:text-[var(--rf-accent)] transition-colors">Integrations</Link>
              <Link to="/saas/recruitflow/pricing" className="hover:text-[var(--rf-accent)] transition-colors">Pricing</Link>
              <Link to="/saas/recruitflow/careers" className="hover:text-[var(--rf-accent)] transition-colors">Careers</Link>
            </div>

            {/* Right Socials & Top */}
            <div className="flex items-center gap-3 text-[var(--rf-text-muted)]">
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter" className="hover:text-[var(--rf-accent)] transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="px-2.5 py-1 rounded-full border border-[var(--rf-border)] hover:border-[var(--rf-accent)] hover:text-[var(--rf-text)] text-[11px] font-semibold transition-colors cursor-pointer"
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
