# FinTech Digital Wallet & Peer-to-Peer (P2P) Payments System

A secure, modern, full-stack digital wallet web application featuring real-time peer-to-peer (P2P) transfers, two-factor authentication (2FA), rule-based fraud detection alerts, interactive payment analytics, and simulated Payment Gateway APIs (Stripe/PayPal integration).

---

## 🛠️ Tech Stack

- **Frontend**: React.js 18, Vite, Chart.js (`react-chartjs-2`), Lucide Icons, Custom Modern CSS design.
- **Backend**: Node.js, Express.js REST API server.
- **Database**: PostgreSQL support via `pg` driver + schema definition (`server/schema.sql`) with automatic embedded fallback store for zero-dependency local setup.
- **Security**: TOTP 2FA verification engine, multi-rule risk evaluation fraud engine.

---

## ✨ Features

1. **Wallet Balance & P2P Transfers**:
   - Live balance tracking with real-time debit and credit updates.
   - P2P money transfers via recipient handle or email address.

2. **Two-Factor Authentication (2FA)**:
   - Interactive 6-digit OTP verification modal for outgoing transfers & withdrawals.
   - Enable/disable 2FA toggle under **Security & 2FA**.
   - *Default test verification code*: **`123456`**.

3. **Automated Fraud Detection Engine**:
   - **High Amount Limit**: Automatically blocks transfers above **$2,000.00** (Risk Score 85+).
   - **Velocity Frequency Check**: Detects rapid transfers within a 45-second window.
   - **Balance Depletion Rule**: Flags transfers attempting to move >80% of total wallet balance.
   - Visual **Fraud Alert Banners** displaying exact risk scores and reasons.

4. **Payment Analytics Dashboard**:
   - Interactive charts for **Monthly Inflow vs Outflow** and **Expense Categories Breakdown**.
   - Financial summaries: Total Received, Total Sent, Net Cash Flow, and Fraud Savings Count.

5. **Payment Gateway API Integration**:
   - Simulated online credit/debit card top-ups (Stripe integration mock).
   - Bank account withdrawal payout processing.

6. **Transaction History & CSV Export**:
   - Search & filter transactions by type (P2P, Deposit, Withdrawal, Payment Gateway).
   - Instant CSV export download for transaction ledgers.

---

## 🚀 Quick Start Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0 or higher recommended)
- `npm` (packaged with Node.js)

---

### Step 1: Install Dependencies

#### Install Root / Frontend Dependencies
```bash
npm install
```

#### Install Backend Server Dependencies
```bash
cd server
npm install
cd ..
```

---

### Step 2: Start the Backend API Server

Open a terminal window and run:
```bash
npm run server
```
> The Express server will start running on **`http://localhost:5000`**.

---

### Step 3: Start the Frontend Application

Open a **second** terminal window and run:
```bash
npm run dev
```
> The React Vite application will open on **`http://localhost:3000`**.

---

## 🗄️ PostgreSQL Setup (Optional)

The application includes an automatic fallback store so it works immediately without configuring PostgreSQL. 

To connect to a live PostgreSQL database:
1. Create a PostgreSQL database named `fintech_wallet`.
2. Run the SQL schema script provided in `server/schema.sql`:
   ```bash
   psql -U postgres -d fintech_wallet -f server/schema.sql
   ```
3. Set your connection string environment variable:
   ```bash
   export DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/fintech_wallet"
   ```

---

## 🧪 Testing Key Features

- **Send Normal Transfer**: Send `$100.00` to `John Doe`. Enter 2FA passcode `123456`.
- **Trigger Fraud Alert**: Try sending `$2,500.00`. The Fraud Engine will block the request and display a red Fraud Alert Banner with Risk Score `85/100`.
- **Trigger Velocity Check**: Perform two transfers within 45 seconds to see the velocity risk flag.
- **Top-Up Wallet Balance**: Go to **Payment Gateway API** tab or click **Add Funds**, enter card details, and deposit `$500.00`.
- **View Analytics**: Click **Payment Analytics** in the sidebar to inspect interactive visual graphs.

---

## 📡 API Endpoint Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/wallet` | Fetch current wallet balance & user 2FA status |
| `POST` | `/api/transfer/evaluate` | Run transaction through Fraud Detection Engine |
| `POST` | `/api/transfer/execute` | Execute P2P transfer after 2FA validation |
| `GET` | `/api/transactions` | Fetch full transaction history ledger |
| `GET` | `/api/analytics` | Fetch payment analytics & monthly chart data |
| `POST` | `/api/gateway/deposit` | Process credit card deposit via Payment Gateway |
| `POST` | `/api/gateway/withdraw` | Process bank account payout via Payment Gateway |
| `POST` | `/api/2fa/toggle` | Enable or disable 2FA security setting |

---

## 📄 License

This project is open-source under the MIT License.
