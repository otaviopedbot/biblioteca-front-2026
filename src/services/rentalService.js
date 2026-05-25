import { api } from './api';

export const rentalService = {
  async create(bookId, days = 7) {
    const { data: res } = await api.post('/rentals', { bookId, days });
    return res.data;
  },

  async listMine(params = {}) {
    const { data: res } = await api.get('/rentals/me', { params });
    return { data: res.data, meta: res.meta };
  },

  async listAll(params = {}) {
    const { data: res } = await api.get('/rentals', { params });
    return { data: res.data, meta: res.meta };
  },

  async returnRental(id) {
    const { data: res } = await api.patch(`/rentals/${id}/return`);
    return res.data;
  },

  async cancel(id) {
    const { data: res } = await api.patch(`/rentals/${id}/cancel`);
    return res.data;
  },

  async updateStatus(id, status) {
    const { data: res } = await api.patch(`/rentals/${id}/status`, { status });
    return res.data;
  },
};
