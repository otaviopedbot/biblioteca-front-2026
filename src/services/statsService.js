import { api } from './api';

export const statsService = {
  async getDashboard() {
    const { data: res } = await api.get('/stats');
    return res.data;
  },
};
