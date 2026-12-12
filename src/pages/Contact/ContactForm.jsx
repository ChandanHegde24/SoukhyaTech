import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Reveal from '../../components/common/Reveal';
import ContactSuccessState from './ContactSuccessState';
import { contactInfo, inquiryTypes } from '../../data/contact';
import { validateContactForm } from '../../utils/formValidation';
import { createMailtoUrl, triggerMailto } from '../../utils/mailto';
import { EASE_OUT_EXPO } from '../../utils/motion';

export default function ContactForm() {
  const reduceMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    inquiryType: inquiryTypes[0],
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mailtoLink, setMailtoLink] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const url = createMailtoUrl(formData, contactInfo.email);
      setMailtoLink(url);
      triggerMailto(url);
      setIsSubmitted(true);
    } catch (err) {
      console.error('Mailto trigger error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setErrors({});
    setMailtoLink('');
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      inquiryType: inquiryTypes[0],
      message: '',
    });
  };

  return (
    <Reveal>
      <div className="contact-card">
        <div className="contact-card__header">
          <span className="contact-badge">Direct Outreach</span>
          <h2 id="form-heading" className="heading-lg contact-card__title">
            {contactInfo.chatPrompt}
          </h2>
          <p className="body-muted contact-card__subtitle">
            {contactInfo.selfServicePrompt}
          </p>
        </div>

        {isSubmitted ? (
          <ContactSuccessState
            mailtoLink={mailtoLink}
            onEdit={() => setIsSubmitted(false)}
            onReset={resetForm}
            reduceMotion={reduceMotion}
          />
        ) : (
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            {/* Inquiry Type Selector */}
            <div className="form-group">
              <label className="form-label" htmlFor="inquiryType">
                Inquiry Category
              </label>
              <select
                id="inquiryType"
                name="inquiryType"
                className="form-select"
                value={formData.inquiryType}
                onChange={handleChange}
              >
                {inquiryTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Row: Name & Email */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="name">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Your Name"
                  className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  value={formData.name}
                  onChange={handleChange}
                />
                <AnimatePresence>
                  {errors.name && (
                    <motion.p
                      id="name-error"
                      className="form-error-msg"
                      role="alert"
                      initial={reduceMotion ? false : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: reduceMotion ? 0 : 0.16, ease: EASE_OUT_EXPO }}
                    >
                      {errors.name}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="email">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="name@company.com"
                  className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  value={formData.email}
                  onChange={handleChange}
                />
                <AnimatePresence>
                  {errors.email && (
                    <motion.p
                      id="email-error"
                      className="form-error-msg"
                      role="alert"
                      initial={reduceMotion ? false : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: reduceMotion ? 0 : 0.16, ease: EASE_OUT_EXPO }}
                    >
                      {errors.email}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Row: Phone & Company */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="phone">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="+91 97317 47999"
                  className={`form-input ${errors.phone ? 'form-input--error' : ''}`}
                  aria-invalid={errors.phone ? 'true' : 'false'}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                  value={formData.phone}
                  onChange={handleChange}
                />
                <AnimatePresence>
                  {errors.phone && (
                    <motion.p
                      id="phone-error"
                      className="form-error-msg"
                      role="alert"
                      initial={reduceMotion ? false : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: reduceMotion ? 0 : 0.16, ease: EASE_OUT_EXPO }}
                    >
                      {errors.phone}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="company">
                  Company / Organization
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  placeholder="Organization Name"
                  className="form-input"
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Message */}
            <div className="form-group">
              <label className="form-label" htmlFor="message">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                required
                placeholder="How can we help your team?"
                className={`form-textarea ${errors.message ? 'form-textarea--error' : ''}`}
                aria-invalid={errors.message ? 'true' : 'false'}
                aria-describedby={errors.message ? 'message-error' : undefined}
                value={formData.message}
                onChange={handleChange}
              ></textarea>
              <AnimatePresence>
                {errors.message && (
                  <motion.p
                    id="message-error"
                    className="form-error-msg"
                    role="alert"
                    initial={reduceMotion ? false : { opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: reduceMotion ? 0 : 0.16, ease: EASE_OUT_EXPO }}
                  >
                    {errors.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn--primary submit-btn"
            >
              {isSubmitting ? (
                <span>Preparing Email...</span>
              ) : (
                <>
                  <span>Submit Message</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M3 8h10M9 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </Reveal>
  );
}
