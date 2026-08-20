import React from 'react';
import { Wallet, PlusCircle, ArrowUpRight, Lock } from 'lucide-react';

export default function WalletBalance({ balance, currency = 'USD', onOpenGateway }) {
  return (
    <div className="card balance-card-gradient">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="balance-title">Available Wallet Balance</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', color: '#00d294' }}>
          <Lock style={{ width: 14, height: 14 }} /> 256-bit Encrypted
        </span>
      </div>

      <div className="balance-amount">
        ${balance !== undefined ? balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00'}
        <span style={{ fontSize: '1rem', color: '#94a3b8', marginLeft: '0.5rem' }}>{currency}</span>
      </div>

      <div className="card-actions">
        <button className="btn btn-primary" onClick={() => onOpenGateway('deposit')}>
          <PlusCircle style={{ width: 18, height: 18 }} /> Add Funds
        </button>
        <button className="btn btn-secondary" onClick={() => onOpenGateway('withdraw')}>
          <ArrowUpRight style={{ width: 18, height: 18 }} /> Withdraw Bank
        </button>
      </div>
    </div>
  );
}
