import React, { useState } from 'react';
import { useCategories } from '../hooks/useCategories';
import thai from '../utils/translations';
import '../styles/CategoryPage.css';

const CategoryPage = () => {
  const { categories, addCategory, updateCategory, deleteCategory, loading } = useCategories();
  const [formData, setFormData] = useState({
    name: '',
    nameTh: '',
    description: '',
    color: '#3498db',
    type: 'expense'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addCategory(formData);
      setFormData({
        name: '',
        nameTh: '',
        description: '',
        color: '#3498db',
        type: 'expense'
      });
    } catch (error) {
      console.error('Error adding category:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('ลบหมวดหมู่นี้?')) {
      try {
        await deleteCategory(id);
      } catch (error) {
        console.error('Error deleting category:', error);
      }
    }
  };

  const expenseCategories = categories.filter(cat => cat.type === 'expense');
  const incomeCategories = categories.filter(cat => cat.type === 'income');

  return (
    <div className="category-page">
      <div className="form-section">
        <h2>{thai.addCategory}</h2>
        <form onSubmit={handleSubmit} className="category-form">
          <div className="form-group">
            <label>{thai.categoryName} (English) *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>{thai.categoryNameTh} *</label>
            <input
              type="text"
              name="nameTh"
              value={formData.nameTh}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>คำอธิบาย</label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>{thai.type} *</label>
            <select name="type" value={formData.type} onChange={handleChange}>
              <option value="expense">{thai.expense}</option>
              <option value="income">{thai.income}</option>
            </select>
          </div>

          <div className="form-group">
            <label>สี</label>
            <input
              type="color"
              name="color"
              value={formData.color}
              onChange={handleChange}
            />
          </div>

          <button type="submit" disabled={loading}>
            {thai.add}
          </button>
        </form>
      </div>

      <div className="categories-section">
        <h2>หมวดหมู่รายจ่าย</h2>
        <div className="categories-grid">
          {expenseCategories.map(cat => (
            <div key={cat._id} className="category-card" style={{ borderColor: cat.color }}>
              <h3>{cat.nameTh}</h3>
              <p>{cat.description}</p>
              <button 
                className="delete-btn"
                onClick={() => handleDelete(cat._id)}
              >
                {thai.delete}
              </button>
            </div>
          ))}
        </div>

        <h2>หมวดหมู่รายรับ</h2>
        <div className="categories-grid">
          {incomeCategories.map(cat => (
            <div key={cat._id} className="category-card" style={{ borderColor: cat.color }}>
              <h3>{cat.nameTh}</h3>
              <p>{cat.description}</p>
              <button 
                className="delete-btn"
                onClick={() => handleDelete(cat._id)}
              >
                {thai.delete}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
