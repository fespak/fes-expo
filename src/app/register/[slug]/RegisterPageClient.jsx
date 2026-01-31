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

export default function RegisterPageClient({ params }) {
  const { slug } = useParams();
  const router = useRouter();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({});
  const [selectedCity, setSelectedCity] = useState('');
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
      } else {
        console.error('Event fetch failed:', response.status, response.statusText);
        setError('Event not found');
      }
    } catch (error) {
      console.error('Error fetching event:', error);
      setError('Failed to load event');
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
    
    const citySessions = event.cities?.filter(c => c.name === selectedCity) || [];
    
    if (!selectedCity || citySessions.length === 0) {
      setError('Please select a city');
      return;
    }
    
    let selectedSession;
    if (citySessions.length === 1) {
      selectedSession = citySessions[0];
    } else {
      if (selectedSessionIndex < 0) {
        setError('Please select a date');
        return;
      }
      selectedSession = citySessions[selectedSessionIndex];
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
          cityDate: selectedSession.date,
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
