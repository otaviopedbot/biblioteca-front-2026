const emptyForm = {
  title: '',
  author: '',
  description: '',
  category: '',
  isbn: '',
  publishedYear: new Date().getFullYear(),
  totalQuantity: 1,
  availableQuantity: 1,
  imageUrl: '',
};

export function getEmptyBookForm() {
  return { ...emptyForm };
}

export function bookToForm(book) {
  return {
    title: book.title || '',
    author: book.author || '',
    description: book.description || '',
    category: book.category || '',
    isbn: book.isbn || '',
    publishedYear: book.publishedYear || new Date().getFullYear(),
    totalQuantity: book.totalQuantity ?? 1,
    availableQuantity: book.availableQuantity ?? 1,
    imageUrl: book.imageUrl || '',
  };
}

export function BookForm({ form, onChange, onSubmit, submitLabel, loading }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...form, [name]: value });
  };

  const handleNumber = (e) => {
    const { name, value } = e.target;
    onChange({ ...form, [name]: Number(value) });
  };

  return (
    <form className="form-grid" onSubmit={onSubmit}>
      <div className="form-group">
        <label htmlFor="title">Título</label>
        <input id="title" name="title" value={form.title} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label htmlFor="author">Autor</label>
        <input id="author" name="author" value={form.author} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label htmlFor="category">Categoria</label>
        <input id="category" name="category" value={form.category} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label htmlFor="isbn">ISBN</label>
        <input id="isbn" name="isbn" value={form.isbn} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label htmlFor="publishedYear">Ano de publicação</label>
        <input
          id="publishedYear"
          name="publishedYear"
          type="number"
          value={form.publishedYear}
          onChange={handleNumber}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="totalQuantity">Quantidade total</label>
        <input
          id="totalQuantity"
          name="totalQuantity"
          type="number"
          min="0"
          value={form.totalQuantity}
          onChange={handleNumber}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="availableQuantity">Quantidade disponível</label>
        <input
          id="availableQuantity"
          name="availableQuantity"
          type="number"
          min="0"
          value={form.availableQuantity}
          onChange={handleNumber}
        />
      </div>
      <div className="form-group form-group-full">
        <label htmlFor="imageUrl">URL da capa (opcional)</label>
        <input id="imageUrl" name="imageUrl" type="url" value={form.imageUrl} onChange={handleChange} />
      </div>
      <div className="form-group form-group-full">
        <label htmlFor="description">Descrição</label>
        <textarea
          id="description"
          name="description"
          rows={4}
          value={form.description}
          onChange={handleChange}
        />
      </div>
      <div className="form-actions form-group-full">
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Salvando...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
