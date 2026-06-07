let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const form = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");
const total = document.getElementById("total");
const categorySummary = document.getElementById("categorySummary");

let chart;
const chartCanvas = document.getElementById("expenseChart");

form.addEventListener("submit", function(event) {
  event.preventDefault();
  const amount = Number(document.getElementById("amount").value);

if (amount <= 0) {
  alert("Amount must be greater than 0");
  return;
}
  const expense = {
    id: Date.now(),
    title: document.getElementById("title").value,
    amount: amount,
    category: document.getElementById("category").value,
    date: document.getElementById("date").value,
    notes: document.getElementById("notes").value
  };

  expenses.push(expense);
  saveExpenses();

  showExpenses();

  form.reset();
});

function showExpenses() {
  expenseList.innerHTML = "";
  expenses.sort(function(a, b) {
  return new Date(b.date) - new Date(a.date);
});
  expenses.forEach(function(expense) {
    const div = document.createElement("div");
    div.className = "expense-card";

    div.innerHTML = `
      <h3>${expense.title}</h3>
      <p>Amount: ${expense.amount}</p>
      <p>Category: ${expense.category}</p>
      <p>Date: ${expense.date}</p>
      <p>Notes: ${expense.notes}</p>
      <button onclick="deleteExpense(${expense.id})">Delete</button>
      <button onclick="editExpense(${expense.id})">Edit</button>
    `;

    expenseList.appendChild(div);
  });

  showTotal();
  showCategorySummary();
  showChart();
}

function deleteExpense(id) {
  if (!confirm("Are you sure you want to delete this expense?")) {
  return;
}
    expenses = expenses.filter(function(expense) {
    return expense.id !== id;
  });
  saveExpenses();
  showExpenses();
}

function showTotal() {
  let sum = 0;

  expenses.forEach(function(expense) {
    sum = sum + expense.amount;
  });

  total.textContent = sum;
}
function saveExpenses() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

showExpenses();
function editExpense(id) {
  const expense = expenses.find(function(expense) {
    return expense.id === id;
  });

  document.getElementById("title").value = expense.title;
  document.getElementById("amount").value = expense.amount;
  document.getElementById("category").value = expense.category;
  document.getElementById("date").value = expense.date;
  document.getElementById("notes").value = expense.notes;

  expenses = expenses.filter(function(expense) {
    return expense.id !== id;
  });

  saveExpenses();
  showExpenses();
}
function showCategorySummary() {
  let categories = {};

  expenses.forEach(function(expense) {
    if (categories[expense.category]) {
      categories[expense.category] += expense.amount;
    } else {
      categories[expense.category] = expense.amount;
    }
  });

  categorySummary.innerHTML = "";

  for (let category in categories) {
    categorySummary.innerHTML += `
      <p>${category}: ${categories[category]}</p>
    `;
  }
}
function showChart() {
  let categories = {};

  expenses.forEach(function(expense) {
    if (categories[expense.category]) {
      categories[expense.category] += expense.amount;
    } else {
      categories[expense.category] = expense.amount;
    }
  });

  const labels = Object.keys(categories);
  const data = Object.values(categories);

  if (chart) {
    chart.destroy();
  }

  chart = new Chart(chartCanvas, {
  type: "pie",
  data: {
    labels: labels,
    datasets: [{
      data: data
    }]
  },
  options: {
    plugins: {
      datalabels: {
        color: "white",
        font: {
          weight: "bold",
          size: 14
        },
        formatter: function(value, context) {
          let total = context.chart.data.datasets[0].data.reduce(
            function(sum, number) {
              return sum + number;
            }, 0
          );

          let percentage = ((value / total) * 100).toFixed(1);
          return percentage + "%";
        }
      }
    }
  },
  plugins: [ChartDataLabels]
});
}
