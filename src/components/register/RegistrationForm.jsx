'use client';

import { FiAlertCircle } from 'react-icons/fi';
import { format, eachDayOfInterval } from 'date-fns';

export default function RegistrationForm({
  event,
  formData,
  selectedCity,
  setSelectedCity,
  selectedDate,
  setSelectedDate,
  selectedSessionIndex,
  setSelectedSessionIndex,
  error,
  submitting,
  handleInputChange,
  handleSubmit,
  formatDate,
}) {
  const formatSessionDate = (dateVal, pattern = 'EEEE, MMMM d, yyyy') => {
    try {
      const d = new Date(dateVal);
      if (isNaN(d.getTime())) return 'Date TBD';
      return format(d, pattern);
    } catch {
      return 'Date TBD';
    }
  };

  const toIsoSafe = (dateVal) => {
    try {
      const d = new Date(dateVal);
      return isNaN(d.getTime()) ? '' : d.toISOString();
    } catch {
      return '';
    }
  };

  return (
    <div className="card">
      <h3 className="subtitle">Register for {event?.name || 'Event'}</h3>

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
              const newCity = e.target.value;
              setSelectedCity(newCity);
              if (setSelectedSessionIndex) setSelectedSessionIndex(-1);
              if (setSelectedDate) setSelectedDate('');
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
          const activeSession = event.cities?.find(c => c.name === selectedCity);
          const citySessions = event.cities?.filter(c => c.name === selectedCity) || [];
          const isSpecificDates = activeSession?.multiDayType === 'specific' && activeSession?.specificDates?.length > 0;
          const hasDateRange = !isSpecificDates && activeSession?.endDate && activeSession?.date;
          const hasMultipleSessions = !isSpecificDates && !hasDateRange && citySessions.length > 1;
          const isMultiDayCity = isSpecificDates || hasDateRange || hasMultipleSessions;

          const rangeDates = hasDateRange
            ? eachDayOfInterval({
                start: new Date(activeSession.date),
                end: new Date(activeSession.endDate),
              })
            : [];

          return (
            <div className="form-group">
              <label className="form-label">
                {isMultiDayCity ? 'Select Attendance Date *' : 'Event Date'}
              </label>
              {isSpecificDates ? (
                <select
                  value={selectedDate || ''}
                  onChange={(e) => setSelectedDate && setSelectedDate(e.target.value)}
                  className="form-select"
                  required
                >
                  <option value="">Choose a date...</option>
                  {activeSession.specificDates.map((sd, sidx) => {
                    const d = new Date(sd.date || sd);
                    const iso = toIsoSafe(d);
                    return (
                      <option key={sidx} value={iso}>
                        {formatSessionDate(d)}{sd.time ? ` (${sd.time})` : ''}
                      </option>
                    );
                  })}
                </select>
              ) : hasDateRange ? (
                <select
                  value={selectedDate || ''}
                  onChange={(e) => setSelectedDate && setSelectedDate(e.target.value)}
                  className="form-select"
                  required
                >
                  <option value="">Choose a date...</option>
                  {rangeDates.map((d, didx) => (
                    <option key={didx} value={toIsoSafe(d)}>
                      {formatSessionDate(d)}
                    </option>
                  ))}
                </select>
              ) : hasMultipleSessions ? (
                <select
                  value={selectedDate || ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (setSelectedDate) setSelectedDate(val);
                    const idx = citySessions.findIndex(s => toIsoSafe(s.date) === val);
                    if (setSelectedSessionIndex) setSelectedSessionIndex(idx);
                  }}
                  className="form-select"
                  required
                >
                  <option value="">Choose a date...</option>
                  {citySessions.map((session, index) => (
                    <option key={index} value={toIsoSafe(session.date)}>
                      {session.date ? formatSessionDate(session.date) : 'Date TBD'}{session.venue ? ` - ${session.venue}` : ''}
                    </option>
                  ))}
                </select>
              ) : (
                <select
                  disabled
                  className="form-select form-select-disabled"
                >
                  <option>
                    {activeSession?.date ? formatSessionDate(activeSession.date) : 'Date TBD'}{activeSession?.venue ? ` - ${activeSession.venue}` : ''}
                  </option>
                </select>
              )}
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
