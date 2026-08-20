import React from 'react';
import { LayoutDashboard, ArrowLeftRight, PieChart, ShieldCheck, CreditCard } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const navs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transaction History', icon: ArrowLeftRight },
    { id: 'analytics', label: 'Payment Analytics', icon: PieChart },
    { id: 'security', label: '2FA & Security', icon: ShieldCheck },
    { id: 'gateway', label: 'Payment Gateway API', icon: CreditCard }
  ];

  return (
    <aside class="sidebar">
      <div class="brand">
        <CreditCard style={{ width: 28, height: 28 }} />
        <span>PayWallet</span>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        {navs.map((nav) => {
          const Icon = nav.icon;
          return (
            <button
              key={nav.id}
              onClick={() => setActiveTab(nav.id)}
              className={`nav-item ${activeTab === nav.id ? 'active' : ''}`}
              style={{ width: '100%', textAlign: 'left', border: 'none', background: 'none' }}
            >
              <Icon />
              <span>{nav.label}</span>
            </button>
          );
        })}
      </nav>

      <div style={{ marginTop: 'auto', padding: '1rem 0.5rem', borderTop: '1px solid #1f2937' }}>
        <p style={{ fontSize: '0.75rem', color: '#6b7280' }}>FinTech Secure Wallet v2.0</p>
        <p style={{ fontSize: '0.7rem', color: '#00d294', marginTop: '0.25rem' }}>● Postgres & API Active</p>
      </div>
    </aside>
  );
}
