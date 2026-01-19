import React, { useState, useEffect } from 'react';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import { useTransactions } from '../hooks/useTransactions';
import { useCategories } from '../hooks/useCategories';
import '../styles/TransactionPage.css';

const TransactionPage = () => {
  const { transactions, loading, deleteTransaction, fetchTransactions } = useTransactions();
  const { categories, fetchCategories } = useCategories();

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAddTransaction = () => {
    fetchTransactions();
  };

  const handleDelete = async (id) => {
    if (window.confirm('คุณแน่ใจหรือว่าต้องการลบ?')) {
      await deleteTransaction(id);
    }
  };

  return (
    <div className="transaction-page">
      <div className="form-section">
        <TransactionForm onSuccess={handleAddTransaction} categories={categories} />
      </div>
      <div className="list-section">
        <TransactionList 
          transactions={transactions} 
          onDelete={handleDelete}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default TransactionPage;
