import { api } from './api';

export const commentService = {
  async create(bookId, content) {
    const { data: res } = await api.post(`/books/${bookId}/comments`, { content });
    return res.data;
  },

  async update(id, content) {
    const { data: res } = await api.put(`/comments/${id}`, { content });
    return res.data;
  },

  async remove(id) {
    await api.delete(`/comments/${id}`);
  },
};
