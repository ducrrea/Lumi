import { NavLink } from 'react-router-dom'

export default function Header({ cartCount, favoriteCount, darkMode, onToggleTheme }) {
  return (
    <header className="header">
      <div className="header-inner">
        <NavLink className="brand" to="/" aria-label="Ir para a pagina inicial">
          <span className="brand-mark">L</span>
          <span>Lumi Store</span>
        </NavLink>
        <nav className="nav" aria-label="Navegacao principal">
          <NavLink to="/">Início</NavLink>
          <NavLink to="/produtos">Produtos</NavLink>
          <NavLink to="/sobre">Sobre</NavLink>
        </nav>
        <div className="header-actions">
          <button className="icon-button" type="button" onClick={onToggleTheme} aria-label="Alterar tema">
            {darkMode ? '☀' : '☾'}
          </button>
          <span className="header-count" title="Favoritos">♡ {favoriteCount}</span>
          <span className="header-count" title="Carrinho">🛒 {cartCount}</span>
        </div>
      </div>
    </header>
  )
}
