'use client';

import { FiCheck } from 'react-icons/fi';

export default function SuccessMessage({ registrationId, onPrint }) {
  return (
    <div className="success-container">
      <div className="success-card">
        <FiCheck className="success-icon" />
        <h2 className="success-title">Registration Successful!</h2>
        <p className="success-text">
          Your registration has been submitted successfully.
        </p>
        <div className="registration-id-box">
          <p className="registration-id-label">Registration ID</p>
          <p className="registration-id">{registrationId}</p>
        </div>
        <div>
          <button onClick={onPrint} className="btn-primary">
            Print Confirmation
          </button>
        </div>
      </div>
    </div>
  );
}
