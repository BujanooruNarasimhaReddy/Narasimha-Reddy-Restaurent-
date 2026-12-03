import React, { useState } from 'react';
import { 
  UtensilsCrossed, 
  Search, 
  X, 
  ShoppingBag, 
  Bell, 
  PlusCircle, 
  Menu, 
  LogOut, 
  ChevronDown, 
  Check, 
  Clock, 
  MapPin, 
  ClipboardList,
  Sparkles,
  Sun,
  Moon,
  Radio
} from 'lucide-react';

export default function Navbar({
  user,
  onLogout,
  cartCount,
  cartTotal,
  onOpenCart,
  onOpenAddDish,
  onOpenOrders,
  onToggleSidebar,
  searchQuery,
  onSearchChange,
  orderType,
  onToggleOrderType,
  showMobileSidebar,
  theme,
  onToggleTheme,
  isRealtimeOnline,
  onTriggerRealtimePing
}) {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="site-header">
      <div className="header-container">
        {/* Left: Mobile Toggle & Brand Logo */}
        <div className="header-left">
          <button 
            className="btn-icon mobile-menu-btn"
            onClick={onToggleSidebar}
            aria-label="Toggle Navigation Sidebar"
          >
            <Menu size={22} />
          </button>

          <div className="brand-wrapper" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="brand-logo-icon">
              <UtensilsCrossed size={22} />
            </div>
            <div className="brand-info">
              <h1 className="serif-heading">
                BUJANOORU'S <Sparkles size={14} color="#f59e0b" />
              </h1>
              <span className="desktop-only-text">Family Restaurant & Royal Dining</span>
            </div>
          </div>
        </div>

        {/* Center: Search Bar */}
        <div className="header-center">
          <div className="search-box-wrapper">
            <Search size={18} className="search-icon-inside" />
            <input
              type="text"
              placeholder="Search royal biryanis, seafood, tandoor, curries..."
              className="search-input"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
            {searchQuery && (
              <button 
                className="search-clear-btn" 
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Right: Actions */}
        <div className="header-right">
          {/* Dine-In / Delivery Pill Selector */}
          <button 
            className="mode-tag" 
            onClick={onToggleOrderType}
            title="Click to toggle Dine-In or Takeaway"
          >
            {orderType === 'dine-in' ? (
              <>
                <UtensilsCrossed size={14} color="#34d399" />
                <span>Table #4 (Dine-In)</span>
              </>
            ) : (
              <>
                <MapPin size={14} color="#38bdf8" />
                <span>Express Delivery</span>
              </>
            )}
          </button>

          {/* India Contact Hotline (Desktop/Tablet) */}
            <div className="india-phone-badge desktop-only-item">
              <a 
                href="tel:+918247804969" 
                title="Call Bujanooru's Family Restaurant Hotline: +91 8247804969"
                style={{ textDecoration: 'none', color: 'inherit', display: 'inline-flex', alignItems: 'center', gap: 6 }}
              >
                <span className="india-flag-icon">🇮🇳</span>
                <span>+91 8247804969</span>
              </a>
            </div>

          {/* Add New Dish Quick Button (Desktop/Tablet) */}
          <button 
            className="btn btn-outline-gold desktop-only-item"
            onClick={onOpenAddDish}
            style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem', display: 'inline-flex' }}
            title="Add a custom dish to the menu"
          >
            <PlusCircle size={16} />
            <span>Add Dish</span>
          </button>

          {/* Real-Time Live Stream Indicator */}
          <button 
            type="button"
            className="realtime-pill tablet-up-item" 
            onClick={onTriggerRealtimePing}
            style={{ cursor: 'pointer', border: '1px solid rgba(16, 185, 129, 0.45)' }}
            title={isRealtimeOnline ? "Real-Time Backend SSE Stream Active. Click to send live test ping!" : "Connecting to Backend API..."}
          >
            <span className="realtime-dot" style={{ background: isRealtimeOnline ? '#10b981' : '#f59e0b' }} />
            <span>{isRealtimeOnline ? '⚡ Live Real-Time' : 'Syncing'}</span>
          </button>

          {/* Theme Toggle Button (Dark / Light) */}
          <button 
            className="theme-toggle-btn"
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Switch to Royal Light Theme' : 'Switch to Luxury Dark Theme'}
            aria-label="Toggle dark and light theme"
          >
            {theme === 'dark' ? (
              <Sun size={19} color="#fbbf24" />
            ) : (
              <Moon size={19} color="#4f46e5" />
            )}
          </button>

          {/* Notifications Bell */}
          <div style={{ position: 'relative' }} className="tablet-up-item">
            <button 
              className="btn-icon" 
              onClick={() => setShowNotifications(!showNotifications)}
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span style={{
                position: 'absolute',
                top: 8,
                right: 8,
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#f59e0b'
              }} />
            </button>

            {showNotifications && (
              <div 
                style={{
                  position: 'absolute',
                  top: '115%',
                  right: 0,
                  width: 290,
                  background: 'rgba(20, 25, 36, 0.98)',
                  border: '1px solid var(--border-medium)',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: 'var(--shadow-lg)',
                  padding: '1rem',
                  zIndex: 90,
                  backdropFilter: 'blur(16px)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <h4 style={{ fontSize: '0.9rem', color: '#fff' }}>Kitchen Updates</h4>
                  <span style={{ fontSize: '0.7rem', color: 'var(--accent-amber)' }}>Fresh now</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <div style={{ padding: '0.5rem', background: 'rgba(255, 255, 255, 0.04)', borderRadius: 'var(--radius-sm)' }}>
                    🔥 <strong>Chef Bujanooru:</strong> Royal Dum Biryani, Wood-fired Pizzas & Burgers are hot & fresh!
                  </div>
                  <div style={{ padding: '0.5rem', background: 'rgba(255, 255, 255, 0.04)', borderRadius: 'var(--radius-sm)' }}>
                    🎉 <strong>Royal Offer:</strong> Use code <code>BUJANOORU20</code> for 20% off your order!
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Cart Header Button */}
          <button 
            className="cart-header-btn" 
            onClick={onOpenCart}
            aria-label="Open Shopping Cart"
          >
            <ShoppingBag size={18} />
            <span className="cart-count-badge">{cartCount}</span>
            <span style={{ display: 'none' }} className="desktop-cart-price">
              ₹{Math.round(cartTotal)}
            </span>
          </button>

          {/* User Profile Dropdown */}
          <div style={{ position: 'relative' }}>
            <button 
              className="user-profile-btn"
              onClick={() => setShowUserMenu(!showUserMenu)}
              aria-label="User profile"
            >
              <img 
                src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'} 
                alt={user?.name || 'User'} 
                className="user-avatar-img"
              />
              <span className="user-name-text desktop-only-text">{user?.name?.split(' ')[0] || 'Guest'}</span>
              <ChevronDown size={14} color="var(--text-muted)" className="desktop-only-text" />
            </button>

            {showUserMenu && (
              <div 
                style={{
                  position: 'absolute',
                  top: '120%',
                  right: 0,
                  width: 230,
                  background: 'rgba(20, 25, 36, 0.98)',
                  border: '1px solid var(--border-medium)',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: 'var(--shadow-lg)',
                  padding: '0.75rem',
                  zIndex: 90,
                  backdropFilter: 'blur(20px)'
                }}
              >
                <div style={{ padding: '0.5rem 0.5rem 0.75rem', borderBottom: '1px solid var(--border-subtle)', marginBottom: '0.5rem' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#fff' }}>{user?.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--accent-amber)' }}>{user?.role}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user?.email}</div>
                </div>

                <button 
                  className="sidebar-item-btn" 
                  style={{ padding: '0.5rem', width: '100%' }}
                  onClick={() => {
                    setShowUserMenu(false);
                    onOpenOrders();
                  }}
                >
                  <div className="sidebar-item-left">
                    <ClipboardList size={16} />
                    <span>My Past Orders</span>
                  </div>
                </button>

                <button 
                  className="sidebar-item-btn" 
                  style={{ padding: '0.5rem', width: '100%', color: '#fda4af' }}
                  onClick={() => {
                    setShowUserMenu(false);
                    onLogout();
                  }}
                >
                  <div className="sidebar-item-left">
                    <LogOut size={16} />
                    <span>Sign Out</span>
                  </div>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
