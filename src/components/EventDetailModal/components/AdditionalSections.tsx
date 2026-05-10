import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export interface AdditionalSectionItem {
  question: string;
  answer: string;
}

export interface AdditionalSectionData {
  id: string;
  title: string;
  type: 'accordion' | 'text';
  items?: AdditionalSectionItem[];
  content?: string;
}

interface AdditionalSectionsProps {
  sections?: AdditionalSectionData[];
  expandedTab: string | null;
  onTabChange: (id: string | null) => void;
}

const AdditionalSections: React.FC<AdditionalSectionsProps> = ({ sections = [], expandedTab, onTabChange }) => {
  const { ref, isVisible } = useIntersectionObserver();

  if (!sections || sections.length === 0) return null;

  return (
    <div ref={ref} className={`additional-sections ${isVisible ? 'additional-sections--visible' : ''}`} style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 500ms ease' }}>
      {sections.map((section, idx) => (
        <div key={section.id} style={{ marginBottom: '24px', animation: isVisible ? `slideUpIn 500ms ease-out ${idx * 100}ms forwards` : 'none', opacity: 0 }}>
          <h2 className="event-section__title" id={`${section.id}-heading`}>{section.title}</h2>
          
          {section.type === 'text' && section.content && (
            <div style={{ color: 'var(--color-text-secondary)', lineHeight: 1.6, fontSize: '15px' }}>
              {section.content}
            </div>
          )}

          {section.type === 'accordion' && section.items && (
            <div className="additional-sections__accordion">
              {section.items.map((item, itemIdx) => {
                const itemId = `${section.id}-${itemIdx}`;
                const isExpanded = expandedTab === itemId;
                
                return (
                  <div key={itemIdx} className={`rule-accordion ${isExpanded ? 'rule-accordion--expanded' : ''}`} style={{ marginBottom: '12px' }}>
                    <dt className="rule-accordion__header">
                      <button
                        className="rule-accordion__button"
                        onClick={() => onTabChange(isExpanded ? null : itemId)}
                        aria-expanded={isExpanded}
                      >
                        <span className="rule-accordion__title">{item.question}</span>
                        <span className="rule-accordion__chevron">▼</span>
                      </button>
                    </dt>
                    <dd className="rule-accordion__content" hidden={!isExpanded}>
                      <div className="rule-accordion__description">{item.answer}</div>
                    </dd>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default AdditionalSections;
