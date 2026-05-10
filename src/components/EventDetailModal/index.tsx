import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import './EventDetailModal.scss';

// Sub-components
import EventHeader from './components/EventHeader';
import EventDescription from './components/EventDescription';
import OfficialRulebook from './components/OfficialRulebook';
import ContactLeads, { LeadData } from './components/ContactLeads';
import QuickInfoPanel, { PrizePoolData, TeamSizeData, EventScheduleData } from './components/QuickInfoPanel';
import RegistrationCTA from './components/RegistrationCTA';
import AdditionalSections, { AdditionalSectionData } from './components/AdditionalSections';
import SkeletonLoader from './components/SkeletonLoader';

// Utils
import { useCountdownTimer } from './hooks/useCountdownTimer';

export interface EventDataObject {
  eventId: string;
  eventName: string;
  eventSubtitle: string;
  category: string;
  description: {
    shortDescription?: string;
    fullDescription: string;
    highlights?: string[];
  };
  prizePool?: PrizePoolData;
  teamSize?: TeamSizeData;
  eventSchedule?: EventScheduleData;
  registrationDeadline?: string;
  maxParticipants?: number;
  currentParticipants?: number;
  rules?: string[];
  contactLeads?: LeadData[];
  additionalSections?: AdditionalSectionData[];
  registrationLink?: string;
  externalRegistration?: boolean;
  difficulty?: string;
  badges?: { label: string; color: string }[];
}

interface EventDetailModalProps {
  eventId: string;
  isOpen: boolean;
  onClose: () => void;
  onRegisterClick?: (eventId: string) => void;
  theme?: 'dark' | 'light';
  initialData?: EventDataObject | null;
}

const EventDetailModal: React.FC<EventDetailModalProps> = ({
  eventId,
  isOpen,
  onClose,
  onRegisterClick,
  theme = 'dark',
  initialData = null,
}) => {
  // Refs
  const modalRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const leftColumnRef = useRef<HTMLElement>(null);

  // State
  const [expandedAdditionalTab, setExpandedAdditionalTab] = useState<string | null>('faq');
  const [expandedPrizeBreakdown, setExpandedPrizeBreakdown] = useState(false);

  // Fetch event data
  const { data: eventData, isLoading, error, refetch } = useQuery<EventDataObject>({
    queryKey: ['event', eventId],
    queryFn: async () => {
      const response = await fetch(`/api/events/${eventId}`);
      if (!response.ok) {
        throw new Error(`Failed to load event: ${response.statusText}`);
      }
      return response.json();
    },
    enabled: isOpen && !initialData,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
  });

  // Use initial data if available, fallback to fetched data
  const data = initialData || eventData;

  // Countdown timer for registration deadline
  const { timeLeft, isExpired } = useCountdownTimer(data?.registrationDeadline);

  // Focus management on modal open/close
  useEffect(() => {
    if (isOpen) {
      // Trap focus in modal
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          handleClose();
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      closeButtonRef.current?.focus();

      return () => {
        document.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen]);

  // Handle modal close with focus restoration
  const handleClose = useCallback(() => {
    // Save scroll position for restoration
    sessionStorage.setItem('modalScrollPosition', window.scrollY.toString());
    onClose();
  }, [onClose]);

  // Scroll to section (for quick links)
  const scrollToSection = useCallback((sectionId: string) => {
    const element = leftColumnRef.current?.querySelector(`[data-section="${sectionId}"]`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Announce to screen readers
      const heading = element.querySelector('h2');
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus();
      }
    }
  }, []);

  // Loading state
  if (isLoading && !data) {
    return (
      <div
        className={`event-modal event-modal--${theme}`}
        role="dialog"
        aria-modal="true"
        aria-label="Loading event details"
      >
        <div className="event-modal__loader">
          <SkeletonLoader />
        </div>
      </div>
    );
  }

  // Error state
  if (error && !data) {
    return (
      <div
        className={`event-modal event-modal--${theme}`}
        role="dialog"
        aria-modal="true"
        aria-label="Event details - Error"
      >
        <div className="event-modal__error">
          <h2>Unable to Load Event</h2>
          <p>{error.message}</p>
          <button onClick={() => refetch()} className="btn btn--primary">
            Try Again
          </button>
          <button onClick={handleClose} className="btn btn--secondary">
            Close
          </button>
        </div>
      </div>
    );
  }

  if (!isOpen || !data) return null;

  return (
    <div
      ref={modalRef as any}
      className={`event-modal event-modal--${theme}`}
    >
      {/* Modal Header */}
      <header className="event-modal__header">
        <div className="event-modal__header-content">
          <h1 className="event-modal__title">Event Details</h1>
        </div>
        <button
          ref={closeButtonRef}
          className="event-modal__close"
          onClick={handleClose}
          aria-label="Close event details (Escape)"
          title="Close (Esc)"
        >
          <span aria-hidden="true">✕</span>
        </button>
      </header>

      {/* Main Content */}
      <div className="event-modal__content">
        {/* Left Column: Scrollable Content */}
        <main className="event-modal__main" ref={leftColumnRef}>
          {/* Event Header Section */}
          <section data-section="header" className="event-section event-section--header">
            <EventHeader
              title={data.eventName}
              subtitle={data.eventSubtitle}
              badges={data.badges}
            />
          </section>

          {/* Event Description Section */}
          <section data-section="description" className="event-section">
            <EventDescription
              shortDescription={data.description?.shortDescription}
              fullDescription={data.description?.fullDescription}
              highlights={data.description?.highlights}
            />
          </section>

          {/* Rules & Regulations Section */}
          {data.rules && data.rules.length > 0 && (
            <section
              data-section="rules"
              className="event-section mb-8"
              aria-labelledby="rules-heading"
            >
              <h2 id="rules-heading" className="event-section__title text-gold uppercase tracking-widest text-sm mb-4 font-heading">
                OFFICIAL RULEBOOK
              </h2>
              <div className="bg-white/5 border border-white/10 p-6 pr-8 rounded-md shadow-inner border-l-4 !border-l-gold max-h-[300px] overflow-y-auto custom-gold-scrollbar">
                <ol className="list-decimal list-outside ml-4 m-0 p-0 text-[#e0e0e0] text-lg leading-relaxed space-y-4">
                  {data.rules.map((rule, index) => (
                    <li key={index} className="pl-2">{rule}</li>
                  ))}
                </ol>
              </div>
            </section>
          )}

          {/* Contact Leads Section */}
          <section
            data-section="contacts"
            className="event-section"
            aria-labelledby="contacts-heading"
          >
            <h2 id="contacts-heading" className="event-section__title">
              Contact Event Leads
            </h2>
            <ContactLeads leads={data.contactLeads} />
          </section>

          {/* Additional Sections (FAQ, Prerequisites, etc.) */}
          {data.additionalSections && data.additionalSections.length > 0 && (
            <section
              data-section="additional"
              className="event-section event-section--additional"
            >
              <AdditionalSections
                sections={data.additionalSections}
                expandedTab={expandedAdditionalTab}
                onTabChange={setExpandedAdditionalTab}
              />
            </section>
          )}
        </main>

        {/* Right Column: Sticky Panel */}
        <aside className="event-modal__sidebar" aria-label="Event registration information">
          {/* Quick Info Panel */}
          <QuickInfoPanel
            prizePool={data.prizePool}
            teamSize={data.teamSize}
            schedule={data.eventSchedule}
            deadline={data.registrationDeadline}
            timeLeft={timeLeft}
            isExpired={isExpired}
            maxParticipants={data.maxParticipants}
            currentParticipants={data.currentParticipants}
            difficulty={data.difficulty}
            expandedPrizeBreakdown={expandedPrizeBreakdown}
            onPrizeBreakdownToggle={setExpandedPrizeBreakdown}
          />

          {/* Registration CTA */}
          <RegistrationCTA
            eventId={eventId}
            eventName={data.eventName}
            registrationLink={data.registrationLink}
            isExpired={isExpired}
            onRegisterClick={onRegisterClick}
          />
        </aside>
      </div>
    </div>
  );
};

export default EventDetailModal;
