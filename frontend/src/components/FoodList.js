import React from 'react';
import './FoodList.css';

function isNearExpiry(dateStr) {
  const today = new Date();
  const expiry = new Date(dateStr);
  const diffDays = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
  return diffDays <= 3;
}

function FoodList({ foodItems, onDelete }) {
  return (
    <div className="food-list">
      {foodItems.map((item, idx) => (
        <div key={idx} className={`food-item ${isNearExpiry(item.expiry_date) ? 'warning' : ''}`}>
          <div>
            <strong>{item.name}</strong> ({item.quantity})<br />
            <small>Expires: {item.expiry_date}</small><br />
            <small>Category: {item.category}</small>
          </div>
          <button onClick={() => onDelete(item.id)}>❌ Delete</button>
        </div>
      ))}
    </div>
  );
}

export default FoodList;
