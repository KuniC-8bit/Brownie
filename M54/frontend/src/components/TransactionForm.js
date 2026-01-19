import React, { useState } from 'react';
import { transactionAPI } from '../utils/api';
import thai from '../utils/translations';
import '../styles/TransactionForm.css';

const TransactionForm = ({ onSuccess, categories }) => {
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    type: 'expense',
    category: '',
    date: new Date().toISOString().split('T')[0],
    paymentMethod: 'cash',
    notes: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await transactionAPI.create({
        ...formData,
        amount: parseFloat(formData.amount)
      });

      setFormData({
        description: '',
        amount: '',
        type: 'expense',
        category: '',
        date: new Date().toISOString().split('T')[0],
        paymentMethod: 'cash',
        notes: ''
      });

      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredCategories = categories.filter(cat => cat.type === formData.type);

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <h2>{thai.addTransaction}</h2>

      {error && <div className="error-message">{error}</div>}

      <div className="form-group">
        <label>{thai.type}</label>
        <select name="type" value={formData.type} onChange={handleChange}>
          <option value="expense">{thai.expense}</option>
          <option value="income">{thai.income}</option>
        </select>
      </div>

      <div className="form-group">
        <label>{thai.description} *</label>
        <input
          type="text"
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          placeholder="รายละเอียด"
        />
      </div>

      <div className="form-group">
        <label>{thai.amount} *</label>
        <input
          type="number"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          required
          placeholder="0.00"
          step="0.01"
        />
      </div>

      <div className="form-group">
        <label>{thai.category} *</label>
        <select name="category" value={formData.category} onChange={handleChange} required>
          <option value="">เลือกหมวดหมู่</option>
          {filteredCategories.map(cat => (
            <option key={cat._id} value={cat._id}>{cat.nameTh}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>{thai.date}</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>{thai.paymentMethod}</label>
        <select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange}>
          <option value="cash">เงินสด</option>
          <option value="credit_card">บัตรเครดิต</option>
          <option value="debit_card">บัตรเดบิต</option>
          <option value="bank_transfer">โอนธนาคาร</option>
          <option value="other">อื่นๆ</option>
        </select>
      </div>

      <div className="form-group">
        <label>{thai.notes}</label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows="3"
          placeholder="หมายเหตุ"
        />
      </div>

      <button type="submit" disabled={loading}>
        {loading ? thai.loading : thai.save}
      </button>
    </form>
  );
};

export default TransactionForm;
