'use client';

import { FiAlertCircle } from 'react-icons/fi';

export default function ErrorMessage({ message, onBack }) {
  return (
    <div className="loading-container">
      <div style={{ textAlign: 'center' }}>
        <FiAlertCircle className="error-page-icon" />
        <h2 className="error-page-title">Event Not Found</h2>
        <p className="error-page-text">{message}</p>
        <button onClick={onBack} className="btn-primary" style={{ width: 'auto', padding: '0.5rem 1.5rem' }}>
          Back to Events
        </button>
      </div>
    </div>
  );
}
