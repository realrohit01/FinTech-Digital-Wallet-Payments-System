import React, { useState } from 'react';
import { KeyRound, ShieldCheck, X } from 'lucide-react';

export default function TwoFactorModal({ isOpen, onClose, onVerify, transferData }) {
  const [code, setCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleVerify = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (code.trim().length !== 6) {
      setErrorMsg('Please enter a valid 6-digit authentication code.');
      return;
    }

    onVerify(code.trim(), (err) => {
      if (err) setErrorMsg(err);
    });
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1.1rem' }}>
            <KeyRound style={{ width: 22, height: 22, color: '#00d294' }} />
            Two-Factor Authentication
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280' }}>
            <X style={{ width: 20, height: 20 }} />
          </button>
        </div>

        <p style={{ fontSize: '0.875rem', color: '#4b5563', marginBottom: '1.25rem' }}>
          To confirm transferring <strong>${transferData?.amount?.toFixed(2)}</strong> to <strong>{transferData?.recipientName}</strong>, enter the 6-digit security code.
        </p>

        <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#166534', padding: '0.5rem 0.75rem', borderRadius: '8px', fontSize: '0.8rem', marginBottom: '1.25rem', textAlign: 'center' }}>
          💡 Test Verification Code: <strong>123456</strong>
        </div>

        {errorMsg && (
          <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '0.55rem 0.75rem', borderRadius: '8px', fontSize: '0.85rem', marginBottom: '1rem', textAlign: 'center' }}>
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleVerify}>
          <div className="form-group">
            <input
              type="text"
              maxLength={6}
              className="input-field otp-input"
              placeholder="------"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              autoFocus
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
            <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
              <ShieldCheck style={{ width: 18, height: 18 }} /> Verify & Authorize
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
