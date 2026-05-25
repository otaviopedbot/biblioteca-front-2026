import { api } from './api';

export const userService = {
  async list(params = {}) {
    const { data: res } = await api.get('/users', { params });
    return { data: res.data, meta: res.meta };
  },
};
