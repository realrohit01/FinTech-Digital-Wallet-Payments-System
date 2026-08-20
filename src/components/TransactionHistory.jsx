import React, { useState } from 'react';
import { Search, Download, ArrowUpRight, ArrowDownLeft, ShieldAlert } from 'lucide-react';

export default function TransactionHistory({ transactions = [] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('ALL');

  const filtered = transactions.filter(t => {
    const matchesSearch = t.recipientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'ALL' || t.type === filterType;
    return matchesSearch && matchesType;
  });

  const exportCSV = () => {
    const headers = ['ID,Recipient/Description,Amount,Type,Status,Date\n'];
    const rows = filtered.map(t =>
      `"${t.id}","${t.recipientName}","${t.amount}","${t.type}","${t.status}","${t.createdAt}"`
    );
    const blob = new Blob([headers.concat(rows).join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transactions_export_${Date.now()}.csv`;
    a.click();
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Transaction History</h3>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative' }}>
            <Search style={{ width: 16, height: 16, position: 'absolute', left: '10px', top: '10px', color: '#9ca3af' }} />
            <input
              type="text"
              className="input-field"
              style={{ paddingLeft: '32px', width: '200px', height: '36px', fontSize: '0.85rem' }}
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            className="input-field"
            style={{ width: '150px', height: '36px', fontSize: '0.85rem', padding: '0 0.5rem' }}
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="ALL">All Types</option>
            <option value="P2P_TRANSFER">P2P Transfers</option>
            <option value="DEPOSIT">Deposits</option>
            <option value="WITHDRAWAL">Withdrawals</option>
            <option value="PAYMENT_GATEWAY">Payment Gateway</option>
          </select>

          <button className="btn btn-outline" style={{ height: '36px', fontSize: '0.85rem', padding: '0 0.85rem' }} onClick={exportCSV}>
            <Download style={{ width: 14, height: 14 }} /> Export CSV
          </button>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #f3f4f6', color: '#6b7280', fontSize: '0.8rem', textTransform: 'uppercase' }}>
              <th style={{ padding: '0.75rem 0.5rem' }}>Transaction</th>
              <th style={{ padding: '0.75rem 0.5rem' }}>Type</th>
              <th style={{ padding: '0.75rem 0.5rem' }}>Date</th>
              <th style={{ padding: '0.75rem 0.5rem' }}>Status</th>
              <th style={{ padding: '0.75rem 0.5rem', textAlign: 'right' }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: '#9ca3af' }}>
                  No transactions found.
                </td>
              </tr>
            ) : (
              filtered.map((t) => {
                const isPositive = t.type === 'DEPOSIT';
                const formattedDate = new Date(t.createdAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                });

                return (
                  <tr key={t.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                    <td style={{ padding: '1rem 0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: '50%',
                          background: isPositive ? '#ecfdf5' : '#fef2f2',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: isPositive ? '#10b981' : '#ef4444'
                        }}>
                          {isPositive ? <ArrowDownLeft style={{ width: 18, height: 18 }} /> : <ArrowUpRight style={{ width: 18, height: 18 }} />}
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, color: '#111827' }}>{t.recipientName}</div>
                          <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>ID: {t.id}</div>
                        </div>
                      </div>
                    </td>

                    <td style={{ padding: '1rem 0.5rem', color: '#4b5563', fontSize: '0.85rem' }}>
                      {t.type.replace('_', ' ')}
                    </td>

                    <td style={{ padding: '1rem 0.5rem', color: '#6b7280', fontSize: '0.85rem' }}>
                      {formattedDate}
                    </td>

                    <td style={{ padding: '1rem 0.5rem' }}>
                      <span className={`badge ${t.status === 'COMPLETED' ? 'badge-completed' : 'badge-blocked'}`}>
                        {t.status}
                      </span>
                    </td>

                    <td style={{ padding: '1rem 0.5rem', textAlign: 'right', fontWeight: 700, fontSize: '1rem', color: isPositive ? '#10b981' : '#111827' }}>
                      {isPositive ? '+' : '-'}${parseFloat(t.amount).toFixed(2)}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
