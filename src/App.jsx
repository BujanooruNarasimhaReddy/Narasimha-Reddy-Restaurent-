import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Search, 
  SlidersHorizontal, 
  Flame, 
  UtensilsCrossed, 
  PlusCircle, 
  ShoppingBag, 
  CalendarCheck, 
  Heart, 
  Clock, 
  X,
  Compass,
  ArrowRight,
  Sun,
  Moon,
  Radio,
  MapPin,
  Phone,
  Send,
  Printer
} from 'lucide-react';

import { INITIAL_DISHES, CATEGORIES } from './data/initialDishes';
import { 
  fetchDishesFromApi, 
  addDishToApi, 
  fetchOrdersFromApi, 
  submitOrderToApi, 
  submitReservationToApi, 
  checkServerHealth, 
  connectRealTimeStream,
  triggerTestBroadcast 
} from './services/api';

import AuthPage from './components/AuthPage';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import DishCard from './components/DishCard';
import AddDishModal from './components/AddDishModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import DishDetailModal from './components/DishDetailModal';
import OrdersModal from './components/OrdersModal';
import ReservationModal from './components/ReservationModal';
import FixedFooter from './components/FixedFooter';
import ChatbotModal from './components/ChatbotModal';
import Toast from './components/Toast';

export default function App() {
  // Theme State (Dark & Light)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('narasimha_theme') || 'dark';
  });

  // Real-Time API Status
  const [isRealtimeOnline, setIsRealtimeOnline] = useState(false);

  // Authentication State
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('savoria_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Dishes & Menu State
  const [dishes, setDishes] = useState(() => {
    try {
      localStorage.removeItem('savoria_dishes');
      localStorage.removeItem('narasimha_dishes_v2');
      localStorage.removeItem('bujanooru_dishes_v3');
      localStorage.removeItem('bujanooru_dishes_v4');
      const saved = localStorage.getItem('bujanooru_dishes_v5');
      if (saved) {
        const parsed = JSON.parse(saved);
        const hasTiffins = parsed.some((d) => d.category === 'Royal Tiffins');
        if (hasTiffins && parsed.length >= INITIAL_DISHES.length) {
          return parsed;
        }
      }
      localStorage.setItem('bujanooru_dishes_v5', JSON.stringify(INITIAL_DISHES));
      return INITIAL_DISHES;
    } catch {
      return INITIAL_DISHES;
    }
  });

  // Cart State
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('savoria_cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Orders History State
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('savoria_orders');
    return saved ? JSON.parse(saved) : [];
  });

  // Favorites / Wishlist
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('savoria_favorites');
    return saved ? JSON.parse(saved) : ['dish-nr-1', 'dish-nr-2', 'dish-1'];
  });

  // Filtering & Search
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isVegOnly, setIsVegOnly] = useState(false);
  const [isFavoritesOnly, setIsFavoritesOnly] = useState(false);
  const [orderType, setOrderType] = useState('dine-in'); // 'dine-in' or 'delivery'

  // Cart Drawer & Checkout Details
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [chefNote, setChefNote] = useState('');

  // Modals
  const [isAddDishOpen, setIsAddDishOpen] = useState(false);
  const [selectedDishForDetail, setSelectedDishForDetail] = useState(null);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Toasts
  const [toasts, setToasts] = useState([]);

  // Theme Sync Effect
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('narasimha_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Toast Helper
  const showToast = (text, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  };

  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Developer Tools & Shortcut Protection (F12, Ctrl+Shift+I/C/J, Ctrl+U, Right-Click)
  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault();
    };
    const handleKeyDown = (e) => {
      if (e.key === 'F12') {
        e.preventDefault();
        return false;
      }
      if (
        e.ctrlKey &&
        e.shiftKey &&
        ['I', 'C', 'J', 'i', 'c', 'j'].includes(e.key)
      ) {
        e.preventDefault();
        return false;
      }
      if (e.ctrlKey && ['U', 'u'].includes(e.key)) {
        e.preventDefault();
        return false;
      }
    };
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Auto-close mobile sidebar on desktop resize & toggle body class
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileSidebarOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isMobileSidebarOpen) {
      document.body.classList.add('sidebar-open');
    } else {
      document.body.classList.remove('sidebar-open');
    }
    return () => {
      document.body.classList.remove('sidebar-open');
    };
  }, [isMobileSidebarOpen]);

  // Real-Time Backend API Initialization & EventSource Subscription
  useEffect(() => {
    // 1. Initial REST API load
    async function loadBackendData() {
      const health = await checkServerHealth();
      if (health.online) {
        setIsRealtimeOnline(true);
      }

      const backendDishes = await fetchDishesFromApi(dishes);
      if (backendDishes && backendDishes.length > 0) {
        const hasTiffins = backendDishes.some((d) => d.category === 'Royal Tiffins');
        if (!hasTiffins) {
          const merged = [...backendDishes, ...INITIAL_DISHES.filter((d) => d.category === 'Royal Tiffins')];
          setDishes(merged);
        } else {
          setDishes(backendDishes);
        }
      }

      const backendOrders = await fetchOrdersFromApi(orders);
      if (backendOrders && backendOrders.length > 0) {
        setOrders(backendOrders);
      }
    }

    loadBackendData();

    // 2. Real-Time Server-Sent Events (SSE) Stream
    const unsubscribe = connectRealTimeStream({
      onConnect: () => {
        setIsRealtimeOnline(true);
      },
      onDishAdded: (newDish) => {
        setDishes((prev) => {
          if (prev.some((d) => d.id === newDish.id)) return prev;
          return [newDish, ...prev];
        });
        showToast(`⚡ Real-Time Update: "${newDish.name}" added to menu!`);
      },
      onOrderPlaced: (newOrder) => {
        setOrders((prev) => {
          if (prev.some((o) => o.orderId === newOrder.orderId)) return prev;
          return [newOrder, ...prev];
        });
      },
      onOrderStatusUpdate: ({ orderId, status }) => {
        setOrders((prev) =>
          prev.map((o) => (o.orderId === orderId ? { ...o, status } : o))
        );
        showToast(`🍳 Kitchen Status Update: #${orderId} is now ${status}!`, 'info');
      },
      onTestPing: (data) => {
        showToast(data.message || '⚡ Real-Time Verified: Live Server-Sent Events (SSE) pulse received!', 'success');
      },
      onError: () => {
        setIsRealtimeOnline(false);
      }
    });

    return () => {
      unsubscribe();
    };
  }, []);

  // Auto-heal synchronization: Ensure all 10 Royal Tiffins exist and images are updated
  useEffect(() => {
    const hasTiffins = dishes.some((d) => d.category === 'Royal Tiffins');
    const missingDishes = INITIAL_DISHES.filter((init) => !dishes.some((d) => d.id === init.id));
    if (!hasTiffins || missingDishes.length > 0) {
      setDishes((prev) => {
        const updated = [...prev];
        missingDishes.forEach((item) => {
          if (!updated.some((u) => u.id === item.id)) {
            updated.push(item);
          }
        });
        return updated.map((d) => {
          const matchingInit = INITIAL_DISHES.find((i) => i.id === d.id);
          return matchingInit ? { ...d, image: matchingInit.image } : d;
        });
      });
    }
  }, [dishes]);

  // Local Storage Persistence
  useEffect(() => {
    if (user) {
      localStorage.setItem('savoria_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('savoria_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('bujanooru_dishes_v5', JSON.stringify(dishes));
  }, [dishes]);

  useEffect(() => {
    localStorage.setItem('savoria_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('savoria_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('savoria_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Auth Handlers
  const handleLogin = (userData) => {
    setUser(userData);
    showToast(`Welcome to Bujanooru's Family Restaurant, ${userData.name}!`);
  };

  const handleLogout = () => {
    setUser(null);
    showToast('Signed out successfully', 'info');
  };

  // Cart Operations
  const handleAddToCart = (dish, qty = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === dish.id);
      if (existing) {
        return prev.map((item) =>
          item.id === dish.id ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prev, { ...dish, quantity: qty }];
    });
    showToast(`Added ${dish.name} to cart`);
  };

  const handleUpdateCartQty = (dishId, newQty) => {
    if (newQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== dishId));
      showToast('Item removed from cart', 'info');
    } else {
      setCartItems((prev) =>
        prev.map((item) =>
          item.id === dishId ? { ...item, quantity: newQty } : item
        )
      );
    }
  };

  const handleRemoveFromCart = (dishId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== dishId));
    showToast('Item removed from cart', 'info');
  };

  const handleClearCart = () => {
    setCartItems([]);
    setAppliedCoupon('');
    setChefNote('');
    showToast('Cart cleared', 'info');
  };

  // Custom Dish Creation (API + State)
  const handleAddNewDish = async (newDish) => {
    // Save to backend REST API
    const savedDish = await addDishToApi(newDish);

    setDishes((prev) => {
      if (prev.some((d) => d.id === savedDish.id)) return prev;
      return [savedDish, ...prev];
    });

    showToast(`"${savedDish.name}" added to live menu at ₹${Math.round(savedDish.price)}!`);
    setSelectedCategory('All');
  };

  // Favorites toggle
  const handleToggleFavorite = (dishId) => {
    setFavorites((prev) => {
      const exists = prev.includes(dishId);
      if (exists) {
        showToast('Removed from favorites', 'info');
        return prev.filter((id) => id !== dishId);
      } else {
        showToast('Saved to your favorites! ❤️');
        return [...prev, dishId];
      }
    });
  };

  // Completed order callback (API + State)
  const handleOrderCompleted = async (newOrder) => {
    // Post to backend REST API
    const savedOrder = await submitOrderToApi(newOrder);

    setOrders((prev) => [savedOrder, ...prev]);
    setCartItems([]);
    setAppliedCoupon('');
    setChefNote('');
    setIsCartOpen(false);
  };

  // Re-order past order items
  const handleReorder = (items) => {
    items.forEach((item) => {
      handleAddToCart(item, item.quantity);
    });
    setIsOrdersOpen(false);
    setIsCartOpen(true);
    showToast('Order items reloaded into cart!');
  };

  // Reservation handler (API + State)
  const handleReservationSubmit = async (resData) => {
    await submitReservationToApi(resData);
    showToast(`Table confirmed for ${resData.guests} on ${resData.date} at ${resData.time}!`);
  };

  // Filter dishes
  const filteredDishes = dishes.filter((dish) => {
    if (isFavoritesOnly && !favorites.includes(dish.id)) {
      return false;
    }
    if (selectedCategory !== 'All' && dish.category !== selectedCategory) {
      return false;
    }
    if (isVegOnly && !dish.isVeg) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = dish.name.toLowerCase().includes(q);
      const matchDesc = dish.description.toLowerCase().includes(q);
      const matchCategory = dish.category.toLowerCase().includes(q);
      const matchIngredients = dish.ingredients?.some((ing) => ing.toLowerCase().includes(q));
      if (!matchName && !matchDesc && !matchCategory && !matchIngredients) {
        return false;
      }
    }
    return true;
  });

  // Calculate category counts
  const categoryCounts = CATEGORIES.reduce((acc, cat) => {
    if (cat === 'All') {
      acc[cat] = dishes.length;
    } else {
      acc[cat] = dishes.filter((d) => d.category === cat).length;
    }
    return acc;
  }, {});

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalCartAmount = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // If user not logged in, show Auth Page
  if (!user) {
    return (
      <>
        <AuthPage onLogin={handleLogin} />
        <Toast toasts={toasts} onDismiss={dismissToast} />
      </>
    );
  }

  return (
    <div className="app-container">
      {/* 1. FIXED HEADER */}
      <Navbar
        user={user}
        onLogout={handleLogout}
        cartCount={totalCartCount}
        cartTotal={totalCartAmount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAddDish={() => setIsAddDishOpen(true)}
        onOpenOrders={() => setIsOrdersOpen(true)}
        onToggleSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        orderType={orderType}
        onToggleOrderType={() => {
          const next = orderType === 'dine-in' ? 'delivery' : 'dine-in';
          setOrderType(next);
          showToast(`Switched mode to ${next === 'dine-in' ? 'Table Dine-In' : 'Express Delivery'}`);
        }}
        showMobileSidebar={isMobileSidebarOpen}
        theme={theme}
        onToggleTheme={toggleTheme}
        isRealtimeOnline={isRealtimeOnline}
        onTriggerRealtimePing={triggerTestBroadcast}
      />

      {/* 2. FIXED APP BODY (SIDEBAR FIXED, ONLY BODY SCROLLS) */}
      <div className="app-body">
        {/* FIXED LEFT SIDEBAR */}
        <Sidebar
          categories={CATEGORIES}
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            setIsFavoritesOnly(false);
          }}
          categoryCounts={categoryCounts}
          onOpenAddDish={() => setIsAddDishOpen(true)}
          onOpenOrders={() => setIsOrdersOpen(true)}
          onOpenReservation={() => setIsReservationOpen(true)}
          onLogout={handleLogout}
          user={user}
          isOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
          wishlistCount={favorites.length}
          onShowFavoritesOnly={() => setIsFavoritesOnly(!isFavoritesOnly)}
          isFavoritesFilter={isFavoritesOnly}
        />

        {/* ONLY MAIN CONTENT SCROLLS! */}
        <main className="main-content" id="main-scroll-container">
          {/* Hero Banner */}
          <section className="hero-banner">
            <div className="hero-banner-content">
              <div className="hero-subtitle-badge">
                <Sparkles size={14} /> Bujanooru's Family Restaurant 2026
              </div>

              <h2 className="hero-title serif-heading">
                Bujanooru's Family Restaurant <br />
                Royal Flavors & Heritage.
              </h2>

              <p className="hero-desc">
                Welcome to the family feast, <strong>{user.name}</strong>. Enjoy authentic Hyderabadi Dum Biryani, wood-fired Pizzas, juicy Burgers, sizzling Snacks, and fresh Sea Foods. Order directly to your table or express delivery.
              </p>

              <div className="hero-actions">
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setSelectedCategory('Pizzas');
                    setIsFavoritesOnly(false);
                  }}
                >
                  <Sparkles size={16} />
                  <span>Bujanooru's Specials</span>
                </button>

                <button
                  className="btn btn-outline-gold"
                  onClick={() => setIsAddDishOpen(true)}
                >
                  <PlusCircle size={16} />
                  <span>+ Enter & Add New Dish</span>
                </button>

                <button
                  className="btn btn-secondary"
                  onClick={() => setIsReservationOpen(true)}
                >
                  <CalendarCheck size={16} />
                  <span>Book a Table</span>
                </button>
              </div>
            </div>
          </section>

          {/* Mobile & Tablet Dedicated Search Bar */}
          <div className="mobile-menu-search-bar">
            <div className="search-box-wrapper">
              <Search size={16} className="search-icon-inside" />
              <input
                type="text"
                placeholder="Search royal biryanis, seafood, tandoor..."
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button 
                  className="search-clear-btn" 
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter & Controls Bar */}
          <section className="filter-bar-section">
            <div className="category-chips-scroll">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  className={`category-chip-btn ${selectedCategory === cat && !isFavoritesOnly ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setIsFavoritesOnly(false);
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="secondary-filter-controls">
              <button
                className={`veg-toggle-btn ${isVegOnly ? 'active' : ''}`}
                onClick={() => setIsVegOnly(!isVegOnly)}
              >
                <span>🟢</span>
                <span>Veg Only</span>
              </button>

              <button
                className={`veg-toggle-btn ${isFavoritesOnly ? 'active' : ''}`}
                onClick={() => setIsFavoritesOnly(!isFavoritesOnly)}
              >
                <Heart size={14} fill={isFavoritesOnly ? '#f43f5e' : 'none'} color="#f43f5e" />
                <span>Favorites ({favorites.length})</span>
              </button>
            </div>
          </section>

          {/* Dishes Count & Active Filters Indicator */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div>
              <span style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                {isFavoritesOnly ? 'Your Favorite Dishes' : selectedCategory}
              </span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginLeft: 8 }}>
                ({filteredDishes.length} {filteredDishes.length === 1 ? 'item' : 'items'} available)
              </span>
            </div>

            {(searchQuery || isVegOnly || isFavoritesOnly || selectedCategory !== 'All') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                  setIsVegOnly(false);
                  setIsFavoritesOnly(false);
                }}
                style={{ fontSize: '0.8rem', color: 'var(--accent-amber)', display: 'inline-flex', alignItems: 'center', gap: 4 }}
              >
                <X size={14} /> Reset all filters
              </button>
            )}
          </div>

          {/* Dishes Catalog Grid */}
          {filteredDishes.length === 0 ? (
            <div style={{
              padding: '4rem 1.5rem',
              textAlign: 'center',
              background: 'var(--bg-card)',
              borderRadius: 'var(--radius-xl)',
              border: '1px dashed var(--border-medium)',
              margin: '2rem 0',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <UtensilsCrossed size={48} color="var(--text-muted)" strokeWidth={1.5} />
              <h3 style={{ fontSize: '1.35rem', color: 'var(--text-primary)' }}>No dishes found matching your criteria</h3>
              <p style={{ color: 'var(--text-secondary)', maxWidth: 380, fontSize: '0.9rem' }}>
                Try clearing search terms or create a custom dish with our "Add Dish" feature!
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    setSearchQuery('');
                    setIsVegOnly(false);
                    setIsFavoritesOnly(false);
                    setSelectedCategory('All');
                  }}
                >
                  Show All Dishes
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => setIsAddDishOpen(true)}
                >
                  <PlusCircle size={16} />
                  <span>+ Add New Dish Now</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="dishes-grid">
              {filteredDishes.map((dish) => {
                const cartItem = cartItems.find((ci) => ci.id === dish.id);
                const cartQty = cartItem ? cartItem.quantity : 0;
                const isFav = favorites.includes(dish.id);

                return (
                  <DishCard
                    key={dish.id}
                    dish={dish}
                    cartQty={cartQty}
                    onAddToCart={handleAddToCart}
                    onUpdateQty={handleUpdateCartQty}
                    isFavorite={isFav}
                    onToggleFavorite={handleToggleFavorite}
                    onViewDetails={(d) => setSelectedDishForDetail(d)}
                  />
                );
              })}
            </div>
          )}

          {/* Add Custom Dish Section Banner */}
          <section style={{
            background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.12) 0%, rgba(234, 88, 12, 0.08) 100%)',
            border: '1px solid rgba(245, 158, 11, 0.3)',
            borderRadius: 'var(--radius-xl)',
            padding: '2rem',
            marginBottom: '3rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: 'linear-gradient(135deg, #f59e0b, #ea580c)',
                color: '#0b0d12',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <PlusCircle size={22} />
              </div>
              <div>
                <h3 className="serif-heading" style={{ fontSize: '1.35rem', color: 'var(--text-primary)' }}>
                  Have a Custom Culinary Creation or Special Request?
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                  Enter and add your custom dish with personalized pricing, photo, ingredients, and send it straight to our real-time kitchen order stream!
                </p>
              </div>
            </div>

            <div>
              <button
                className="btn btn-primary"
                onClick={() => setIsAddDishOpen(true)}
                style={{ padding: '0.75rem 1.5rem' }}
              >
                <span>Enter & Add New Dish with Pricing</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </section>

          {/* Extended Banquet & Hospitality Story (inside scrollable body) */}
          <section style={{
            padding: '2rem',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-xl)',
            marginBottom: '3rem'
          }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--accent-amber)', fontWeight: 700, textTransform: 'uppercase' }}>
                  Royal Hospitality & Heritage
                </span>
                <h3 className="serif-heading" style={{ fontSize: '1.6rem', color: 'var(--text-primary)', marginTop: 4, marginBottom: 8 }}>
                  Narasimha Reddy Restaurant & Grand Banquet
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '1rem' }}>
                  Founded on principles of uncompromised taste and warm Indian hospitality, our kitchen brings together timeless royal Dum Biryanis, artisanal tandoor grills, wood-fired sourdough pizzas, and gourmet international creations.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  <span>📍 Grand Epicurean Way, Gourmet Quarter</span>
                  <span><span style={{ fontSize: '1rem' }}>🇮🇳</span> Hotline: <a href="tel:+918247804969" style={{ color: 'var(--accent-amber)', fontWeight: 700, textDecoration: 'none' }}>+91 8247804969</a></span>
                  <span>✨ Michelin & Heritage Guide Selection 2026</span>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* 3. FIXED FOOTER (PINNED AT BOTTOM ACROSS ALL VIEWS) */}
      <FixedFooter
        onOpenReservation={() => setIsReservationOpen(true)}
        onOpenAddDish={() => setIsAddDishOpen(true)}
        orderType={orderType}
      />

      {/* MODALS */}
      {/* 1. Add Dish Modal */}
      <AddDishModal
        isOpen={isAddDishOpen}
        onClose={() => setIsAddDishOpen(false)}
        onAddDish={handleAddNewDish}
      />

      {/* 2. Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onProceedCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        appliedCoupon={appliedCoupon}
        onApplyCoupon={(code) => {
          setAppliedCoupon(code);
          showToast(`Coupon ${code} applied successfully!`);
        }}
        chefNote={chefNote}
        onChefNoteChange={setChefNote}
      />

      {/* 3. Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        appliedCoupon={appliedCoupon}
        chefNote={chefNote}
        orderType={orderType}
        user={user}
        onOrderCompleted={handleOrderCompleted}
      />

      {/* 4. Dish Detail Modal */}
      {selectedDishForDetail && (
        <DishDetailModal
          dish={selectedDishForDetail}
          isOpen={Boolean(selectedDishForDetail)}
          onClose={() => setSelectedDishForDetail(null)}
          cartQty={
            cartItems.find((ci) => ci.id === selectedDishForDetail.id)?.quantity || 0
          }
          onAddToCart={handleAddToCart}
          onUpdateQty={handleUpdateCartQty}
          isFavorite={favorites.includes(selectedDishForDetail.id)}
          onToggleFavorite={handleToggleFavorite}
        />
      )}

      {/* 5. Orders History Modal */}
      <OrdersModal
        isOpen={isOrdersOpen}
        onClose={() => setIsOrdersOpen(false)}
        orders={orders}
        onReorder={handleReorder}
      />

      {/* 6. Table Reservation Modal */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
        onReserved={handleReservationSubmit}
      />

      {/* 7. AI Food Concierge Chatbot */}
      <ChatbotModal
        dishes={dishes}
        onAddToCart={handleAddToCart}
        onOpenReservation={() => setIsReservationOpen(true)}
        onApplyCoupon={(code) => {
          setAppliedCoupon(code);
          showToast(`Coupon ${code} applied successfully!`, 'success');
        }}
        cartTotal={cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)}
      />

      {/* Global Toast System */}
      <Toast toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
