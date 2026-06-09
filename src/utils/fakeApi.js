const API_DELAY = 720

export function saveProduct(product) {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({
        id: `admin-${Date.now()}`,
        ...product,
      })
    }, API_DELAY)
  })
}

export function updateProduct(product) {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(product)
    }, API_DELAY)
  })
}

export function deleteProduct(productId) {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(productId)
    }, API_DELAY)
  })
}
