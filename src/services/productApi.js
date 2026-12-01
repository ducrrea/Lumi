const API_URL = '/api/products'

export async function getProducts() {
  const response = await fetch(API_URL)
  if (!response.ok) throw new Error('Não foi possível carregar os produtos.')
  return response.json()
}

export async function createProduct(product) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  })
  if (!response.ok) throw new Error('Não foi possível cadastrar o produto.')
  return response.json()
}
