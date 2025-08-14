from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import os
from openai import OpenAI
from dotenv import load_dotenv

# Initialize Flask
app = Flask(__name__)
CORS(app, origins=["http://localhost:3000"], supports_credentials=True)

# Load environment variables
load_dotenv()
openai_api_key = os.getenv("OPENAI_API_KEY")
client = OpenAI(api_key=openai_api_key)

# SQLite DB file
DB_FILE = 'database.db'

def init_db():
    with sqlite3.connect(DB_FILE) as conn:
        conn.execute('''
            CREATE TABLE IF NOT EXISTS food (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT,
                quantity INTEGER,
                expiry_date TEXT,
                category TEXT
            )
        ''')

# -------- Add Food --------
@app.route('/add_food', methods=['POST'])
def add_food():
    data = request.json
    with sqlite3.connect(DB_FILE) as conn:
        conn.execute('INSERT INTO food (name, quantity, expiry_date, category) VALUES (?, ?, ?, ?)',
                     (data['name'], int(data['quantity']), data['expiry_date'], data['category']))
    return jsonify({'message': 'Food added successfully!'})

# -------- List Food --------
@app.route('/list_food', methods=['GET'])
def list_food():
    with sqlite3.connect(DB_FILE) as conn:
        cursor = conn.execute('SELECT id, name, quantity, expiry_date, category FROM food')
        items = [dict(zip(['id', 'name', 'quantity', 'expiry_date', 'category'], row)) for row in cursor.fetchall()]
    return jsonify(items)

# -------- Delete Food --------
@app.route('/delete_food/<int:item_id>', methods=['DELETE'])
def delete_food(item_id):
    with sqlite3.connect(DB_FILE) as conn:
        conn.execute('DELETE FROM food WHERE id = ?', (item_id,))
    return jsonify({'message': 'Item deleted'})

# -------- Bulk Upload --------
@app.route('/api/bulk-upload', methods=['POST'])
def bulk_upload():
    data = request.json.get('data', [])
    with sqlite3.connect(DB_FILE) as conn:
        for item in data:
            if not item.get('name') or not item.get('quantity'):
                continue
            conn.execute('INSERT INTO food (name, quantity, expiry_date, category) VALUES (?, ?, ?, ?)',
                         (
                             item['name'],
                             int(item.get('quantity', 0)),
                             item.get('expiry_date', ''),
                             item.get('category', 'Misc')
                         ))
    return jsonify({'message': 'Bulk upload complete'})

# -------- Use Item (Fixed Type Error) --------
@app.route('/api/use-item/<int:item_id>', methods=['POST'])
def use_item(item_id):
    try:
        with sqlite3.connect(DB_FILE) as conn:
            cursor = conn.execute('SELECT quantity FROM food WHERE id = ?', (item_id,))
            row = cursor.fetchone()
            if row is None:
                return jsonify({'status': 'error', 'message': 'Item not found'}), 404

            quantity = int(row[0])  # ✅ Ensure type is int
            if quantity <= 0:
                return jsonify({'status': 'error', 'message': 'Item out of stock'}), 400

            new_quantity = quantity - 1
            conn.execute('UPDATE food SET quantity = ? WHERE id = ?', (new_quantity, item_id))
            return jsonify({'status': 'success', 'remaining': new_quantity})
    except Exception as e:
        print(f"Error in /api/use-item: {e}")
        return jsonify({'status': 'error', 'message': 'Server error occurred'}), 500

# -------- Low Stock Alerts --------
@app.route('/api/low-stock', methods=['GET'])
def low_stock():
    with sqlite3.connect(DB_FILE) as conn:
        cursor = conn.execute('SELECT id, name, quantity, expiry_date, category FROM food WHERE quantity < 5')
        items = [dict(zip(['id', 'name', 'quantity', 'expiry_date', 'category'], row)) for row in cursor.fetchall()]
    return jsonify(items)

# -------- Chatbot --------
@app.route('/chatbot', methods=['POST'])
def chatbot():
    data = request.json
    user_message = data.get('message', '')

    try:
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You're a helpful assistant helping users manage groceries, expiry dates, and recipe suggestions."},
                {"role": "user", "content": user_message}
            ],
            max_tokens=100,
            temperature=0.7
        )

        bot_reply = response.choices[0].message.content.strip()
        return jsonify({'reply': bot_reply})

    except Exception as e:
        print("OpenAI error:", e)
        return jsonify({'reply': "Oops! I couldn't process that right now."})

# -------- Run Server --------
if __name__ == '__main__':
    init_db()
    app.run(debug=True)
