import React, { useState, useEffect } from 'react';
import API from './api/api';
import AddFoodForm from './components/AddFoodForm';
import FoodList from './components/FoodList';
import ChatBot from './components/ChatBot';
import BulkUpload from './components/BulkUpload';
import './App.css';

function App() {
  const [foodItems, setFoodItems] = useState([]);
  const [category, setCategory] = useState('');

  const fetchFood = async () => {
    try {
      const res = await API.get('/list_food');
      setFoodItems(res.data);
    } catch (error) {
      console.error('Failed to fetch food items:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/delete_food/${id}`);
      fetchFood();
    } catch (error) {
      console.error('Delete failed:', error);
    }
  };

  useEffect(() => {
    fetchFood();
  }, []);

  const filteredItems = category
    ? foodItems.filter(item =>
        item.category.toLowerCase().includes(category.toLowerCase())
      )
    : foodItems;

  return (
    <div className="container">
      <h1>🥕 Keep It Fresh</h1>

      {/* Add Food Form */}
      <AddFoodForm onFoodAdded={fetchFood} />

      {/* Bulk Upload */}
      <BulkUpload onUpload={fetchFood} />

      {/* Filter by Category */}
      <input
        type="text"
        placeholder="Filter by category (e.g. Dairy, Fruits)..."
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="filter"
      />

      {/* Food List */}
      <FoodList foodItems={filteredItems} onDelete={handleDelete} />

      {/* Chatbot */}
      <div className="chatbot">
        <ChatBot />
      </div>
    </div>
  );
}

export default App;
