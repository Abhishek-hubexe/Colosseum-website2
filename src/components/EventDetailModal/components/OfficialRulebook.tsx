import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface OfficialRulebookProps {
  content?: string;
}

const OfficialRulebook: React.FC<OfficialRulebookProps> = ({ content }) => {
  const { ref, isVisible } = useIntersectionObserver();

  if (!content) {
    return (
      <div className="p-6 bg-white/5 border border-white/10 rounded-md text-center text-gray-400">
        <p>Rules coming soon. Please check back later.</p>
      </div>
    );
  }

  return (
    <div 
      ref={ref}
      className={`prose prose-invert max-w-none bg-[#1a1a1a] p-6 rounded-sm shadow-inner border-l-4 border-gold transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
    >
      <p className="leading-relaxed whitespace-pre-line text-[#e0e0e0]">
        {content}
      </p>
    </div>
  );
};

export default OfficialRulebook;
