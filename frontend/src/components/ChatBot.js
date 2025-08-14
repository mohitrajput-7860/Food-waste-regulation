import React, { useState } from 'react';
import '../App.css'; // Corrected path

function ChatBot() {
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hello! How can I help you reduce food waste today?' }
  ]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (input.trim() === '') return;
    setMessages([...messages, { from: 'user', text: input }]);
    setTimeout(() => {
      setMessages(prev => [...prev, { from: 'bot', text: "I'm still learning! Try asking about expiry or tips." }]);
    }, 800);
    setInput('');
  };

  return (
    <div className="chatbot">
      <div className="chat-header">
        🧠 Keep It Fresh Bot
      </div>
      <div className="chat-body">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`chat-msg ${msg.from === 'user' ? 'user-msg' : 'bot-msg'}`}
          >
            {msg.text}
          </div>
        ))}
      </div>
      <div className="chat-footer">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
          placeholder="Type a message..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default ChatBot;
