// -------------------------------
// EXPENSE TRACKER - JAVASCRIPT
// -------------------------------

// Expenses store panna empty array
// Each expense will be an OBJECT
let expenses = [];


// -------------------------------
// DOM ELEMENTS
// -------------------------------

// HTML form element
const form = document.getElementById("expenseForm");

// Expense list (<ul>)
const list = document.getElementById("expenseList");

// Total amount display (<span>)
const totalEl = document.getElementById("total");


// -------------------------------
// ADD EXPENSE (FORM SUBMIT)
// -------------------------------

// Form submit event listener
form.addEventListener("submit", function (e) {

  // Page reload avoid panna
  e.preventDefault();

  // Input values get panrom
  const title = document.getElementById("title").value;
  const amount = Number(document.getElementById("amount").value);
  const category = document.getElementById("category").value;

  // New expense OBJECT create panrom
  const expense = {
    id: Date.now(),      // unique id
    title: title,        // expense name
    amount: amount,      // expense amount
    category: category   // expense category
  };

  // Expense object → expenses array-kulla add
  expenses.push(expense);

  // UI refresh
  renderExpenses();

  // Form inputs clear
  form.reset();
});


// -------------------------------
// RENDER EXPENSES ON SCREEN
// -------------------------------

function renderExpenses() {

  // Old list clear (duplicate avoid panna)
  list.innerHTML = "";

  // Expenses array loop panrom
  expenses.map(exp => {

    // New <li> element create
    const li = document.createElement("li");

    // Expense details + delete button add
    li.innerHTML = `
      ${exp.title} - ₹${exp.amount} (${exp.category})
      <span class="delete" onclick="deleteExpense(${exp.id})">❌</span>
    `;

    // <li> → <ul> kulla add
    list.appendChild(li);
  });

  // Total calculate pannrom
  calculateTotal();
}


// -------------------------------
// DELETE EXPENSE
// -------------------------------

function deleteExpense(id) {

  // Click panna expense-id remove panrom
  expenses = expenses.filter(exp => exp.id !== id);

  // UI re-render
  renderExpenses();
}


// -------------------------------
// CALCULATE TOTAL AMOUNT
// -------------------------------

function calculateTotal() {

  // reduce use pannitu total sum calculate
  const total = expenses.reduce((sum, exp) => {
    return sum + exp.amount;
  }, 0);

  // Total amount HTML-la display
  totalEl.textContent = total;
}
