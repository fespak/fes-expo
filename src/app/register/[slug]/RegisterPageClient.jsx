'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { format, parseISO } from 'date-fns';
import RegisterHeader from '@/components/RegisterHeader';
import {
  EventDetails,
  RegistrationForm,
  LoadingSpinner,
  SuccessMessage,
  ErrorMessage,
} from '@/components/register';
import './register.css';

export default function RegisterPageClient({ slug: propSlug, initialEvent }) {
  const params = useParams();
  const slug = propSlug || params?.slug;
  const router = useRouter();
  const [event, setEvent] = useState(initialEvent || null);
  const [loading, setLoading] = useState(!initialEvent);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({});
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSessionIndex, setSelectedSessionIndex] = useState(-1);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [registrationId, setRegistrationId] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (slug) {
      console.log('Registration page loaded with slug:', slug);
      fetchEvent();
    }
  }, [slug]);

  const fetchEvent = async () => {
    try {
      console.log('Fetching event with slug:', slug);
      const response = await fetch(`/api/events/${slug}`);
      if (response.ok) {
        const data = await response.json();
        console.log('Event fetched successfully:', data);
        setEvent(data);
      } else if (!event) {
        console.error('Event fetch failed:', response.status, response.statusText);
        setError('Event not found');
      }
    } catch (err) {
      console.error('Error fetching event:', err);
      if (!event) {
        setError('Failed to load event');
      }
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    try {
      return format(parseISO(dateString), 'PPP');
    } catch {
      return dateString;
    }
  };

  const handleInputChange = (fieldId, value) => {
    setFormData(prev => ({
      ...prev,
      [fieldId]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedCity) {
      setError('Please select a city');
      return;
    }

    const citySessions = event.cities?.filter(c => c.name === selectedCity) || [];
    if (citySessions.length === 0) {
      setError('Please select a valid city');
      return;
    }
    
    const activeSession = citySessions[0];
    const isSpecificDates = activeSession?.multiDayType === 'specific' && activeSession?.specificDates?.length > 0;
    const hasDateRange = !isSpecificDates && activeSession?.endDate && activeSession?.date;
    const hasMultipleSessions = !isSpecificDates && !hasDateRange && citySessions.length > 1;
    const isMultiDayCity = isSpecificDates || hasDateRange || hasMultipleSessions;

    let finalCityDate = null;
    if (isMultiDayCity) {
      if (!selectedDate) {
        setError('Please select an attendance date');
        return;
      }
      finalCityDate = selectedDate;
    } else {
      finalCityDate = activeSession?.date ? new Date(activeSession.date).toISOString() : null;
    }

    let selectedSession = activeSession;
    if (hasMultipleSessions && selectedDate) {
      const match = citySessions.find(s => {
        try {
          return new Date(s.date).toISOString() === selectedDate;
        } catch {
          return false;
        }
      });
      if (match) selectedSession = match;
    }
    
    if (!selectedSession) {
      setError('Please select a valid session');
      return;
    }

    if (event.formFields) {
      for (const field of event.formFields) {
        if (field.required) {
          const fieldValue = formData[field.label];
          if (field.fieldType === 'radio') {
            if (!fieldValue) {
              setError(`Please select an option for ${field.label}`);
              return;
            }
          } else {
            if (!fieldValue || fieldValue.trim() === '') {
              setError(`Please fill in ${field.label}`);
              return;
            }
          }
        }
      }
    }

    setSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/registrations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          eventSlug: slug,
          city: selectedSession.name,
          cityDate: finalCityDate,
          formData: formData
        })
      });

      const data = await response.json();

      if (response.ok) {
        setRegistrationSuccess(true);
        setRegistrationId(data.registrationId);
      } else {
        setError(data.error || 'Registration failed');
      }
    } catch (error) {
      console.error('Error submitting registration:', error);
      setError('Failed to submit registration');
    } finally {
      setSubmitting(false);
    }
  };

  // Loading state
  if (loading) {
    return <LoadingSpinner />;
  }

  // Error state (no event)
  if (error && !event) {
    return (
      <ErrorMessage
        message={error}
        onBack={() => router.push('/public-events')}
      />
    );
  }

  // Success state
  if (registrationSuccess) {
    return (
      <SuccessMessage
        registrationId={registrationId}
        onViewEvents={() => router.push('/public-events')}
        onPrint={() => window.print()}
      />
    );
  }

  // Main registration form
  return (
    <div className="register-page">
      <RegisterHeader />
      
      <div className="register-main">
        <div className="register-grid">
          <EventDetails event={event} formatDate={formatDate} />
          
          <RegistrationForm
            event={event}
            formData={formData}
            selectedCity={selectedCity}
            setSelectedCity={setSelectedCity}
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
            selectedSessionIndex={selectedSessionIndex}
            setSelectedSessionIndex={setSelectedSessionIndex}
            error={error}
            submitting={submitting}
            handleInputChange={handleInputChange}
            handleSubmit={handleSubmit}
            formatDate={formatDate}
          />
        </div>
      </div>
    </div>
  );
}
