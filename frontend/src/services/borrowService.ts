import api from './api';
import { BorrowRecord, BorrowRequest, PageResponse } from '../types';

export const borrowService = {
  borrow: async (data: BorrowRequest): Promise<BorrowRecord> => {
    const response = await api.post('/borrows', data);
    return response.data;
  },

  return: async (id: string): Promise<BorrowRecord> => {
    const response = await api.post(`/borrows/${id}/return`);
    return response.data;
  },

  getMyBorrows: async (page = 0, size = 10): Promise<PageResponse<BorrowRecord>> => {
    const response = await api.get(`/borrows/my?page=${page}&size=${size}`);
    return response.data;
  },

  getAllBorrows: async (page = 0, size = 10): Promise<PageResponse<BorrowRecord>> => {
    const response = await api.get(`/borrows?page=${page}&size=${size}`);
    return response.data;
  },

  getOverdueBorrows: async (page = 0, size = 10): Promise<PageResponse<BorrowRecord>> => {
    const response = await api.get(`/borrows/overdue?page=${page}&size=${size}`);
    return response.data;
  },
};