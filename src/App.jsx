import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { slides } from './slidesData';
import './index.css';

/* ───────── Animation Variants ───────── */
const slideVariants = {
  enter: (dir) => ({
    x: dir > 0 ? 600 : -600,
    opacity: 0,
    scale: 0.95,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (dir) => ({
    x: dir > 0 ? -600 : 600,
    opacity: 0,
    scale: 0.95,
  }),
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
};

/* ───────── Slide Components ───────── */

function TitleSlide() {
  return (
    <div className="title-slide">
      <motion.div className="title-badge" variants={fadeUp} initial="hidden" animate="visible" custom={0}>
        <span className="dot" /> Amber KPI Framework
      </motion.div>
      <motion.h1 className="title-main" variants={fadeUp} initial="hidden" animate="visible" custom={1}>
        KPIs & Metrics<br />That Drive Growth
      </motion.h1>
      <motion.p className="title-sub" variants={fadeUp} initial="hidden" animate="visible" custom={2}>
        A comprehensive metrics framework for the world's leading student accommodation marketplace — from North Star to AI-specific KPIs.
      </motion.p>
      <motion.div className="title-stats" variants={staggerContainer} initial="hidden" animate="visible">
        {[
          { value: '$1.2B+', label: 'Annual GBV' },
          { value: '1.5M+', label: 'Beds Listed' },
          { value: '250+', label: 'Cities' },
          { value: '1,000+', label: 'Team Size' },
        ].map((s, i) => (
          <motion.div className="title-stat" key={i} variants={fadeUp} custom={i}>
            <div className="title-stat-value">{s.value}</div>
            <div className="title-stat-label">{s.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

function NorthStarSlide({ data }) {
  return (
    <div className="slide-inner">
      <motion.div className="section-tag" variants={fadeUp} initial="hidden" animate="visible" custom={0}>{data.tag}</motion.div>
      <motion.h2 className="section-title" variants={fadeUp} initial="hidden" animate="visible" custom={1}>{data.title}</motion.h2>
      <motion.p className="section-subtitle" variants={fadeUp} initial="hidden" animate="visible" custom={2}>{data.subtitle}</motion.p>
      
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ marginBottom: 32 }}>
        {data.metrics.map((m, i) => (
          <motion.div className="metric-card" key={i} variants={fadeUp} custom={i} style={{ maxWidth: 600 }}>
            <div className="metric-header">
              <span className="metric-name">{m.name}</span>
              <span className="metric-target">{m.target}</span>
            </div>
            <div className="metric-formula">{m.formula}</div>
            <p className="metric-desc">{m.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div className="title-stats" variants={staggerContainer} initial="hidden" animate="visible" style={{ justifyContent: 'flex-start', gap: 40 }}>
        {data.stats.map((s, i) => (
          <motion.div className="title-stat" key={i} variants={fadeUp} custom={i}>
            <div className="title-stat-value">{s.value}</div>
            <div className="title-stat-label">{s.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

function MetricsTreeSlide({ data }) {
  const branches = [
    { title: '📈 More Bookings', desc: 'Volume', children: ['Traffic & Leads', 'Funnel Conversion %', 'Lead Response Time'] },
    { title: '💰 Higher Value', desc: 'Per Booking', children: ['Avg Booking Value', 'Amber+ Attach Rate', 'Take Rate'] },
    { title: '🔒 Lower Churn', desc: 'Retention', children: ['Cancellation Rate', 'NPS / CSAT', 'Repeat Booking Rate'] },
  ];

  return (
    <div className="slide-inner">
      <motion.div className="section-tag" variants={fadeUp} initial="hidden" animate="visible" custom={0}>{data.tag}</motion.div>
      <motion.h2 className="section-title" variants={fadeUp} initial="hidden" animate="visible" custom={1}>{data.title}</motion.h2>
      <motion.p className="section-subtitle" variants={fadeUp} initial="hidden" animate="visible" custom={2}>{data.subtitle}</motion.p>

      <motion.div className="tree-container" variants={staggerContainer} initial="hidden" animate="visible">
        <motion.div className="tree-node north-star" variants={fadeUp} custom={0}>
          <div className="tree-node-title">🎯 Gross Booking Value (GBV)</div>
          <div className="tree-node-desc">North Star — $1.2B+ annual</div>
        </motion.div>
        <div className="tree-connector" />
        <div className="tree-children">
          {branches.map((b, i) => (
            <motion.div key={i} variants={fadeUp} custom={i + 1} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
              <div className="tree-node">
                <div className="tree-node-title" style={{ fontSize: 15 }}>{b.title}</div>
                <div className="tree-node-desc">{b.desc}</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {b.children.map((c, j) => (
                  <motion.div
                    key={j}
                    variants={fadeUp}
                    custom={i + j + 2}
                    style={{
                      padding: '8px 16px',
                      borderRadius: 8,
                      border: '1px solid var(--border-subtle)',
                      background: 'var(--bg-card)',
                      fontSize: 12,
                      color: 'var(--text-secondary)',
                      textAlign: 'center',
                    }}
                  >
                    {c}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function FunnelSlide({ data }) {
  return (
    <div className="slide-inner">
      <motion.div className="section-tag" variants={fadeUp} initial="hidden" animate="visible" custom={0}>{data.tag}</motion.div>
      <motion.h2 className="section-title" variants={fadeUp} initial="hidden" animate="visible" custom={1}>{data.title}</motion.h2>
      <motion.p className="section-subtitle" variants={fadeUp} initial="hidden" animate="visible" custom={2}>{data.subtitle}</motion.p>

      <motion.div className="funnel-container" variants={staggerContainer} initial="hidden" animate="visible">
        {data.steps.map((step, i) => (
          <motion.div className="funnel-step" key={i} variants={fadeUp} custom={i}>
            <div className="funnel-bar-wrapper">
              <div className="funnel-bar">
                <div className="funnel-bar-bg" style={{ background: 'var(--gradient-amber)' }} />
                <motion.div
                  className="funnel-bar-fill"
                  style={{ background: 'var(--gradient-amber)' }}
                  initial={{ width: 0 }}
                  animate={{ width: `${step.percent}%` }}
                  transition={{ duration: 0.8, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
                />
                <span className="funnel-label">{step.label}</span>
              </div>
            </div>
            <div className="funnel-percent">{step.percent}%</div>
            <div className="funnel-drop">{step.drop || ''}</div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

function MetricsSlide({ data }) {
  return (
    <div className="slide-inner">
      <motion.div className="section-tag" variants={fadeUp} initial="hidden" animate="visible" custom={0}>{data.tag}</motion.div>
      <motion.h2 className="section-title" variants={fadeUp} initial="hidden" animate="visible" custom={1}>{data.title}</motion.h2>
      <motion.p className="section-subtitle" variants={fadeUp} initial="hidden" animate="visible" custom={2}>{data.subtitle}</motion.p>

      <motion.div className="metrics-grid" variants={staggerContainer} initial="hidden" animate="visible">
        {data.metrics.map((m, i) => (
          <motion.div className="metric-card" key={i} variants={fadeUp} custom={i}>
            <div className="metric-header">
              <span className="metric-name">{m.name}</span>
              <span className="metric-target">{m.target}</span>
            </div>
            <div className="metric-formula">{m.formula}</div>
            <p className="metric-desc">{m.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

function SeasonalitySlide({ data }) {
  return (
    <div className="slide-inner">
      <motion.div className="section-tag" variants={fadeUp} initial="hidden" animate="visible" custom={0}>{data.tag}</motion.div>
      <motion.h2 className="section-title" variants={fadeUp} initial="hidden" animate="visible" custom={1}>{data.title}</motion.h2>
      <motion.p className="section-subtitle" variants={fadeUp} initial="hidden" animate="visible" custom={2}>{data.subtitle}</motion.p>

      <motion.div className="season-chart" variants={staggerContainer} initial="hidden" animate="visible">
        {data.months.map((m, i) => (
          <motion.div className="season-bar-group" key={i} variants={fadeUp} custom={i}>
            <motion.div
              className={`season-bar ${m.type}`}
              initial={{ height: 0 }}
              animate={{ height: `${m.height}%` }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.25, 0.46, 0.45, 0.94] }}
            />
            <span className="season-month">{m.name}</span>
          </motion.div>
        ))}
      </motion.div>

      <motion.div className="season-legend" variants={fadeUp} initial="hidden" animate="visible" custom={3}>
        <span className="season-legend-item"><span className="season-legend-dot" style={{ background: 'var(--amber-700)' }} /> Peak</span>
        <span className="season-legend-item"><span className="season-legend-dot" style={{ background: 'var(--amber-400)' }} /> Mid</span>
        <span className="season-legend-item"><span className="season-legend-dot" style={{ background: 'var(--amber-200)', opacity: 0.5 }} /> Low</span>
      </motion.div>

      <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 28 }}>
        {data.insights.map((ins, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            custom={i + 4}
            style={{
              padding: 16,
              borderRadius: 12,
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-card)',
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--amber-400)', marginBottom: 6 }}>{ins.period}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{ins.detail}</div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

function Top10Slide({ data }) {
  return (
    <div className="slide-inner">
      <motion.div className="section-tag" variants={fadeUp} initial="hidden" animate="visible" custom={0}>{data.tag}</motion.div>
      <motion.h2 className="section-title" variants={fadeUp} initial="hidden" animate="visible" custom={1}>{data.title}</motion.h2>
      <motion.p className="section-subtitle" variants={fadeUp} initial="hidden" animate="visible" custom={2}>{data.subtitle}</motion.p>

      <motion.div className="top10-grid" variants={staggerContainer} initial="hidden" animate="visible">
        {data.items.map((item, i) => (
          <motion.div className="top10-item" key={i} variants={fadeUp} custom={i}>
            <div className="top10-rank">{item.rank}</div>
            <div className="top10-content">
              <div className="top10-name">{item.name}</div>
              <div className="top10-reason">{item.reason}</div>
            </div>
            <div className="top10-category">{item.category}</div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

/* ───────── Slide Router ───────── */
function SlideContent({ slide }) {
  switch (slide.type) {
    case 'title':
      return <TitleSlide />;
    case 'north-star':
      return <NorthStarSlide data={slide} />;
    case 'metrics-tree':
      return <MetricsTreeSlide data={slide} />;
    case 'funnel':
      return <FunnelSlide data={slide} />;
    case 'metrics':
      return <MetricsSlide data={slide} />;
    case 'seasonality':
      return <SeasonalitySlide data={slide} />;
    case 'top10':
      return <Top10Slide data={slide} />;
    default:
      return <MetricsSlide data={slide} />;
  }
}

/* ───────── Main App ───────── */
export default function App() {
  const [[page, direction], setPage] = useState([0, 0]);

  const paginate = useCallback(
    (dir) => {
      setPage(([prev]) => {
        const next = prev + dir;
        if (next < 0 || next >= slides.length) return [prev, 0];
        return [next, dir];
      });
    },
    []
  );

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        paginate(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        paginate(-1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [paginate]);

  const progress = ((page + 1) / slides.length) * 100;

  return (
    <div className="app">
      {/* Slides */}
      <div className="slide-container">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={page}
            className="slide"
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <SlideContent slide={slides[page]} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Bar */}
      <nav className="nav-bar">
        <div className="nav-controls">
          <button className="nav-btn" onClick={() => paginate(-1)} disabled={page === 0}>
            ←
          </button>
          <div className="slide-counter">
            <span>{page + 1}</span> / {slides.length}
          </div>
          <button className="nav-btn" onClick={() => paginate(1)} disabled={page === slides.length - 1}>
            →
          </button>
        </div>

        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="slide-label">{slides[page].label}</div>

        <div className="key-hint">
          <kbd>←</kbd> <kbd>→</kbd> or <kbd>Space</kbd>
        </div>
      </nav>
    </div>
  );
}
