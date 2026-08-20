import React, { useState } from 'react';
import { Send, ShieldAlert } from 'lucide-react';

export default function P2PTransfer({ onInitiateTransfer, isProcessing }) {
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!recipient.trim()) {
      setErrorMsg('Please enter a recipient username or email');
      return;
    }
    const num = parseFloat(amount);
    if (isNaN(num) || num <= 0) {
      setErrorMsg('Please enter a valid amount greater than $0.00');
      return;
    }

    onInitiateTransfer({ recipientName: recipient.trim(), amount: num });
  };

  return (
    <div className="card">
      <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Send style={{ width: 20, height: 20, color: '#00d294' }} /> Send Money (P2P Transfer)
      </h3>

      {errorMsg && (
        <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '0.65rem 0.85rem', borderRadius: '8px', fontSize: '0.875rem', marginBottom: '1rem' }}>
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Recipient Handle or Email</label>
          <input
            type="text"
            className="input-field"
            placeholder="e.g. john_doe or john@example.com"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Amount ($ USD)</label>
          <input
            type="number"
            step="0.01"
            className="input-field"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <ShieldAlert style={{ width: 14, height: 14, color: '#f59e0b' }} />
          Transfers above $2,000 trigger automated fraud verification.
        </div>

        <button type="submit" className="btn btn-primary btn-full" disabled={isProcessing}>
          {isProcessing ? 'Evaluating Risk...' : 'Send Money Now'}
        </button>
      </form>
    </div>
  );
}
