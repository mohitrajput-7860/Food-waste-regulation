import React from 'react';
import '../App.css'; // Unified modern CSS

function FoodList({ foodItems, onDelete }) {
  const handleUse = async (id) => {
    try {
      const res = await fetch(`http://127.0.0.1:5000/api/use-item/${id}`, {
        method: 'POST',
      });
      if (!res.ok) throw new Error('Failed to use item');
      window.location.reload();
    } catch (err) {
      console.error('Error using item:', err);
    }
  };

  const isExpired = (expiryDate) => {
    const today = new Date().toISOString().split('T')[0];
    return expiryDate < today;
  };

  return (
    <div className="food-list">
      {foodItems.length === 0 ? (
        <p className="empty">No food items added yet.</p>
      ) : (
        foodItems.map((item) => (
          <div
            className={`food-card ${isExpired(item.expiry_date) ? 'expired' : ''}`}
            key={item.id}
          >
            <div className="food-card-header">
              <h3 className="food-name">{item.name}</h3>
              <span className={`food-category ${item.category.toLowerCase()}`}>
                {item.category}
              </span>
            </div>

            <div className="food-details">
              <p>
                <strong>Expiry:</strong>{' '}
                <span className={isExpired(item.expiry_date) ? 'expired-text' : ''}>
                  {item.expiry_date}
                </span>
              </p>
              <p>
                <strong>Quantity:</strong> {item.quantity}
              </p>
            </div>

            <div className="food-actions">
              <button className="btn use" onClick={() => handleUse(item.id)}>
                Use 1
              </button>
              <button className="btn delete" onClick={() => onDelete(item.id)}>
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default FoodList;
