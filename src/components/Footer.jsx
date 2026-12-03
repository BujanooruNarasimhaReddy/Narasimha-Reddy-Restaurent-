import React, { useState } from 'react';
import { UtensilsCrossed, Sparkles, MapPin, Phone, Mail, Clock, Send, Heart, ArrowUp } from 'lucide-react';

export default function Footer({ onOpenReservation, onOpenAddDish, onShowToast }) {
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    onShowToast(`Thank you for subscribing! VIP perks sent to ${newsletterEmail}`);
    setNewsletterEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top-grid">
          {/* Brand Col */}
          <div className="footer-brand">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.85rem' }}>
              <div style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background: 'linear-gradient(135deg, #f59e0b, #ea580c)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#0b0d12'
              }}>
                <UtensilsCrossed size={20} />
              </div>
              <h2 className="serif-heading" style={{ color: '#fff' }}>
                NARASIMHA REDDY RESTAURANT
              </h2>
            </div>
            <p>
              An ode to royal gastronomy and exquisite dining. Traditional rich flavors perfected over generations by Narasimha Reddy.
            </p>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              color: 'var(--accent-amber)',
              fontSize: '0.82rem',
              fontWeight: 600,
              marginTop: '1rem',
              padding: '0.3rem 0.75rem',
              background: 'rgba(245, 158, 11, 0.1)',
              borderRadius: 'var(--radius-full)',
              border: '1px solid rgba(245, 158, 11, 0.3)'
            }}>
              <Sparkles size={13} /> Narasimha Reddy Royal Excellence 2026
            </div>
          </div>

          {/* Opening Hours & Location */}
          <div className="footer-col">
            <h4>Hours & Location</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <Clock size={16} color="var(--accent-amber)" style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <strong style={{ color: '#fff' }}>Open Daily:</strong><br />
                  11:00 AM – 11:30 PM (Kitchen)<br />
                  Late Lounge: until 1:00 AM
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <MapPin size={16} color="#38bdf8" style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  452 Grand Epicurean Way,<br />
                  Gourmet Quarter, New York, NY
                </div>
              </div>
            </div>
          </div>

          {/* Quick Experience Links */}
          <div className="footer-col">
            <h4>Experiences</h4>
            <ul className="footer-links-list">
              <li>
                <a href="#menu" onClick={scrollToTop}>A La Carte Dining</a>
              </li>
              <li>
                <button 
                  onClick={onOpenReservation}
                  style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'left', padding: 0 }}
                >
                  Table Reservations
                </button>
              </li>
              <li>
                <button 
                  onClick={onOpenAddDish}
                  style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'left', padding: 0 }}
                >
                  + Add Custom Dish
                </button>
              </li>
              <li>
                <a href="#specials" onClick={scrollToTop}>Chef's Tasting Tasting</a>
              </li>
              <li>
                <a href="#wine" onClick={scrollToTop}>Sommelier Cellar Selection</a>
              </li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="footer-col">
            <h4>The Epicurean Club</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '1rem', lineHeight: 1.5 }}>
              Receive seasonal chef tasting invites, secret off-menu items, and 20% off your birthday celebration.
            </p>

            <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="form-input"
                style={{ padding: '0.55rem 0.85rem', fontSize: '0.85rem' }}
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '0.55rem 0.95rem' }} aria-label="Subscribe">
                <Send size={15} />
              </button>
            </form>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: '1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              <span style={{ fontSize: '1rem' }}>🇮🇳</span>
              <span>Hostess Hotline: <a href="tel:+918247804969" style={{ color: 'var(--accent-amber)', fontWeight: 700, textDecoration: 'none' }}>+91 8247804969</a></span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom-bar">
          <div>
            © 2026 Narasimha Reddy Restaurant & Hospitality Group. All rights reserved.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <span>Crafted with royal passion by Narasimha Reddy</span>
            <button
              onClick={scrollToTop}
              className="btn-icon"
              style={{ width: 34, height: 34 }}
              title="Back to Top"
              aria-label="Back to top"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
