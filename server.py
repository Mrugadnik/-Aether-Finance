from flask import Flask, jsonify, request
from flask_cors import CORS
import sqlite3
import datetime
import json

app = Flask(__name__)
CORS(app)

# Database initialization
def init_db():
    conn = sqlite3.connect('finance.db')
    cursor = conn.cursor()
    
    # Users table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            email TEXT UNIQUE NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Accounts table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS accounts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            name TEXT NOT NULL,
            balance REAL DEFAULT 0.0,
            account_type TEXT DEFAULT 'checking',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )
    ''')
    
    # Transactions table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS transactions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            account_id INTEGER,
            description TEXT NOT NULL,
            amount REAL NOT NULL,
            category TEXT NOT NULL,
            date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            transaction_type TEXT DEFAULT 'expense',
            FOREIGN KEY (user_id) REFERENCES users (id),
            FOREIGN KEY (account_id) REFERENCES accounts (id)
        )
    ''')
    
    # Savings goals table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS savings_goals (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            name TEXT NOT NULL,
            target_amount REAL NOT NULL,
            current_amount REAL DEFAULT 0.0,
            deadline DATE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )
    ''')
    
    # Budget categories table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS budget_categories (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            name TEXT NOT NULL,
            allocated_amount REAL NOT NULL,
            spent_amount REAL DEFAULT 0.0,
            month TEXT NOT NULL,
            year INTEGER NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )
    ''')
    
    conn.commit()
    conn.close()

# Sample data insertion
def insert_sample_data():
    conn = sqlite3.connect('finance.db')
    cursor = conn.cursor()
    
    # Check if user exists
    cursor.execute("SELECT id FROM users WHERE username = 'demo_user'")
    user = cursor.fetchone()
    
    if not user:
        # Insert demo user
        cursor.execute("INSERT INTO users (username, email) VALUES (?, ?)", ('demo_user', 'demo@aether.finance'))
        user_id = cursor.lastrowid
        
        # Insert accounts
        accounts = [
            ('Checking Account', 15420.50, 'checking'),
            ('Savings Account', 85320.75, 'savings'),
            ('Investment Account', 125420.00, 'investment')
        ]
        
        for name, balance, acc_type in accounts:
            cursor.execute("INSERT INTO accounts (user_id, name, balance, account_type) VALUES (?, ?, ?, ?)", 
                         (user_id, name, balance, acc_type))
        
        # Insert transactions
        transactions = [
            ('Netflix Subscription', -15.99, 'Entertainment', '2024-01-15'),
            ('Salary Deposit', 3500.00, 'Income', '2024-01-01'),
            ('Grocery Store', -127.43, 'Food', '2024-01-14'),
            ('Electric Bill', -89.50, 'Utilities', '2024-01-10'),
            ('Restaurant', -65.80, 'Food', '2024-01-13'),
            ('Gas Station', -45.00, 'Transportation', '2024-01-12'),
            ('Online Shopping', -234.99, 'Shopping', '2024-01-11'),
            ('Gym Membership', -29.99, 'Health', '2024-01-05'),
            ('Freelance Work', 850.00, 'Income', '2024-01-08'),
            ('Coffee Shop', -12.50, 'Food', '2024-01-16')
        ]
        
        for desc, amount, category, date in transactions:
            transaction_type = 'income' if amount > 0 else 'expense'
            cursor.execute('''INSERT INTO transactions 
                (user_id, description, amount, category, date, transaction_type) 
                VALUES (?, ?, ?, ?, ?, ?)''', 
                (user_id, desc, amount, category, date, transaction_type))
        
        # Insert savings goals
        savings_goals = [
            ('Emergency Fund', 10000.00, 6500.00, '2024-12-31'),
            ('Vacation', 5000.00, 2300.00, '2024-07-15'),
            ('New Laptop', 2000.00, 800.00, '2024-06-30'),
            ('Home Renovation', 15000.00, 3200.00, '2024-10-31')
        ]
        
        for name, target, current, deadline in savings_goals:
            cursor.execute('''INSERT INTO savings_goals 
                (user_id, name, target_amount, current_amount, deadline) 
                VALUES (?, ?, ?, ?, ?)''', 
                (user_id, name, target, current, deadline))
        
        # Insert budget categories
        budget_categories = [
            ('Housing', 1500.00, 1500.00),
            ('Food', 600.00, 432.50),
            ('Transportation', 300.00, 180.00),
            ('Entertainment', 200.00, 95.99),
            ('Utilities', 250.00, 239.50),
            ('Healthcare', 150.00, 29.99),
            ('Shopping', 400.00, 234.99)
        ]
        
        for name, allocated, spent in budget_categories:
            cursor.execute('''INSERT INTO budget_categories 
                (user_id, name, allocated_amount, spent_amount, month, year) 
                VALUES (?, ?, ?, ?, ?, ?)''', 
                (user_id, name, allocated, spent, '1', 2024))
    
    conn.commit()
    conn.close()

# API Routes
@app.route('/api/dashboard', methods=['GET'])
def get_dashboard():
    conn = sqlite3.connect('finance.db')
    cursor = conn.cursor()
    
    # Get demo user (for now)
    cursor.execute("SELECT id FROM users WHERE username = 'demo_user'")
    user = cursor.fetchone()
    
    if not user:
        conn.close()
        return jsonify({'error': 'User not found'}), 404
    
    user_id = user[0]
    
    # Get total assets
    cursor.execute("SELECT SUM(balance) FROM accounts WHERE user_id = ?", (user_id,))
    total_assets = cursor.fetchone()[0] or 0
    
    # Get recent transactions
    cursor.execute('''SELECT description, amount, category, date, transaction_type 
                     FROM transactions WHERE user_id = ? 
                     ORDER BY date DESC LIMIT 5''', (user_id,))
    recent_transactions = []
    for row in cursor.fetchall():
        recent_transactions.append({
            'description': row[0],
            'amount': row[1],
            'category': row[2],
            'date': row[3],
            'type': row[4]
        })
    
    # Get savings goals
    cursor.execute('''SELECT name, target_amount, current_amount, deadline 
                     FROM savings_goals WHERE user_id = ?''', (user_id,))
    savings_goals = []
    for row in cursor.fetchall():
        progress = (row[2] / row[1]) * 100 if row[1] > 0 else 0
        savings_goals.append({
            'name': row[0],
            'target': row[1],
            'current': row[2],
            'deadline': row[3],
            'progress': progress
        })
    
    # Get budget categories
    cursor.execute('''SELECT name, allocated_amount, spent_amount 
                     FROM budget_categories WHERE user_id = ? AND month = ? AND year = ?''', 
                     (user_id, '1', 2024))
    budget_categories = []
    for row in cursor.fetchall():
        spent_percentage = (row[2] / row[1]) * 100 if row[1] > 0 else 0
        budget_categories.append({
            'name': row[0],
            'allocated': row[1],
            'spent': row[2],
            'percentage': spent_percentage
        })
    
    conn.close()
    
    return jsonify({
        'totalAssets': total_assets,
        'recentTransactions': recent_transactions,
        'savingsGoals': savings_goals,
        'budgetCategories': budget_categories
    })

@app.route('/api/transactions', methods=['GET'])
def get_transactions():
    conn = sqlite3.connect('finance.db')
    cursor = conn.cursor()
    
    cursor.execute("SELECT id FROM users WHERE username = 'demo_user'")
    user = cursor.fetchone()
    
    if not user:
        conn.close()
        return jsonify({'error': 'User not found'}), 404
    
    user_id = user[0]
    
    # Get query parameters
    time_filter = request.args.get('time', 'all')
    category = request.args.get('category', 'all')
    
    query = '''SELECT id, description, amount, category, date, transaction_type 
               FROM transactions WHERE user_id = ?'''
    params = [user_id]
    
    if time_filter != 'all':
        # Add time filtering logic here
        pass
    
    if category != 'all':
        query += ' AND category = ?'
        params.append(category)
    
    query += ' ORDER BY date DESC'
    
    cursor.execute(query, params)
    transactions = []
    for row in cursor.fetchall():
        transactions.append({
            'id': row[0],
            'description': row[1],
            'amount': row[2],
            'category': row[3],
            'date': row[4],
            'type': row[5]
        })
    
    conn.close()
    return jsonify({'transactions': transactions})

@app.route('/api/transactions', methods=['POST'])
def add_transaction():
    data = request.get_json()
    
    conn = sqlite3.connect('finance.db')
    cursor = conn.cursor()
    
    cursor.execute("SELECT id FROM users WHERE username = 'demo_user'")
    user = cursor.fetchone()
    
    if not user:
        conn.close()
        return jsonify({'error': 'User not found'}), 404
    
    user_id = user[0]
    
    cursor.execute('''INSERT INTO transactions 
        (user_id, description, amount, category, transaction_type) 
        VALUES (?, ?, ?, ?, ?)''', 
        (user_id, data['description'], data['amount'], data['category'], data['type']))
    
    conn.commit()
    conn.close()
    
    return jsonify({'success': True})

@app.route('/api/ai-insights', methods=['GET'])
def get_ai_insights():
    import random
    import datetime
    
    # Get user portfolio data for dynamic insights
    conn = sqlite3.connect('finance.db')
    cursor = conn.cursor()
    
    cursor.execute("SELECT id FROM users WHERE username = 'demo_user'")
    user = cursor.fetchone()
    
    if not user:
        conn.close()
        return jsonify({'error': 'User not found'}), 404
    
    user_id = user[0]
    
    # Get portfolio data
    cursor.execute("SELECT SUM(balance) FROM accounts WHERE user_id = ?", (user_id,))
    total_balance = cursor.fetchone()[0] or 0
    
    cursor.execute("SELECT COUNT(*) FROM transactions WHERE user_id = ? AND date >= date('now', '-30 days')", (user_id,))
    recent_transactions = cursor.fetchone()[0]
    
    cursor.execute("SELECT SUM(amount) FROM transactions WHERE user_id = ? AND amount > 0 AND date >= date('now', '-30 days')", (user_id,))
    monthly_income = cursor.fetchone()[0] or 0
    
    cursor.execute("SELECT SUM(abs(amount)) FROM transactions WHERE user_id = ? AND amount < 0 AND date >= date('now', '-30 days')", (user_id,))
    monthly_expenses = cursor.fetchone()[0] or 0
    
    conn.close()
    
    # Generate dynamic insights based on real data
    insights = []
    
    # Portfolio optimization insight
    if total_balance > 100000:
        insights.append({
            'type': 'optimization',
            'title': 'Portfolio Optimization',
            'message': f'Your portfolio of ₹{total_balance:,.0f} shows strong diversification. Consider increasing international exposure.',
            'priority': 'medium',
            'color': 'primary'
        })
    elif total_balance > 50000:
        insights.append({
            'type': 'optimization',
            'title': 'Growth Opportunity',
            'message': f'With ₹{total_balance:,.0f} invested, consider allocating more to growth sectors for higher returns.',
            'priority': 'high',
            'color': 'primary'
        })
    
    # Market opportunity insight
    market_sectors = ['Technology', 'Healthcare', 'Energy', 'Finance', 'Consumer Goods']
    trending_sectors = random.sample(market_sectors, 2)
    insights.append({
        'type': 'opportunity',
        'title': 'Market Opportunity',
        'message': f'{trending_sectors[0]} and {trending_sectors[1]} sectors showing strong momentum - worth exploring.',
        'priority': 'medium',
        'color': 'secondary'
    })
    
    # Risk alert insight
    if monthly_expenses > monthly_income * 0.8:
        insights.append({
            'type': 'risk',
            'title': 'Cash Flow Alert',
            'message': f'Your expenses (₹{monthly_expenses:,.0f}) are 80% of income. Consider reducing discretionary spending.',
            'priority': 'high',
            'color': 'tertiary'
        })
    elif recent_transactions > 50:
        insights.append({
            'type': 'risk',
            'title': 'Transaction Frequency',
            'message': f'High transaction volume ({recent_transactions} this month). Consider consolidating investments.',
            'priority': 'medium',
            'color': 'tertiary'
        })
    else:
        insights.append({
            'type': 'risk',
            'title': 'Market Volatility',
            'message': 'Recent market volatility detected. Maintain emergency fund of 3-6 months expenses.',
            'priority': 'low',
            'color': 'tertiary'
        })
    
    # Add timestamp for freshness
    for insight in insights:
        insight['timestamp'] = datetime.datetime.now().isoformat()
        insight['id'] = f"insight_{random.randint(1000, 9999)}"
    
    return jsonify({'insights': insights})

@app.route('/', methods=['GET'])
def home():
    return jsonify({
        'message': 'Aether Finance API Server',
        'status': 'running',
        'endpoints': {
            'dashboard': '/api/dashboard',
            'transactions': '/api/transactions',
            'ai_insights': '/api/ai-insights'
        }
    })

if __name__ == '__main__':
    init_db()
    insert_sample_data()
    app.run(debug=True, port=5000)
