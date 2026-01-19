import React from 'react';
import { format } from 'date-fns';
import { th } from 'date-fns/locale';
import thai from '../utils/translations';
import '../styles/TransactionList.css';

const TransactionList = ({ transactions, onDelete, loading }) => {
  if (loading) {
    return <div className="loading">{thai.loading}</div>;
  }

  if (!transactions || transactions.length === 0) {
    return <div className="no-data">{thai.noData}</div>;
  }

  return (
    <div className="transaction-list">
      <h2>{thai.transactions}</h2>
      <div className="transactions-table">
        <table>
          <thead>
            <tr>
              <th>{thai.date}</th>
              <th>{thai.description}</th>
              <th>{thai.category}</th>
              <th>{thai.amount}</th>
              <th>{thai.type}</th>
              <th>การกระทำ</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction._id} className={transaction.type}>
                <td>{format(new Date(transaction.date), 'dd MMM yyyy', { locale: th })}</td>
                <td>{transaction.description}</td>
                <td>{transaction.category?.nameTh}</td>
                <td className="amount">
                  {transaction.type === 'income' ? '+' : '-'}
                  ฿{transaction.amount.toFixed(2)}
                </td>
                <td>
                  <span className={`badge ${transaction.type}`}>
                    {transaction.type === 'income' ? thai.income : thai.expense}
                  </span>
                </td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => onDelete(transaction._id)}
                  >
                    {thai.delete}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionList;
