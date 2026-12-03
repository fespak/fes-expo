'use client';

import { FiCalendar, FiMapPin } from 'react-icons/fi';
import { expoEvent } from '@/data/expoData';

export default function EventDetails({ event, formatDate }) {
  const isCurrentExpo = event?.slug === expoEvent.slug;
  const imageSrc = isCurrentExpo ? expoEvent.image.url : event?.coverImage || "/fes-study-abroad-expo.jpg";

  return (
    <div>
      {imageSrc && (
        <div className="event-image-container">
          <img
            src={imageSrc}
            alt={isCurrentExpo ? expoEvent.image.alt : event?.name || "Event Image"}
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
