import { useState } from 'react'
import {
  ClipboardList,
  Eye,
  LoaderCircle,
  Package,
  Pencil,
  Save,
  Trash2,
  X,
} from 'lucide-react'
import { currencyFormatter } from '../constants'
import { deleteProduct, saveProduct, updateProduct } from '../utils/fakeApi'
import { ProductImage } from './ProductImage'

const EMPTY_PRODUCT_FORM = {
  name: '',
  price: '',
  image: '',
}

const toProductForm = (product) => ({
  name: product.name || '',
  price: String(product.price || ''),
  image: product.image || '',
})

const isSupportedImageUrl = (value) => {
  try {
    const url = new URL(value, window.location.origin)
    return (
      url.protocol === 'https:' ||
      (url.origin === window.location.origin && url.pathname.startsWith('/products/'))
    )
  } catch {
    return false
  }
}

const canLoadImageUrl = (url) =>
  new Promise((resolve) => {
    const image = new Image()
    const timeout = window.setTimeout(() => {
      image.onload = null
      image.onerror = null
      resolve(false)
    }, 5000)

    image.onload = () => {
      window.clearTimeout(timeout)
      resolve(true)
    }

    image.onerror = () => {
      window.clearTimeout(timeout)
      resolve(false)
    }

    image.src = url
  })

export function AdminDashboard({
  products,
  onCreateProduct,
  onUpdateProduct,
  onDeleteProduct,
}) {
  const [form, setForm] = useState(EMPTY_PRODUCT_FORM)
  const [editingProductId, setEditingProductId] = useState(null)
  const [viewProduct, setViewProduct] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [isSaving, setIsSaving] = useState(false)
  const [deletingProductId, setDeletingProductId] = useState(null)
  const [message, setMessage] = useState('')

  const isEditing = Boolean(editingProductId)

  const resetForm = () => {
    setForm(EMPTY_PRODUCT_FORM)
    setEditingProductId(null)
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const productName = form.name.trim()
    const productPrice = Number(form.price)
    const imageUrl = form.image.trim()

    if (
      !productName ||
      !Number.isFinite(productPrice) ||
      productPrice <= 0 ||
      !isSupportedImageUrl(imageUrl)
    ) {
      setMessage('Please enter a product name, valid price, and direct HTTPS image URL.')
      return
    }

    const currentProduct = products.find((product) => product.id === editingProductId)
    if (isEditing && !currentProduct) {
      setMessage('That product is no longer available.')
      resetForm()
      return
    }

    setIsSaving(true)
    setMessage('')

    try {
      const imageCanLoad = await canLoadImageUrl(imageUrl)
      if (!imageCanLoad) {
        setMessage('Please use a direct image URL that loads as an image.')
        return
      }

      if (isEditing) {
        const updatedProduct = await updateProduct({
          ...currentProduct,
          name: productName,
          price: productPrice,
          image: imageUrl,
        })

        onUpdateProduct(updatedProduct)
        resetForm()
        setMessage(`${updatedProduct.name} has been updated.`)
        return
      }

      const product = await saveProduct({
        name: productName,
        price: productPrice,
        image: imageUrl,
      })

      onCreateProduct(product)
      resetForm()
      setMessage(`${product.name} has been added to the storefront.`)
    } finally {
      setIsSaving(false)
    }
  }

  const handleEdit = (product) => {
    setForm(toProductForm(product))
    setEditingProductId(product.id)
    setViewProduct(null)
    setDeleteTarget(null)
    setMessage('')
  }

  const handleDelete = async () => {
    if (!deleteTarget) {
      return
    }

    setDeletingProductId(deleteTarget.id)

    try {
      await deleteProduct(deleteTarget.id)
      onDeleteProduct(deleteTarget.id)

      if (editingProductId === deleteTarget.id) {
        resetForm()
      }

      if (viewProduct?.id === deleteTarget.id) {
        setViewProduct(null)
      }

      setMessage(`${deleteTarget.name} has been deleted.`)
      setDeleteTarget(null)
    } finally {
      setDeletingProductId(null)
    }
  }

  return (
    <main className="admin-layout" id="admin">
      <section className="admin-panel" aria-labelledby="admin-title">
        <div className="section-heading compact">
          <div>
            <p className="eyebrow">Management side</p>
            <h1 id="admin-title">Product operations</h1>
          </div>
          <p>Publish new catalog items from one focused operations view.</p>
        </div>

        <div className="admin-grid">
          <form className="product-form" onSubmit={handleSubmit}>
            <div className="form-header">
              <ClipboardList size={22} aria-hidden="true" />
              <div>
                <h2>{isEditing ? 'Edit product' : 'Add product'}</h2>
                <p>{isEditing ? 'Update the selected catalog item.' : 'New arrivals are ready for the storefront once saved.'}</p>
              </div>
            </div>

            <label>
              <span>Product name</span>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Maple Monitor Stand"
                autoComplete="off"
              />
            </label>

            <label>
              <span>Price</span>
              <input
                name="price"
                value={form.price}
                onChange={handleChange}
                type="number"
                min="0"
                step="0.01"
                placeholder="89.00"
              />
            </label>

            <label>
              <span>Image URL</span>
              <input
                name="image"
                value={form.image}
                onChange={handleChange}
                inputMode="url"
                placeholder="https://placehold.co/800x600/png"
                autoComplete="off"
              />
            </label>

            {message && <p className="form-message">{message}</p>}

            <div className="form-actions">
              <button className="submit-button" type="submit" disabled={isSaving}>
                {isSaving ? (
                  <LoaderCircle className="spin" size={18} aria-hidden="true" />
                ) : (
                  <Save size={18} aria-hidden="true" />
                )}
                {isSaving ? 'Saving product' : isEditing ? 'Update product' : 'Save product'}
              </button>

              {isEditing && (
                <button className="secondary-button" type="button" onClick={resetForm}>
                  <X size={18} aria-hidden="true" />
                  Cancel edit
                </button>
              )}
            </div>
          </form>

          <div className="product-table-wrap">
            <div className="table-toolbar">
              <div>
                <Package size={22} aria-hidden="true" />
                <div>
                  <h2>Product list</h2>
                  <p>{products.length} products</p>
                </div>
              </div>
            </div>

            <table className="product-table">
              <thead>
                <tr>
                  <th scope="col">Product</th>
                  <th scope="col">Price</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <ProductImage src={product.image} alt={product.name} />
                      <span>{product.name}</span>
                    </td>
                    <td>{currencyFormatter.format(product.price)}</td>
                    <td>
                      <div className="table-actions" aria-label={`Actions for ${product.name}`}>
                        <button
                          type="button"
                          className="icon-button"
                          onClick={() => setViewProduct(product)}
                          aria-label={`View ${product.name}`}
                          title={`View ${product.name}`}
                        >
                          <Eye size={16} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className="icon-button"
                          onClick={() => handleEdit(product)}
                          aria-label={`Edit ${product.name}`}
                          title={`Edit ${product.name}`}
                        >
                          <Pencil size={16} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className="icon-button danger"
                          onClick={() => setDeleteTarget(product)}
                          aria-label={`Delete ${product.name}`}
                          title={`Delete ${product.name}`}
                          disabled={deletingProductId === product.id}
                        >
                          {deletingProductId === product.id ? (
                            <LoaderCircle className="spin" size={16} aria-hidden="true" />
                          ) : (
                            <Trash2 size={16} aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {viewProduct && (
        <div className="modal-backdrop">
          <section className="modal-panel" role="dialog" aria-modal="true" aria-labelledby="view-title">
            <div className="modal-header">
              <div>
                <p className="eyebrow">Product details</p>
                <h2 id="view-title">{viewProduct.name}</h2>
              </div>
              <button
                type="button"
                className="icon-button"
                onClick={() => setViewProduct(null)}
                aria-label="Close product details"
                title="Close product details"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="modal-product">
              <ProductImage src={viewProduct.image} alt={viewProduct.name} />
              <div className="detail-grid">
                <div>
                  <span>Price</span>
                  <strong>{currencyFormatter.format(viewProduct.price)}</strong>
                </div>
                <div>
                  <span>Image URL</span>
                  <p>{viewProduct.image}</p>
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="submit-button"
                onClick={() => handleEdit(viewProduct)}
              >
                <Pencil size={18} aria-hidden="true" />
                Edit product
              </button>
              <button type="button" className="secondary-button" onClick={() => setViewProduct(null)}>
                <X size={18} aria-hidden="true" />
                Close
              </button>
            </div>
          </section>
        </div>
      )}

      {deleteTarget && (
        <div className="modal-backdrop">
          <section className="modal-panel narrow" role="dialog" aria-modal="true" aria-labelledby="delete-title">
            <div className="modal-header">
              <div>
                <p className="eyebrow">Delete</p>
                <h2 id="delete-title">Delete {deleteTarget.name}?</h2>
              </div>
              <button
                type="button"
                className="icon-button"
                onClick={() => setDeleteTarget(null)}
                aria-label="Close delete confirmation"
                title="Close delete confirmation"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <p className="modal-copy">
              This removes the product from the list, storefront, and any active cart.
            </p>

            <div className="modal-actions">
              <button
                type="button"
                className="danger-button"
                onClick={handleDelete}
                disabled={deletingProductId === deleteTarget.id}
              >
                {deletingProductId === deleteTarget.id ? (
                  <LoaderCircle className="spin" size={18} aria-hidden="true" />
                ) : (
                  <Trash2 size={18} aria-hidden="true" />
                )}
                {deletingProductId === deleteTarget.id ? 'Deleting product' : 'Delete product'}
              </button>
              <button type="button" className="secondary-button" onClick={() => setDeleteTarget(null)}>
                <X size={18} aria-hidden="true" />
                Cancel
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  )
}
