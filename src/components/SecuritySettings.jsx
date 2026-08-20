import React, { useState } from 'react';
import { ShieldAlert, KeyRound, CheckCircle2, Lock } from 'lucide-react';

export default function SecuritySettings({ user, onToggle2FA }) {
  const [twoFaActive, setTwoFaActive] = useState(user?.twoFactorEnabled ?? true);
  const [saving, setSaving] = useState(false);

  const handleToggle = () => {
    setSaving(true);
    const nextState = !twoFaActive;
    fetch('/api/2fa/toggle', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ enabled: nextState })
    })
      .then(res => res.json())
      .then(data => {
        setSaving(false);
        if (data.success) {
          setTwoFaActive(data.twoFactorEnabled);
          if (onToggle2FA) onToggle2FA(data.twoFactorEnabled);
        }
      })
      .catch(() => setSaving(false));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* 2FA Card */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <KeyRound style={{ width: 20, height: 20, color: '#00d294' }} /> Two-Factor Authentication (2FA)
            </h3>
            <p style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.25rem' }}>
              Require a 6-digit verification code when initiating peer-to-peer transfers or withdrawing funds.
            </p>
          </div>

          <button
            onClick={handleToggle}
            className={`btn ${twoFaActive ? 'btn-primary' : 'btn-outline'}`}
            disabled={saving}
          >
            {twoFaActive ? '2FA Enabled ✓' : 'Enable 2FA'}
          </button>
        </div>

        <div style={{ marginTop: '1.25rem', paddingTop: '1.25rem', borderTop: '1px solid #f3f4f6', display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#374151' }}>
            <CheckCircle2 style={{ width: 16, height: 16, color: '#10b981' }} /> Default Verification Passcode: <strong>123456</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#374151' }}>
            <Lock style={{ width: 16, height: 16, color: '#3b82f6' }} /> TOTP Algorithm: SHA-256
          </div>
        </div>
      </div>

      {/* Fraud Engine Rules Card */}
      <div className="card">
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <ShieldAlert style={{ width: 20, height: 20, color: '#f59e0b' }} /> Active Fraud Detection Rules Engine
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ padding: '0.85rem', background: '#f9fafb', borderRadius: '10px', borderLeft: '4px solid #ef4444' }}>
            <strong style={{ fontSize: '0.9rem', color: '#111827' }}>1. High-Value Threshold Rule (&gt; $2,000.00)</strong>
            <p style={{ fontSize: '0.8rem', color: '#6b7280' }}>
              Transfers exceeding $2,000 automatically trigger high risk score (85+) and block execution to prevent unauthorized draining of funds.
            </p>
          </div>

          <div style={{ padding: '0.85rem', background: '#f9fafb', borderRadius: '10px', borderLeft: '4px solid #f59e0b' }}>
            <strong style={{ fontSize: '0.9rem', color: '#111827' }}>2. Velocity Frequency Check</strong>
            <p style={{ fontSize: '0.8rem', color: '#6b7280' }}>
              Detects multiple transaction attempts within a 45-second window to prevent automated bot activity or duplicate charges.
            </p>
          </div>

          <div style={{ padding: '0.85rem', background: '#f9fafb', borderRadius: '10px', borderLeft: '4px solid #3b82f6' }}>
            <strong style={{ fontSize: '0.9rem', color: '#111827' }}>3. Balance Depletion Heuristic</strong>
            <p style={{ fontSize: '0.8rem', color: '#6b7280' }}>
              Flags transfers that attempt to move over 80% of total available wallet balance in a single request.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
