import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  X, 
  Send, 
  Sparkles, 
  UtensilsCrossed, 
  Phone, 
  CalendarCheck, 
  ShoppingBag, 
  Bot, 
  Check, 
  Trash2,
  ChevronDown
} from 'lucide-react';

const SUGGESTIONS = [
  "🥞 Royal Tiffins (Dosa, Idli, Uggani & Bajji)",
  "🍕 Recommend Best Pizzas & Burgers",
  "👑 What's the Chef's Special Biryani?",
  "🟢 Show Pure Veg Options",
  "🌶️ Sizzling Spicy Snacks",
  "🎟️ What is the Discount Coupon?",
  "📅 Book a Table",
  "📞 Call Restaurant Hotline"
];

export default function ChatbotModal({
  dishes,
  onAddToCart,
  onOpenReservation,
  onApplyCoupon,
  cartTotal
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const messagesEndRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Namaste! 🙏 Welcome to Bujanooru's Family Restaurant. I'm Chef Bujanooru's AI Food Concierge.\n\nLooking for royal Tiffins (Ghee Karam Dosa, Thatte Idli, Vada, Rayalaseema Uggani & Mirchi Bajji), Hyderabadi Dum Biryanis, Pizzas, or Burgers? Tell me what you're craving or tap an option below!",
      timestamp: 'Just now',
      suggestedDishes: []
    }
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setUnreadCount(0);
    }
  }, [isOpen, messages, isTyping]);

  const handleSendMessage = (textToSend) => {
    const query = (textToSend || inputMessage).trim();
    if (!query) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);

    // Bot Response Logic
    setTimeout(() => {
      const q = query.toLowerCase();
      let replyText = "";
      let matchedDishes = [];
      let actionType = null;

      if (q.includes('tiffin') || q.includes('dosa') || q.includes('idli') || q.includes('vada') || q.includes('uggani') || q.includes('bajji') || q.includes('baggy') || q.includes('poori') || q.includes('pesarattu')) {
        matchedDishes = dishes.filter(d => d.category === 'Royal Tiffins');
        replyText = "Here are our authentic South Indian Royal Tiffins: hot Ghee Karam Dosa, Thatte Idli with Podi, Medu Vada, Rayalaseema Uggani, and crispy Mirchi Bajjis!";
      } else if (q.includes('pizza') || q.includes('burger')) {
        matchedDishes = dishes.filter(d => d.category === 'Pizzas' || d.category === 'Burgers');
        replyText = "Here are our signature artisan Pizzas and handcrafted Burgers fresh from our wood-fired oven and grill!";
      } else if (q.includes('biryani') || q.includes('dum')) {
        matchedDishes = dishes.filter(d => d.category === 'Royal Biryanis');
        replyText = "Our royal Hyderabadi Dum Biryanis are slow-cooked with pure desi ghee, saffron milk, and aromatic spices!";
      } else if (q.includes('snack') || q.includes('fries') || q.includes('wings')) {
        matchedDishes = dishes.filter(d => d.category === 'Snacks');
        replyText = "Check out our fiery and crispy snacks, including Peri Peri Masala Fries and Tandoori Chicken Wings!";
      } else if (q.includes('veg') && !q.includes('non')) {
        matchedDishes = dishes.filter(d => d.isVeg);
        replyText = "We take immense pride in our 100% vegetarian royal delights prepared in pure desi ghee:";
      } else if (q.includes('spicy') || q.includes('fiery')) {
        matchedDishes = dishes.filter(d => d.isSpicy);
        replyText = "Here are our chef's most fiery, spicy favorites packed with authentic Indian spices!";
      } else if (q.includes('coupon') || q.includes('discount') || q.includes('offer')) {
        actionType = 'coupon';
        replyText = "🎉 Use VIP code **BUJANOORU20** at checkout for a flat 20% OFF on all orders!";
      } else if (q.includes('book') || q.includes('table') || q.includes('reserve')) {
        actionType = 'reserve';
        replyText = "We would love to host your family! Click the button below to reserve your priority seating.";
      } else if (q.includes('phone') || q.includes('call') || q.includes('contact') || q.includes('number')) {
        actionType = 'phone';
        replyText = "You can call our direct restaurant hotline anytime at: 🇮🇳 **+91 8247804969**.";
      } else if (q.includes('dessert') || q.includes('sweet') || q.includes('drink')) {
        matchedDishes = dishes.filter(d => d.category === 'Desserts & Drinks');
        replyText = "End your royal feast on a sweet note with our handcrafted royal desserts and Mango Malai Lassi!";
      } else {
        // General Search / Recommendation
        const found = dishes.filter(d => 
          d.name.toLowerCase().includes(q) || 
          d.description.toLowerCase().includes(q)
        );
        if (found.length > 0) {
          matchedDishes = found.slice(0, 3);
          replyText = `I found ${found.length} delicious dish${found.length > 1 ? 'es' : ''} matching "${query}":`;
        } else {
          replyText = "I'm here to help you experience the finest dining at Bujanooru's Family Restaurant! Ask me about our royal biryanis, pizzas, burgers, snacks, booking a table, or offers like code BUJANOORU20!";
        }
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestedDishes: matchedDishes.slice(0, 3),
          actionType
        }
      ]);
      setIsTyping(false);
    }, 650);
  };

  return (
    <>
      {/* Floating Chat Trigger Button */}
      {!isOpen && (
        <button
          className="chatbot-floating-trigger"
          onClick={() => setIsOpen(true)}
          aria-label="Open Bujanooru Foodie Assistant"
          title="Chat with Chef Bujanooru AI Concierge"
        >
          <div className="chatbot-trigger-icon">
            <Bot size={24} />
          </div>
          <div className="chatbot-trigger-text desktop-only-text">
            <span>Ask Chef Bujanooru</span>
          </div>
          {unreadCount > 0 && (
            <span className="chatbot-unread-dot" />
          )}
        </button>
      )}

      {/* Interactive Chat Window */}
      {isOpen && (
        <div className="chatbot-window">
          {/* Header */}
          <div className="chatbot-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="chatbot-avatar-container">
                <UtensilsCrossed size={18} color="#0b0d12" />
                <span className="chatbot-online-pulse" />
              </div>
              <div>
                <h4 style={{ margin: 0, fontSize: '0.96rem', fontWeight: 800, color: '#fff', letterSpacing: '0.02em' }}>
                  Chef Bujanooru AI
                </h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.72rem', color: '#34d399' }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981' }} />
                  <span>Online • Family Concierge</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <button
                className="chatbot-header-btn"
                onClick={() => {
                  setMessages([
                    {
                      id: Date.now(),
                      sender: 'bot',
                      text: "Chat cleared! How may I assist you with your order today?",
                      timestamp: 'Just now',
                      suggestedDishes: []
                    }
                  ]);
                }}
                title="Clear conversation"
              >
                <Trash2 size={16} />
              </button>
              <button
                className="chatbot-header-btn"
                onClick={() => setIsOpen(false)}
                title="Close chat"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Messages Body */}
          <div className="chatbot-body">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`chatbot-message-row ${msg.sender === 'user' ? 'user-msg' : 'bot-msg'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="chatbot-msg-avatar">
                    <Bot size={15} />
                  </div>
                )}
                <div className="chatbot-msg-bubble">
                  <div style={{ whiteSpace: 'pre-line', lineHeight: 1.45, fontSize: '0.86rem' }}>
                    {msg.text}
                  </div>

                  {/* Action Triggers */}
                  {msg.actionType === 'coupon' && (
                    <button
                      className="btn btn-primary"
                      style={{ marginTop: 8, padding: '0.35rem 0.75rem', fontSize: '0.8rem', width: '100%' }}
                      onClick={() => onApplyCoupon && onApplyCoupon('BUJANOORU20')}
                    >
                      <Sparkles size={14} />
                      <span>Apply Code BUJANOORU20 (20% Off)</span>
                    </button>
                  )}

                  {msg.actionType === 'reserve' && (
                    <button
                      className="btn btn-secondary"
                      style={{ marginTop: 8, padding: '0.35rem 0.75rem', fontSize: '0.8rem', width: '100%' }}
                      onClick={() => onOpenReservation && onOpenReservation()}
                    >
                      <CalendarCheck size={14} color="#38bdf8" />
                      <span>Open Table Booking Form</span>
                    </button>
                  )}

                  {msg.actionType === 'phone' && (
                    <a
                      href="tel:+918247804969"
                      className="india-phone-badge"
                      style={{ marginTop: 8, textDecoration: 'none', display: 'inline-flex' }}
                    >
                      <span>🇮🇳 Call +91 8247804969</span>
                    </a>
                  )}

                  {/* Dish Cards inside Chat */}
                  {msg.suggestedDishes && msg.suggestedDishes.length > 0 && (
                    <div className="chatbot-dish-suggestions">
                      {msg.suggestedDishes.map((dish) => (
                        <div key={dish.id} className="chatbot-dish-card">
                          <img 
                            src={dish.image} 
                            alt={dish.name}
                            className="chatbot-dish-thumb"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80";
                            }}
                          />
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div className="chatbot-dish-name">{dish.name}</div>
                            <div className="chatbot-dish-price">₹{dish.price}</div>
                          </div>
                          <button
                            className="btn btn-outline-gold"
                            style={{ padding: '0.25rem 0.6rem', fontSize: '0.74rem' }}
                            onClick={() => onAddToCart && onAddToCart(dish)}
                          >
                            <ShoppingBag size={12} />
                            <span>Add</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <span className="chatbot-msg-time">{msg.timestamp}</span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="chatbot-message-row bot-msg">
                <div className="chatbot-msg-avatar">
                  <Bot size={15} />
                </div>
                <div className="chatbot-typing-indicator">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggestion Chips */}
          <div className="chatbot-suggestions-chips">
            {SUGGESTIONS.map((sug, idx) => (
              <button
                key={idx}
                type="button"
                className="chatbot-sug-btn"
                onClick={() => handleSendMessage(sug)}
              >
                {sug}
              </button>
            ))}
          </div>

          {/* Input Footer */}
          <form 
            className="chatbot-footer" 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
          >
            <input
              type="text"
              placeholder="Ask Chef Bujanooru anything..."
              className="chatbot-input"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
            />
            <button
              type="submit"
              disabled={!inputMessage.trim()}
              className="chatbot-send-btn"
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
