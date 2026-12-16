
const API_URL = 'http://127.0.0.1:8000/api'

export async function getProducts() {
  const response = await fetch(`${API_URL}/products/`)

  if (!response.ok) {
    throw new Error('Could not load products')
  }

  return response.json()
}

export async function getCategories() {
  const response = await fetch(`${API_URL}/categories/`)

  if (!response.ok) {
    throw new Error('Could not load categories')
  }

  return response.json()
}

export async function getProduct(id) {
  const response = await fetch(`${API_URL}/products/${id}/`)

  if (!response.ok) {
    throw new Error('Could not load product')
  }

  return response.json()
}
