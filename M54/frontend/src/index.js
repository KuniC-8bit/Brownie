import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import DashboardPage from './pages/DashboardPage';
import TransactionPage from './pages/TransactionPage';
import ReceiptPage from './pages/ReceiptPage';
import CategoryPage from './pages/CategoryPage';
import ReportPage from './pages/ReportPage';
import './styles/index.css';

function App() {
  return (
    <Router>
      <Navigation />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/transactions" element={<TransactionPage />} />
          <Route path="/receipts" element={<ReceiptPage />} />
          <Route path="/categories" element={<CategoryPage />} />
          <Route path="/reports" element={<ReportPage />} />
        </Routes>
      </main>
    </Router>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
