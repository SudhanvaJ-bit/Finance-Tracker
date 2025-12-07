from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
from datetime import datetime
import sqlite3
import os
from contextlib import contextmanager

app = Flask(__name__)
CORS(app)

# Database configuration
DB_PATH = os.path.join(os.path.dirname(__file__), 'expenses.db')

@contextmanager
def get_db():
    """Context manager for database connections"""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
    finally:
        conn.close()

def init_db():
    """Initialize the database with expenses table"""
    if not os.path.exists(DB_PATH):
        with get_db() as conn:
            cursor = conn.cursor()
            cursor.execute('''
                CREATE TABLE expenses (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    date TEXT NOT NULL,
                    category TEXT NOT NULL,
                    description TEXT NOT NULL,
                    amount REAL NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            ''')
            conn.commit()

@app.route('/')
def index():
    """Render the main dashboard"""
    return render_template('index.html')

@app.route('/api/expenses', methods=['GET'])
def get_expenses():
    """Fetch all expenses from database"""
    try:
        with get_db() as conn:
            cursor = conn.cursor()
            cursor.execute('SELECT * FROM expenses ORDER BY date DESC')
            expenses = [dict(row) for row in cursor.fetchall()]
        return jsonify({'success': True, 'expenses': expenses})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/expenses', methods=['POST'])
def add_expense():
    """Add a new expense to the database"""
    try:
        data = request.json
        
        # Validate inputs
        if not all([data.get('date'), data.get('category'), data.get('description'), data.get('amount')]):
            return jsonify({'success': False, 'error': 'All fields are required'}), 400
        
        amount = float(data.get('amount'))
        if amount <= 0:
            return jsonify({'success': False, 'error': 'Amount must be greater than 0'}), 400
        
        with get_db() as conn:
            cursor = conn.cursor()
            cursor.execute('''
                INSERT INTO expenses (date, category, description, amount)
                VALUES (?, ?, ?, ?)
            ''', (data['date'], data['category'], data['description'], amount))
            conn.commit()
        
        return jsonify({'success': True, 'message': 'Expense added successfully'})
    except ValueError:
        return jsonify({'success': False, 'error': 'Invalid amount format'}), 400
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/expenses/<int:expense_id>', methods=['DELETE'])
def delete_expense(expense_id):
    """Delete an expense from the database"""
    try:
        with get_db() as conn:
            cursor = conn.cursor()
            cursor.execute('DELETE FROM expenses WHERE id = ?', (expense_id,))
            conn.commit()
            
            if cursor.rowcount == 0:
                return jsonify({'success': False, 'error': 'Expense not found'}), 404
        
        return jsonify({'success': True, 'message': 'Expense deleted successfully'})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/stats', methods=['GET'])
def get_stats():
    """Get expense statistics"""
    try:
        with get_db() as conn:
            cursor = conn.cursor()
            
            # Total spending
            cursor.execute('SELECT SUM(amount) as total FROM expenses')
            total = cursor.fetchone()['total'] or 0
            
            # Count of expenses
            cursor.execute('SELECT COUNT(*) as count FROM expenses')
            count = cursor.fetchone()['count']
            
            # By category
            cursor.execute('SELECT category, SUM(amount) as total FROM expenses GROUP BY category')
            by_category = {row['category']: row['total'] for row in cursor.fetchall()}
        
        return jsonify({
            'success': True,
            'total': total,
            'count': count,
            'by_category': by_category
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

if __name__ == '__main__':
    init_db()
    app.run(debug=True, port=5000)
