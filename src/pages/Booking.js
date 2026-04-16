import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import LoadingSpinner from '../components/LoadingSpinner';
import { createBooking, getAvailableTimeSlots } from '../services/bookingService';

const SERVICES = [
  { value: 'day-tour', label: 'Day Tour', duration: 'Full Day', icon: '🏊', desc: 'Swimming pool access + grounds' },
  { value: 'cottage-rental', label: 'Cottage Rental', duration: 'Full Day', icon: '🏡', desc: 'Private native cottage for groups' },
  { value: 'events-function', label: 'Events & Function', duration: 'Custom', icon: '🎉', desc: 'Birthday, reunion, celebration' },
  { value: 'overnight', label: 'Overnight Stay', duration: 'Overnight', icon: '🌙', desc: 'Overnight accommodation package' },
];

const TIME_SLOTS = [
  '08:00', '09:00', '10:00', '11:00',
  '13:00', '14:00', '15:00', '16:00',
];

const Booking = () => {
  const [formData, setFormData] = useState({ service: '', date: '', time: '', notes: '', guests: '1' });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [step, setStep] = useState(1);

  const { currentUser } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (formData.date) {
      const fetchBookedSlots = async () => {
        try {
          const slots = await getAvailableTimeSlots(formData.date);
          const booked = slots.filter((slot) => !slot.available || slot.booking);
          setBookedSlots(booked.map((slot) => slot.time));
        } catch (error) {
          console.error('Error fetching slots:', error);
        }
      };
      fetchBookedSlots();
    }
  }, [formData.date]);

  const getMinDate = () => new Date().toISOString().split('T')[0];
  const selectedService = SERVICES.find((s) => s.value === formData.service);

  const validateStep = (s) => {
    const newErrors = {};
    if (s === 1 && !formData.service) newErrors.service = 'Please select a service';
    if (s === 2) {
      if (!formData.date) newErrors.date = 'Please select a date';
      if (!formData.time) newErrors.time = 'Please select a time';
    }
    if (s === 3) {
      // Validate all required fields for submission
      if (!formData.service) newErrors.service = 'Please select a service';
      if (!formData.date) newErrors.date = 'Please select a date';
      if (!formData.time) newErrors.time = 'Please select a time';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleNext = () => {
    if (validateStep(step)) setStep((s) => s + 1);
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!validateStep(3)) { setStep(2); return; }
    setIsLoading(true);
    try {
      const bookingData = {
        userId: currentUser.uid,
        userEmail: currentUser.email,
        userName: currentUser.displayName || currentUser.email.split('@')[0],
        service: formData.service,
        date: formData.date,
        time: formData.time,
        guests: formData.guests,
        notes: formData.notes || '',
      };
      await createBooking(bookingData);
      showToast('Booking submitted! Pending approval.', 'success');
      navigate('/booking-success');
    } catch (error) {
      showToast(error.message || 'Failed to create booking', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const getTimeOptions = () =>
    TIME_SLOTS.filter((t) => !bookedSlots.includes(t)).map((t) => ({ value: t, label: t }));

  const timeOptions = getTimeOptions();

  return (
    <div className="lovitas-booking-page">
      <div className="lovitas-booking-bg" />
      <div className="lovitas-booking-container">
        {/* Header */}
        <div className="lovitas-booking-header">
          <span className="lovitas-section-eyebrow">🌴 Reserve Your Experience</span>
          <h1 className="lovitas-booking-title">Book Your Visit</h1>
          <p className="lovitas-booking-subtitle">
            Choose your preferred service and schedule. We'll confirm your reservation shortly.
          </p>
        </div>

        {/* Step indicator */}
        <div className="lovitas-steps">
          {['Service', 'Date & Time', 'Confirm'].map((label, i) => (
            <React.Fragment key={label}>
              <div className={`lovitas-step ${step > i + 1 ? 'lovitas-step-done' : ''} ${step === i + 1 ? 'lovitas-step-active' : ''}`}>
                <div className="lovitas-step-dot">
                  {step > i + 1 ? '✓' : i + 1}
                </div>
                <span className="lovitas-step-label">{label}</span>
              </div>
              {i < 2 && <div className={`lovitas-step-line ${step > i + 1 ? 'lovitas-step-line-done' : ''}`} />}
            </React.Fragment>
          ))}
        </div>

        <form onSubmit={handleBooking} className="lovitas-booking-card">
          {/* Step 1: Service */}
          {step === 1 && (
            <div className="lovitas-booking-step">
              <h2 className="lovitas-step-title">Choose a service</h2>
              <div className="lovitas-service-picker">
                {SERVICES.map((service) => (
                  <button
                    key={service.value}
                    type="button"
                    onClick={() => {
                      setFormData((prev) => ({ ...prev, service: service.value }));
                      if (errors.service) setErrors((prev) => ({ ...prev, service: '' }));
                    }}
                    className={`lovitas-service-option ${formData.service === service.value ? 'lovitas-service-option-active' : ''}`}
                  >
                    <span className="lovitas-service-option-icon">{service.icon}</span>
                    <div className="lovitas-service-option-body">
                      <span className="lovitas-service-option-name">{service.label}</span>
                      <span className="lovitas-service-option-duration">{service.desc} · {service.duration}</span>
                    </div>
                    <div className="lovitas-service-option-check">✓</div>
                  </button>
                ))}
              </div>
              {errors.service && <p className="lovitas-field-error">{errors.service}</p>}
              <button type="button" onClick={handleNext} className="lovitas-primary-btn lovitas-booking-next">
                Continue →
              </button>
            </div>
          )}

          {/* Step 2: Date & Time */}
          {step === 2 && (
            <div className="lovitas-booking-step">
              {selectedService && (
                <div className="lovitas-selected-service-badge">
                  {selectedService.icon} {selectedService.label} — {selectedService.duration}
                </div>
              )}
              <h2 className="lovitas-step-title">Pick a date &amp; time</h2>

              <div className="lovitas-field-group">
                <label className="lovitas-label">
                  Preferred Date <span className="lovitas-required">*</span>
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  min={getMinDate()}
                  disabled={isLoading}
                  className="lovitas-date-input"
                />
                {errors.date && <p className="lovitas-field-error">{errors.date}</p>}
              </div>

              <div className="lovitas-field-group">
                <label className="lovitas-label">
                  Number of Guests
                </label>
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleInputChange}
                  disabled={isLoading}
                  className="lovitas-date-input"
                >
                  {[1,2,3,4,5,6,7,8,9,10].map(n => (
                    <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                  <option value="10+">10+ Guests (Group)</option>
                </select>
              </div>

              <div className="lovitas-field-group">
                <label className="lovitas-label">
                  Arrival Time <span className="lovitas-required">*</span>
                </label>
                {!formData.date ? (
                  <p className="lovitas-slot-hint">🗓 Select a date to see available times</p>
                ) : timeOptions.length === 0 ? (
                  <p className="lovitas-slot-hint lovitas-slot-hint-warn">⚠️ No slots available for this date</p>
                ) : (
                  <div className="lovitas-time-grid">
                    {timeOptions.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => {
                          setFormData((prev) => ({ ...prev, time: option.value }));
                          if (errors.time) setErrors((prev) => ({ ...prev, time: '' }));
                        }}
                        disabled={isLoading}
                        className={`lovitas-time-slot ${formData.time === option.value ? 'lovitas-time-slot-active' : ''}`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                )}
                {errors.time && <p className="lovitas-field-error">{errors.time}</p>}
              </div>

              <div className="lovitas-booking-step-actions">
                <button type="button" onClick={() => setStep(1)} className="lovitas-ghost-btn">
                  ← Back
                </button>
                <button type="button" onClick={handleNext} className="lovitas-primary-btn">
                  Continue →
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Confirm */}
          {step === 3 && (
            <div className="lovitas-booking-step">
              <h2 className="lovitas-step-title">Review &amp; confirm</h2>

              <div className="lovitas-booking-summary">
                <div className="lovitas-summary-row">
                  <span className="lovitas-summary-label">Service</span>
                  <span className="lovitas-summary-value">
                    {selectedService?.icon} {selectedService?.label}
                  </span>
                </div>
                <div className="lovitas-summary-row">
                  <span className="lovitas-summary-label">Date</span>
                  <span className="lovitas-summary-value">{formData.date}</span>
                </div>
                <div className="lovitas-summary-row">
                  <span className="lovitas-summary-label">Arrival</span>
                  <span className="lovitas-summary-value">{formData.time}</span>
                </div>
                <div className="lovitas-summary-row">
                  <span className="lovitas-summary-label">Guests</span>
                  <span className="lovitas-summary-value">{formData.guests}</span>
                </div>
                <div className="lovitas-summary-row">
                  <span className="lovitas-summary-label">Duration</span>
                  <span className="lovitas-summary-value">{selectedService?.duration}</span>
                </div>
              </div>

              <div className="lovitas-field-group">
                <label className="lovitas-label">Special Requests (Optional)</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Dietary needs, accessibility, decorations, or anything else we should know..."
                  rows="3"
                  disabled={isLoading}
                  className="lovitas-textarea"
                />
              </div>

              <div className="lovitas-pending-notice">
                <span className="lovitas-pending-icon">🌴</span>
                <p>Your booking will be <strong>pending approval</strong>. Our team will review and confirm your reservation shortly.</p>
              </div>

              <div className="lovitas-booking-step-actions">
                <button type="button" onClick={() => setStep(2)} className="lovitas-ghost-btn">
                  ← Back
                </button>
                <button type="submit" disabled={isLoading} className="lovitas-primary-btn lovitas-submit-btn">
                  {isLoading ? <LoadingSpinner size="sm" /> : '🏖 Request Booking'}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Booking;