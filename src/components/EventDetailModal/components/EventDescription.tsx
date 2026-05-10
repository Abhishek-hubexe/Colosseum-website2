import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface EventDescriptionProps {
  shortDescription?: string;
  fullDescription: string;
  highlights?: string[];
}

const EventDescription: React.FC<EventDescriptionProps> = ({ shortDescription, fullDescription, highlights }) => {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section 
      ref={ref}
      className={`mb-8 transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
    >
      <h3 className="text-gold uppercase tracking-widest text-sm mb-2 font-heading">Description</h3>
      <div className="p-4 bg-white/5 border border-white/10 rounded-md">
        {shortDescription && (
          <p className="text-gold italic text-sm mb-4">{shortDescription}</p>
        )}

        <p className="text-[#e0e0e0] leading-relaxed text-[15px] mb-4">
          {fullDescription}
        </p>

        {highlights && highlights.length > 0 && (
          <ul className="list-none p-0 m-0">
            {highlights.map((highlight, idx) => (
              <li 
                key={idx} 
                className="relative pl-6 py-2 text-sm text-[#e0e0e0] before:content-['✓'] before:absolute before:left-0 before:text-gold before:font-bold"
              >
                {highlight}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default EventDescription;
