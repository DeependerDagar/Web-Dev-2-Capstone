import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--divider)', background: 'var(--footer-bg)' }} className="mt-24 py-14 transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div style={{ background: 'linear-gradient(135deg, #f59e0b, #8b5cf6)', boxShadow: '0 0 16px rgba(245,158,11,0.35)' }}
                className="w-8 h-8 rounded-xl flex items-center justify-center">
                <svg className="w-4 h-4" style={{ color: '#0d0a1a' }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <span className="font-display font-bold tracking-widest text-white text-lg" style={{ letterSpacing: '0.15em' }}>DAGAR</span>
            </div>
            <p className="font-mono-custom text-xs leading-relaxed" style={{ color: '#5a4a7a' }}>
              Premium electronics, delivered fast.<br/>Curated for those who demand the best.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="font-mono-custom text-xs tracking-widest mb-4" style={{ color: '#f59e0b' }}>NAVIGATE</p>
            <div className="flex flex-col gap-2">
              {[['/', 'Home'], ['/products', 'All Products'], ['/cart', 'Cart']].map(([href, label]) => (
                <Link key={href} to={href}
                  className="font-mono-custom text-xs tracking-wide hover:text-neon transition-colors"
                  style={{ color: '#5a4a7a' }}>
                  → {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <p className="font-mono-custom text-xs tracking-widest mb-4" style={{ color: '#f59e0b' }}>INFO</p>
            <div className="space-y-2">
              <p className="font-mono-custom text-xs" style={{ color: '#5a4a7a' }}>📦 Free shipping across India</p>
              <p className="font-mono-custom text-xs" style={{ color: '#5a4a7a' }}>🔄 Easy returns within 7 days</p>
              <p className="font-mono-custom text-xs" style={{ color: '#5a4a7a' }}>⭐ 4.5+ average rating</p>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(245,158,11,0.08)' }} className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono-custom text-xs tracking-wider" style={{ color: '#3d2f5a' }}>© 2025 DAGAR ELECTRONICS. ALL RIGHTS RESERVED.</p>
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#f59e0b' }}></span>
            <span className="font-mono-custom text-xs" style={{ color: '#3d2f5a' }}>INDIA</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
