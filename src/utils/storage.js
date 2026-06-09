import { CART_STORAGE_KEY, PRODUCT_STORAGE_KEY } from '../constants'
import { INITIAL_PRODUCTS } from '../data/products'

const seededProductsById = new Map(
  INITIAL_PRODUCTS.map((product) => [product.id, product]),
)

const hasLegacyLocalImage = (product) => {
  if (typeof product.image !== 'string') {
    return false
  }

  try {
    const url = new URL(product.image, window.location.origin)
    return url.origin === window.location.origin && url.pathname.startsWith('/products/')
  } catch {
    return product.image.startsWith('/products/')
  }
}

const refreshSeededProducts = (products) =>
  products.map((product) => {
    const seededProduct = seededProductsById.get(product.id)

    if (!seededProduct || !hasLegacyLocalImage(product)) {
      return product
    }

    return { ...product, image: seededProduct.image }
  })

export function getStoredCart() {
  try {
    const storedCart = window.localStorage.getItem(CART_STORAGE_KEY)
    return storedCart ? JSON.parse(storedCart) : {}
  } catch {
    return {}
  }
}

export function getStoredProducts() {
  try {
    const storedProducts = window.localStorage.getItem(PRODUCT_STORAGE_KEY)
    const parsedProducts = storedProducts ? JSON.parse(storedProducts) : null
    return Array.isArray(parsedProducts) && parsedProducts.length > 0
      ? refreshSeededProducts(parsedProducts)
      : INITIAL_PRODUCTS
  } catch {
    return INITIAL_PRODUCTS
  }
}

export function persistCart(cart) {
  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
}

export function persistProducts(products) {
  window.localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(products))
}
