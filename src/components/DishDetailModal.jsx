import React, { useState } from 'react';
import { 
  X, 
  Star, 
  Flame, 
  Clock, 
  Heart, 
  ShoppingBag, 
  Plus, 
  Minus, 
  Sparkles, 
  ShieldAlert, 
  ChefHat 
} from 'lucide-react';

export default function DishDetailModal({
  dish,
  isOpen,
  onClose,
  cartQty,
  onAddToCart,
  onUpdateQty,
  isFavorite,
  onToggleFavorite
}) {
  const [localQty, setLocalQty] = useState(cartQty > 0 ? cartQty : 1);

  if (!isOpen || !dish) return null;

  const handleAdd = () => {
    onAddToCart(dish, localQty);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: 680 }} onClick={(e) => e.stopPropagation()}>
        {/* Close Button Floating */}
        <button
          className="modal-close-btn"
          onClick={onClose}
          style={{ position: 'absolute', top: 16, right: 16, zIndex: 10, background: 'rgba(0,0,0,0.6)' }}
          aria-label="Close details"
        >
          <X size={18} />
        </button>

        {/* Hero Image */}
        <div style={{ position: 'relative', width: '100%', height: 280, overflow: 'hidden' }}>
          <img
            src={dish.image}
            alt={dish.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
                `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400" width="100%" height="100%"><rect width="800" height="400" fill="#151926"/><text x="400" y="220" font-size="80" text-anchor="middle">👑</text></svg>`
              )}`;
            }}
          />
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '40%',
            background: 'linear-gradient(to top, rgba(18, 22, 32, 1), transparent)'
          }} />

          {/* Badges on hero */}
          <div style={{ position: 'absolute', top: 16, left: 16, display: 'flex', gap: 8 }}>
            {dish.isChefSpecial && (
              <span className="badge badge-chef">
                <Sparkles size={12} /> Chef's Signature
              </span>
            )}
            {dish.isVeg ? (
              <span className="badge badge-veg">🟢 Pure Vegetarian</span>
            ) : (
              <span className="badge badge-nonveg">🔴 Non-Vegetarian</span>
            )}
            {dish.isSpicy && (
              <span className="badge badge-spicy">🌶️ Spicy</span>
            )}
          </div>
        </div>

        {/* Content Body */}
        <div className="modal-body" style={{ marginTop: '-20px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--accent-amber)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>
                {dish.category}
              </span>
              <h2 className="serif-heading" style={{ fontSize: '1.8rem', color: '#fff', marginTop: 2 }}>
                {dish.name}
              </h2>
            </div>

            <button
              className={`dish-fav-btn ${isFavorite ? 'is-fav' : ''}`}
              style={{ position: 'static' }}
              onClick={() => onToggleFavorite(dish.id)}
              aria-label="Favorite dish"
            >
              <Heart size={20} fill={isFavorite ? '#f43f5e' : 'none'} />
            </button>
          </div>

          {/* Rating, Prep Time, Calories */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.25rem',
            padding: '0.75rem 1rem',
            background: 'rgba(255, 255, 255, 0.03)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-subtle)',
            fontSize: '0.85rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--accent-amber)', fontWeight: 700 }}>
              <Star size={16} fill="#fbbf24" stroke="#fbbf24" />
              <span>{dish.rating}</span>
              <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>({dish.reviewsCount || 48} reviews)</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-secondary)' }}>
              <Clock size={15} />
              <span>{dish.prepTime || '15-20 mins'}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--accent-orange)' }}>
              <Flame size={15} />
              <span>{dish.calories || '550 kcal'}</span>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 style={{ fontSize: '0.9rem', color: '#fff', fontWeight: 700, marginBottom: 4 }}>
              Chef's Craft & Culinary Profile
            </h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
              {dish.description}
            </p>
          </div>

          {/* Ingredients */}
          {dish.ingredients && dish.ingredients.length > 0 && (
            <div>
              <h4 style={{ fontSize: '0.9rem', color: '#fff', fontWeight: 700, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <ChefHat size={15} color="var(--accent-amber)" /> Artisan Ingredients
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {dish.ingredients.map((ing, i) => (
                  <span
                    key={i}
                    style={{
                      padding: '0.3rem 0.75rem',
                      background: 'rgba(255, 255, 255, 0.06)',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.8rem',
                      color: 'var(--text-secondary)',
                      border: '1px solid var(--border-subtle)'
                    }}
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Allergen & Kitchen Notice */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: '0.78rem',
            color: 'var(--text-muted)',
            padding: '0.6rem 0.85rem',
            background: 'rgba(255, 255, 255, 0.02)',
            borderRadius: 'var(--radius-sm)'
          }}>
            <ShieldAlert size={15} color="#94a3b8" />
            <span>Prepared in a kitchen that handles dairy, nuts, and organic gluten. Notify server for custom allergies.</span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
          <div className="dish-price-tag">
            <span className="dish-price-label">Total Price</span>
            <span className="dish-price-amount">
              ₹{Math.round(dish.price * (cartQty > 0 ? cartQty : localQty))}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {cartQty > 0 ? (
              <div className="dish-qty-control" style={{ padding: '0.4rem 0.6rem' }}>
                <button
                  className="qty-step-btn"
                  onClick={() => onUpdateQty(dish.id, cartQty - 1)}
                  aria-label="Decrease quantity"
                >
                  <Minus size={15} />
                </button>
                <span className="qty-val-display" style={{ minWidth: 26, fontSize: '1rem' }}>
                  {cartQty}
                </span>
                <button
                  className="qty-step-btn"
                  onClick={() => onUpdateQty(dish.id, cartQty + 1)}
                  aria-label="Increase quantity"
                >
                  <Plus size={15} />
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <div className="dish-qty-control" style={{ padding: '0.3rem 0.5rem' }}>
                  <button
                    className="qty-step-btn"
                    onClick={() => setLocalQty(Math.max(1, localQty - 1))}
                    aria-label="Decrease count"
                  >
                    <Minus size={13} />
                  </button>
                  <span className="qty-val-display" style={{ minWidth: 20 }}>
                    {localQty}
                  </span>
                  <button
                    className="qty-step-btn"
                    onClick={() => setLocalQty(localQty + 1)}
                    aria-label="Increase count"
                  >
                    <Plus size={13} />
                  </button>
                </div>

                <button
                  className="btn btn-primary"
                  onClick={handleAdd}
                >
                  <ShoppingBag size={17} />
                  <span>Add to Order</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
