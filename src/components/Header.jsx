import { LayoutGrid, Settings2, ShoppingBag } from 'lucide-react'

export function Header({ activeView, onViewChange, cartCount }) {
  return (
    <header className="app-header">
      <a className="brand" href="#top" aria-label="MarketLane home">
        <span className="brand-mark" aria-hidden="true">
          M
        </span>
        <span>
          <strong>MarketLane</strong>
          <small>Storefront + admin</small>
        </span>
      </a>

      <nav className="view-switcher" aria-label="Primary">
        <button
          type="button"
          className={activeView === 'store' ? 'is-active' : ''}
          aria-pressed={activeView === 'store'}
          onClick={() => onViewChange('store')}
        >
          <LayoutGrid size={18} aria-hidden="true" />
          <span>Storefront</span>
        </button>
        <button
          type="button"
          className={activeView === 'admin' ? 'is-active' : ''}
          aria-pressed={activeView === 'admin'}
          onClick={() => onViewChange('admin')}
        >
          <Settings2 size={18} aria-hidden="true" />
          <span>Admin</span>
        </button>
      </nav>

      <button
        type="button"
        className="cart-pill"
        onClick={() => onViewChange('store')}
        aria-label={`View cart, ${cartCount} items`}
        title="View cart"
      >
        <ShoppingBag size={18} aria-hidden="true" />
        <span aria-live="polite">{cartCount}</span>
      </button>
    </header>
  )
}
