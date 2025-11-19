import { useState, useEffect } from 'react';
import { addBooking } from '../services/firebase';
import bookingsData from '../data/index.json';

function BookingsPage() {
  const { bookingsPage } = bookingsData;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    class: '',
    slot: '',
    notes: ''
  });
  const [selectedClass, setSelectedClass] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: '' });

  // Load form data from localStorage
  useEffect(() => {
    const savedFormData = localStorage.getItem('artStudio-booking-draft');
    if (savedFormData) {
      const parsedData = JSON.parse(savedFormData);
      setFormData(parsedData);
      setSelectedClass(parsedData.class || '');
    }
  }, []);

  // Save form data to localStorage
  useEffect(() => {
    localStorage.setItem('artStudio-booking-draft', JSON.stringify(formData));
  }, [formData]);

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: '', type: '' });
    }, 4000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (name === 'class') {
      setSelectedClass(value);
      setFormData(prev => ({ ...prev, slot: '' }));
    }
  };

  const handleSlotSelect = (slotId) => {
    setFormData(prev => ({ ...prev, slot: slotId }));
  };

  const clearForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      class: '',
      slot: '',
      notes: ''
    });
    setSelectedClass('');
    localStorage.removeItem('artStudio-booking-draft');
    showToast('Form cleared!', 'info');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.email || !formData.class || !formData.slot) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    if (!formData.email.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      // Submit to Firebase
      const result = await addBooking(formData);
      
      if (result.success) {
        showToast('🎉 Booking submitted successfully! We will contact you soon.', 'success');
        clearForm();
      } else {
        showToast('❌ Failed to submit booking. Please try again.', 'error');
      }
    } catch (error) {
      showToast('❌ An error occurred. Please try again.', 'error');
      console.error('Booking submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderSlots = () => {
    if (!selectedClass || !bookingsPage.schedules[selectedClass]) {
      return (
        <div className="slots-hint">
          <p>Choose a class above to see available slots</p>
        </div>
      );
    }

    const slots = bookingsPage.schedules[selectedClass];
    
    return (
      <div className="slots-grid">
        {slots.map(slot => (
          <label 
            key={slot.id}
            className={`slot-card ${formData.slot === slot.id ? 'selected' : ''}`}
          >
            <input
              type="radio"
              name="slot"
              value={slot.id}
              checked={formData.slot === slot.id}
              onChange={() => handleSlotSelect(slot.id)}
              required
            />
            <div className="slot-info">
              <strong>{slot.title}</strong>
              <div className="slot-meta">
                {slot.instructor} • {slot.level} • {slot.duration}
              </div>
            </div>
          </label>
        ))}
      </div>
    );
  };

  return (
    <div className="bookings-page">
      <div className="container">
        {/* Intro Section */}
        <section className="bookings-intro">
          <h1>{bookingsPage.title}</h1>
          <p className="lead">{bookingsPage.subtitle}</p>
        </section>

        {/* Booking Form Section */}
        <section className="booking-form-section">
          <form onSubmit={handleSubmit} className="booking-form">
            {/* Contact Row */}
            <div className="form-row">
              <div className="input-group">
                <i className="fas fa-user"></i>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Full Name *"
                  required
                />
              </div>

              <div className="input-group">
                <i className="fas fa-envelope"></i>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email Address *"
                  required
                />
              </div>
            </div>

            {/* Class Selection Row */}
            <div className="form-row">
              <div className="input-group wide">
                <i className="fas fa-chalkboard-teacher"></i>
                <select
                  name="class"
                  value={formData.class}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">— Choose a class —</option>
                  <option value="dance">Dance</option>
                  <option value="guitar">Guitar</option>
                  <option value="painting">Painting</option>
                </select>
              </div>

              <div className="input-group">
                <i className="fas fa-phone"></i>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Phone (optional)"
                />
              </div>
            </div>

            {/* Dynamic Slots */}
            <div className="slots-container">
              {renderSlots()}
            </div>

            {/* Notes */}
            <div className="form-row">
              <div className="input-group wide">
                <i className="fas fa-comment-dots"></i>
                <input
                  type="text"
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Any notes or accessibility needs (optional)"
                />
              </div>
            </div>

            {/* Form Actions */}
            <div className="form-actions">
              <button
                type="button"
                onClick={clearForm}
                className="clear-btn"
                disabled={isSubmitting}
              >
                Clear Form
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="submit-btn"
              >
                {isSubmitting ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Submitting...
                  </>
                ) : (
                  <>
                    <i className="fas fa-check-circle"></i>
                    Confirm Booking
                  </>
                )}
              </button>
            </div>
          </form>
        </section>
      </div>

      {/* Toast Notification */}
      {toast.show && (
        <div className={`toast ${toast.type}`}>
          <div className="toast-content">
            {toast.type === 'error' && <i className="fas fa-exclamation-circle"></i>}
            {toast.type === 'info' && <i className="fas fa-info-circle"></i>}
            {toast.type === 'success' && <i className="fas fa-check-circle"></i>}
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default BookingsPage;