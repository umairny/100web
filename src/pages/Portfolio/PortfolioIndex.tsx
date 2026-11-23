import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { portfolioWebsites, WebsiteDesign } from '../../data/websites';
import { useFavorites } from '../../utils/favorites';
import { prefetchRoute } from '../../utils/routePrefetch';

const SPECIALTIES = [
  'All',
  'Shortlisted',
  'Design & Brand',
  'Software & Systems',
  'Architecture & Interiors',
  'Editorial & Craft',
  'Motion & 3D',
];

const UX_BLUEPRINTS = [
  {
    num: '01',
    title: 'Lead with Proof Over Narrative',
    text: 'Modern clients skip long bios. They evaluate recent high-impact work, production caliber, and client tier in the first 7 seconds.',
  },
  {
    num: '02',
    title: 'Restraint as Quality Signal',
    text: 'Showing 3–6 masterfully documented projects communicates greater authority and higher fees than an exhaustive catalog of 30 items.',
  },
  {
    num: '03',
    title: 'Confident, Frictionless Inquiries',
    text: 'Every portfolio features an immediate bespoke commission path, consultation booking, or clear timeline expectations without dead ends.',
  },
];

const ROADMAP_CONCEPTS = [
  {
    title: 'Loom & Weft',
    subtitle: 'Textile & Interior Design Archive',
    desc: 'Heirloom loom weaving, organic drapery textures, and architectural residential commissions.',
  },
  {
    title: 'Script & Stone',
    subtitle: 'Calligraphy & Bespoke Brand Identity',
    desc: 'Fine-art typography, stone-engraved seals, and ultra-high net worth identity packages.',
  },
  {
    title: 'North Wind Brand Studio',
    subtitle: 'Nordic Positioning & Strategy',
    desc: 'Strategic brand identity, brand manifestos, and corporate positioning systems.',
  },
  {
    title: 'Komorebi Light Studio',
    subtitle: 'Architectural Lighting & Luminaires',
    desc: 'Bespoke chandeliers, diffused ambient light design, and bespoke museum installations.',
  },
];

function PortfolioCard({ website }: { website: WebsiteDesign }) {
  const { isFavorited, toggle } = useFavorites(website.id);
  const routePath = `/portfolio/${website.slug}`;

  return (
    <div className="portfolio-website-card relative flex flex-col justify-between">
      <div className="portfolio-card-media relative">
        {website.image ? (
          <img
            src={website.image}
            alt={website.title}
            className="portfolio-card-img"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              background: `linear-gradient(135deg, ${website.colors.primary}, ${website.colors.secondary})`,
            }}
          />
        )}
        <div className="portfolio-card-media-overlay" />
        <div className="portfolio-card-status">
          <span
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: '#38bdf8',
            }}
          />
          Live Concept
        </div>

        {/* Shortlist Heart Button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggle();
          }}
          title={isFavorited ? 'Remove from shortlist' : 'Save to shortlist'}
          className={`absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md shadow-md transition hover:scale-110 active:scale-95 ${
            isFavorited
              ? 'bg-rose-500 text-white shadow-rose-500/30'
              : 'bg-black/40 text-white/80 hover:bg-black/60 hover:text-rose-400 border border-white/20'
          }`}
        >
          <Heart size={14} className={isFavorited ? 'fill-white' : ''} />
        </button>

        <div className="portfolio-card-colors">
          {Object.values(website.colors).map((color, idx) => (
            <span
              key={idx}
              className="portfolio-color-chip"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      <div className="portfolio-card-body">
        <h4 className="portfolio-card-title">{website.title}</h4>
        <div className="portfolio-card-style">{website.style}</div>
        <p className="portfolio-card-desc">{website.shortDescription}</p>

        <div className="portfolio-card-footer">
          <Link
            to={routePath}
            onMouseEnter={() => prefetchRoute(routePath)}
            onTouchStart={() => prefetchRoute(routePath)}
            className="portfolio-view-link"
          >
            View Live Site →
          </Link>
          <span className="portfolio-slug-tag">/{website.slug}</span>
        </div>
      </div>
    </div>
  );
}

export const PortfolioIndex: React.FC = () => {
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { favoriteIds } = useFavorites();

  // Live completed websites
  const liveWebsites = useMemo(() => {
    return portfolioWebsites.filter(
      (website) => website.status === 'completed' || website.status === 'live'
    );
  }, []);

  const shortlistedCount = liveWebsites.filter((w) => favoriteIds.includes(w.id)).length;

  // Spotlight website: Artisan Objects or the latest featured
  const spotlight = useMemo(() => {
    return (
      portfolioWebsites.find((w) => w.slug === 'artisan-objects') ||
      liveWebsites[0]
    );
  }, [liveWebsites]);

  // Filtered websites based on category pills and search
  const filteredWebsites = useMemo(() => {
    return liveWebsites.filter((website) => {
      const matchesSearch =
        website.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        website.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        website.style.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;
      if (selectedSpecialty === 'All') return true;

      if (selectedSpecialty === 'Shortlisted') {
        return favoriteIds.includes(website.id);
      }
      if (selectedSpecialty === 'Design & Brand') {
        return (
          website.slug.includes('brand') ||
          website.slug.includes('creative') ||
          website.slug.includes('vale')
        );
      }
      if (selectedSpecialty === 'Software & Systems') {
        return (
          website.slug.includes('axiom') ||
          website.slug.includes('developer') ||
          website.slug.includes('ux')
        );
      }
      if (selectedSpecialty === 'Architecture & Interiors') {
        return (
          website.slug.includes('interior') ||
          website.slug.includes('architecture') ||
          website.slug.includes('atelier')
        );
      }
      if (selectedSpecialty === 'Editorial & Craft') {
        return (
          website.slug.includes('artisan') ||
          website.slug.includes('copy') ||
          website.slug.includes('photo')
        );
      }
      if (selectedSpecialty === 'Motion & 3D') {
        return website.slug.includes('motion');
      }

      return true;
    });
  }, [liveWebsites, selectedSpecialty, searchQuery, favoriteIds]);

  return (
    <main className="portfolio-hub">
      <style>{pageStyles}</style>
      {/* ================= HERO HEADER ================= */}
      <section className="portfolio-hub-hero">
        <div className="portfolio-hub-container">
          <div className="portfolio-hub-badge-row">
            <Link to="/" className="portfolio-hub-crumb">
              ← Main Index
            </Link>
            <div className="portfolio-hub-counter">
              <span className="pulse-dot" />
              <span>{liveWebsites.length} Active Portfolio Concepts</span>
            </div>
          </div>

          <div className="portfolio-hub-title-grid">
            <div>
              <h1 className="portfolio-hub-h1">
                Portfolio Systems Built for Authority &amp; Conversion.
              </h1>
            </div>
            <div>
              <p className="portfolio-hub-desc">
                Curated portfolio architectures for creative directors, studios, architects, craftspeople, and software engineers. Designed to command trust and drive high-value inquiries.
              </p>
              <div className="portfolio-hub-metrics">
                <div>
                  <div className="portfolio-metric-num">{liveWebsites.length}</div>
                  <div className="portfolio-metric-label">Live Systems</div>
                </div>
                <div>
                  <div className="portfolio-metric-num">100%</div>
                  <div className="portfolio-metric-label">Responsive</div>
                </div>
                <div>
                  <div className="portfolio-metric-num">0.0s</div>
                  <div className="portfolio-metric-label">Client Friction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTROLS & SEARCH BAR ================= */}
      <div className="portfolio-controls-bar">
        <div className="portfolio-controls-inner">
          <div className="portfolio-filter-pills">
            {SPECIALTIES.map((specialty) => {
              const isShortlist = specialty === 'Shortlisted';
              const label = isShortlist ? `Shortlisted (${shortlistedCount})` : specialty;
              return (
                <button
                  key={specialty}
                  className={`portfolio-filter-btn flex items-center gap-1.5 ${
                    selectedSpecialty === specialty ? 'active' : ''
                  }`}
                  onClick={() => setSelectedSpecialty(specialty)}
                >
                  {isShortlist && (
                    <Heart
                      size={13}
                      className={selectedSpecialty === 'Shortlisted' ? 'fill-white text-white' : 'text-rose-400'}
                    />
                  )}
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <div className="portfolio-search-box">
            <svg
              className="portfolio-search-icon"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search portfolios, aesthetics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="portfolio-search-input"
            />
          </div>
        </div>
      </div>

      {/* ================= SPOTLIGHT FEATURED ================= */}
      {spotlight && selectedSpecialty === 'All' && !searchQuery && (
        <section className="portfolio-spotlight-section">
          <Link
            to={`/portfolio/${spotlight.slug}`}
            onMouseEnter={() => prefetchRoute(`/portfolio/${spotlight.slug}`)}
            onTouchStart={() => prefetchRoute(`/portfolio/${spotlight.slug}`)}
            className="portfolio-spotlight-card"
          >
            <div className="portfolio-spotlight-preview">
              <img
                src={spotlight.image}
                alt={spotlight.title}
                className="portfolio-spotlight-img"
              />
              <div className="portfolio-spotlight-badge">
                ★ Latest Release: Spotlight
              </div>
              <div className="portfolio-spotlight-palette">
                {Object.values(spotlight.colors).map((color, i) => (
                  <span
                    key={i}
                    className="portfolio-color-chip"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            <div className="portfolio-spotlight-content">
              <div className="portfolio-spotlight-meta">Featured Portfolio Design</div>
              <h2 className="portfolio-spotlight-title">{spotlight.title}</h2>
              <div className="portfolio-spotlight-style">{spotlight.style}</div>
              <p className="portfolio-spotlight-desc">
                {spotlight.shortDescription}
              </p>
              <span className="portfolio-btn-primary">
                Explore Full Experience →
              </span>
            </div>
          </Link>
        </section>
      )}

      {/* ================= PORTFOLIO CARDS GRID ================= */}
      <section className="portfolio-grid-section">
        <div className="portfolio-grid-header">
          <h3 className="portfolio-grid-title">All Portfolio Architectures</h3>
          <span className="portfolio-results-count">
            Showing {filteredWebsites.length} of {liveWebsites.length}
          </span>
        </div>

        {filteredWebsites.length === 0 ? (
          <div className="py-16 text-center text-slate-400">
            <Heart size={36} className="mx-auto mb-3 text-rose-400/60" />
            <h3 className="text-xl font-bold text-white mb-2">No portfolios found</h3>
            <p className="text-sm text-slate-400 mb-6">
              {selectedSpecialty === 'Shortlisted'
                ? 'Click the heart button on any portfolio card to save it to your shortlist.'
                : 'Try searching for different keywords or clear filters.'}
            </p>
            <button
              onClick={() => { setSelectedSpecialty('All'); setSearchQuery(''); }}
              className="rounded-full bg-white px-5 py-2.5 text-xs font-bold text-black hover:bg-slate-200"
            >
              View All Portfolios
            </button>
          </div>
        ) : (
          <div className="portfolio-cards-grid">
            {filteredWebsites.map((website) => (
              <PortfolioCard key={website.id} website={website} />
            ))}
          </div>
        )}
      </section>

      {/* ================= UX BLUEPRINT SECTION ================= */}
      <section className="portfolio-blueprint-section">
        <div className="portfolio-blueprint-header">
          <div className="portfolio-blueprint-tag">Design Principles</div>
          <h3 className="portfolio-blueprint-title">The Portfolio UX Blueprint</h3>
          <p style={{ color: 'var(--hub-text-muted)', fontSize: '0.95rem', margin: 0 }}>
            Every concept in this directory implements core psychological conversion mechanics designed for discerning clients.
          </p>
        </div>

        <div className="portfolio-blueprint-grid">
          {UX_BLUEPRINTS.map((item) => (
            <div key={item.num} className="portfolio-blueprint-card">
              <div className="portfolio-blueprint-card-num">{item.num}</div>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= ROADMAP & COMING SOON ================= */}
      <section className="portfolio-roadmap-section">
        <div className="portfolio-grid-header">
          <div>
            <div className="portfolio-blueprint-tag">Upcoming Additions</div>
            <h3 className="portfolio-grid-title" style={{ fontSize: '1.8rem' }}>
              Specialist Concepts in Development
            </h3>
          </div>
        </div>

        <div className="portfolio-roadmap-grid">
          {ROADMAP_CONCEPTS.map((concept) => (
            <div key={concept.title} className="portfolio-roadmap-card">
              <div className="portfolio-roadmap-tag">In Pipeline</div>
              <h4>{concept.title}</h4>
              <div
                style={{
                  fontSize: '0.76rem',
                  color: 'var(--hub-accent-cyan)',
                  marginBottom: '8px',
                  fontWeight: 600,
                }}
              >
                {concept.subtitle}
              </div>
              <p>{concept.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default PortfolioIndex;

const pageStyles = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400;1,600&family=Cinzel:wght@600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');

/* ==========================================================================
   PORTFOLIO CATEGORY HUB - LUXURY EDITORIAL SYSTEM
   ========================================================================== */
.portfolio-hub {
  --hub-bg: #090b0e;
  --hub-card-bg: #12151b;
  --hub-card-hover: #181d26;
  --hub-border: rgba(255, 255, 255, 0.08);
  --hub-border-hover: rgba(255, 255, 255, 0.2);
  --hub-text-main: #f8fafc;
  --hub-text-muted: #94a3b8;
  --hub-text-dim: #64748b;
  --hub-accent-blue: #38bdf8;
  --hub-accent-cyan: #22d3ee;
  --hub-accent-gold: #eab308;
  --hub-accent-terracotta: #a8522d;

  background-color: var(--hub-bg);
  color: var(--hub-text-main);
  min-height: 100vh;
  font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
  overflow-x: hidden;
  position: relative;
}

/* Ambient noise and glow effects */
.portfolio-hub::before {
  content: '';
  position: fixed;
  inset: 0;
  background: 
    radial-gradient(circle at 15% 15%, rgba(56, 189, 248, 0.07) 0%, transparent 45%),
    radial-gradient(circle at 85% 25%, rgba(168, 82, 45, 0.06) 0%, transparent 45%),
    radial-gradient(circle at 50% 85%, rgba(34, 211, 238, 0.05) 0%, transparent 50%);
  pointer-events: none;
  z-index: 0;
}

/* ==========================================================================
   HERO BANNER
   ========================================================================== */
.portfolio-hub-hero {
  position: relative;
  z-index: 1;
  padding: 100px 24px 60px;
  border-bottom: 1px solid var(--hub-border);
}

.portfolio-hub-container {
  max-width: 1400px;
  margin: 0 auto;
}

.portfolio-hub-badge-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 16px;
}

.portfolio-hub-crumb {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--hub-accent-blue);
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  text-decoration: none;
  transition: all 0.2s ease;
}

.portfolio-hub-crumb:hover {
  color: #ffffff;
  transform: translateX(-3px);
}

.portfolio-hub-counter {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--hub-border);
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #38bdf8;
}

.portfolio-hub-counter .pulse-dot {
  width: 8px;
  height: 8px;
  background: #10b981;
  border-radius: 50%;
  box-shadow: 0 0 10px #10b981;
  animation: hubPulse 2s infinite;
}

@keyframes hubPulse {
  0% { transform: scale(0.95); opacity: 0.8; }
  50% { transform: scale(1.3); opacity: 1; box-shadow: 0 0 16px #10b981; }
  100% { transform: scale(0.95); opacity: 0.8; }
}

.portfolio-hub-title-grid {
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 48px;
  align-items: flex-end;
  margin-bottom: 40px;
}

.portfolio-hub-h1 {
  font-size: clamp(2.5rem, 5.5vw, 4.5rem);
  font-weight: 900;
  line-height: 1.02;
  letter-spacing: -0.03em;
  margin: 0;
  background: linear-gradient(135deg, #ffffff 40%, #94a3b8 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.portfolio-hub-desc {
  font-size: 1.1rem;
  line-height: 1.6;
  color: var(--hub-text-muted);
  margin: 0 0 24px;
}

.portfolio-hub-metrics {
  display: flex;
  gap: 32px;
  border-top: 1px solid var(--hub-border);
  padding-top: 20px;
}

.portfolio-metric-num {
  font-size: 1.6rem;
  font-weight: 900;
  color: #ffffff;
  font-family: 'JetBrains Mono', monospace;
  line-height: 1;
}

.portfolio-metric-label {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--hub-text-dim);
  margin-top: 4px;
}

/* ==========================================================================
   FILTER & SEARCH CONTROLS
   ========================================================================== */
.portfolio-controls-bar {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(9, 11, 14, 0.88);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--hub-border);
  padding: 18px 24px;
}

.portfolio-controls-inner {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.portfolio-filter-pills {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.portfolio-filter-btn {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--hub-border);
  color: var(--hub-text-muted);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  padding: 8px 16px;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.25s ease;
  white-space: nowrap;
}

.portfolio-filter-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.2);
}

.portfolio-filter-btn.active {
  background: #ffffff;
  color: #090b0e;
  border-color: #ffffff;
  font-weight: 800;
  box-shadow: 0 0 16px rgba(255, 255, 255, 0.2);
}

.portfolio-search-box {
  position: relative;
  min-width: 260px;
}

.portfolio-search-input {
  width: 100%;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--hub-border);
  border-radius: 999px;
  padding: 8px 16px 8px 36px;
  color: #ffffff;
  font-size: 0.82rem;
  font-family: inherit;
  outline: none;
  transition: all 0.25s ease;
  box-sizing: border-box;
}

.portfolio-search-input:focus {
  border-color: var(--hub-accent-blue);
  background: rgba(255, 255, 255, 0.08);
  box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.15);
}

.portfolio-search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--hub-text-dim);
  pointer-events: none;
}

/* ==========================================================================
   FEATURED HERO HIGHLIGHT
   ========================================================================== */
.portfolio-spotlight-section {
  padding: 48px 24px 24px;
  max-width: 1400px;
  margin: 0 auto;
}

.portfolio-spotlight-card {
  background: linear-gradient(135deg, rgba(24, 29, 38, 0.8) 0%, rgba(18, 21, 27, 0.95) 100%);
  border: 1px solid var(--hub-border);
  border-radius: 12px;
  overflow: hidden;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
  text-decoration: none;
  color: inherit;
}

.portfolio-spotlight-card:hover {
  border-color: rgba(255, 255, 255, 0.25);
  transform: translateY(-4px);
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.7);
}

.portfolio-spotlight-preview {
  position: relative;
  min-height: 420px;
  overflow: hidden;
  background: #000;
}

.portfolio-spotlight-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

.portfolio-spotlight-card:hover .portfolio-spotlight-img {
  transform: scale(1.04);
}

.portfolio-spotlight-badge {
  position: absolute;
  top: 20px;
  left: 20px;
  background: rgba(9, 11, 14, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(8px);
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #facc15;
  display: flex;
  align-items: center;
  gap: 6px;
}

.portfolio-spotlight-palette {
  position: absolute;
  bottom: 20px;
  left: 20px;
  display: flex;
  gap: 8px;
  background: rgba(9, 11, 14, 0.7);
  backdrop-filter: blur(8px);
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.portfolio-color-chip {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.portfolio-spotlight-content {
  padding: 48px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.portfolio-spotlight-meta {
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--hub-accent-blue);
  margin-bottom: 12px;
}

.portfolio-spotlight-title {
  font-size: clamp(2rem, 3.5vw, 3rem);
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: -0.02em;
  margin: 0 0 16px;
  color: #ffffff;
}

.portfolio-spotlight-style {
  font-size: 0.85rem;
  color: #e2e8f0;
  font-style: italic;
  margin-bottom: 20px;
  line-height: 1.5;
}

.portfolio-spotlight-desc {
  font-size: 0.96rem;
  line-height: 1.65;
  color: var(--hub-text-muted);
  margin: 0 0 32px;
}

.portfolio-btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: #ffffff;
  color: #090b0e;
  font-size: 0.84rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 14px 28px;
  border-radius: 6px;
  text-decoration: none;
  transition: all 0.25s ease;
  width: fit-content;
}

.portfolio-spotlight-card:hover .portfolio-btn-primary {
  background: var(--hub-accent-blue);
  color: #090b0e;
  box-shadow: 0 0 20px rgba(56, 189, 248, 0.4);
}

/* ==========================================================================
   GRID OF WEBSITES
   ========================================================================== */
.portfolio-grid-section {
  padding: 36px 24px 80px;
  max-width: 1400px;
  margin: 0 auto;
}

.portfolio-grid-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 32px;
}

.portfolio-grid-title {
  font-size: 1.4rem;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: -0.01em;
  margin: 0;
}

.portfolio-results-count {
  font-size: 0.8rem;
  color: var(--hub-text-dim);
  font-family: 'JetBrains Mono', monospace;
}

.portfolio-cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
  gap: 28px;
}

.portfolio-website-card {
  background: var(--hub-card-bg);
  border: 1px solid var(--hub-border);
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
  position: relative;
}

.portfolio-website-card:hover {
  transform: translateY(-6px);
  border-color: var(--hub-border-hover);
  background: var(--hub-card-hover);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.45);
}

.portfolio-card-media {
  position: relative;
  height: 240px;
  overflow: hidden;
  background: #0e1116;
}

.portfolio-card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
}

.portfolio-website-card:hover .portfolio-card-img {
  transform: scale(1.06);
}

.portfolio-card-media-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(18, 21, 27, 0.95) 0%, rgba(18, 21, 27, 0.2) 60%, transparent 100%);
  pointer-events: none;
}

.portfolio-card-status {
  position: absolute;
  top: 14px;
  left: 14px;
  background: rgba(9, 11, 14, 0.8);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #38bdf8;
  display: flex;
  align-items: center;
  gap: 5px;
}

.portfolio-card-colors {
  position: absolute;
  bottom: 14px;
  left: 14px;
  display: flex;
  gap: 6px;
  background: rgba(9, 11, 14, 0.65);
  backdrop-filter: blur(8px);
  padding: 4px 8px;
  border-radius: 999px;
}

.portfolio-card-body {
  padding: 24px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.portfolio-card-title {
  font-size: 1.4rem;
  font-weight: 800;
  letter-spacing: -0.01em;
  color: #ffffff;
  margin: 0 0 6px;
  transition: color 0.2s ease;
}

.portfolio-website-card:hover .portfolio-card-title {
  color: var(--hub-accent-blue);
}

.portfolio-card-style {
  font-size: 0.78rem;
  color: var(--hub-accent-cyan);
  margin-bottom: 12px;
  font-weight: 600;
  line-height: 1.4;
}

.portfolio-card-desc {
  font-size: 0.88rem;
  color: var(--hub-text-muted);
  line-height: 1.6;
  margin: 0 0 20px;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.portfolio-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid var(--hub-border);
  padding-top: 16px;
  margin-top: auto;
}

.portfolio-view-link {
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #ffffff;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: color 0.2s ease;
}

.portfolio-website-card:hover .portfolio-view-link {
  color: var(--hub-accent-blue);
}

.portfolio-slug-tag {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  color: var(--hub-text-dim);
}

/* ==========================================================================
   UX BLUEPRINT SECTION
   ========================================================================== */
.portfolio-blueprint-section {
  background: rgba(18, 21, 27, 0.5);
  border-top: 1px solid var(--hub-border);
  border-bottom: 1px solid var(--hub-border);
  padding: 80px 24px;
}

.portfolio-blueprint-header {
  text-align: center;
  max-width: 700px;
  margin: 0 auto 50px;
}

.portfolio-blueprint-tag {
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--hub-accent-blue);
  margin-bottom: 8px;
}

.portfolio-blueprint-title {
  font-size: clamp(2rem, 3.5vw, 2.8rem);
  font-weight: 900;
  letter-spacing: -0.02em;
  margin: 0 0 16px;
  color: #ffffff;
}

.portfolio-blueprint-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 28px;
  max-width: 1400px;
  margin: 0 auto;
}

.portfolio-blueprint-card {
  background: var(--hub-card-bg);
  border: 1px solid var(--hub-border);
  border-radius: 8px;
  padding: 32px;
  position: relative;
  transition: all 0.3s ease;
}

.portfolio-blueprint-card:hover {
  border-color: rgba(255, 255, 255, 0.2);
  transform: translateY(-4px);
}

.portfolio-blueprint-card-num {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85rem;
  font-weight: 800;
  color: var(--hub-accent-blue);
  margin-bottom: 16px;
}

.portfolio-blueprint-card h4 {
  font-size: 1.25rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 10px;
}

.portfolio-blueprint-card p {
  font-size: 0.9rem;
  color: var(--hub-text-muted);
  line-height: 1.6;
  margin: 0;
}

/* ==========================================================================
   ROADMAP SECTION
   ========================================================================== */
.portfolio-roadmap-section {
  padding: 80px 24px;
  max-width: 1400px;
  margin: 0 auto;
}

.portfolio-roadmap-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-top: 36px;
}

.portfolio-roadmap-card {
  background: rgba(255, 255, 255, 0.02);
  border: 1px dashed rgba(255, 255, 255, 0.12);
  border-radius: 8px;
  padding: 24px;
  transition: all 0.25s ease;
}

.portfolio-roadmap-card:hover {
  border-color: rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.04);
}

.portfolio-roadmap-tag {
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #eab308;
  margin-bottom: 8px;
}

.portfolio-roadmap-card h4 {
  font-size: 1.15rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 6px;
}

.portfolio-roadmap-card p {
  font-size: 0.84rem;
  color: var(--hub-text-muted);
  line-height: 1.5;
  margin: 0;
}

/* ==========================================================================
   RESPONSIVE QUERIES
   ========================================================================== */
@media (max-width: 1024px) {
  .portfolio-hub-title-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  .portfolio-spotlight-card {
    grid-template-columns: 1fr;
  }
  .portfolio-spotlight-preview {
    min-height: 320px;
  }
  .portfolio-spotlight-content {
    padding: 32px;
  }
}

@media (max-width: 640px) {
  .portfolio-cards-grid {
    grid-template-columns: 1fr;
  }
  .portfolio-controls-inner {
    flex-direction: column;
    align-items: stretch;
  }
  .portfolio-search-box {
    width: 100%;
  }
  .portfolio-spotlight-title {
    font-size: 1.8rem;
  }
}
`;
