import api from './api';
import { Book, BookRequest, PageResponse } from '../types';

export const bookService = {
  getAll: async (page = 0, size = 12): Promise<PageResponse<Book>> => {
    const response = await api.get(`/books?page=${page}&size=${size}`);
    return response.data;
  },

  getById: async (id: string): Promise<Book> => {
    const response = await api.get(`/books/${id}`);
    return response.data;
  },

  search: async (query: string, page = 0, size = 12): Promise<PageResponse<Book>> => {
    const response = await api.get(`/books/search?q=${query}&page=${page}&size=${size}`);
    return response.data;
  },

  getByCategory: async (categoryId: string, page = 0, size = 12): Promise<PageResponse<Book>> => {
    const response = await api.get(`/books/search?category=${categoryId}&page=${page}&size=${size}`);
    return response.data;
  },

  getAvailable: async (page = 0, size = 12): Promise<PageResponse<Book>> => {
    const response = await api.get(`/books/search?available=true&page=${page}&size=${size}`);
    return response.data;
  },

  getFeatured: async (size = 8): Promise<PageResponse<Book>> => {
    const response = await api.get(`/books/featured?size=${size}`);
    return response.data;
  },

  create: async (data: BookRequest): Promise<Book> => {
    const response = await api.post('/books', data);
    return response.data;
  },

  update: async (id: string, data: BookRequest): Promise<Book> => {
    const response = await api.put(`/books/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/books/${id}`);
  },
};