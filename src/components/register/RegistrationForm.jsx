'use client';

import { FiAlertCircle } from 'react-icons/fi';

export default function RegistrationForm({
  event,
  formData,
  selectedCity,
  setSelectedCity,
  selectedSessionIndex,
  setSelectedSessionIndex,
  error,
  submitting,
  handleInputChange,
  handleSubmit,
  formatDate,
}) {
  return (
    <div className="card">
      <h3 className="subtitle">Register for Event</h3>

      {error && (
        <div className="error-box">
          <FiAlertCircle className="error-icon" />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* City Selection */}
        <div className="form-group">
          <label className="form-label">Select City *</label>
          <select
            value={selectedCity}
            onChange={(e) => {
              setSelectedCity(e.target.value);
              setSelectedSessionIndex(-1);
            }}
            className="form-select"
            required
          >
            <option value="">Choose a city...</option>
            {[...new Set(event.cities?.map(c => c.name) || [])].map((cityName) => {
              const cityData = event.cities.find(c => c.name === cityName);
              return (
                <option key={cityName} value={cityName}>
                  {cityName} {cityData?.venue && `(${cityData.venue})`}
                </option>
              );
            })}
          </select>
        </div>

        {/* Date Selection */}
        {selectedCity && (() => {
          const citySessions = event.cities?.filter(c => c.name === selectedCity) || [];
          const hasMultipleSessions = citySessions.length > 1;
          const singleSession = citySessions.length === 1 ? citySessions[0] : null;

          return (
            <div className="form-group">
              <label className="form-label">
                Select Date {hasMultipleSessions && '*'}
              </label>
              <select
                value={hasMultipleSessions ? selectedSessionIndex : 0}
                onChange={(e) => setSelectedSessionIndex(parseInt(e.target.value))}
                className={`form-select ${!hasMultipleSessions ? 'form-select-disabled' : ''}`}
                disabled={!hasMultipleSessions}
                required={hasMultipleSessions}
              >
                {hasMultipleSessions ? (
                  <>
                    <option value={-1}>Choose a date...</option>
                    {citySessions.map((session, index) => (
                      <option key={index} value={index}>
                        {session.date ? formatDate(session.date) : 'Date TBD'} {session.venue && `- ${session.venue}`}
                      </option>
                    ))}
                  </>
                ) : (
                  <option value={0}>
                    {singleSession?.date ? formatDate(singleSession.date) : 'Date TBD'} {singleSession?.venue && `- ${singleSession.venue}`}
                  </option>
                )}
              </select>
            </div>
          );
        })()}

        {/* Dynamic Form Fields */}
        {event.formFields?.map((field, index) => (
          <div key={index} className="form-group">
            <label className="form-label">
              {field.label} {field.required && '*'}
            </label>

            {field.fieldType === 'text' && (
              <input
                type="text"
                required={field.required}
                className="form-input"
                onChange={(e) => handleInputChange(field.label, e.target.value)}
              />
            )}

            {field.fieldType === 'email' && (
              <input
                type="email"
                required={field.required}
                className="form-input"
                onChange={(e) => handleInputChange(field.label, e.target.value)}
              />
            )}

            {field.fieldType === 'tel' && (
              <input
                type="tel"
                required={field.required}
                className="form-input"
                onChange={(e) => handleInputChange(field.label, e.target.value)}
              />
            )}

            {field.fieldType === 'number' && (
              <input
                type="number"
                required={field.required}
                className="form-input"
                onChange={(e) => handleInputChange(field.label, e.target.value)}
              />
            )}

            {field.fieldType === 'date' && (
              <input
                type="date"
                required={field.required}
                className="form-input"
                onChange={(e) => handleInputChange(field.label, e.target.value)}
              />
            )}

            {field.fieldType === 'radio' && (
              <div className="radio-group">
                <div className="radio-hint">
                  Select one option {field.required && '*'}
                </div>
                {field.options?.map((option, optIndex) => (
                  <label key={optIndex} className="radio-label">
                    <input
                      type="radio"
                      name={field.label}
                      value={option}
                      required={field.required}
                      className="radio-input"
                      onChange={(e) => handleInputChange(field.label, e.target.value)}
                    />
                    <span className="radio-text">{option}</span>
                  </label>
                ))}
              </div>
            )}

            {field.fieldType === 'select' && (
              <select
                required={field.required}
                className="form-select"
                onChange={(e) => handleInputChange(field.label, e.target.value)}
              >
                <option value="">Choose an option...</option>
                {field.options?.map((option, optIndex) => (
                  <option key={optIndex} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            )}

            {field.fieldType === 'textarea' && (
              <textarea
                required={field.required}
                rows={3}
                className="form-textarea"
                onChange={(e) => handleInputChange(field.label, e.target.value)}
              />
            )}

            {!['text', 'email', 'tel', 'number', 'date', 'radio', 'select', 'textarea'].includes(field.fieldType) && (
              <div className="warning-box">
                <p className="warning-text">
                  Unsupported field type: {field.fieldType}. Please contact the event organizer.
                </p>
              </div>
            )}
          </div>
        ))}

        <button
          type="submit"
          disabled={submitting}
          className="btn-primary"
        >
          {submitting ? 'Submitting...' : 'Complete Registration'}
        </button>
      </form>
    </div>
  );
}
