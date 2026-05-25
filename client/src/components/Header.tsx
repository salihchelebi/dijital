import { useState } from 'react';
import { Link } from 'wouter';
import { ChevronDown, Menu, Search, ShoppingCart, Wallet, X } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';

const navItems = [
  { label: 'Kategoriler', href: '/categories', hasChevron: true },
  { label: 'İlan Pazarı', href: '/marketplace' },
  { label: 'Günün Fırsatları', href: '/deals' },
  { label: 'Yardım', href: '/help', hasChevron: true },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand-link" aria-label="DP Dijital Pazaryeri ana sayfa">
          <span className="brand-mark">DP</span>
          <span className="brand-text">Dijital Pazaryeri</span>
        </Link>

        <nav className="desktop-nav" aria-label="Ana menü">
          {navItems.map((item) => (
            <Link href={item.href} key={item.label} className="nav-link">
              {item.label === 'Günün Fırsatları' && <span className="nav-flash">⚡</span>}
              {item.label}
              {item.hasChevron && <ChevronDown size={15} />}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link href="/search" className="header-icon-button header-search-shortcut" aria-label="Ara">
            <Search size={17} />
            <span>Ara</span>
          </Link>
          <Link href="/wallet" className="header-icon-button hide-sm" aria-label="Cüzdan">
            <Wallet size={17} />
            <span>Cüzdan</span>
          </Link>
          <Link href="/cart" className="header-icon-button cart-button" aria-label="Sepet">
            <ShoppingCart size={17} />
            <span className="hide-xs">Sepet</span>
            <span className="cart-count">0</span>
          </Link>
          <ThemeToggle />
          <Link href="/login" className="login-button">Giriş Yap</Link>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={mobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-nav-wrap">
          <div className="container mobile-nav">
            {navItems.map((item) => (
              <Link href={item.href} key={item.label} className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link href="/login" className="mobile-login" onClick={() => setMobileMenuOpen(false)}>
              Giriş Yap / Kayıt Ol
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
