import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface RegistrationCTAProps {
  eventId: string;
  eventName?: string;
  registrationLink?: string;
  isExpired?: boolean;
  onRegisterClick?: (eventId: string) => void;
}

const RegistrationCTA: React.FC<RegistrationCTAProps> = ({ eventId, eventName, registrationLink, isExpired, onRegisterClick }) => {
  const { ref, isVisible } = useIntersectionObserver();

  const handleClick = () => {
    if (onRegisterClick) {
      onRegisterClick(eventId);
    } else if (registrationLink) {
      window.location.href = registrationLink;
    }
  };

  return (
    <div
      ref={ref}
      className={`mt-6 transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
    >
      <button
        onClick={handleClick}
        disabled={isExpired}
        className={`w-full py-4 bg-transparent border-2 border-gold text-gold hover:bg-gold hover:text-black transition-all duration-300 font-bold uppercase tracking-widest ${
          isExpired ? 'opacity-50 cursor-not-allowed hover:bg-transparent hover:text-gold' : ''
        }`}
        aria-label={`Register for ${eventName || 'event'}`}
      >
        {isExpired ? 'REGISTRATIONS CLOSED' : 'REGISTER NOW — ENTRY OPEN'}
      </button>
    </div>
  );
};

export default RegistrationCTA;
