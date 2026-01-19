import React, { useState } from 'react';
import { receiptAPI } from '../utils/api';
import thai from '../utils/translations';
import '../styles/ReceiptUpload.css';

const ReceiptUpload = ({ onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleUpload = async (file) => {
    if (!file) return;

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await receiptAPI.upload(file);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        if (onSuccess) onSuccess(response.data.data);
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleUpload(files[0]);
    }
  };

  const handleChange = (e) => {
    const files = e.target.files;
    if (files && files[0]) {
      handleUpload(files[0]);
    }
  };

  return (
    <div className="receipt-upload">
      <h2>{thai.uploadReceipt}</h2>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">อัปโหลดสำเร็จ!</div>}

      <div
        className={`upload-area ${dragActive ? 'active' : ''} ${loading ? 'loading' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          id="receipt-input"
          onChange={handleChange}
          accept="image/*,.pdf"
          disabled={loading}
          style={{ display: 'none' }}
        />
        <label htmlFor="receipt-input" className="upload-label">
          <div className="upload-icon">📸</div>
          <p>
            {loading ? thai.processing : 'ลากรูปใบเสร็จมาที่นี่ หรือ คลิกเลือก'}
          </p>
          <small>รองรับไฟล์ JPG, PNG, PDF (สูงสุด 50MB)</small>
        </label>
      </div>
    </div>
  );
};

export default ReceiptUpload;
