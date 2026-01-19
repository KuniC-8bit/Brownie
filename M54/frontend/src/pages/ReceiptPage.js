import React, { useState, useEffect } from 'react';
import ReceiptUpload from '../components/ReceiptUpload';
import { receiptAPI } from '../utils/api';
import thai from '../utils/translations';
import '../styles/ReceiptPage.css';

const ReceiptPage = () => {
  const [receipts, setReceipts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchReceipts();
  }, []);

  const fetchReceipts = async () => {
    setLoading(true);
    try {
      const response = await receiptAPI.getAll({ limit: 100 });
      setReceipts(response.data.data);
    } catch (error) {
      console.error('Error fetching receipts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('ลบใบเสร็จนี้?')) {
      try {
        await receiptAPI.delete(id);
        setReceipts(receipts.filter(r => r._id !== id));
      } catch (error) {
        console.error('Error deleting receipt:', error);
      }
    }
  };

  return (
    <div className="receipt-page">
      <ReceiptUpload onSuccess={fetchReceipts} />

      <div className="receipts-list">
        <h2>ใบเสร็จทั้งหมด</h2>
        {loading ? (
          <div className="loading">{thai.loading}</div>
        ) : receipts.length === 0 ? (
          <div className="no-data">{thai.noData}</div>
        ) : (
          <div className="receipts-grid">
            {receipts.map((receipt) => (
              <div key={receipt._id} className="receipt-card">
                <div className="receipt-info">
                  <h3>{receipt.filename}</h3>
                  <p>วันที่อัปโหลด: {new Date(receipt.uploadedAt).toLocaleDateString('th-TH')}</p>
                  <p>สถานะ: <span className={`status ${receipt.ocrStatus}`}>{receipt.ocrStatus}</span></p>
                  {receipt.extractedData && (
                    <div className="extracted-data">
                      <p>จำนวนเงิน: ฿{receipt.extractedData.total}</p>
                      <p>ร้านค้า: {receipt.extractedData.vendor}</p>
                    </div>
                  )}
                </div>
                <button 
                  className="delete-btn" 
                  onClick={() => handleDelete(receipt._id)}
                >
                  {thai.delete}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReceiptPage;
