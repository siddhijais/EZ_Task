import React, { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  // Email validation regex
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Form validation
  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Phone validation (optional field, so no validation needed)

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    
    // Clear submit message when user starts typing
    if (submitMessage) {
      setSubmitMessage('');
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const requestBody = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || '',
        message: formData.message.trim()
      };

      const response = await fetch('https://vernanbackend.ezlab.in/api/contact-us/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(requestBody)
      });

      // Check for successful response (200, 201, or 204)
      if (response.ok || response.status === 200 || response.status === 201 || response.status === 204) {
        setSubmitMessage('Form Submitted');
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: ''
        });
        setErrors({});
      } else {
        // Try to get error message from response
        let errorMessage = 'Failed to submit form. Please try again.';
        try {
          const errorData = await response.json();
          if (errorData.message || errorData.error) {
            errorMessage = errorData.message || errorData.error || errorMessage;
          }
        } catch (parseError) {
          // If response is not JSON, use default message
          console.error('Response status:', response.status);
          console.error('Response statusText:', response.statusText);
        }
        setSubmitMessage(errorMessage);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
        setSubmitMessage('Network error. Please check your connection and try again.');
      } else {
        setSubmitMessage('An error occurred. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="logo">
          <span className="logo-checkmark">✓</span>
          <span className="logo-text">Films</span>
        </div>
        <button className="menu-button" aria-label="Menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      {/* Main Content */}
      <div className="main-container">
        {/* Left Section - Informational Text */}
        <div className="left-section">
          <p className="info-text">
            Every great project starts with a conversation. We're here to listen, collaborate, and turn your creative vision into reality. Whether you're planning your next big idea or just want to explore possibilities, we'd love to hear from you. Let's create something amazing together.
          </p>
        </div>

        {/* Right Section - Contact Form */}
        <div className="right-section">
          <div className="form-wrapper">
            <h1 className="form-title">Let's Connect</h1>
            <p className="form-subtitle">Share your ideas with us and let's start building something extraordinary together.</p>
            
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">
                  Your name<span className="required-star">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={errors.name ? 'input-error' : ''}
                  placeholder="Your name"
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">
                  Your email<span className="required-star">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'input-error' : ''}
                  placeholder="Your email"
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={errors.phone ? 'input-error' : ''}
                  placeholder="Phone"
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="message">
                  Your message<span className="required-star">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className={errors.message ? 'input-error' : ''}
                  placeholder="Your message"
                  rows="5"
                />
                {errors.message && <span className="error-message">{errors.message}</span>}
              </div>

              {submitMessage && (
                <div className={`submit-message ${submitMessage === 'Form Submitted' ? 'success' : 'error'}`}>
                  {submitMessage}
                </div>
              )}

              <button 
                type="submit" 
                className="submit-button"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>

              <div className="contact-info">
                <p className="contact-email">vernita@varnanfilms.co.in</p>
                <p className="contact-phone">+91 98736 84567</p>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Decorative Patterns */}
      <div className="pattern pattern-top-right"></div>
      <div className="pattern pattern-bottom-left"></div>
    </div>
  );
}

export default App;

