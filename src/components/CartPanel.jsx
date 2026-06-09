import { useState } from 'react'
import {
  CreditCard,
  LoaderCircle,
  Minus,
  Plus,
  ReceiptText,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react'
import { currencyFormatter } from '../constants'
import { ProductImage } from './ProductImage'

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

const createReceipt = (items, total) => ({
  id: `ML-${Date.now().toString().slice(-8)}`,
  purchasedAt: new Date().toISOString(),
  items: items.map((item) => ({ ...item })),
  total,
})

export function CartPanel({ items, total, onAdd, onDecrease, onRemove, onClear }) {
  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const [receipt, setReceipt] = useState(null)

  const handleCheckout = () => {
    if (items.length === 0 || isCheckingOut) {
      return
    }

    setIsCheckingOut(true)

    window.setTimeout(() => {
      setReceipt(createReceipt(items, total))
      setIsCheckingOut(false)
      onClear()
    }, 850)
  }

  return (
    <>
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
              disabled={isCheckingOut}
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
                    disabled={isCheckingOut}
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
                    disabled={isCheckingOut}
                  >
                    <Plus size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="icon-button danger"
                    onClick={() => onRemove(item.id)}
                    aria-label={`Remove ${item.name}`}
                    title={`Remove ${item.name}`}
                    disabled={isCheckingOut}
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

        <button
          type="button"
          className="checkout-button"
          onClick={handleCheckout}
          disabled={items.length === 0 || isCheckingOut}
        >
          {isCheckingOut ? (
            <LoaderCircle className="spin" size={18} aria-hidden="true" />
          ) : (
            <CreditCard size={18} aria-hidden="true" />
          )}
          {isCheckingOut ? 'Processing checkout' : 'Checkout'}
        </button>
      </aside>

      {receipt && (
        <div className="modal-backdrop">
          <section className="modal-panel receipt-panel" role="dialog" aria-modal="true" aria-labelledby="receipt-title">
            <div className="modal-header">
              <div>
                <p className="eyebrow">Receipt</p>
                <h2 id="receipt-title">Order {receipt.id}</h2>
              </div>
              <button
                type="button"
                className="icon-button"
                onClick={() => setReceipt(null)}
                aria-label="Close receipt"
                title="Close receipt"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="receipt-summary">
              <ReceiptText size={26} aria-hidden="true" />
              <div>
                <strong>{currencyFormatter.format(receipt.total)}</strong>
                <span>{dateFormatter.format(new Date(receipt.purchasedAt))}</span>
              </div>
            </div>

            <div className="receipt-items">
              {receipt.items.map((item) => (
                <div className="receipt-line" key={item.id}>
                  <div>
                    <strong>{item.name}</strong>
                    <span>
                      {item.quantity} x {currencyFormatter.format(item.price)}
                    </span>
                  </div>
                  <span>{currencyFormatter.format(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="receipt-total">
              <span>Total paid</span>
              <strong>{currencyFormatter.format(receipt.total)}</strong>
            </div>

            <button type="button" className="submit-button" onClick={() => setReceipt(null)}>
              <X size={18} aria-hidden="true" />
              Close receipt
            </button>
          </section>
        </div>
      )}
    </>
  )
}
