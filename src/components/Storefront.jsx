import { currencyFormatter } from '../constants'
import { CartPanel } from './CartPanel'
import { ProductCard } from './ProductCard'

export function Storefront({ products, cart, cartCount, cartItems, cartTotal, cartActions }) {
  return (
    <main className="store-layout" id="store">
      <section className="catalog-section" aria-labelledby="storefront-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow" id="storefront-title">
              Customer storefront
            </p>
          </div>
        </div>

        <div className="metrics-row" aria-label="Store metrics">
          <div>
            <span>{products.length}</span>
            <small>Products</small>
          </div>
          <div>
            <span>{cartCount}</span>
            <small>In cart</small>
          </div>
          <div>
            <span>{currencyFormatter.format(cartTotal)}</span>
            <small>Current total</small>
          </div>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              quantity={cart[product.id] || 0}
              onAdd={cartActions.add}
            />
          ))}
        </div>
      </section>

      <CartPanel
        items={cartItems}
        total={cartTotal}
        onAdd={cartActions.add}
        onDecrease={cartActions.decrease}
        onRemove={cartActions.remove}
        onClear={cartActions.clear}
      />
    </main>
  )
}
