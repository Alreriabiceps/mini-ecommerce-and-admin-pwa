import { Plus } from 'lucide-react'
import { currencyFormatter } from '../constants'
import { ProductImage } from './ProductImage'

export function ProductCard({ product, quantity, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-image">
        <ProductImage src={product.image} alt={product.name} />
      </div>
      <div className="product-body">
        <h3>{product.name}</h3>
        <div className="product-action">
          <strong>{currencyFormatter.format(product.price)}</strong>
          <button type="button" onClick={() => onAdd(product.id)}>
            <Plus size={18} aria-hidden="true" />
            {quantity > 0 ? `Add another (${quantity})` : 'Add to cart'}
          </button>
        </div>
      </div>
    </article>
  )
}
