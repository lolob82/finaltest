import React, { useState, useRef, useEffect } from 'react';
import { FaComments, FaTimes, FaPaperPlane } from 'react-icons/fa';
import { generateClient } from 'aws-amplify/data';
import { useNavigate } from 'react-router-dom';
import './ChatBot.css';

const client = generateClient({ authMode: 'apiKey' });

const ChatBot = ({ cart, addToCart, removeFromCart, updateQuantity }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Bonjour! I\'m your NatureMama Heritage shopping assistant. How can I help you find the perfect natural supplement today?',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const productMap = {
    '1': { id: 1, name: 'Energy Boost Complex', price: 29.99, line: 'Vitality Line', image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400' },
    '2': { id: 2, name: 'Daily Vitality Capsules', price: 34.99, line: 'Vitality Line', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400' },
    '3': { id: 3, name: 'Stress Relief Formula', price: 32.99, line: 'Serenity Line', image: 'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400' },
    '4': { id: 4, name: 'Calm & Balance', price: 36.99, line: 'Serenity Line', image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400' },
    '5': { id: 5, name: 'Immune Defense Plus', price: 38.99, line: 'Immunity Line', image: 'https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=400' },
    '6': { id: 6, name: 'Immunity Shield', price: 35.99, line: 'Immunity Line', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400' },
    '7': { id: 7, name: 'Kids Vitality Gummies', price: 25.99, line: "Children's Line", image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400' },
    '8': { id: 8, name: 'Junior Immune Support', price: 27.99, line: "Children's Line", image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400' },
  };

  const formatCartContents = () => {
    if (cart.length === 0) return 'Empty';
    return cart.map(item => `${item.name} (id:${item.id}) x${item.quantity}`).join(', ');
  };

  const formatConversationHistory = () => {
    return messages.map(msg => `${msg.role}: ${msg.content}`).join('\n');
  };

  const parseResponse = (responseText) => {
    try {
      let parsed = responseText;
      
      // Handle multiple layers of string wrapping
      while (typeof parsed === 'string' && (parsed.startsWith('{') || parsed.startsWith('"{'))) {
        if (parsed.startsWith('"')) {
          parsed = JSON.parse(parsed);
        } else {
          parsed = JSON.parse(parsed);
          break;
        }
      }
      
      return parsed;
    } catch (e) {
      console.error('Parse error:', e);
      return { message: responseText, actions: [] };
    }
  };

  const executeActions = (actions) => {
    if (!actions || actions.length === 0) return;

    actions.forEach(action => {
      switch (action.type) {
        case 'ADD_TO_CART':
          const product = productMap[action.productId];
          if (product) {
            const quantity = action.quantity || 1;
            for (let i = 0; i < quantity; i++) {
              addToCart(product);
            }
          }
          break;
        case 'REMOVE_FROM_CART':
          removeFromCart(parseInt(action.productId));
          break;
        case 'CLEAR_CART':
          cart.forEach(item => removeFromCart(item.id));
          break;
        case 'NAVIGATE_TO_CART':
          navigate('/cart');
          setIsOpen(false);
          break;
        case 'NAVIGATE_TO_PRODUCTS':
          navigate('/products');
          setIsOpen(false);
          break;
        default:
          break;
      }
    });
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const conversationHistory = formatConversationHistory() + `\nuser: ${userMessage}`;
      const cartContents = formatCartContents();

      const response = await client.queries.chatWithAssistant({
        conversationHistory,
        cartContents,
      });

      const responseData = parseResponse(response.data);
      
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: responseData.message || responseData },
      ]);

      if (responseData.actions) {
        executeActions(responseData.actions);
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: 'I apologize, but I encountered an error. Please try again.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {!isOpen && (
        <button className="chat-bubble" onClick={() => setIsOpen(true)}>
          <FaComments />
        </button>
      )}

      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-header-content">
              <FaComments />
              <span>Shopping Assistant</span>
            </div>
            <button className="chat-close" onClick={() => setIsOpen(false)}>
              <FaTimes />
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`chat-message ${msg.role}`}>
                <div className="message-content">{msg.content}</div>
              </div>
            ))}
            {isLoading && (
              <div className="chat-message assistant">
                <div className="message-content typing">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-input-container">
            <input
              type="text"
              className="chat-input"
              placeholder="Ask about our products..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isLoading}
            />
            <button
              className="chat-send"
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
            >
              <FaPaperPlane />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;
