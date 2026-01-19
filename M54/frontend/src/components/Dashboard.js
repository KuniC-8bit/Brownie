import React, { useState, useEffect } from 'react';
import { reportAPI } from '../utils/api';
import { Bar, Pie, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import thai from '../utils/translations';
import '../styles/Dashboard.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [categoryReport, setCategoryReport] = useState(null);
  const [monthlyReport, setMonthlyReport] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [summaryRes, categoryRes, monthlyRes] = await Promise.all([
        reportAPI.getSummary(),
        reportAPI.getByCategory(),
        reportAPI.getMonthly({ year: new Date().getFullYear() })
      ]);

      setSummary(summaryRes.data.data);
      setCategoryReport(categoryRes.data.data);
      setMonthlyReport(monthlyRes.data.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const categoryChartData = {
    labels: categoryReport?.map(item => item.categoryInfo?.nameTh || 'Unknown') || [],
    datasets: [{
      label: thai.totalExpense,
      data: categoryReport?.map(item => item.total) || [],
      backgroundColor: 'rgba(255, 99, 132, 0.6)'
    }]
  };

  const monthlyChartData = {
    labels: ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'],
    datasets: [
      {
        label: thai.totalIncome,
        data: Array(12).fill(0),
        borderColor: 'rgba(75, 192, 75, 1)',
        backgroundColor: 'rgba(75, 192, 75, 0.1)',
        tension: 0.4
      },
      {
        label: thai.totalExpense,
        data: Array(12).fill(0),
        borderColor: 'rgba(255, 99, 132, 1)',
        backgroundColor: 'rgba(255, 99, 132, 0.1)',
        tension: 0.4
      }
    ]
  };

  if (loading) {
    return <div className="loading">{thai.loading}</div>;
  }

  return (
    <div className="dashboard">
      <h1>📊 {thai.dashboard}</h1>

      <div className="summary-cards">
        <div className="card income">
          <h3>{thai.totalIncome}</h3>
          <p>฿{summary?.income?.toFixed(2) || '0.00'}</p>
        </div>
        <div className="card expense">
          <h3>{thai.totalExpense}</h3>
          <p>฿{summary?.expense?.toFixed(2) || '0.00'}</p>
        </div>
        <div className="card balance">
          <h3>{thai.balance}</h3>
          <p>฿{summary?.balance?.toFixed(2) || '0.00'}</p>
        </div>
      </div>

      <div className="charts-container">
        <div className="chart">
          <h3>รายจ่ายตามหมวดหมู่</h3>
          {categoryReport && categoryReport.length > 0 ? (
            <Bar data={categoryChartData} options={{ responsive: true }} />
          ) : (
            <p>{thai.noData}</p>
          )}
        </div>

        <div className="chart">
          <h3>รายรับ-รายจ่ายรายเดือน</h3>
          <Line data={monthlyChartData} options={{ responsive: true }} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
