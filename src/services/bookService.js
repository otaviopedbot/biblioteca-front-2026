import { api } from './api';

export const bookService = {
  async list(params = {}) {
    const { data: res } = await api.get('/books', { params });
    return { data: res.data, meta: res.meta };
  },

  async getById(id) {
    const { data: res } = await api.get(`/books/${id}`);
    return res.data;
  },

  async create(payload) {
    const { data: res } = await api.post('/books', payload);
    return res.data;
  },

  async update(id, payload) {
    const { data: res } = await api.put(`/books/${id}`, payload);
    return res.data;
  },

  async remove(id) {
    await api.delete(`/books/${id}`);
  },

  async addStock(id, quantity) {
    const { data: res } = await api.patch(`/books/${id}/stock`, { quantity });
    return res.data;
  },
};
