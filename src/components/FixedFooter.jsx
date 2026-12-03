import React from 'react';
import { UtensilsCrossed, Clock, CalendarCheck, Sparkles } from 'lucide-react';

export default function FixedFooter({ onOpenReservation, onOpenAddDish, orderType }) {
  return (
    <footer className="site-footer-fixed" aria-label="Restaurant status and contacts">
      {/* Col 1: Brand & Direct Phone Hotline */}
      <div className="footer-col-left">
        <div className="footer-brand-title">
          <UtensilsCrossed size={16} color="var(--accent-amber)" />
          <span>BUJANOORU'S</span>
        </div>

        <a 
          href="tel:+918247804969"
          className="india-phone-badge"
          style={{ textDecoration: 'none' }}
          title="Direct Call to Bujanooru's Family Restaurant Hotline"
        >
          <span className="india-flag-icon">🇮🇳</span>
          <span style={{ fontWeight: 700, color: 'var(--accent-amber)', letterSpacing: '0.02em' }}>
            +91 8247804969
          </span>
        </a>
      </div>

      {/* Col 2: Live Kitchen Hours & VIP Promo (Desktop & Laptop) */}
      <div className="footer-col-center">
        <span className="footer-info-pill">
          <Clock size={13} color="var(--accent-amber)" />
          <span>Daily 11:00 AM – 11:30 PM</span>
        </span>

        <div className="footer-promo-badge">
          <Sparkles size={12} />
          <span>Code BUJANOORU20 (20% Off)</span>
        </div>
      </div>

      {/* Col 3: Quick Action & Copyright */}
      <div className="footer-col-right">
        <button
          onClick={onOpenReservation}
          className="btn-reserve-footer"
          title="Reserve priority banquet or dinner table"
        >
          <CalendarCheck size={14} color="#38bdf8" />
          <span>Reserve Table</span>
        </button>

        <span className="footer-copyright-text">
          © 2026 Bujanooru's
        </span>
      </div>
    </footer>
  );
}
