import { useState, useEffect, useCallback } from 'react';
import { BorrowRecord, PageResponse } from '../types';
import { borrowService } from '../services/borrowService';

export const useMyBorrows = (page = 0, size = 10) => {
  const [borrows, setBorrows] = useState<BorrowRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);

  const fetchBorrows = useCallback(async () => {
    try {
      setLoading(true);
      const response: PageResponse<BorrowRecord> = await borrowService.getMyBorrows(page, size);
      setBorrows(response.content);
      setTotalPages(response.totalPages);
      setTotalElements(response.totalElements);
    } catch {
      setError('Failed to load borrow records');
    } finally {
      setLoading(false);
    }
  }, [page, size]);

  useEffect(() => {
    fetchBorrows();
  }, [fetchBorrows]);

  return { borrows, loading, error, totalPages, totalElements, refetch: fetchBorrows };
};