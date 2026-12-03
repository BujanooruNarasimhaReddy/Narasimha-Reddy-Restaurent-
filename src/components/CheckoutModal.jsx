import React, { useState } from 'react';
import { 
  X, 
  CreditCard, 
  Smartphone, 
  Banknote, 
  MapPin, 
  UtensilsCrossed, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Printer, 
  Sparkles, 
  ArrowRight 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  appliedCoupon,
  chefNote,
  orderType,
  user,
  onOrderCompleted
}) {
  const [currentStep, setCurrentStep] = useState('form'); // 'form' or 'confirmed'
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [serviceType, setServiceType] = useState(orderType || 'dine-in');
  const [tableNumber, setTableNumber] = useState('Table 4 (Patio View)');
  const [deliveryAddress, setDeliveryAddress] = useState('Penthouse 18B, Luxury Boulevard, Manhattan, NY');
  const [phoneNumber, setPhoneNumber] = useState('+1 (555) 382-9011');
  const [placedOrder, setPlacedOrder] = useState(null);

  if (!isOpen) return null;

  // Pricing calculations
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = serviceType === 'delivery' ? (subtotal > 45 ? 0 : 3.99) : 0;
  const tax = subtotal * 0.08;

  let discount = 0;
  if (appliedCoupon === 'BUJANOORU20' || appliedCoupon === 'REDDY20' || appliedCoupon === 'SAVOR20') {
    discount = subtotal * 0.20;
  } else if (appliedCoupon === 'BUJANOORU100' || appliedCoupon === 'NARASIMHA10' || appliedCoupon === 'CHEF10') {
    discount = Math.min(100, subtotal);
  }

  const grandTotal = Math.max(0, subtotal + deliveryFee + tax - discount);

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      setTimeout(() => {
        confetti({
          particleCount: 60,
          angle: 60,
          spread: 55,
          origin: { x: 0 }
        });
        confetti({
          particleCount: 60,
          angle: 120,
          spread: 55,
          origin: { x: 1 }
        });
      }, 250);
    } catch {
      // safe fallback
    }

    const orderData = {
      orderId: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ', ' + new Date().toLocaleDateString(),
      items: [...cartItems],
      subtotal,
      deliveryFee,
      tax,
      discount,
      grandTotal,
      serviceType,
      tableNumber: serviceType === 'dine-in' ? tableNumber : null,
      deliveryAddress: serviceType === 'delivery' ? deliveryAddress : null,
      paymentMethod,
      chefNote,
      status: 'Kitchen Preparing 👨‍🍳',
      estimatedTime: '20 - 25 minutes'
    };

    setPlacedOrder(orderData);
    setCurrentStep('confirmed');
    onOrderCompleted(orderData);
  };

  const handleFinish = () => {
    setCurrentStep('form');
    setPlacedOrder(null);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: 650 }} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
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
              {currentStep === 'confirmed' ? <CheckCircle2 size={20} /> : <CreditCard size={20} />}
            </div>
            <div>
              <h3 className="serif-heading">
                {currentStep === 'confirmed' ? 'Order Confirmed!' : 'Buy & Checkout'}
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {currentStep === 'confirmed'
                  ? 'Your culinary journey has begun with our head chef.'
                  : 'Review order details and choose your preferred payment method'}
              </p>
            </div>
          </div>

          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        {/* Form or Confirmation view */}
        {currentStep === 'form' ? (
          <form onSubmit={handlePlaceOrder}>
            <div className="modal-body">
              {/* Order Service Option: Dine In vs Delivery */}
              <div className="form-group">
                <label className="form-label">Service Type</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <button
                    type="button"
                    className={`btn ${serviceType === 'dine-in' ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setServiceType('dine-in')}
                    style={{ fontSize: '0.88rem', padding: '0.65rem' }}
                  >
                    <UtensilsCrossed size={16} />
                    <span>Dine-In Table</span>
                  </button>
                  <button
                    type="button"
                    className={`btn ${serviceType === 'delivery' ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setServiceType('delivery')}
                    style={{ fontSize: '0.88rem', padding: '0.65rem' }}
                  >
                    <MapPin size={16} />
                    <span>Express Delivery</span>
                  </button>
                </div>
              </div>

              {/* Service details input */}
              {serviceType === 'dine-in' ? (
                <div className="form-group">
                  <label className="form-label">Table Number / Dining Area</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Table 4, Outdoor Terrace"
                    className="form-input"
                    style={{ paddingLeft: '1rem' }}
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                  />
                </div>
              ) : (
                <>
                  <div className="form-group">
                    <label className="form-label">Delivery Address</label>
                    <input
                      type="text"
                      required
                      placeholder="Street address, Apt/Suite, City"
                      className="form-input"
                      style={{ paddingLeft: '1rem' }}
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Contact Phone</label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 000-0000"
                      className="form-input"
                      style={{ paddingLeft: '1rem' }}
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                    />
                  </div>
                </>
              )}

              {/* Payment Methods */}
              <div className="form-group">
                <label className="form-label">Select Payment Method</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.6rem' }}>
                  <button
                    type="button"
                    className={`btn ${paymentMethod === 'card' ? 'btn-outline-gold' : 'btn-secondary'}`}
                    style={{
                      flexDirection: 'column',
                      padding: '0.75rem 0.5rem',
                      gap: 4,
                      fontSize: '0.8rem',
                      borderColor: paymentMethod === 'card' ? 'var(--accent-gold)' : undefined
                    }}
                    onClick={() => setPaymentMethod('card')}
                  >
                    <CreditCard size={20} color={paymentMethod === 'card' ? 'var(--accent-gold)' : 'inherit'} />
                    <span>Credit Card</span>
                  </button>

                  <button
                    type="button"
                    className={`btn ${paymentMethod === 'upi' ? 'btn-outline-gold' : 'btn-secondary'}`}
                    style={{
                      flexDirection: 'column',
                      padding: '0.75rem 0.5rem',
                      gap: 4,
                      fontSize: '0.8rem',
                      borderColor: paymentMethod === 'upi' ? 'var(--accent-gold)' : undefined
                    }}
                    onClick={() => setPaymentMethod('upi')}
                  >
                    <Smartphone size={20} color={paymentMethod === 'upi' ? 'var(--accent-gold)' : 'inherit'} />
                    <span>UPI / Pay</span>
                  </button>

                  <button
                    type="button"
                    className={`btn ${paymentMethod === 'cash' ? 'btn-outline-gold' : 'btn-secondary'}`}
                    style={{
                      flexDirection: 'column',
                      padding: '0.75rem 0.5rem',
                      gap: 4,
                      fontSize: '0.8rem',
                      borderColor: paymentMethod === 'cash' ? 'var(--accent-gold)' : undefined
                    }}
                    onClick={() => setPaymentMethod('cash')}
                  >
                    <Banknote size={20} color={paymentMethod === 'cash' ? 'var(--accent-gold)' : 'inherit'} />
                    <span>Pay at Table</span>
                  </button>
                </div>
              </div>

              {/* Simulated Card input if card is picked */}
              {paymentMethod === 'card' && (
                <div style={{
                  padding: '1rem',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-amber)' }}>
                      🔒 Secure Encrypted Payment
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Visa / Mastercard / Amex</span>
                  </div>
                  <input
                    type="text"
                    defaultValue="4532 •••• •••• 8921"
                    className="form-input"
                    style={{ paddingLeft: '1rem', letterSpacing: '0.1em' }}
                  />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                    <input type="text" defaultValue="08/29" className="form-input" style={{ paddingLeft: '1rem' }} placeholder="MM/YY" />
                    <input type="password" defaultValue="842" className="form-input" style={{ paddingLeft: '1rem' }} placeholder="CVV" />
                  </div>
                </div>
              )}

              {/* Order Summary Box */}
              <div style={{
                padding: '1rem',
                background: 'rgba(12, 16, 24, 0.8)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)'
              }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff', marginBottom: '0.5rem' }}>
                  Order Summary ({cartItems.length} dishes)
                </div>

                <div style={{ maxHeight: 110, overflowY: 'auto', marginBottom: '0.75rem', display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {cartItems.map((item) => (
                    <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <span>{item.name} × {item.quantity}</span>
                      <span>₹{Math.round(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  <span>Subtotal: ₹{Math.round(subtotal)}</span>
                  {discount > 0 && <span style={{ color: '#34d399' }}>Discount: -₹{Math.round(discount)}</span>}
                  <span style={{ color: 'var(--accent-amber)', fontWeight: 800, fontSize: '1.05rem' }}>
                    Payable: ₹{Math.round(grandTotal)}
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Back to Cart
              </button>
              <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 1.5rem' }}>
                <Sparkles size={16} />
                <span>Pay & Place Order (₹{Math.round(grandTotal)})</span>
              </button>
            </div>
          </form>
        ) : (
          /* CONFIRMED STEP: Interactive Receipt & Celebration */
          <div>
            <div className="modal-body">
              <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                <div style={{
                  width: 68,
                  height: 68,
                  borderRadius: '50%',
                  background: 'rgba(16, 185, 129, 0.18)',
                  border: '2px solid rgba(16, 185, 129, 0.4)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#34d399',
                  marginBottom: '1rem'
                }}>
                  <CheckCircle2 size={38} />
                </div>
                <h3 className="serif-heading" style={{ fontSize: '1.75rem', color: '#fff' }}>
                  Thank You, {user?.name || 'Guest'}!
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: 4 }}>
                  Your order has been transmitted directly to the kitchen display.
                </p>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '0.45rem 1rem',
                  background: 'rgba(245, 158, 11, 0.15)',
                  border: '1px solid rgba(245, 158, 11, 0.35)',
                  borderRadius: 'var(--radius-full)',
                  color: 'var(--accent-amber)',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  marginTop: '1rem'
                }}>
                  <Clock size={16} />
                  <span>Estimated Ready in ~22 mins</span>
                </div>
              </div>

              {/* Digital Receipt Card */}
              {placedOrder && (
                <div className="order-receipt-card">
                  <div className="receipt-header">
                    <h4>NARASIMHA REDDY RESTAURANT</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      Official Electronic Guest Receipt & Banquet
                    </p>
                    <p style={{ fontSize: '0.82rem', fontWeight: 700, color: '#fff', marginTop: 4 }}>
                      Order Ref: #{placedOrder.orderId}
                    </p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {placedOrder.date}
                    </p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <span>Destination:</span>
                      <strong style={{ color: '#fff' }}>
                        {placedOrder.serviceType === 'dine-in' ? placedOrder.tableNumber : 'Express Home Delivery'}
                      </strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <span>Payment:</span>
                      <strong style={{ color: '#fff', textTransform: 'capitalize' }}>
                        {placedOrder.paymentMethod}
                      </strong>
                    </div>
                    {placedOrder.chefNote && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--accent-amber)' }}>
                        <span>Chef Instructions:</span>
                        <span>"{placedOrder.chefNote}"</span>
                      </div>
                    )}
                  </div>

                  <div style={{ borderTop: '1px dashed var(--border-medium)', paddingTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    {placedOrder.items.map((it, idx) => (
                      <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                        <span>{it.name} <strong style={{ color: 'var(--accent-amber)' }}>× {it.quantity}</strong></span>
                        <span>₹{Math.round(it.price * it.quantity)}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ borderTop: '1px solid var(--border-subtle)', marginTop: '0.75rem', paddingTop: '0.75rem', display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1.1rem', color: 'var(--accent-amber)' }}>
                    <span>Total Paid</span>
                    <span>₹{Math.round(placedOrder.grandTotal)}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="modal-footer" style={{ justifyContent: 'center' }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => window.print()}
                style={{ fontSize: '0.85rem' }}
              >
                <Printer size={16} />
                <span>Print Bill</span>
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleFinish}
                style={{ padding: '0.75rem 2rem' }}
              >
                <span>Back to Restaurant</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
