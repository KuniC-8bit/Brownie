import { createContext, useState, useCallback } from 'react';
import { transactionAPI, categoryAPI } from '../utils/api';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTransactions = useCallback(async (filters = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await transactionAPI.getAll(filters);
      setTransactions(response.data.data);
      return response.data;
    } catch (err) {
      setError(err.message);
      console.error('Error fetching transactions:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchCategories = useCallback(async (filters = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await categoryAPI.getAll(filters);
      setCategories(response.data.data);
      return response.data;
    } catch (err) {
      setError(err.message);
      console.error('Error fetching categories:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const value = {
    transactions,
    setTransactions,
    categories,
    setCategories,
    loading,
    error,
    fetchTransactions,
    fetchCategories
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
