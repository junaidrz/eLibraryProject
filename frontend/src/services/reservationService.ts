import api from './api';
import { Reservation, PageResponse } from '../types';

export const reservationService = {
  createReservation: async (bookId: string): Promise<Reservation> => {
    const response = await api.post('/reservations', { bookId });
    return response.data;
  },

  cancelReservation: async (id: string): Promise<void> => {
    await api.delete(`/reservations/${id}`);
  },

  getMyReservations: async (page = 0, size = 10): Promise<PageResponse<Reservation>> => {
    const response = await api.get(`/reservations/my?page=${page}&size=${size}`);
    return response.data;
  },

  getActiveReservations: async (bookId: string): Promise<Reservation[]> => {
    const response = await api.get(`/reservations/book/${bookId}/active`);
    return response.data;
  },
};