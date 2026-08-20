import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import WalletBalance from './components/WalletBalance';
import P2PTransfer from './components/P2PTransfer';
import TransactionHistory from './components/TransactionHistory';
import PaymentAnalytics from './components/PaymentAnalytics';
import TwoFactorModal from './components/TwoFactorModal';
import FraudAlertBanner from './components/FraudAlertBanner';
import PaymentGatewayModal from './components/PaymentGatewayModal';
import SecuritySettings from './components/SecuritySettings';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [wallet, setWallet] = useState({ balance: 5240.00, currency: 'USD' });
  const [user, setUser] = useState({ username: 'Alex Dev', email: 'alex@example.com', twoFactorEnabled: true });
  const [transactions, setTransactions] = useState([]);
  const [fraudAlert, setFraudAlert] = useState(null);

  // Modals state
  const [is2FaOpen, setIs2FaOpen] = useState(false);
  const [pendingTransfer, setPendingTransfer] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const [isGatewayOpen, setIsGatewayOpen] = useState(false);
  const [gatewayMode, setGatewayMode] = useState('deposit'); // 'deposit' or 'withdraw'

  // Fetch Wallet & Transactions
  const refreshData = () => {
    fetch('/api/wallet')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setWallet(data.wallet);
          setUser(data.user);
        }
      })
      .catch(err => console.error('Error fetching wallet:', err));

    fetch('/api/transactions')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setTransactions(data.transactions);
        }
      })
      .catch(err => console.error('Error fetching transactions:', err));
  };

  useEffect(() => {
    refreshData();
  }, []);

  // Step 1: Initiate P2P Transfer (Evaluate Fraud Risk)
  const handleInitiateTransfer = ({ recipientName, amount }) => {
    setFraudAlert(null);
    setIsProcessing(true);

    fetch('/api/transfer/evaluate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ recipientName, amount })
    })
      .then(res => res.json())
      .then(data => {
        setIsProcessing(false);

        if (!data.success && data.isFraudBlocked) {
          // Fraud Alert triggered!
          setFraudAlert(data.fraudAssessment);
          return;
        }

        if (!data.success) {
          alert(data.message || 'Transfer failed');
          return;
        }

        // Fraud check passed! If 2FA enabled, open modal, otherwise execute immediately
        const transferObj = { recipientName, amount };
        setPendingTransfer(transferObj);

        if (user.twoFactorEnabled) {
          setIs2FaOpen(true);
        } else {
          executeTransfer(transferObj, '123456');
        }
      })
      .catch(err => {
        setIsProcessing(false);
        alert('Server error evaluating transfer');
      });
  };

  // Step 2: Execute P2P Transfer with 2FA code
  const executeTransfer = (transferObj, code, callback) => {
    fetch('/api/transfer/execute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        recipientName: transferObj.recipientName,
        amount: transferObj.amount,
        twoFaCode: code
      })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setWallet({ ...wallet, balance: data.newBalance });
          setIs2FaOpen(false);
          setPendingTransfer(null);
          refreshData();
          if (callback) callback(null);
        } else {
          if (callback) callback(data.message || '2FA verification failed');
        }
      })
      .catch(err => {
        if (callback) callback('Server execution error');
      });
  };

  const handleOpenGateway = (mode) => {
    setGatewayMode(mode);
    setIsGatewayOpen(true);
  };

  const handleGatewaySuccess = (newBalance) => {
    if (newBalance !== undefined) {
      setWallet({ ...wallet, balance: newBalance });
    }
    refreshData();
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Layout */}
      <div className="main-layout">
        <Header
          user={user}
          title={
            activeTab === 'dashboard' ? 'Overview Dashboard' :
            activeTab === 'transactions' ? 'Transaction History' :
            activeTab === 'analytics' ? 'Payment Analytics & Insights' :
            activeTab === 'security' ? 'Security & Two-Factor Authentication' :
            'Payment Gateway API Sandbox'
          }
        />

        <main className="content-body">
          {/* Active Fraud Alert Banner */}
          <FraudAlertBanner alert={fraudAlert} onDismiss={() => setFraudAlert(null)} />

          {/* Tab Views */}
          {activeTab === 'dashboard' && (
            <>
              <div className="grid-2">
                <WalletBalance
                  balance={wallet.balance}
                  currency={wallet.currency}
                  onOpenGateway={handleOpenGateway}
                />
                <P2PTransfer
                  onInitiateTransfer={handleInitiateTransfer}
                  isProcessing={isProcessing}
                />
              </div>
              <TransactionHistory transactions={transactions} />
            </>
          )}

          {activeTab === 'transactions' && (
            <TransactionHistory transactions={transactions} />
          )}

          {activeTab === 'analytics' && (
            <PaymentAnalytics />
          )}

          {activeTab === 'security' && (
            <SecuritySettings
              user={user}
              onToggle2FA={(enabled) => setUser({ ...user, twoFactorEnabled: enabled })}
            />
          )}

          {activeTab === 'gateway' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="card">
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.75rem' }}>
                  💳 Simulated Payment Gateway API (Stripe / PayPal Integration)
                </h3>
                <p style={{ fontSize: '0.9rem', color: '#4b5563', marginBottom: '1.5rem' }}>
                  Test processing online card payments for wallet deposits or initiating bank payouts via REST endpoints.
                </p>

                <div className="card-actions" style={{ maxWidth: '400px' }}>
                  <button className="btn btn-primary btn-full" onClick={() => handleOpenGateway('deposit')}>
                    Test Credit Card Top-up
                  </button>
                  <button className="btn btn-outline btn-full" onClick={() => handleOpenGateway('withdraw')}>
                    Test Bank Payout
                  </button>
                </div>
              </div>

              <TransactionHistory transactions={transactions} />
            </div>
          )}
        </main>
      </div>

      {/* Modals */}
      <TwoFactorModal
        isOpen={is2FaOpen}
        onClose={() => setIs2FaOpen(false)}
        transferData={pendingTransfer}
        onVerify={(code, callback) => executeTransfer(pendingTransfer, code, callback)}
      />

      <PaymentGatewayModal
        isOpen={isGatewayOpen}
        mode={gatewayMode}
        onClose={() => setIsGatewayOpen(false)}
        onSuccess={handleGatewaySuccess}
      />
    </div>
  );
}
