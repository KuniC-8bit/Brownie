import { useState, useEffect } from 'react';
import { transactionAPI } from '../utils/api';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async (filters = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await transactionAPI.getAll(filters);
      setTransactions(response.data.data);
      return response.data;
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addTransaction = async (transactionData) => {
    try {
      const response = await transactionAPI.create(transactionData);
      setTransactions([response.data.data, ...transactions]);
      return response.data.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateTransaction = async (id, transactionData) => {
    try {
      const response = await transactionAPI.update(id, transactionData);
      setTransactions(transactions.map(trans => trans._id === id ? response.data.data : trans));
      return response.data.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteTransaction = async (id) => {
    try {
      await transactionAPI.delete(id);
      setTransactions(transactions.filter(trans => trans._id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return {
    transactions,
    loading,
    error,
    fetchTransactions,
    addTransaction,
    updateTransaction,
    deleteTransaction
  };
};
