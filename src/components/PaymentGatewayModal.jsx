import React, { useState } from 'react';
import { CreditCard, Landmark, X, CheckCircle } from 'lucide-react';

export default function PaymentGatewayModal({ isOpen, mode = 'deposit', onClose, onSuccess }) {
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [bankAccount, setBankAccount] = useState('');
  const [amount, setAmount] = useState('');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const isDeposit = mode === 'deposit';

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    setProcessing(true);

    const endpoint = isDeposit ? '/api/gateway/deposit' : '/api/gateway/withdraw';
    const payload = isDeposit
      ? { cardNumber, cardHolder, amount: numAmount }
      : { bankAccount, amount: numAmount };

    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(res => res.json())
      .then(data => {
        setProcessing(false);
        if (data.success) {
          setSuccessMsg(data.message);
          setTimeout(() => {
            onSuccess(data.newBalance);
            onClose();
          }, 1500);
        } else {
          setError(data.message || data.error || 'Payment Gateway error');
        }
      })
      .catch(err => {
        setProcessing(false);
        setError('Network error calling Payment Gateway API');
      });
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1.1rem' }}>
            {isDeposit ? <CreditCard style={{ width: 22, height: 22, color: '#00d294' }} /> : <Landmark style={{ width: 22, height: 22, color: '#3b82f6' }} />}
            {isDeposit ? 'Payment Gateway Deposit' : 'Bank Account Withdrawal'}
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280' }}>
            <X style={{ width: 20, height: 20 }} />
          </button>
        </div>

        {error && (
          <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '0.65rem', borderRadius: '8px', fontSize: '0.85rem', marginBottom: '1rem' }}>
            {error}
          </div>
        )}

        {successMsg ? (
          <div style={{ padding: '2rem 1rem', textAlign: 'center', color: '#10b981' }}>
            <CheckCircle style={{ width: 48, height: 48, margin: '0 auto 1rem auto' }} />
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{successMsg}</h4>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {isDeposit ? (
              <>
                <div className="form-group">
                  <label>Cardholder Name</label>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="Alex Dev"
                    value={cardHolder}
                    onChange={(e) => setCardHolder(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Card Number (Simulated Stripe Gateway)</label>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="4242 4242 4242 4242"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    required
                  />
                </div>
              </>
            ) : (
              <div className="form-group">
                <label>Destination Bank Account Number</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="ACCT-987654321"
                  value={bankAccount}
                  onChange={(e) => setBankAccount(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label>Amount ($ USD)</label>
              <input
                type="number"
                step="0.01"
                className="input-field"
                placeholder="100.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
              <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={processing}>
                {processing ? 'Processing Gateway API...' : isDeposit ? 'Deposit Funds' : 'Initiate Payout'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
