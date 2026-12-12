import React from 'react';
import { motion } from 'framer-motion';
import { contactInfo } from '../../data/contact';
import { EASE_OUT_EXPO } from '../../utils/motion';

export default function ContactSuccessState({
  mailtoLink,
  onEdit,
  onReset,
  reduceMotion,
}) {
  return (
    <motion.div
      key="contact-success"
      className="contact-success-state"
      role="status"
      aria-live="polite"
      initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.3, ease: EASE_OUT_EXPO }}
    >
      <div
        className="success-icon-wrap"
        style={{
          background: 'rgba(24, 200, 232, 0.12)',
          borderColor: 'rgba(24, 200, 232, 0.35)',
        }}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--brand-blue, #087DB9)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      </div>

      <span className="contact-badge" style={{ marginBottom: 0 }}>
        Action Required
      </span>

      <h3 className="heading-md" style={{ color: 'var(--heading-color)', margin: '4px 0' }}>
        Your Enquiry is Ready in Email
      </h3>

      <p className="body-muted" style={{ maxWidth: '480px', lineHeight: 1.6 }}>
        Your default email application should open automatically with your enquiry pre-formatted.
        <br />
        <br />
        <strong style={{ color: 'var(--text-primary)' }}>
          Please review your message in your email client and manually click &quot;Send&quot;
        </strong>{' '}
        to deliver it to{' '}
        <a
          href={`mailto:${contactInfo.email}`}
          style={{ color: 'var(--brand-blue, #087DB9)', fontWeight: 600 }}
        >
          {contactInfo.email}
        </a>
        .
      </p>

      <div
        className="form-status-alert"
        style={{
          backgroundColor: '#F0F9FF',
          border: '1px solid #BAE6FD',
          color: '#0369A1',
          textAlign: 'left',
          width: '100%',
          maxWidth: '520px',
          borderRadius: 'var(--radius-lg, 8px)',
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ flexShrink: 0 }}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
        <div style={{ fontSize: '0.875rem', lineHeight: 1.5 }}>
          <strong>Email application didn&apos;t open automatically?</strong>
          <br />
          Ensure your device has a default email client configured (such as Outlook, Apple Mail, or Thunderbird), or click below:
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          justifyContent: 'center',
          marginTop: '8px',
        }}
      >
        {mailtoLink && (
          <a
            href={mailtoLink}
            className="btn btn--primary"
            style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
          >
            <span>Open Email Client Again</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        )}

        <button
          type="button"
          className="btn btn--secondary"
          onClick={onEdit}
        >
          Edit Form Details
        </button>

        <button
          type="button"
          className="btn btn--secondary"
          onClick={onReset}
        >
          New Enquiry
        </button>
      </div>
    </motion.div>
  );
}
