import React from 'react';
import { Link } from 'react-router-dom';
import thai from '../utils/translations';
import '../styles/Navigation.css';

const Navigation = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          💰 Expense Tracker
        </Link>
        <div className="navbar-menu">
          <Link to="/" className="nav-link">{thai.dashboard}</Link>
          <Link to="/transactions" className="nav-link">{thai.transactions}</Link>
          <Link to="/receipts" className="nav-link">{thai.receipts}</Link>
          <Link to="/categories" className="nav-link">{thai.categories}</Link>
          <Link to="/reports" className="nav-link">{thai.reports}</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
