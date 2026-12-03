import React, { useState } from 'react';
import { X, CalendarCheck, Users, Clock, Sparkles, CheckCircle2 } from 'lucide-react';

export default function ReservationModal({ isOpen, onClose, onReserved }) {
  const [submitted, setSubmitted] = useState(false);
  const [reservation, setReservation] = useState({
    date: '2026-10-12',
    time: '19:30',
    guests: '2 Guests',
    seating: 'Patio & Garden View',
    specialNote: 'Anniversary dinner with candlelights'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    onReserved(reservation);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleClose}>
      <div className="modal-card" style={{ maxWidth: 540 }} onClick={(e) => e.stopPropagation()}>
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
              <CalendarCheck size={19} />
            </div>
            <div>
              <h3 className="serif-heading">Reserve a Table</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Guaranteed priority seating at Narasimha Reddy Restaurant
              </p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={handleClose} aria-label="Close dialog">
            <X size={18} />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <input
                    type="date"
                    required
                    className="form-input"
                    style={{ paddingLeft: '1rem' }}
                    value={reservation.date}
                    onChange={(e) => setReservation({ ...reservation, date: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Time</label>
                  <select
                    className="form-input"
                    style={{ paddingLeft: '1rem', background: '#131722' }}
                    value={reservation.time}
                    onChange={(e) => setReservation({ ...reservation, time: e.target.value })}
                  >
                    <option value="12:00">12:00 PM (Lunch)</option>
                    <option value="13:30">01:30 PM (Lunch)</option>
                    <option value="18:00">06:00 PM (Dinner)</option>
                    <option value="19:30">07:30 PM (Prime Dinner)</option>
                    <option value="21:00">09:00 PM (Late Lounge)</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Party Size</label>
                  <select
                    className="form-input"
                    style={{ paddingLeft: '1rem', background: '#131722' }}
                    value={reservation.guests}
                    onChange={(e) => setReservation({ ...reservation, guests: e.target.value })}
                  >
                    <option value="1 Guest">1 Guest</option>
                    <option value="2 Guests">2 Guests (Couple)</option>
                    <option value="4 Guests">4 Guests</option>
                    <option value="6 Guests">6 Guests</option>
                    <option value="8+ VIP Table">8+ VIP Dining Room</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Seating Preference</label>
                  <select
                    className="form-input"
                    style={{ paddingLeft: '1rem', background: '#131722' }}
                    value={reservation.seating}
                    onChange={(e) => setReservation({ ...reservation, seating: e.target.value })}
                  >
                    <option value="Patio & Garden View">Patio & Garden View</option>
                    <option value="Main Dining Hall">Main Dining Hall</option>
                    <option value="Chef Counter Front">Chef Counter Front</option>
                    <option value="Private VIP Booth">Private VIP Booth</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Special Occasion / Request</label>
                <input
                  type="text"
                  placeholder="e.g. Birthday celebration, Quiet booth, High chair"
                  className="form-input"
                  style={{ paddingLeft: '1rem' }}
                  value={reservation.specialNote}
                  onChange={(e) => setReservation({ ...reservation, specialNote: e.target.value })}
                />
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={handleClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                <Sparkles size={16} />
                <span>Confirm Reservation</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="modal-body" style={{ textAlign: 'center', padding: '2rem 1rem' }}>
            <div style={{
              width: 60,
              height: 60,
              borderRadius: '50%',
              background: 'rgba(16, 185, 129, 0.2)',
              color: '#34d399',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1rem'
            }}>
              <CheckCircle2 size={34} />
            </div>
            <h3 className="serif-heading" style={{ fontSize: '1.5rem', color: '#fff' }}>
              Table Successfully Reserved!
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: 4 }}>
              We have reserved your table for <strong>{reservation.guests}</strong> on{' '}
              <strong>{reservation.date}</strong> at <strong>{reservation.time}</strong> ({reservation.seating}).
            </p>
            <div style={{ marginTop: '0.85rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              For custom banquet inquiries or changes, call <span style={{ fontSize: '0.95rem' }}>🇮🇳</span> <a href="tel:+918247804969" style={{ color: 'var(--accent-amber)', fontWeight: 700, textDecoration: 'none' }}>+91 8247804969</a>
            </div>
            <button className="btn btn-primary" onClick={handleClose} style={{ marginTop: '1.25rem' }}>
              Back to Dining Menu
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
