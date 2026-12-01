import { useState } from 'react'

const emptyForm = {
  name: '',
  category: 'Eletrônicos',
  price: '',
  description: '',
  image: '',
  featured: false,
  onSale: false,
  inStock: true,
}

export default function ProductForm({ editingProduct, onSave, onCancel }) {
  const [form, setForm] = useState(() => editingProduct
    ? { ...editingProduct, price: String(editingProduct.price) }
    : emptyForm)
  const [errors, setErrors] = useState({})

  function updateField(event) {
    const { name, value, type, checked } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Informe o nome do produto.'
    if (!form.description.trim()) nextErrors.description = 'Informe uma descrição.'
    if (!form.price || Number(form.price) <= 0) nextErrors.price = 'Informe um preço válido.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    onSave({
      ...form,
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      image: form.image.trim() || 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=900&q=80',
    })
    setForm(emptyForm)
  }

  return (
    <section className="form-panel" aria-labelledby="product-form-title">
      <div className="form-heading">
        <div>
          <span className="eyebrow">Área administrativa</span>
          <h2 id="product-form-title">{editingProduct ? 'Editar produto' : 'Cadastrar produto'}</h2>
        </div>
        {editingProduct && <button type="button" className="text-button" onClick={onCancel}>Cancelar</button>}
      </div>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">Nome</label>
          <input id="name" name="name" value={form.name} onChange={updateField} aria-invalid={Boolean(errors.name)} />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="category">Categoria</label>
          <select id="category" name="category" value={form.category} onChange={updateField}>
            <option>Eletrônicos</option>
            <option>Roupas</option>
            <option>Acessórios</option>
            <option>Casa</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="price">Preço</label>
          <input id="price" name="price" type="number" min="0.01" step="0.01" value={form.price} onChange={updateField} aria-invalid={Boolean(errors.price)} />
          {errors.price && <span className="field-error">{errors.price}</span>}
        </div>
        <div className="field full">
          <label htmlFor="description">Descrição</label>
          <textarea id="description" name="description" rows="3" value={form.description} onChange={updateField} aria-invalid={Boolean(errors.description)} />
          {errors.description && <span className="field-error">{errors.description}</span>}
        </div>
        <div className="field full">
          <label htmlFor="image">URL da imagem (opcional)</label>
          <input id="image" name="image" value={form.image} onChange={updateField} />
        </div>
        <div className="check-row full">
          <label><input name="featured" type="checkbox" checked={form.featured} onChange={updateField} /> Destaque</label>
          <label><input name="onSale" type="checkbox" checked={form.onSale} onChange={updateField} /> Oferta</label>
          <label><input name="inStock" type="checkbox" checked={form.inStock} onChange={updateField} /> Em estoque</label>
        </div>
        <button className="primary full" type="submit">{editingProduct ? 'Salvar alterações' : 'Cadastrar produto'}</button>
      </form>
    </section>
  )
}
