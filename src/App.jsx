import { useEffect, useMemo, useState } from 'react'
import { AdminDashboard } from './components/AdminDashboard'
import { Header } from './components/Header'
import { OfflineBanner } from './components/OfflineBanner'
import { Storefront } from './components/Storefront'
import { useOnlineStatus } from './hooks/useOnlineStatus'
import {
  getStoredCart,
  getStoredProducts,
  persistCart,
  persistProducts,
} from './utils/storage'
import './index.css'

function App() {
  const [activeView, setActiveView] = useState('store')
  const [products, setProducts] = useState(getStoredProducts)
  const [cart, setCart] = useState(getStoredCart)
  const isOnline = useOnlineStatus()

  useEffect(() => {
    persistProducts(products)
  }, [products])

  useEffect(() => {
    persistCart(cart)
  }, [cart])

  const cartItems = useMemo(
    () =>
      Object.entries(cart)
        .map(([productId, quantity]) => {
          const product = products.find((item) => item.id === productId)
          return product ? { ...product, quantity } : null
        })
        .filter(Boolean),
    [cart, products],
  )

  const cartTotal = useMemo(
    () => cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [cartItems],
  )

  const cartCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems],
  )

  const cartActions = {
    add(productId) {
      setCart((currentCart) => ({
        ...currentCart,
        [productId]: (currentCart[productId] || 0) + 1,
      }))
    },
    decrease(productId) {
      setCart((currentCart) => {
        const nextQuantity = (currentCart[productId] || 0) - 1
        if (nextQuantity <= 0) {
          const remainingCart = { ...currentCart }
          delete remainingCart[productId]
          return remainingCart
        }
        return { ...currentCart, [productId]: nextQuantity }
      })
    },
    remove(productId) {
      setCart((currentCart) => {
        const remainingCart = { ...currentCart }
        delete remainingCart[productId]
        return remainingCart
      })
    },
    clear() {
      setCart({})
    },
  }

  const handleCreateProduct = (product) => {
    setProducts((currentProducts) => [product, ...currentProducts])
  }

  const handleUpdateProduct = (updatedProduct) => {
    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        product.id === updatedProduct.id ? updatedProduct : product,
      ),
    )
  }

  const handleDeleteProduct = (productId) => {
    setProducts((currentProducts) => currentProducts.filter((product) => product.id !== productId))
    setCart((currentCart) => {
      const remainingCart = { ...currentCart }
      delete remainingCart[productId]
      return remainingCart
    })
  }

  return (
    <div className="app-shell" id="top">
      <OfflineBanner isOnline={isOnline} />
      <Header activeView={activeView} onViewChange={setActiveView} cartCount={cartCount} />
      {activeView === 'store' ? (
        <Storefront
          products={products}
          cart={cart}
          cartCount={cartCount}
          cartItems={cartItems}
          cartTotal={cartTotal}
          cartActions={cartActions}
        />
      ) : (
        <AdminDashboard
          products={products}
          onCreateProduct={handleCreateProduct}
          onUpdateProduct={handleUpdateProduct}
          onDeleteProduct={handleDeleteProduct}
        />
      )}
    </div>
  )
}

export default App
