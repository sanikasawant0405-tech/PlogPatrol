
let balance = 0;
const correctPin = "1515"; // Change this to your desired PIN
const transactionHistory = [];
let lastTransaction = null; // To store the details of the last payment for the receipt

function updateBalance() {
    document.getElementById("balance").textContent = balance;
}

function addMoney() {
    const amount = parseFloat(document.getElementById("amount").value);
    if (!isNaN(amount) && amount > 0) {
        const pin = prompt("Please enter your PIN to confirm:");
        if (pin === correctPin) {
            balance += amount;
            updateBalance();
            recordTransaction("Deposit", amount);
            alert("Money added successfully!");
        } else {
            alert("Incorrect PIN. Money not added.");
        }
    } else {
        alert("Please enter a valid amount.");
    }
}

function makePayment() {
    const amount = parseFloat(document.getElementById("amount").value);
    if (!isNaN(amount) && amount > 0) {
        const pin = prompt("Please enter your PIN to confirm:");
        if (pin === correctPin) {
            if (balance >= amount) {
                balance -= amount;
                updateBalance();
                recordTransaction("Payment", -amount);
                
                // Store the last transaction details for receipt
                lastTransaction = {
                    type: "Payment",
                    amount: amount,
                    date: new Date().toLocaleString(),
                    balanceAfter: balance
                };

                alert("Payment successful!");
            } else {
                alert("Insufficient balance.");
            }
        } else {
            alert("Incorrect PIN. Payment not processed.");
        }
    } else {
        alert("Please enter a valid amount.");
    }
}

function printReceipt() {
    if (lastTransaction) {
        const receiptContainer = document.getElementById("receipt-container");
        receiptContainer.style.display = "block";
        receiptContainer.innerHTML = `
            <h2>Receipt</h2>
            <p><strong>Type:</strong> ${lastTransaction.type}</p>
            <p><strong>Amount:</strong> Rs${lastTransaction.amount.toFixed(2)}</p>
            <p><strong>Date:</strong> ${lastTransaction.date}</p>
            <p><strong>Balance After Payment:</strong> Rs${lastTransaction.balanceAfter.toFixed(2)}</p>
            <button onclick="window.print()">Print This Receipt</button>
        `;
    } else {
        alert("No transaction available to print a receipt.");
    }
}

function recordTransaction(type, amount) {
    const date = new Date().toLocaleString();
    const transaction = { type, amount, date };
    transactionHistory.push(transaction);
    updateTransactionHistory();
}

function updateTransactionHistory() {
    const historyContainer = document.getElementById("transaction-history");
    historyContainer.innerHTML = "<h2>Transaction History</h2>";

    if (transactionHistory.length === 0) {
        historyContainer.innerHTML += "<p>No transactions recorded.</p>";
        return;
    }

    const table = document.createElement("table");
    table.innerHTML = `
        <thead>
            <tr>
                <th>Type</th>
                <th>Amount</th>
                <th>Date</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;

    const tbody = table.querySelector("tbody");

    transactionHistory.forEach(transaction => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${transaction.type}</td>
            <td>${transaction.amount}</td>
            <td>${transaction.date}</td>
        `;
        tbody.appendChild(row);
    });

    historyContainer.appendChild(table);
}