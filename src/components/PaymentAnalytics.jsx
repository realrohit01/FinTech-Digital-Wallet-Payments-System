import React, { useEffect, useState } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { DollarSign, ShieldAlert, ArrowDownLeft, ArrowUpRight } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

export default function PaymentAnalytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/analytics')
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          setData(json);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Analytics fetch error:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>Loading payment analytics...</div>;
  }

  const summary = data?.summary || { totalSent: 0, totalReceived: 0, netCashFlow: 0, fraudPreventedAmount: 0 };
  const categories = data?.categoryTotals || {};
  const monthly = data?.recentMonthlyVolume || [];

  const barData = {
    labels: monthly.map(m => m.month),
    datasets: [
      {
        label: 'Received Inflow ($)',
        data: monthly.map(m => m.received),
        backgroundColor: '#10b981'
      },
      {
        label: 'Sent Outflow ($)',
        data: monthly.map(m => m.sent),
        backgroundColor: '#ef4444'
      }
    ]
  };

  const doughnutData = {
    labels: Object.keys(categories),
    datasets: [
      {
        data: Object.values(categories),
        backgroundColor: ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ec4899', '#64748b']
      }
    ]
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* 4 KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: '#ecfdf5', color: '#10b981', padding: '0.85rem', borderRadius: '12px' }}>
            <ArrowDownLeft style={{ width: 24, height: 24 }} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>Total Received</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800 }}>${summary.totalReceived.toFixed(2)}</div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: '#fef2f2', color: '#ef4444', padding: '0.85rem', borderRadius: '12px' }}>
            <ArrowUpRight style={{ width: 24, height: 24 }} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>Total Sent</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800 }}>${summary.totalSent.toFixed(2)}</div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: '#eff6ff', color: '#3b82f6', padding: '0.85rem', borderRadius: '12px' }}>
            <DollarSign style={{ width: 24, height: 24 }} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>Net Cash Flow</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: summary.netCashFlow >= 0 ? '#10b981' : '#ef4444' }}>
              ${summary.netCashFlow.toFixed(2)}
            </div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: '#fffbe6', color: '#f59e0b', padding: '0.85rem', borderRadius: '12px' }}>
            <ShieldAlert style={{ width: 24, height: 24 }} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>Fraud Savings</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#d97706' }}>
              ${summary.fraudPreventedAmount.toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      {/* Visual Charts */}
      <div className="grid-2">
        <div className="card">
          <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem' }}>Monthly Cash Flow Volume</h4>
          <Bar data={barData} options={{ responsive: true, plugins: { legend: { position: 'bottom' } } }} />
        </div>

        <div className="card">
          <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem' }}>Expense Categories Breakdown</h4>
          <div style={{ maxWidth: '280px', margin: '0 auto' }}>
            <Doughnut data={doughnutData} options={{ responsive: true, plugins: { legend: { position: 'bottom' } } }} />
          </div>
        </div>
      </div>
    </div>
  );
}
