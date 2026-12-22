
const form = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const transactionList = document.getElementById("transaction-list");
const emptyMessage = document.getElementById("empty-message");

let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function formatMoney(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(amount);
}

function updateSummary() {
    let income = 0;
    let expense = 0;

    transactions.forEach(function(transaction) {
        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }
    });

    document.getElementById("total-income").textContent =
        formatMoney(income);

    document.getElementById("total-expense").textContent =
        formatMoney(expense);

    document.getElementById("balance").textContent =
        formatMoney(income - expense);
}

function displayTransactions() {
    transactionList.innerHTML = "";

    emptyMessage.style.display =
        transactions.length === 0 ? "block" : "none";

    transactions.forEach(function(transaction) {
        const li = document.createElement("li");
        li.className = "transaction";

        const info = document.createElement("div");
        info.className = "transaction-info";

        const title = document.createElement("strong");
        title.textContent = transaction.description;

        const details = document.createElement("small");
        details.textContent =
            transaction.category + " | " + transaction.date;

        info.appendChild(title);
        info.appendChild(details);

        const amount = document.createElement("span");
        amount.className = transaction.type;
        amount.textContent =
            (transaction.type === "income" ? "+" : "-") +
            formatMoney(transaction.amount);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteTransaction(transaction.id);
        });

        li.appendChild(info);
        li.appendChild(amount);
        li.appendChild(deleteButton);

        transactionList.appendChild(li);
    });

    updateSummary();
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;
    const date = dateInput.value;

    if (!description || !Number.isFinite(amount) ||
        amount <= 0 || !date) {
        alert("Please enter valid transaction details.");
        return;
    }

    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type,
        category: category,
        date: date
    };

    transactions.push(transaction);

    saveTransactions();
    displayTransactions();

    form.reset();
});

function deleteTransaction(id) {
    transactions = transactions.filter(function(transaction) {
        return transaction.id !== id;
    });

    saveTransactions();
    displayTransactions();
}

displayTransactions();
