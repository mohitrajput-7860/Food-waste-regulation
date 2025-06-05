import React, { useState, useRef, useEffect } from 'react';
import API from '../api/api';
import './ChatBot.css';  // <-- CSS imported here

const ChatBot = () => {
  const [message, setMessage] = useState('');
  const [chatLog, setChatLog] = useState([]);
  const messagesEndRef = useRef(null);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const newUserMessage = { sender: 'user', text: message };
    setChatLog(prev => [...prev, newUserMessage]);
    setMessage('');

    try {
      const res = await API.post('/chatbot', { message });
      const botReply = res.data.reply;
      setChatLog(prev => [...prev, { sender: 'bot', text: botReply }]);
    } catch (error) {
      console.error("Chatbot error:", error);
      setChatLog(prev => [...prev, { sender: 'bot', text: "Sorry, I couldn't respond. Try again later." }]);
    }
  };

  // Scroll to bottom when chatLog changes
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatLog]);

  // Handle Enter key for sending message
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        Chat Assistant
        {/* You can add a close button here */}
      </div>

      <div className="chatbot-messages">
        {chatLog.map((msg, idx) => (
          <div
            key={idx}
            style={{
              textAlign: msg.sender === 'user' ? 'right' : 'left',
              marginBottom: '10px',
              color: msg.sender === 'user' ? '#2874f0' : '#333',
            }}
          >
            <strong>{msg.sender === 'user' ? 'You' : 'Bot'}: </strong>
            {msg.text}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="chatbot-input-container">
        <input
          type="text"
          className="chatbot-input"
          value={message}
          placeholder="Ask something..."
          onChange={e => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          className="chatbot-send-btn"
          onClick={sendMessage}
          disabled={!message.trim()}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatBot;
