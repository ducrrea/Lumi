# Lumi Store

Loja virtual desenvolvida com React e Vite para prática de componentes, estado, formulários, CRUD em memória, localStorage, acessibilidade, roteamento e consumo de API REST.

## Funcionalidades

- Catálogo com busca, filtros por categoria e ordenação
- Cadastro e edição de produtos
- Exclusão, favoritos e carrinho
- Persistência no localStorage
- Estados de carregamento, erro e lista vazia
- Tema claro e escuro
- Páginas Home, Produtos, Sobre, detalhes e 404
- API Express com CORS e endpoints GET, POST, PUT e DELETE

## Instalação

```bash
npm install
```

## Execução

Frontend e API juntos:

```bash
npm run dev:all
```

Ou separadamente:

```bash
npm run server
npm run dev
```

Abra a URL exibida pelo Vite. A API estará disponível em `http://localhost:3001/api/products`.
