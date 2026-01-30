'use client';

import { FiCalendar, FiMapPin } from 'react-icons/fi';

export default function EventDetails({ event, formatDate }) {
  return (
    <div>
      {event.coverImage && (
        <div className="event-image-container">
          <img
            src={event.coverImage}
            alt={event.name}
            className="event-image"
          />
        </div>
      )}
      <div className="card">
        <h2 className="title">{event.name}</h2>
        <p className="description">{event.description}</p>

        <div>
          <div className="info-row">
            <FiCalendar className="info-icon" />
            <span>Last Date to Register: {formatDate(event.date)}</span>
          </div>

          <div className="info-row">
            <FiMapPin className="info-icon" />
            <span>
              {new Set(event.cities?.map(c => c.name) || []).size} location
              {new Set(event.cities?.map(c => c.name) || []).size !== 1 ? 's' : ''} available
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
