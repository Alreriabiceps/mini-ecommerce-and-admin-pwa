import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { currencyFormatter } from '../constants'
import { ProductImage } from './ProductImage'

export function CartPanel({ items, total, onAdd, onDecrease, onRemove, onClear }) {
  return (
    <aside className="cart-panel" aria-label="Shopping cart">
      <div className="cart-heading">
        <div>
          <p className="eyebrow">Cart</p>
          <h2>Order summary</h2>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            className="icon-button"
            onClick={onClear}
            aria-label="Clear cart"
            title="Clear cart"
          >
            <X size={18} aria-hidden="true" />
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <ShoppingBag size={30} aria-hidden="true" />
          <p>Your cart is ready for a first item.</p>
        </div>
      ) : (
        <div className="cart-items">
          {items.map((item) => (
            <div className="cart-item" key={item.id}>
              <ProductImage src={item.image} alt={item.name} />
              <div>
                <strong>{item.name}</strong>
                <span>
                  {item.quantity} x {currencyFormatter.format(item.price)}
                </span>
              </div>
              <div className="quantity-controls">
                <button
                  type="button"
                  className="icon-button"
                  onClick={() => onDecrease(item.id)}
                  aria-label={`Decrease ${item.name}`}
                  title={`Decrease ${item.name}`}
                >
                  <Minus size={16} aria-hidden="true" />
                </button>
                <span>{item.quantity}</span>
                <button
                  type="button"
                  className="icon-button"
                  onClick={() => onAdd(item.id)}
                  aria-label={`Increase ${item.name}`}
                  title={`Increase ${item.name}`}
                >
                  <Plus size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="icon-button danger"
                  onClick={() => onRemove(item.id)}
                  aria-label={`Remove ${item.name}`}
                  title={`Remove ${item.name}`}
                >
                  <Trash2 size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="cart-total">
        <span>Total</span>
        <strong>{currencyFormatter.format(total)}</strong>
      </div>
    </aside>
  )
}
