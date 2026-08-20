document.addEventListener('DOMContentLoaded', () => {
    let balance = 5240.00;
    const balanceEl = document.getElementById('wallet-balance');
    const sendBtn = document.getElementById('send-btn');
    const recipientInput = document.getElementById('recipient');
    const amountInput = document.getElementById('amount');
    
    // UI Elements
    const modal = document.getElementById('two-fa-modal');
    const verifyBtn = document.getElementById('verify-btn');
    const cancelBtn = document.getElementById('cancel-btn');
    const twoFaCode = document.getElementById('two-fa-code');
    const fraudAlert = document.getElementById('fraud-alert');
    const transactionList = document.getElementById('transaction-list');

    let pendingTransfer = null;

    sendBtn.addEventListener('click', () => {
        const amount = parseFloat(amountInput.value);
        const recipient = recipientInput.value.trim();

        fraudAlert.classList.add('hidden'); // Reset alerts

        if (!recipient || isNaN(amount) || amount <= 0) {
            alert('Please enter a valid recipient and amount.');
            return;
        }

        if (amount > balance) {
            alert('Insufficient funds.');
            return;
        }

        // Feature: Fraud Detection Alert (Simulated if amount > 2000)
        if (amount > 2000) {
            fraudAlert.classList.remove('hidden');
            amountInput.value = '';
            return;
        }

        // Feature: Two-Factor Authentication Trigger
        pendingTransfer = { recipient, amount };
        modal.classList.remove('hidden');
        twoFaCode.value = '';
        twoFaCode.focus();
    });

    cancelBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
        pendingTransfer = null;
    });

    verifyBtn.addEventListener('click', () => {
        if (twoFaCode.value.length === 6) {
            processTransfer();
        } else {
            alert('Please enter a valid 6-digit code.');
        }
    });

    function processTransfer() {
        modal.classList.add('hidden');
        
        // Update Balance
        balance -= pendingTransfer.amount;
        balanceEl.innerText = `$${balance.toFixed(2)}`;

        // Add to Transaction History
        const li = document.createElement('li');
        li.className = 'transaction-item';
        
        const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        
        li.innerHTML = `
            <div>
                <strong>${pendingTransfer.recipient}</strong>
                <p class="date">${today}</p>
            </div>
            <div class="amount negative">-$${pendingTransfer.amount.toFixed(2)}</div>
        `;
        
        // Insert at the top of the list
        transactionList.insertBefore(li, transactionList.firstChild);

        alert(`Successfully sent $${pendingTransfer.amount.toFixed(2)} to ${pendingTransfer.recipient}`);
        
        // Clear inputs
        amountInput.value = '';
        recipientInput.value = '';
        pendingTransfer = null;
    }
});
