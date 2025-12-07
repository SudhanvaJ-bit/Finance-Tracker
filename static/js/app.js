// DOM Elements
const expenseForm = document.getElementById('expenseForm');
const dateInput = document.getElementById('date');
const categoryInput = document.getElementById('category');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const expensesList = document.getElementById('expensesList');
const formMessage = document.getElementById('formMessage');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const totalSpending = document.getElementById('totalSpending');
const expenseCount = document.getElementById('expenseCount');
const avgExpense = document.getElementById('avgExpense');
const categoryBreakdown = document.getElementById('categoryBreakdown');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    setTodayDate();
    loadExpenses();
    setupEventListeners();
});

// Set today's date as default
function setTodayDate() {
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
}

// Setup event listeners
function setupEventListeners() {
    expenseForm.addEventListener('submit', addExpense);
    searchInput.addEventListener('input', filterExpenses);
    categoryFilter.addEventListener('change', filterExpenses);
}

// Add expense
async function addExpense(e) {
    e.preventDefault();

    const expenseData = {
        date: dateInput.value,
        category: categoryInput.value,
        description: descriptionInput.value,
        amount: parseFloat(amountInput.value)
    };

    try {
        const response = await fetch('/api/expenses', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(expenseData)
        });

        const data = await response.json();

        if (data.success) {
            showMessage('Expense added successfully!', 'success');
            expenseForm.reset();
            setTodayDate();
            loadExpenses();
        } else {
            showMessage(data.error || 'Error adding expense', 'error');
        }
    } catch (error) {
        showMessage('Error: ' + error.message, 'error');
    }
}

// Load all expenses
async function loadExpenses() {
    try {
        const response = await fetch('/api/expenses');
        const data = await response.json();

        if (data.success) {
            displayExpenses(data.expenses);
            updateStats(data.expenses);
        }
    } catch (error) {
        console.error('Error loading expenses:', error);
    }
}

// Display expenses
function displayExpenses(expenses) {
    if (expenses.length === 0) {
        expensesList.innerHTML = '<div class="empty-state">📭 No expenses yet. Add one to get started!</div>';
        return;
    }

    expensesList.innerHTML = expenses.map(expense => `
        <div class="expense-item">
            <div class="expense-date">${formatDate(expense.date)}</div>
            <div class="expense-category">${getCategoryEmoji(expense.category)} ${expense.category}</div>
            <div class="expense-description">${escape(expense.description)}</div>
            <div class="expense-amount">₹${parseFloat(expense.amount).toFixed(2)}</div>
            <button class="btn btn-danger" onclick="deleteExpense(${expense.id})">Delete</button>
        </div>
    `).join('');
}

// Delete expense
async function deleteExpense(id) {
    if (!confirm('Are you sure you want to delete this expense?')) {
        return;
    }

    try {
        const response = await fetch(`/api/expenses/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (data.success) {
            showMessage('Expense deleted successfully!', 'success');
            loadExpenses();
        } else {
            showMessage(data.error || 'Error deleting expense', 'error');
        }
    } catch (error) {
        showMessage('Error: ' + error.message, 'error');
    }
}

// Update statistics
async function updateStats(expenses) {
    try {
        const response = await fetch('/api/stats');
        const data = await response.json();

        if (data.success) {
            totalSpending.textContent = '₹' + parseFloat(data.total).toFixed(2);
            expenseCount.textContent = data.count;
            avgExpense.textContent = '₹' + (data.count > 0 ? (data.total / data.count).toFixed(2) : '0.00');

            displayCategoryBreakdown(data.by_category);
        }
    } catch (error) {
        console.error('Error updating stats:', error);
    }
}

// Display category breakdown
function displayCategoryBreakdown(categories) {
    if (Object.keys(categories).length === 0) {
        categoryBreakdown.innerHTML = '<p class="empty-state">No data to display</p>';
        return;
    }

    categoryBreakdown.innerHTML = Object.entries(categories)
        .map(([category, amount]) => `
            <div class="category-item">
                <div class="category-name">${getCategoryEmoji(category)} ${category}</div>
                <div class="category-amount">₹${parseFloat(amount).toFixed(2)}</div>
            </div>
        `).join('');
}

// Filter expenses
function filterExpenses() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const items = document.querySelectorAll('.expense-item');
    items.forEach(item => {
        const description = item.querySelector('.expense-description').textContent.toLowerCase();
        const category = item.querySelector('.expense-category').textContent;

        const matchesSearch = description.includes(searchTerm);
        const matchesCategory = !selectedCategory || category.includes(selectedCategory);

        item.style.display = matchesSearch && matchesCategory ? 'grid' : 'none';
    });
}

// Show message
function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `message ${type}`;

    setTimeout(() => {
        formMessage.className = 'message';
    }, 3000);
}

// Format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
}

// Get category emoji
function getCategoryEmoji(category) {
    const emojis = {
        'Food': '🍔',
        'Transport': '🚗',
        'Entertainment': '🎬',
        'Shopping': '🛒',
        'Utilities': '💡',
        'Healthcare': '🏥',
        'Education': '📚',
        'Other': '📌'
    };
    return emojis[category] || '📌';
}

// Escape HTML
function escape(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
