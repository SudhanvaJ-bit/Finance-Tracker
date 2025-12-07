# 💰 Finance Expense Tracker

A beautiful and modern web-based expense tracking application with SQLite database backend.

## Features

✨ **Modern UI**
- Beautiful gradient design with responsive layout
- Real-time updates without page refresh
- Smooth animations and transitions

💾 **Persistent Database**
- SQLite database for storing expenses
- All data persists between sessions

📊 **Statistics & Analytics**
- Total spending overview
- Expense count and average calculation
- Spending breakdown by category

🔍 **Smart Filtering**
- Search expenses by description
- Filter by category
- Real-time search results

📱 **Responsive Design**
- Works perfectly on desktop, tablet, and mobile
- Mobile-friendly interface

## Installation

### 1. Prerequisites
- Python 3.7 or higher
- pip (Python package manager)

### 2. Setup

Navigate to the project directory:
```bash
cd finance_app
```

Install dependencies:
```bash
pip install -r requirements.txt
```

### 3. Run the Application

Start the Flask server:
```bash
python app.py
```

The application will be available at: `http://localhost:5000`

## Usage

### Adding Expenses
1. Fill in the date, category, description, and amount
2. Click "Add Expense" button
3. Expense will be immediately saved to database

### Viewing Expenses
- All expenses are displayed in the recent expenses section
- Sorted by date (newest first)

### Filtering & Searching
- Use the search box to find expenses by description
- Use the category filter to view expenses from a specific category
- Both filters work together

### Viewing Statistics
- Dashboard shows total spending, expense count, and average
- Category breakdown shows how much you spent in each category
- Statistics update automatically when you add or delete expenses

### Deleting Expenses
- Click the "Delete" button on any expense to remove it
- Confirmation required before deletion

## Project Structure

```
finance_app/
├── app.py                 # Flask application and API routes
├── requirements.txt       # Python dependencies
├── expenses.db           # SQLite database (created on first run)
├── templates/
│   └── index.html        # Main HTML template
└── static/
    ├── css/
    │   └── style.css     # Styling
    └── js/
        └── app.js        # Frontend logic
```

## Database Schema

The application uses SQLite with a single table:

```sql
CREATE TABLE expenses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    amount REAL NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/expenses` | Fetch all expenses |
| POST | `/api/expenses` | Add new expense |
| DELETE | `/api/expenses/<id>` | Delete expense by ID |
| GET | `/api/stats` | Get statistics |

## Categories

The application includes the following expense categories:
- 🍔 Food
- 🚗 Transport
- 🎬 Entertainment
- 🛒 Shopping
- 💡 Utilities
- 🏥 Healthcare
- 📚 Education
- 📌 Other

## Technologies Used

**Backend:**
- Python 3
- Flask (Web framework)
- SQLite3 (Database)

**Frontend:**
- HTML5
- CSS3 (with modern gradients and animations)
- Vanilla JavaScript (ES6+)

## Tips

💡 **Pro Tips:**
- Use descriptive names for expenses to make searching easier
- Regularly check the category breakdown to understand spending patterns
- Categories with higher amounts might be areas to optimize spending

## Future Enhancements

- Monthly/yearly reports
- Budget goals and alerts
- Export to CSV/PDF
- Multiple user support
- Mobile app version

## License

This project is open source and available for personal use.

---

Made with ❤️ for better expense management
