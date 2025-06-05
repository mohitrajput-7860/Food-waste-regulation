import React, { useState } from 'react';
import API from '../api/api';
import './AddFoodForm.css';

function AddFoodForm({ onFoodAdded }) {
  const [form, setForm] = useState({
    name: '',
    quantity: '',
    expiry_date: '',
    category: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post('/add_food', form);
    setForm({ name: '', quantity: '', expiry_date: '', category: '' });
    onFoodAdded();
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input name="name" value={form.name} onChange={handleChange} placeholder="Food name" required />
      <input name="quantity" value={form.quantity} onChange={handleChange} placeholder="Quantity" required />
      <input name="expiry_date" type="date" value={form.expiry_date} onChange={handleChange} required />
      <input name="category" value={form.category} onChange={handleChange} placeholder="Category (e.g. Dairy)" />
      <button type="submit">Add Food</button>
    </form>
  );
}

export default AddFoodForm;
