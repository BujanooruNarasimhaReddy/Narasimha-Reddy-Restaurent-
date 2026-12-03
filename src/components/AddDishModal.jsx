import React, { useState } from 'react';
import { X, PlusCircle, Sparkles, Image as ImageIcon, DollarSign, Check } from 'lucide-react';
import { CATEGORIES, PRESET_IMAGE_OPTIONS } from '../data/initialDishes';

export default function AddDishModal({ isOpen, onClose, onAddDish }) {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Royal Biryanis',
    price: '',
    description: '',
    image: PRESET_IMAGE_OPTIONS[0].url,
    prepTime: '20 mins',
    calories: '550 kcal',
    isVeg: false,
    isSpicy: false,
    isChefSpecial: false,
    ingredientsText: 'Olive oil, Garlic, Fresh herbs, Salt'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.price) return;

    const parsedPrice = parseFloat(formData.price);
    if (isNaN(parsedPrice) || parsedPrice <= 0) return;

    const newDish = {
      id: `dish-custom-${Date.now()}`,
      name: formData.name.trim(),
      category: formData.category,
      price: parsedPrice,
      description: formData.description.trim() || 'Exquisite culinary preparation crafted with fresh artisanal ingredients.',
      image: formData.image || PRESET_IMAGE_OPTIONS[0].url,
      rating: 5.0,
      reviewsCount: 1,
      prepTime: formData.prepTime || '15 mins',
      calories: formData.calories || '450 kcal',
      isVeg: formData.isVeg,
      isSpicy: formData.isSpicy,
      isChefSpecial: formData.isChefSpecial,
      ingredients: formData.ingredientsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    };

    onAddDish(newDish);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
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
              <PlusCircle size={20} />
            </div>
            <div>
              <h3 className="serif-heading">Enter & Add New Dish</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Add dishes with custom pricing, photos & ingredients to the menu
              </p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close dialog">
            <X size={18} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {/* Dish Name */}
            <div className="form-group">
              <label className="form-label">Dish Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Saffron Butter Poached Lobster"
                className="form-input"
                style={{ paddingLeft: '1rem' }}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            {/* Category & Pricing Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Category *</label>
                <select
                  className="form-input"
                  style={{ paddingLeft: '1rem', background: '#131722', cursor: 'pointer' }}
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Price (₹ INR) *</label>
                <div className="input-with-icon">
                  <span className="input-icon" style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--accent-amber)' }}>₹</span>
                  <input
                    type="number"
                    step="1"
                    min="1"
                    required
                    placeholder="399"
                    className="form-input"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* Quick Preset Image Selectors */}
            <div className="form-group">
              <label className="form-label">
                <ImageIcon size={15} style={{ display: 'inline', marginRight: 4 }} />
                Select Photo or Enter Custom URL
              </label>
              <div className="preset-images-grid" style={{ marginBottom: '0.65rem' }}>
                {PRESET_IMAGE_OPTIONS.map((item, idx) => (
                  <div
                    key={idx}
                    className={`preset-img-option ${formData.image === item.url ? 'selected' : ''}`}
                    onClick={() => setFormData({ ...formData, image: item.url })}
                    title={item.label}
                  >
                    <img src={item.url} alt={item.label} />
                    {formData.image === item.url && (
                      <div style={{
                        position: 'absolute',
                        top: 4,
                        right: 4,
                        background: '#f59e0b',
                        color: '#0b0d12',
                        borderRadius: '50%',
                        width: 18,
                        height: 18,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <Check size={12} strokeWidth={3} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <input
                type="url"
                placeholder="Or paste any custom image URL (https://...)"
                className="form-input"
                style={{ paddingLeft: '1rem', fontSize: '0.85rem' }}
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              />
            </div>

            {/* Prep Time & Calories */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Prep Time</label>
                <input
                  type="text"
                  placeholder="e.g. 15-20 mins"
                  className="form-input"
                  style={{ paddingLeft: '1rem' }}
                  value={formData.prepTime}
                  onChange={(e) => setFormData({ ...formData, prepTime: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Calories</label>
                <input
                  type="text"
                  placeholder="e.g. 520 kcal"
                  className="form-input"
                  style={{ paddingLeft: '1rem' }}
                  value={formData.calories}
                  onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
                />
              </div>
            </div>

            {/* Description */}
            <div className="form-group">
              <label className="form-label">Chef's Description</label>
              <textarea
                rows={2}
                placeholder="Describe flavors, cooking method, sauce or side dishes..."
                className="form-input"
                style={{ paddingLeft: '1rem', resize: 'vertical' }}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            {/* Ingredients */}
            <div className="form-group">
              <label className="form-label">Ingredients (comma separated)</label>
              <input
                type="text"
                placeholder="Lobster, clarified butter, saffron, shallots, chives"
                className="form-input"
                style={{ paddingLeft: '1rem' }}
                value={formData.ingredientsText}
                onChange={(e) => setFormData({ ...formData, ingredientsText: e.target.value })}
              />
            </div>

            {/* Dietary Checkboxes */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1.25rem',
              padding: '0.75rem 1rem',
              background: 'rgba(255, 255, 255, 0.03)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-subtle)'
            }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.85rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={formData.isVeg}
                  onChange={(e) => setFormData({ ...formData, isVeg: e.target.checked })}
                />
                <span>🟢 Vegetarian Dish</span>
              </label>

              <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.85rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={formData.isSpicy}
                  onChange={(e) => setFormData({ ...formData, isSpicy: e.target.checked })}
                />
                <span>🌶️ Spicy / Fiery</span>
              </label>

              <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.85rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={formData.isChefSpecial}
                  onChange={(e) => setFormData({ ...formData, isChefSpecial: e.target.checked })}
                />
                <span>⭐ Chef's Signature</span>
              </label>
            </div>
          </div>

          {/* Footer */}
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Sparkles size={16} />
              <span>Add Dish to Menu</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
