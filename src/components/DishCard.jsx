import React from 'react';
import { 
  Star, 
  Flame, 
  Clock, 
  Heart, 
  Plus, 
  Minus, 
  Sparkles, 
  Eye, 
  ShoppingBag 
} from 'lucide-react';

const getDishSvgFallback = (dish) => {
  const cat = dish.category || '';
  let emoji = '🍽️';
  let accent = '#f59e0b';
  if (cat.includes('Tiffin')) { emoji = '🥞'; accent = '#ea580c'; }
  else if (cat.includes('Biryani')) { emoji = '👑'; accent = '#f59e0b'; }
  else if (cat.includes('Pizza')) { emoji = '🍕'; accent = '#ef4444'; }
  else if (cat.includes('Burger')) { emoji = '🍔'; accent = '#f97316'; }
  else if (cat.includes('Snack')) { emoji = '🍟'; accent = '#eab308'; }
  else if (cat.includes('Sea Food')) { emoji = '🦐'; accent = '#06b6d4'; }
  else if (cat.includes('Veg')) { emoji = '🥗'; accent = '#10b981'; }
  else if (cat.includes('Non-Veg')) { emoji = '🍗'; accent = '#f43f5e'; }
  else if (cat.includes('Dessert') || cat.includes('Drink')) { emoji = '🍨'; accent = '#ec4899'; }

  const title = (dish.name || 'Royal Dish').replace(/[<>&"']/g, '').slice(0, 30);
  const price = dish.price ? `₹${dish.price}` : '';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#141824"/>
        <stop offset="50%" stop-color="#1e2436"/>
        <stop offset="100%" stop-color="#0f121a"/>
      </linearGradient>
    </defs>
    <rect width="600" height="400" fill="url(#bg)"/>
    <circle cx="300" cy="160" r="100" fill="#252d42" stroke="${accent}" stroke-width="3" stroke-dasharray="6,4"/>
    <text x="300" y="195" font-size="70" text-anchor="middle">${emoji}</text>
    <text x="300" y="295" font-family="'Outfit', sans-serif" font-weight="700" font-size="24" fill="#ffffff" text-anchor="middle">${title}</text>
    <text x="300" y="335" font-family="'Outfit', sans-serif" font-weight="600" font-size="18" fill="${accent}" text-anchor="middle">👑 Bujanooru's • ${cat} • ${price}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

export default function DishCard({
  dish,
  cartQty,
  onAddToCart,
  onUpdateQty,
  isFavorite,
  onToggleFavorite,
  onViewDetails
}) {
  return (
    <div className="dish-card">
      {/* Image Container with Badges */}
      <div className="dish-image-wrapper">
        <img 
          src={dish.image} 
          alt={dish.name} 
          className="dish-image"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = getDishSvgFallback(dish);
          }}
        />

        {/* Floating Category/Dietary Badges */}
        <div className="dish-overlay-badges">
          {dish.isChefSpecial && (
            <span className="badge badge-chef">
              <Sparkles size={11} /> Chef's Pick
            </span>
          )}
          {dish.isVeg ? (
            <span className="badge badge-veg">
              🟢 Pure Veg
            </span>
          ) : (
            <span className="badge badge-nonveg">
              🔴 Non-Veg
            </span>
          )}
          {dish.isSpicy && (
            <span className="badge badge-spicy">
              🌶️ Fiery
            </span>
          )}
        </div>

        {/* Favorite Heart Button */}
        <button
          className={`dish-fav-btn ${isFavorite ? 'is-fav' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(dish.id);
          }}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart size={18} fill={isFavorite ? '#f43f5e' : 'none'} />
        </button>
      </div>

      {/* Card Content */}
      <div className="dish-content">
        {/* Meta row: Rating & Prep Time */}
        <div className="dish-meta-row">
          <div className="dish-rating">
            <Star size={14} fill="#fbbf24" stroke="#fbbf24" />
            <span>{dish.rating}</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 400 }}>
              ({dish.reviewsCount || 48})
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            {dish.prepTime && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                <Clock size={12} /> {dish.prepTime}
              </span>
            )}
            {dish.calories && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                <Flame size={12} color="#f97316" /> {dish.calories}
              </span>
            )}
          </div>
        </div>

        {/* Dish Title */}
        <h3 className="dish-title serif-heading">
          {dish.name}
        </h3>

        {/* Description */}
        <p className="dish-description">
          {dish.description}
        </p>

        {/* Quick View Link */}
        <button
          type="button"
          onClick={() => onViewDetails(dish)}
          style={{
            alignSelf: 'flex-start',
            fontSize: '0.78rem',
            color: 'var(--accent-amber)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            marginBottom: '0.85rem'
          }}
        >
          <Eye size={13} />
          <span>View Ingredients & Info</span>
        </button>

        {/* Card Footer: Pricing and Cart Control */}
        <div className="dish-footer-action">
          <div className="dish-price-tag">
            <span className="dish-price-label">Price</span>
            <span className="dish-price-amount">
              ₹{Math.round(dish.price)}
            </span>
          </div>

          {cartQty > 0 ? (
            <div className="dish-qty-control">
              <button 
                className="qty-step-btn" 
                onClick={() => onUpdateQty(dish.id, cartQty - 1)}
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>
              <span className="qty-val-display">{cartQty}</span>
              <button 
                className="qty-step-btn" 
                onClick={() => onUpdateQty(dish.id, cartQty + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>
          ) : (
            <button
              className="btn btn-primary"
              style={{ padding: '0.55rem 0.95rem', fontSize: '0.85rem' }}
              onClick={() => onAddToCart(dish)}
            >
              <ShoppingBag size={15} />
              <span>Add to Cart</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
