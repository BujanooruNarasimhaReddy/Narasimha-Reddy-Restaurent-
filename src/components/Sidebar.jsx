import React from 'react';
import { 
  Compass, 
  Sparkles, 
  Pizza, 
  Utensils, 
  Flame, 
  Coffee, 
  IceCream, 
  PlusCircle, 
  ClipboardList, 
  CalendarCheck, 
  LogOut, 
  X, 
  Clock,
  Heart,
  Sandwich,
  Cookie
} from 'lucide-react';

const CATEGORY_ICONS = {
  'All': Compass,
  'Royal Tiffins': Coffee,
  'Tiffins': Coffee,
  'Royal Biryanis': Flame,
  'Pizzas': Pizza,
  'Burgers': Sandwich,
  'Snacks': Cookie,
  'Sea Foods': Utensils,
  'Veg Delicacies': Sparkles,
  'Non-Veg Specialties': Flame,
  'Desserts & Drinks': IceCream,
  'Chef Specials': Sparkles,
  'Starters': Utensils,
  'Mains': Flame,
  'Desserts': IceCream,
  'Beverages': Coffee
};

export default function Sidebar({
  categories,
  selectedCategory,
  onSelectCategory,
  categoryCounts,
  onOpenAddDish,
  onOpenOrders,
  onOpenReservation,
  onLogout,
  user,
  isOpen,
  onCloseMobile,
  wishlistCount,
  onShowFavoritesOnly,
  isFavoritesFilter
}) {
  // Escape key handler to close mobile menu
  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onCloseMobile();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onCloseMobile]);

  return (
    <>
      {/* Mobile backdrop - only active on small screens */}
      {isOpen && (
        <div 
          className="sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside className={`sidebar-aside ${isOpen ? 'mobile-open' : ''}`}>
        {/* Mobile Header with close button */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }} className="mobile-only-header">
          <span style={{ fontSize: '0.8rem', color: 'var(--accent-amber)', fontWeight: 700, textTransform: 'uppercase' }}>
            Navigation Menu
          </span>
          <button 
            className="btn-icon" 
            onClick={onCloseMobile}
            style={{ width: 34, height: 34, background: 'rgba(255, 255, 255, 0.08)' }}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Quick Actions */}
        <div className="sidebar-section-title">Quick Actions</div>
        <ul className="sidebar-nav-list">
          <li>
            <button
              className="sidebar-item-btn"
              onClick={() => {
                onOpenAddDish();
                if (isOpen) onCloseMobile();
              }}
              style={{
                background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15) 0%, rgba(234, 88, 12, 0.1) 100%)',
                borderColor: 'rgba(245, 158, 11, 0.3)'
              }}
            >
              <div className="sidebar-item-left">
                <PlusCircle size={18} color="var(--accent-amber)" />
                <span style={{ color: '#fff', fontWeight: 600 }}>+ Add Custom Dish</span>
              </div>
            </button>
          </li>
          <li>
            <button
              className={`sidebar-item-btn ${isFavoritesFilter ? 'active' : ''}`}
              onClick={() => {
                onShowFavoritesOnly();
                if (isOpen) onCloseMobile();
              }}
            >
              <div className="sidebar-item-left">
                <Heart size={18} color="#f43f5e" />
                <span>My Saved Dishes</span>
              </div>
              {wishlistCount > 0 && (
                <span className="sidebar-pill-count" style={{ background: 'rgba(244, 63, 94, 0.2)', color: '#fda4af' }}>
                  {wishlistCount}
                </span>
              )}
            </button>
          </li>
          <li>
            <button
              className="sidebar-item-btn"
              onClick={() => {
                onOpenReservation();
                if (isOpen) onCloseMobile();
              }}
            >
              <div className="sidebar-item-left">
                <CalendarCheck size={18} color="#38bdf8" />
                <span>Reserve a Table</span>
              </div>
            </button>
          </li>
          <li>
            <button
              className="sidebar-item-btn"
              onClick={() => {
                onOpenOrders();
                if (isOpen) onCloseMobile();
              }}
            >
              <div className="sidebar-item-left">
                <ClipboardList size={18} color="#34d399" />
                <span>Order History</span>
              </div>
            </button>
          </li>
        </ul>

        {/* Categories Menu */}
        <div className="sidebar-section-title">Menu Categories</div>
        <ul className="sidebar-nav-list">
          {categories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat] || Utensils;
            const count = categoryCounts[cat] || 0;
            const isActive = selectedCategory === cat && !isFavoritesFilter;

            return (
              <li key={cat}>
                <button
                  className={`sidebar-item-btn ${isActive ? 'active' : ''}`}
                  onClick={() => {
                    onSelectCategory(cat);
                    if (isOpen) onCloseMobile();
                  }}
                >
                  <div className="sidebar-item-left">
                    <Icon size={18} color={isActive ? '#fbbf24' : 'var(--text-muted)'} />
                    <span>{cat}</span>
                  </div>
                  <span className="sidebar-pill-count">{count}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Operating Hours & Bistro Info */}
        <div className="sidebar-hours-card" style={{ marginTop: '1.5rem' }}>
          <h5>
            <Clock size={13} style={{ display: 'inline', marginRight: 4 }} />
            Kitchen Live Hours
          </h5>
          <p>Mon - Sun: 11:00 AM - 11:30 PM</p>
          <div style={{ marginTop: '0.5rem', paddingTop: '0.4rem', borderTop: '1px solid var(--border-subtle)' }}>
            <a 
              href="tel:+918247804969"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6, textDecoration: 'none', fontSize: '0.78rem', color: 'var(--accent-amber)', fontWeight: 700 }}
            >
              <span style={{ fontSize: '0.95rem' }}>🇮🇳</span>
              <span>+91 8247804969</span>
            </a>
          </div>
        </div>

        {/* User Status and Logout */}
        <div className="sidebar-user-footer">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', minWidth: 0, flex: 1 }}>
            <img 
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'} 
              alt="User" 
              style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover', border: '1.5px solid var(--accent-gold)', flexShrink: 0 }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
              <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user?.name || 'Guest'}
              </span>
              <span style={{ fontSize: '0.72rem', color: 'var(--accent-amber)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user?.role || 'Valued Member'}
              </span>
            </div>
          </div>

          <button 
            className="sidebar-logout-btn" 
            onClick={onLogout}
            title="Log out from Bujanooru's"
            aria-label="Logout"
          >
            <LogOut size={15} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
