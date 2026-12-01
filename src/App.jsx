import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import ProductCard from './components/ProductCard'
import ProductForm from './components/ProductForm'
import { initialProducts } from './data/products'
import { createProduct, getProducts } from './services/productApi'

const STORAGE_KEY = 'lumi-store-products'
const CATEGORY_ALL = 'Todos'

function getStoredProducts() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : initialProducts
  } catch {
    return initialProducts
  }
}

function App() {
  const [products, setProducts] = useState(getStoredProducts)
  const [editingProduct, setEditingProduct] = useState(null)
  const [category, setCategory] = useState(CATEGORY_ALL)
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('featured')
  const [cart, setCart] = useState([])
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [darkMode, setDarkMode] = useState(false)
  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
  }, [darkMode])

  useEffect(() => {
    let active = true
    async function loadProducts() {
      try {
        setLoading(true)
        const apiProducts = await getProducts()
        if (active && apiProducts.length) setProducts(apiProducts)
      } catch {
        if (active) setError('A API não está disponível. Usando os dados locais.')
      } finally {
        if (active) setLoading(false)
      }
    }
    loadProducts()
    return () => { active = false }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
  }, [products])

  function saveProduct(product) {
    if (editingProduct) {
      setProducts((current) => current.map((item) => item.id === editingProduct.id ? { ...product, id: editingProduct.id } : item))
      setEditingProduct(null)
      return
    }
    const newProduct = { ...product, id: Date.now() }
    setProducts((current) => [newProduct, ...current])
    createProduct(newProduct).catch(() => setError('Produto salvo localmente, mas não foi enviado à API.'))
  }

  function removeProduct(id) {
    setProducts((current) => current.filter((product) => product.id !== id))
  }

  function toggleFavorite(id) {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }

  const visibleProducts = products
    .filter((product) => category === CATEGORY_ALL || product.category === category)
    .filter((product) => product.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'name') return a.name.localeCompare(b.name)
      return Number(b.featured) - Number(a.featured)
    })

  function renderCatalog(showForm = true) {
    return (
      <>
        {showForm && (
          <section className="hero-banner">
            <div>
              <span className="eyebrow">Coleção selecionada</span>
              <h1>Produtos para todos os momentos.</h1>
              <p>Descubra itens de qualidade com curadoria especial e entrega rápida.</p>
              <button type="button" className="primary" onClick={() => document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })}>
                Ver coleção
              </button>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <span>Nova coleção</span>
              <div className="hero-circle"></div>
            </div>
          </section>
        )}

        {showForm && <ProductForm key={editingProduct?.id || 'new'} editingProduct={editingProduct} onSave={saveProduct} onCancel={() => setEditingProduct(null)} />}

        <main id="catalogo" className="catalog-section">
          <div className="catalog-heading">
            <div>
              <span className="eyebrow">Catálogo completo</span>
              <h2>Explore nossos produtos</h2>
            </div>
            <span className="product-total">{visibleProducts.length} produto(s)</span>
          </div>

          <div className="toolbar">
            <label className="search-box">
              <span className="sr-only">Buscar produtos</span>
              <span aria-hidden="true">⌕</span>
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar por nome..." />
            </label>
            <label>
              <span className="sr-only">Ordenar produtos</span>
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                <option value="featured">Destaques</option>
                <option value="price-asc">Menor preço</option>
                <option value="price-desc">Maior preço</option>
                <option value="name">Nome</option>
              </select>
            </label>
          </div>

          <div className="filters" aria-label="Filtro por categoria">
            {[CATEGORY_ALL, 'Eletrônicos', 'Roupas', 'Acessórios', 'Casa'].map((item) => (
              <button type="button" key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>
                {item}
              </button>
            ))}
          </div>

          {loading && <p className="status-message">Carregando produtos...</p>}
          {error && <p className="status-message warning" role="alert">{error}</p>}
          {!loading && visibleProducts.length === 0 && (
            <div className="empty-state">
              <span>◇</span>
              <h3>Nenhum produto encontrado</h3>
              <p>Tente alterar os filtros ou a busca.</p>
            </div>
          )}
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isFavorite={favorites.includes(product.id)}
                onFavorite={toggleFavorite}
                onAddCart={(item) => setCart((current) => [...current, item])}
                onEdit={(item) => {
                  setEditingProduct(item)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                onRemove={removeProduct}
              />
            ))}
          </div>
        </main>
      </>
    )
  }

  return (
    <div className="app">
      <Header
        cartCount={cart.length}
        favoriteCount={favorites.length}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((current) => !current)}
      />
      <Routes>
        <Route path="/" element={renderCatalog(true)} />
        <Route path="/produtos" element={renderCatalog(false)} />
        <Route path="/sobre" element={
          <main className="simple-page">
            <span className="eyebrow">Sobre nós</span>
            <h1>Lumi Store</h1>
            <p>Uma loja criada para reunir produtos úteis, modernos e com ótimo custo-benefício em uma experiência simples e acessível.</p>
          </main>
        } />
        <Route path="/produto/:id" element={<RouteDetails products={products} onCart={(item) => setCart((current) => [...current, item])} />} />
        <Route path="/404" element={<main className="simple-page"><h1>404</h1><p>Página não encontrada.</p></main>} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </div>
  )
}

function RouteDetails({ products, onCart }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find((item) => String(item.id) === id)
  if (!product) return <Navigate to="/404" replace />
  return (
    <main className="detail-page">
      <button type="button" className="text-button" onClick={() => navigate(-1)}>← Voltar</button>
      <div className="detail-card">
        <img src={product.image} alt={product.name} />
        <div>
          <span className="category">{product.category}</span>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <strong className="price">{product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</strong>
          <button type="button" className="primary" disabled={!product.inStock} onClick={() => onCart(product)}>
            {product.inStock ? 'Adicionar ao carrinho' : 'Fora de estoque'}
          </button>
        </div>
      </div>
    </main>
  )
}

export default App
