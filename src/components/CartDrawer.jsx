import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Tag, 
  Sparkles, 
  Check, 
  ChefHat 
} from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onProceedCheckout,
  appliedCoupon,
  onApplyCoupon,
  chefNote,
  onChefNoteChange
}) {
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  if (!isOpen) return null;

  // Calculate pricing in Indian Rupees (₹)
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = subtotal === 0 ? 0 : (subtotal >= 499 ? 0 : 49);
  const tax = Math.round(subtotal * 0.05); // 5% GST

  let discount = 0;
  if (appliedCoupon === 'BUJANOORU20' || appliedCoupon === 'REDDY20' || appliedCoupon === 'SAVOR20') {
    discount = Math.round(subtotal * 0.20);
  } else if (appliedCoupon === 'BUJANOORU100' || appliedCoupon === 'NARASIMHA10' || appliedCoupon === 'CHEF10') {
    discount = Math.min(100, subtotal); // ₹100 Flat discount
  }

  const grandTotal = Math.max(0, subtotal + deliveryFee + tax - discount);

  const handleApplyCoupon = (codeToApply) => {
    const code = (codeToApply || couponInput).trim().toUpperCase();
    if (code === 'BUJANOORU20' || code === 'REDDY20' || code === 'BUJANOORU100' || code === 'NARASIMHA10' || code === 'SAVOR20') {
      onApplyCoupon(code);
      setCouponError('');
      setCouponInput('');
    } else {
      setCouponError('Invalid promo code. Try BUJANOORU20 or REDDY20');
    }
  };

  return (
    <>
      <div className="cart-drawer-backdrop" onClick={onClose} aria-hidden="true" />

      <aside className="cart-drawer">
        {/* Header */}
        <div className="cart-drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: 'linear-gradient(135deg, #f59e0b, #ea580c)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#0b0d12'
            }}>
              <ShoppingBag size={19} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff' }}>Narasimha Reddy Gourmet Cart</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                {cartItems.length} {cartItems.length === 1 ? 'dish selected' : 'dishes selected'}
              </p>
            </div>
          </div>

          <button className="modal-close-btn" onClick={onClose} aria-label="Close cart">
            <X size={18} />
          </button>
        </div>

        {/* Cart Item List */}
        {cartItems.length === 0 ? (
          <div style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            textAlign: 'center',
            gap: '1rem'
          }}>
            <div style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.04)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-muted)'
            }}>
              <ShoppingBag size={38} strokeWidth={1.5} />
            </div>
            <h4 style={{ fontSize: '1.15rem', color: '#fff' }}>Your cart is empty</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', maxWidth: 260 }}>
              Explore our chef's hand-crafted menu and add culinary delights!
            </p>
            <button className="btn btn-primary" onClick={onClose} style={{ marginTop: '0.5rem' }}>
              Explore Menu
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item-row">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="cart-item-thumb" 
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80";
                    }}
                  />

                  <div className="cart-item-info">
                    <h4 className="cart-item-name">{item.name}</h4>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: 3 }}>
                      <span className="cart-item-price">₹{Math.round(item.price)}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        × {item.quantity} = ₹{Math.round(item.price * item.quantity)}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                      <div className="dish-qty-control" style={{ padding: '0.15rem 0.35rem' }}>
                        <button
                          className="qty-step-btn"
                          style={{ width: 22, height: 22 }}
                          onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="qty-val-display" style={{ fontSize: '0.8rem', minWidth: 18 }}>
                          {item.quantity}
                        </span>
                        <button
                          className="qty-step-btn"
                          style={{ width: 22, height: 22 }}
                          onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.id)}
                        style={{ color: '#fda4af', padding: '0.2rem', display: 'flex', alignItems: 'center' }}
                        title="Remove dish"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Special Note to Kitchen */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.03)',
                padding: '0.85rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)'
              }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-amber)', marginBottom: 6 }}>
                  <ChefHat size={14} /> Note for the Chef / Kitchen
                </label>
                <input
                  type="text"
                  placeholder="e.g. Less spicy, dressing on the side, extra napkins"
                  className="form-input"
                  style={{ padding: '0.5rem 0.75rem', fontSize: '0.82rem' }}
                  value={chefNote}
                  onChange={(e) => onChefNoteChange(e.target.value)}
                />
              </div>

              {/* Coupon Code Section */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.03)',
                padding: '0.85rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', fontWeight: 600, color: '#fff', marginBottom: 6 }}>
                  <Tag size={14} color="var(--accent-amber)" /> Promo Code & Discounts
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    type="text"
                    placeholder="Enter REDDY20 or NARASIMHA10"
                    className="form-input"
                    style={{ padding: '0.5rem 0.75rem', fontSize: '0.82rem', textTransform: 'uppercase' }}
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ padding: '0.5rem 0.85rem', fontSize: '0.8rem' }}
                    onClick={() => handleApplyCoupon()}
                  >
                    Apply
                  </button>
                </div>

                {couponError && (
                  <p style={{ color: '#fda4af', fontSize: '0.75rem', marginTop: 4 }}>
                    {couponError}
                  </p>
                )}

                {appliedCoupon && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#6ee7b7', fontSize: '0.78rem', marginTop: 6 }}>
                    <Check size={14} /> Applied code: <strong>{appliedCoupon}</strong>
                  </div>
                )}

                {/* Quick chip presets */}
                <div style={{ display: 'flex', gap: '0.4rem', marginTop: 8 }}>
                  <button
                    type="button"
                    className="badge"
                    style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24', border: '1px dashed rgba(245, 158, 11, 0.4)', cursor: 'pointer' }}
                    onClick={() => handleApplyCoupon('BUJANOORU20')}
                  >
                    ⚡ BUJANOORU20 (20% Off)
                  </button>
                  <button
                    type="button"
                    className="badge"
                    style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#6ee7b7', border: '1px dashed rgba(16, 185, 129, 0.4)', cursor: 'pointer' }}
                    onClick={() => handleApplyCoupon('BUJANOORU100')}
                  >
                    🎁 BUJANOORU100 (₹100 Off)
                  </button>
                </div>
              </div>
            </div>

            {/* Cart Summary & Checkout */}
            <div className="cart-summary-box">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{Math.round(subtotal)}</span>
              </div>

              <div className="summary-row">
                <span>Delivery / Service Fee</span>
                <span>
                  {deliveryFee === 0 ? (
                    <span style={{ color: '#34d399', fontWeight: 700 }}>FREE (Over ₹499)</span>
                  ) : (
                    `₹${Math.round(deliveryFee)}`
                  )}
                </span>
              </div>

              <div className="summary-row">
                <span>Estimated GST (5%)</span>
                <span>₹{Math.round(tax)}</span>
              </div>

              {discount > 0 && (
                <div className="summary-row" style={{ color: '#34d399', fontWeight: 600 }}>
                  <span>Discount ({appliedCoupon})</span>
                  <span>-₹{Math.round(discount)}</span>
                </div>
              )}

              <div className="summary-row summary-total">
                <span>Total Amount</span>
                <span>₹{Math.round(grandTotal)}</span>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ padding: '0.75rem', fontSize: '0.85rem' }}
                  onClick={onClearCart}
                  title="Clear entire cart"
                >
                  <Trash2 size={16} />
                </button>

                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ flex: 1, padding: '0.85rem' }}
                  onClick={onProceedCheckout}
                >
                  <span>Proceed to Buy & Checkout</span>
                  <ArrowRight size={17} />
                </button>
              </div>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
