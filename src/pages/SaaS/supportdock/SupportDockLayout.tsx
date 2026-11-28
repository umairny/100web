import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { SupportDockLogo } from './SupportDockIcons'

interface LayoutProps {
  children: React.ReactNode
}

export function SupportDockLayout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [location.pathname, location.hash])

  const basePath = location.pathname.startsWith('/supportdock') ? '/supportdock' : '/saas/supportdock-ai'

  const navLinks = [
    { label: 'Features', href: `${basePath}/features`, sectionId: 'features' },
    { label: 'Pricing', href: `${basePath}/pricing`, sectionId: null },
    { label: 'Integrations', href: `${basePath}/integrations`, sectionId: 'integrations' },
    { label: 'Blog', href: `${basePath}/blog`, sectionId: null },
  ]

  const isHome = location.pathname === basePath || location.pathname === `${basePath}/`

  const handleNavClick = (e: React.MouseEvent, sectionId: string | null) => {
    if (!isHome || !sectionId) return
    const target = document.getElementById(sectionId)
    if (target) {
      e.preventDefault()
      setMobileMenuOpen(false)
      const y = target.getBoundingClientRect().top + window.pageYOffset - 88
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  return (
    <div className="supportdock-theme min-h-screen font-sans flex flex-col">
      <style>{`
        /* ===================================================================== */
        /* SUPPORTDOCK AI DESIGN SYSTEM — LIGHT, DARK & THEME SELECTOR SUPPORT   */
        /* ===================================================================== */
        .supportdock-theme {
          --sd-bg: #ffffff;
          --sd-surface: #ffffff;
          --sd-surface-alt: #f8fafc;
          --sd-card: #ffffff;
          --sd-card-muted: #f8fafc;
          --sd-border: rgba(15, 23, 42, 0.1);

          --sd-text: #0f172a;
          --sd-text-secondary: #334155;
          --sd-text-muted: #64748b;

          --sd-accent: #10b981;
          --sd-accent-hover: #059669;
          --sd-accent-light: #34d399;
          --sd-accent-fg: #ffffff;
          --sd-accent-soft: color-mix(in srgb, var(--sd-accent) 12%, transparent);
          --sd-accent-border: color-mix(in srgb, var(--sd-accent) 32%, transparent);

          --sd-cta-dark: #061e2d;
          --sd-cta-dark-hover: #0f2942;
          --sd-cta-dark-fg: #ffffff;

          --sd-logo-tower: #0f2942;
          --sd-logo-stripe: #e2e8f0;

          color-scheme: light;
          background-color: var(--sd-bg);
          color: var(--sd-text);
          transition: background-color 0.25s ease, color 0.25s ease;
        }

        /* ThemeSelector Non-Original Accent Presets */
        :root[data-theme-preset]:not([data-theme-preset="original"]) .supportdock-theme {
          --sd-accent: var(--theme-accent-primary, #10b981);
          --sd-accent-hover: var(--theme-accent-primary-hover, #059669);
          --sd-accent-light: var(--theme-accent-secondary, #34d399);
        }

        /* ThemeSelector Custom / Immersive Background Modes (Light) */
        :root[data-theme-bg-mode="custom"] .supportdock-theme,
        :root[data-theme-bg-immersive="true"] .supportdock-theme {
          --sd-bg: var(--theme-bg-base, #ffffff);
          --sd-surface: var(--theme-bg-surface, #ffffff);
          --sd-surface-alt: var(--theme-bg-card, #f8fafc);
          --sd-card: var(--theme-bg-surface, #ffffff);
          --sd-card-muted: var(--theme-bg-card, #f8fafc);
          --sd-border: var(--theme-border, rgba(15, 23, 42, 0.1));
          --sd-text: var(--theme-text-primary, #0f172a);
          --sd-text-secondary: var(--theme-text-primary, #334155);
          --sd-text-muted: var(--theme-text-muted, #64748b);
        }

        /* DARK MODE */
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme {
          --sd-bg: #071018;
          --sd-surface: #0c1824;
          --sd-surface-alt: #102030;
          --sd-card: #112232;
          --sd-card-muted: #0e1c2a;
          --sd-border: rgba(148, 163, 184, 0.16);

          --sd-text: #f1f5f9;
          --sd-text-secondary: #cbd5e1;
          --sd-text-muted: #94a3b8;

          --sd-accent: #10b981;
          --sd-accent-hover: #34d399;
          --sd-accent-light: #6ee7b7;
          --sd-accent-fg: #04130e;
          --sd-accent-soft: color-mix(in srgb, var(--sd-accent) 16%, transparent);
          --sd-accent-border: color-mix(in srgb, var(--sd-accent) 38%, transparent);

          --sd-cta-dark: #10b981;
          --sd-cta-dark-hover: #34d399;
          --sd-cta-dark-fg: #04130e;

          --sd-logo-tower: #e2e8f0;
          --sd-logo-stripe: #0c1824;

          color-scheme: dark;
        }

        :root[data-theme-mood="dark"][data-theme-preset]:not([data-theme-preset="original"]) .supportdock-theme {
          --sd-accent: var(--theme-accent-primary, #10b981);
          --sd-accent-hover: var(--theme-accent-primary-hover, #34d399);
          --sd-accent-light: var(--theme-accent-secondary, #6ee7b7);
          --sd-accent-fg: #ffffff;
          --sd-cta-dark: var(--theme-accent-primary, #10b981);
          --sd-cta-dark-hover: var(--theme-accent-primary-hover, #34d399);
          --sd-cta-dark-fg: #ffffff;
        }

        :root[data-theme-mood="dark"][data-theme-bg-mode="custom"] .supportdock-theme,
        :root[data-theme-mood="dark"][data-theme-bg-immersive="true"] .supportdock-theme {
          --sd-bg: var(--theme-bg-base, #071018);
          --sd-surface: var(--theme-bg-surface, #0c1824);
          --sd-surface-alt: var(--theme-bg-card, #102030);
          --sd-card: var(--theme-bg-card, #112232);
          --sd-card-muted: var(--theme-bg-surface, #0e1c2a);
          --sd-border: var(--theme-border, rgba(148, 163, 184, 0.16));
        }

        /* Hero & Subpage Header Adaptive Gradients */
        .supportdock-theme .sd-hero-bg {
          background: linear-gradient(
            180deg,
            color-mix(in srgb, var(--sd-accent) 12%, var(--sd-bg)) 0%,
            color-mix(in srgb, var(--sd-accent) 5%, var(--sd-bg)) 55%,
            var(--sd-bg) 100%
          );
        }

        .supportdock-theme .sd-page-header {
          background: linear-gradient(
            180deg,
            color-mix(in srgb, var(--sd-accent) 13%, var(--sd-bg)) 0%,
            var(--sd-surface) 100%
          );
          border-bottom: 1px solid var(--sd-border);
        }

        /* Illustration Container in Dark Mode */
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .sd-illustration-frame {
          background-color: rgba(255, 255, 255, 0.94);
          border-radius: 1.25rem;
          padding: 0.75rem;
          border: 1px solid var(--sd-border);
        }

        /* ThemeSelector-Aware Accent & Dark CTA Overrides */
        .supportdock-theme .bg-\\[\\#10B981\\] {
          background-color: var(--sd-accent) !important;
          color: var(--sd-accent-fg) !important;
        }
        .supportdock-theme .hover\\:bg-\\[\\#059669\\]:hover {
          background-color: var(--sd-accent-hover) !important;
        }
        .supportdock-theme .bg-\\[\\#061E2D\\] {
          background-color: var(--sd-cta-dark) !important;
          color: var(--sd-cta-dark-fg) !important;
        }
        .supportdock-theme .hover\\:bg-\\[\\#0F2942\\]:hover {
          background-color: var(--sd-cta-dark-hover) !important;
        }
        .supportdock-theme .text-\\[\\#10B981\\],
        .supportdock-theme .text-emerald-600,
        .supportdock-theme .text-emerald-700 {
          color: var(--sd-accent) !important;
        }
        .supportdock-theme .hover\\:text-\\[\\#10B981\\]:hover {
          color: var(--sd-accent) !important;
        }
        .supportdock-theme .border-\\[\\#10B981\\],
        .supportdock-theme .focus\\:border-\\[\\#10B981\\]:focus {
          border-color: var(--sd-accent) !important;
        }
        .supportdock-theme .accent-\\[\\#10B981\\] {
          accent-color: var(--sd-accent) !important;
        }
        .supportdock-theme .bg-emerald-50,
        .supportdock-theme .bg-emerald-50\\/70,
        .supportdock-theme .bg-emerald-50\\/50,
        .supportdock-theme .bg-emerald-100 {
          background-color: var(--sd-accent-soft) !important;
        }
        .supportdock-theme .border-emerald-100,
        .supportdock-theme .border-emerald-200,
        .supportdock-theme .border-emerald-300 {
          border-color: var(--sd-accent-border) !important;
        }

        /* Dark Mode Surface, Card, Text & Border Cascade */
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .bg-white {
          background-color: var(--sd-surface) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .bg-\\[\\#F9FBFB\\],
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .bg-\\[\\#F8FAFC\\],
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .bg-\\[\\#FAFDFF\\],
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .bg-slate-50 {
          background-color: var(--sd-surface-alt) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .bg-slate-100,
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .bg-slate-200 {
          background-color: rgba(255, 255, 255, 0.08) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .hover\\:bg-slate-50:hover,
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .hover\\:bg-slate-200:hover {
          background-color: rgba(255, 255, 255, 0.09) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .text-slate-900,
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .text-slate-800,
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .text-emerald-900,
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .text-emerald-800 {
          color: var(--sd-text) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .text-slate-700,
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .text-slate-600 {
          color: var(--sd-text-secondary) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .text-slate-500,
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .text-slate-400 {
          color: var(--sd-text-muted) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .hover\\:text-slate-900:hover,
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .hover\\:text-slate-800:hover {
          color: var(--sd-text) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .border-slate-100,
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .border-slate-200,
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .border-slate-200\\/80,
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .border-slate-300 {
          border-color: var(--sd-border) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .bg-cyan-50 {
          background-color: rgba(6, 182, 212, 0.16) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme .bg-emerald-200 {
          background-color: color-mix(in srgb, var(--sd-accent) 28%, transparent) !important;
          color: var(--sd-text) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme input,
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme select,
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme textarea {
          background-color: var(--sd-bg) !important;
          color: var(--sd-text) !important;
          border-color: var(--sd-border) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .supportdock-theme select option {
          background-color: #0c1824;
          color: #f1f5f9;
        }
      `}</style>

      {/* Top Navbar (z-40 clears ShowcaseToolbar) */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          scrolled ? 'backdrop-blur-xl shadow-md' : 'backdrop-blur-sm'
        }`}
        style={{
          backgroundColor: scrolled
            ? 'color-mix(in srgb, var(--sd-surface) 92%, transparent)'
            : 'color-mix(in srgb, var(--sd-bg) 85%, transparent)',
          borderColor: 'var(--sd-border)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between">
          {/* Brand */}
          <Link to={basePath} className="flex items-center gap-2 group">
            <SupportDockLogo className="w-8 h-8 transition transform group-hover:scale-105" textClass="text-2xl" />
          </Link>

          {/* Desktop Nav Links */}
          <nav aria-label="SupportDock Navigation" className="hidden md:flex items-center space-x-8 text-sm font-semibold text-[var(--sd-text-secondary)]">
            {navLinks.map((item) => {
              const active = location.pathname === item.href
              return (
                <Link
                  key={item.label}
                  to={isHome && item.sectionId ? `#${item.sectionId}` : item.href}
                  onClick={(e) => handleNavClick(e, item.sectionId)}
                  className={`transition-colors duration-200 hover:text-[var(--sd-accent)] relative py-1 ${
                    active ? 'text-[var(--sd-accent)] font-bold' : ''
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--sd-accent)] rounded-full" />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-5">
            <Link
              to={`${basePath}/trial`}
              className="text-sm font-bold text-[var(--sd-text-secondary)] hover:text-[var(--sd-accent)] transition"
            >
              Log in
            </Link>
            <Link
              to={`${basePath}/trial`}
              id="header-start-free-trial-btn"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-wider text-[var(--sd-cta-dark-fg)] bg-[var(--sd-cta-dark)] hover:bg-[var(--sd-cta-dark-hover)] shadow-md transition transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Start Free Trial
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="p-2 rounded-lg text-[var(--sd-text)] hover:bg-[var(--sd-accent-soft)] focus:outline-none cursor-pointer"
              aria-label="Toggle Navigation Menu"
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
        </div>

        {/* Mobile Dropdown Panel */}
        {mobileMenuOpen && (
          <div
            className="md:hidden border-b shadow-xl px-4 pt-3 pb-6 space-y-2"
            style={{ backgroundColor: 'var(--sd-surface)', borderColor: 'var(--sd-border)' }}
          >
            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={isHome && item.sectionId ? `#${item.sectionId}` : item.href}
                onClick={(e) => handleNavClick(e, item.sectionId)}
                className="block px-3 py-2.5 rounded-lg text-base font-semibold text-[var(--sd-text)] hover:text-[var(--sd-accent)] hover:bg-[var(--sd-accent-soft)] transition"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-[var(--sd-border)] flex flex-col gap-2">
              <Link
                to={`${basePath}/trial`}
                className="w-full text-center py-2.5 text-sm font-bold text-[var(--sd-text)] border border-[var(--sd-border)] rounded-full hover:bg-[var(--sd-accent-soft)] transition"
              >
                Log in
              </Link>
              <Link
                to={`${basePath}/trial`}
                className="w-full text-center py-2.5 text-sm font-black uppercase tracking-wider text-[var(--sd-cta-dark-fg)] bg-[var(--sd-cta-dark)] rounded-full hover:bg-[var(--sd-cta-dark-hover)] shadow-md transition"
              >
                Start Free Trial
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer (with bottom clearance for floating 100Web hub button) */}
      <footer
        className="border-t text-sm pt-16 pb-24"
        style={{
          backgroundColor: 'var(--sd-surface)',
          borderColor: 'var(--sd-border)',
          color: 'var(--sd-text-secondary)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-[var(--sd-border)]">
            {/* Brand column */}
            <div className="col-span-2 space-y-3">
              <Link to={basePath} className="inline-block">
                <SupportDockLogo className="w-8 h-8" textClass="text-2xl" />
              </Link>
              <p className="text-[var(--sd-text-muted)] text-xs leading-relaxed max-w-sm">
                SupportDock AI solves issues faster, reduces costs, and delivers exceptional service 24/7 across all your channels.
              </p>
            </div>

            {/* Product */}
            <div>
              <h4 className="font-bold text-[var(--sd-text)] text-xs uppercase tracking-wider mb-4">Product</h4>
              <ul className="space-y-2 text-xs">
                <li><Link to={`${basePath}/features`} className="hover:text-[var(--sd-accent)] transition">AI Capabilities</Link></li>
                <li><Link to={`${basePath}/integrations`} className="hover:text-[var(--sd-accent)] transition">Integrations</Link></li>
                <li><Link to={`${basePath}/pricing`} className="hover:text-[var(--sd-accent)] transition">Pricing Plans</Link></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-bold text-[var(--sd-text)] text-xs uppercase tracking-wider mb-4">Solutions</h4>
              <ul className="space-y-2 text-xs">
                <li><Link to={`${basePath}/features`} className="hover:text-[var(--sd-accent)] transition">Ticket Triage</Link></li>
                <li><Link to={`${basePath}/trial`} className="hover:text-[var(--sd-accent)] transition">Live Sandbox</Link></li>
                <li><Link to={`${basePath}/blog`} className="hover:text-[var(--sd-accent)] transition">Benchmarks</Link></li>
              </ul>
            </div>

            {/* Resources & Follow */}
            <div>
              <h4 className="font-bold text-[var(--sd-text)] text-xs uppercase tracking-wider mb-4">Resources</h4>
              <ul className="space-y-2 text-xs">
                <li><Link to={`${basePath}/blog`} className="hover:text-[var(--sd-accent)] transition">Blog</Link></li>
                <li><Link to={`${basePath}/features`} className="hover:text-[var(--sd-accent)] transition">Workflow Simulator</Link></li>
                <li><Link to={`${basePath}/trial`} className="hover:text-[var(--sd-accent)] transition">Start Free Trial</Link></li>
              </ul>

              <div className="mt-6">
                <p className="font-bold text-[var(--sd-text)] text-xs mb-2">Follow us:</p>
                <div className="flex items-center gap-3 text-[var(--sd-text-muted)]">
                  <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="X" className="hover:text-[var(--sd-accent)] transition text-sm">𝕏</a>
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-[var(--sd-accent)] transition text-sm font-bold">in</a>
                  <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="hover:text-[var(--sd-accent)] transition text-sm">▶</a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--sd-text-muted)]">
            <p>© {new Date().getFullYear()} SupportDock AI. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link to={`${basePath}/pricing`} className="hover:text-[var(--sd-text)] transition">Security &amp; SOC-2</Link>
              <Link to={`${basePath}/trial`} className="hover:text-[var(--sd-text)] transition">Contact Support</Link>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="px-2.5 py-1 rounded-full border border-[var(--sd-border)] hover:border-[var(--sd-accent)] hover:text-[var(--sd-text)] font-semibold transition cursor-pointer"
              >
                Top ↑
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
