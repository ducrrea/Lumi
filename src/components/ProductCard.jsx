import { Link } from 'react-router-dom'

export default function ProductCard({ product, isFavorite, onFavorite, onAddCart, onEdit, onRemove }) {
  return (
    <article className={`product-card ${product.featured ? 'featured' : ''}`}>
      <div className="product-image-wrap">
        {product.onSale && <span className="badge sale">Oferta</span>}
        {product.featured && <span className="badge featured">Destaque</span>}
        {!product.inStock && <span className="badge stock">Fora de estoque</span>}
        <img src={product.image} alt={product.name} className="product-image" />
        <button
          type="button"
          className={`favorite-button ${isFavorite ? 'active' : ''}`}
          onClick={() => onFavorite(product.id)}
          aria-label={isFavorite ? `Remover ${product.name} dos favoritos` : `Favoritar ${product.name}`}
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      </div>
      <div className="product-content">
        <span className="category">{product.category}</span>
        <Link className="product-title" to={`/produto/${product.id}`}>{product.name}</Link>
        <p>{product.description}</p>
        <strong className="price">
          {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
        </strong>
        <div className="product-actions">
          <button type="button" onClick={() => onAddCart(product)} disabled={!product.inStock}>
            {product.inStock ? 'Adicionar' : 'Indisponível'}
          </button>
          <button type="button" className="secondary" onClick={() => onEdit(product)}>Editar</button>
          <button type="button" className="danger" onClick={() => onRemove(product.id)} aria-label={`Excluir ${product.name}`}>
            Excluir
          </button>
        </div>
      </div>
    </article>
  )
}
