import React from 'react';
import { X, ClipboardList, CheckCircle2, Clock, ChefHat, MapPin, Printer } from 'lucide-react';

export default function OrdersModal({ isOpen, onClose, orders, onReorder }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: 680 }} onClick={(e) => e.stopPropagation()}>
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
              <ClipboardList size={19} />
            </div>
            <div>
              <h3 className="serif-heading">Your Order History</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Track active kitchen preparations and view receipts
              </p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close dialog">
            <X size={18} />
          </button>
        </div>

        {/* Orders list */}
        <div className="modal-body">
          {orders.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '2.5rem 1rem',
              color: 'var(--text-muted)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <ChefHat size={40} strokeWidth={1.5} />
              <h4 style={{ color: '#fff', fontSize: '1.1rem' }}>No orders placed yet</h4>
              <p style={{ fontSize: '0.88rem', maxWidth: 300 }}>
                Items you order will appear here with live kitchen status, bill copies, and re-order shortcuts.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {orders.map((order) => (
                <div
                  key={order.orderId}
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem'
                  }}
                >
                  {/* Order header row */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontWeight: 800, color: '#fff', fontSize: '1.05rem' }}>
                          #{order.orderId}
                        </span>
                        <span className="badge badge-chef">
                          {order.status || 'Active'}
                        </span>
                      </div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {order.date}
                      </span>
                    </div>

                    <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--accent-amber)' }}>
                      ₹{Math.round(order.grandTotal)}
                    </span>
                  </div>

                  {/* Delivery / Table location info */}
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6 }}>
                    {order.serviceType === 'dine-in' ? (
                      <>
                        <Clock size={14} color="var(--accent-amber)" />
                        <span>Dining at: <strong>{order.tableNumber || 'Table 4'}</strong></span>
                      </>
                    ) : (
                      <>
                        <MapPin size={14} color="#38bdf8" />
                        <span>Express Delivery to: <strong>{order.deliveryAddress}</strong></span>
                      </>
                    )}
                  </div>

                  {/* Items list */}
                  <div style={{
                    padding: '0.75rem',
                    background: 'rgba(10, 13, 20, 0.6)',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6
                  }}>
                    {order.items.map((it, idx) => (
                      <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        <span>{it.name} × <strong>{it.quantity}</strong></span>
                        <span>₹{Math.round(it.price * it.quantity)}</span>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                    <button
                      className="btn btn-secondary"
                      style={{ fontSize: '0.8rem', padding: '0.45rem 0.85rem' }}
                      onClick={() => window.print()}
                    >
                      <Printer size={14} />
                      <span>Receipt</span>
                    </button>
                    <button
                      className="btn btn-outline-gold"
                      style={{ fontSize: '0.8rem', padding: '0.45rem 0.85rem' }}
                      onClick={() => onReorder(order.items)}
                    >
                      <span>Re-Order Items</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn btn-primary" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
