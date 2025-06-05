import React, { useState, useEffect } from 'react';
import API from './api/api';
import AddFoodForm from './components/AddFoodForm';
import FoodList from './components/FoodList';
import ChatBot from './components/ChatBot'; // ✅ Import chatbot
import './App.css';

function App() {
  const [foodItems, setFoodItems] = useState([]);
  const [category, setCategory] = useState('');

  const fetchFood = async () => {
    const res = await API.get('/list_food');
    setFoodItems(res.data);
  };

  const handleDelete = async (id) => {
    await API.delete(`/delete_food/${id}`);
    fetchFood();
  };

  useEffect(() => {
    fetchFood();
  }, []);

  const filteredItems = category
    ? foodItems.filter(item => item.category.toLowerCase() === category.toLowerCase())
    : foodItems;

  return (
    <div className="container">
      <h1>🥕 Keep It Fresh</h1>

      {/* Add Food Form */}
      <AddFoodForm onFoodAdded={fetchFood} />

      {/* Filter Input */}
      <input
        type="text"
        placeholder="Filter by category..."
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="filter"
      />

      {/* Food List */}
      <FoodList foodItems={filteredItems} onDelete={handleDelete} />

      {/* ✅ Chatbot - Fixed bottom right */}
      <div
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          zIndex: 1000,
          maxWidth: '350px',
          width: '100%'
        }}
      >
        <ChatBot />
      </div>
    </div>
  );
}

export default App;
