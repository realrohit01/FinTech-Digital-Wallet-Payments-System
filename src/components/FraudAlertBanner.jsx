import React from 'react';
import { AlertTriangle, ShieldX, X } from 'lucide-react';

export default function FraudAlertBanner({ alert, onDismiss }) {
  if (!alert) return null;

  const isBlocked = alert.action === 'BLOCKED' || alert.riskScore >= 70;

  return (
    <div className={`fraud-alert-box ${isBlocked ? '' : 'warning-type'}`}>
      <div style={{ color: isBlocked ? '#ef4444' : '#f59e0b', paddingTop: '2px' }}>
        {isBlocked ? <ShieldX style={{ width: 24, height: 24 }} /> : <AlertTriangle style={{ width: 24, height: 24 }} />}
      </div>

      <div style={{ flex: 1 }}>
        <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: isBlocked ? '#991b1b' : '#b45309', marginBottom: '0.2rem' }}>
          {isBlocked ? '⚠️ Transaction Blocked by Fraud Detection' : '⚡ Suspicious Activity Flagged'}
        </h4>
        <p style={{ fontSize: '0.85rem', color: isBlocked ? '#7f1d1d' : '#78350f', lineHeight: '1.4' }}>
          {alert.reason || 'Unusual pattern detected for this payment request.'}
        </p>
        <div style={{ marginTop: '0.5rem', display: 'flex', gap: '1rem', fontSize: '0.75rem', fontWeight: 600 }}>
          <span>Risk Score: <strong>{alert.riskScore}/100</strong></span>
          <span>Action: <strong>{alert.action}</strong></span>
        </div>
      </div>

      {onDismiss && (
        <button onClick={onDismiss} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af' }}>
          <X style={{ width: 18, height: 18 }} />
        </button>
      )}
    </div>
  );
}
