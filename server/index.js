import express from 'express'
import cors from 'cors'

const app = express()
const port = 3001

app.use(cors())
app.use(express.json())

let products = [
  { id: 1, name: 'Fone Pulse', price: 249.9, category: 'Eletrônicos', description: 'Som imersivo e bateria de longa duração.', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80', featured: true, onSale: true, inStock: true },
  { id: 2, name: 'Tênis Urban', price: 189.9, category: 'Roupas', description: 'Leveza e estilo para a rotina.', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80', featured: false, onSale: false, inStock: true },
  { id: 3, name: 'Relógio Minimal', price: 329, category: 'Acessórios', description: 'Um visual clássico e elegante.', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80', featured: true, onSale: false, inStock: true },
]

app.get('/api/products', (request, response) => {
  response.json(products)
})

app.post('/api/products', (request, response) => {
  const product = { ...request.body, id: request.body.id || Date.now() }
  products = [product, ...products]
  response.status(201).json(product)
})

app.put('/api/products/:id', (request, response) => {
  const id = Number(request.params.id)
  const index = products.findIndex((product) => product.id === id)
  if (index === -1) return response.status(404).json({ message: 'Produto não encontrado.' })
  products[index] = { ...products[index], ...request.body, id }
  response.json(products[index])
})

app.delete('/api/products/:id', (request, response) => {
  const id = Number(request.params.id)
  products = products.filter((product) => product.id !== id)
  response.status(204).send()
})

app.listen(port, () => {
  console.log(`API da Lumi Store rodando em http://localhost:${port}`)
})
