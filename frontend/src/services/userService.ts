import api from './api';
import { User, PageResponse } from '../types';

export const userService = {
  getAll: async (page = 0, size = 10): Promise<PageResponse<User>> => {
    const response = await api.get(`/users?page=${page}&size=${size}`);
    return response.data;
  },

  getById: async (id: string): Promise<User> => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },

  update: async (id: string, data: Partial<User>): Promise<User> => {
    const response = await api.put(`/users/${id}`, data);
    return response.data;
  },

  deactivate: async (id: string): Promise<void> => {
    await api.delete(`/users/${id}`);
  },

  updateRole: async (id: string, role: string): Promise<User> => {
    const response = await api.put(`/users/${id}/role`, { name: role });
    return response.data;
  },
};