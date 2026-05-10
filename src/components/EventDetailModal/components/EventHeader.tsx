import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './EventHeader.scss';

interface EventHeaderProps {
  title: string;
  subtitle: string;
  badges?: { label: string; color: string }[];
}

const EventHeader: React.FC<EventHeaderProps> = ({ title, subtitle, badges }) => {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <header 
      ref={ref} 
      className={`event-header ${isVisible ? 'event-header--visible' : ''}`}
    >
      <p className="event-header__subtitle">{subtitle}</p>
      <h1 className="event-header__title">{title}</h1>
      
      {badges && (
        <div className="event-header__badges">
          {badges.map((badge, idx) => (
            <span 
              key={idx} 
              className="event-header__badge"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {badge.label}
            </span>
          ))}
        </div>
      )}
    </header>
  );
};

export default EventHeader;
