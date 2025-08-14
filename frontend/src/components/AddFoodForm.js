import React, { useState } from 'react';
import API from '../api/api';

function AddFoodForm({ onFoodAdded }) {
  const [formData, setFormData] = useState({
    name: '',
    quantity: '',
    expiry_date: '',
    category: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post('/add_food', formData);
    setFormData({ name: '', quantity: '', expiry_date: '', category: '' });
    onFoodAdded();
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2 className="card-title">➕ Add Food Item</h2>
      <div className="form-group">
        <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Food name" required />
        <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} placeholder="Quantity" required />
        <input type="date" name="expiry_date" value={formData.expiry_date} onChange={handleChange} required />
        <input type="text" name="category" value={formData.category} onChange={handleChange} placeholder="Category" />
        <button type="submit" className="btn-primary">Add</button>
      </div>
    </form>
  );
}

export default AddFoodForm;
