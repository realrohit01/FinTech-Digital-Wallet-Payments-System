import React from 'react';
import { ShieldCheck, UserCheck } from 'lucide-react';

export default function Header({ user, title }) {
  return (
    <header className="top-header">
      <h1 className="page-title">{title}</h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div className="user-badge">
          <UserCheck style={{ width: 18, height: 18, color: '#00d294' }} />
          <span>{user?.username || 'Alex Dev'}</span>
        </div>
        {user?.twoFactorEnabled && (
          <span className="badge badge-completed" style={{ gap: '0.4rem' }}>
            <ShieldCheck style={{ width: 14, height: 14 }} /> 2FA Active
          </span>
        )}
      </div>
    </header>
  );
}
