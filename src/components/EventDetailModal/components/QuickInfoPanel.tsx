import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import PrizeBreakdownDisplay from './PrizeBreakdownDisplay';
import './QuickInfoPanel.scss';

export interface PrizePoolData {
  amount: string;
  icon?: string;
  breakdown?: { position: string; amount: string }[];
}

export interface TeamSizeData {
  value: string;
  type?: string;
  minMembers?: number;
  maxMembers?: number;
  substitutionAllowed?: boolean;
  note?: string;
}

export interface EventScheduleData {
  date: string;
  displayDate: string;
  displayTime: string;
  duration?: string;
  timezone?: string;
}

interface QuickInfoPanelProps {
  prizePool?: PrizePoolData;
  teamSize?: TeamSizeData;
  schedule?: EventScheduleData;
  deadline?: string;
  timeLeft?: string;
  isExpired?: boolean;
  maxParticipants?: number;
  currentParticipants?: number;
  difficulty?: string;
  expandedPrizeBreakdown: boolean;
  onPrizeBreakdownToggle: (val: boolean) => void;
}

const QuickInfoPanel: React.FC<QuickInfoPanelProps> = ({
  prizePool,
  teamSize,
  schedule,
  deadline,
  timeLeft,
  isExpired,
  maxParticipants,
  currentParticipants,
  difficulty,
  expandedPrizeBreakdown,
  onPrizeBreakdownToggle,
}) => {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });

  const getDifficultyColor = (level: string) => {
    const colorMap: Record<string, string> = {
      Beginner: '#4CAF50',
      Intermediate: '#FFC107',
      Advanced: '#F44336',
    };
    return colorMap[level] || '#FFC107';
  };

  const getParticipantPercentage = () => {
    if (!maxParticipants || currentParticipants === undefined) return 0;
    return Math.round((currentParticipants / maxParticipants) * 100);
  };

  return (
    <div
      ref={ref}
      className={`quick-info-panel ${isVisible ? 'quick-info-panel--visible' : ''}`}
      role="region"
      aria-label="Quick event information"
    >
      <div className="quick-info-panel__container">
        {/* Prize Pool */}
        {prizePool && (
          <div className="quick-info-item quick-info-item--prize">
            <div className="quick-info-item__header">
              <span className="quick-info-item__icon" aria-hidden="true">
                🏆
              </span>
              <span className="quick-info-item__label">Prize Pool</span>
            </div>
            <div className="quick-info-item__content">
              <p className="quick-info-item__primary">{prizePool.amount}</p>
              {prizePool.breakdown && prizePool.breakdown.length > 0 && (
                <button
                  className="quick-info-item__expand"
                  onClick={() => onPrizeBreakdownToggle(!expandedPrizeBreakdown)}
                  aria-expanded={expandedPrizeBreakdown}
                >
                  {expandedPrizeBreakdown ? 'Hide' : 'View'} Breakdown
                </button>
              )}
            </div>
            {expandedPrizeBreakdown && prizePool.breakdown && (
              <PrizeBreakdownDisplay breakdown={prizePool.breakdown} />
            )}
          </div>
        )}

        {/* Team Size */}
        {teamSize && (
          <div className="quick-info-item quick-info-item--team">
            <div className="quick-info-item__header">
              <span className="quick-info-item__icon" aria-hidden="true">
                👥
              </span>
              <span className="quick-info-item__label">Team Size</span>
            </div>
            <div className="quick-info-item__content">
              <p className="quick-info-item__primary">{teamSize.value}</p>
              {teamSize.note && (
                <p className="quick-info-item__secondary">{teamSize.note}</p>
              )}
            </div>
          </div>
        )}

        {/* Event Schedule */}
        {schedule && (
          <div className="quick-info-item quick-info-item--schedule">
            <div className="quick-info-item__header">
              <span className="quick-info-item__icon" aria-hidden="true">
                📅
              </span>
              <span className="quick-info-item__label">Event Date & Time</span>
            </div>
            <div className="quick-info-item__content">
              <p className="quick-info-item__primary">{schedule.displayDate}</p>
              <p className="quick-info-item__secondary">
                {schedule.displayTime} {schedule.timezone}
              </p>
              {schedule.duration && (
                <p className="quick-info-item__secondary">Duration: {schedule.duration}</p>
              )}
            </div>
          </div>
        )}

        {/* Registration Deadline */}
        {deadline && (
          <div className="quick-info-item quick-info-item--deadline">
            <div className="quick-info-item__header">
              <span className="quick-info-item__icon" aria-hidden="true">
                ⏱️
              </span>
              <span className="quick-info-item__label">Registration Closes</span>
            </div>
            <div className="quick-info-item__content">
              <p
                className={`quick-info-item__primary ${
                  isExpired ? 'quick-info-item__primary--expired' : ''
                }`}
              >
                {isExpired ? 'CLOSED' : timeLeft}
              </p>
            </div>
          </div>
        )}

        {/* Participant Slots */}
        {maxParticipants && currentParticipants !== undefined && (
          <div className="quick-info-item quick-info-item--participants">
            <div className="quick-info-item__header">
              <span className="quick-info-item__icon" aria-hidden="true">
                👤
              </span>
              <span className="quick-info-item__label">Spots Available</span>
            </div>
            <div className="quick-info-item__content">
              <div className="quick-info-item__progress-bar">
                <div
                  className="quick-info-item__progress-fill"
                  style={{ width: `${getParticipantPercentage()}%` }}
                  role="progressbar"
                  aria-valuenow={currentParticipants}
                  aria-valuemin={0}
                  aria-valuemax={maxParticipants}
                />
              </div>
              <p className="quick-info-item__secondary">
                {currentParticipants}/{maxParticipants} ({maxParticipants - currentParticipants}{' '}
                left)
              </p>
              {getParticipantPercentage() > 80 && (
                <p className="quick-info-item__warning">Filling up fast!</p>
              )}
            </div>
          </div>
        )}

        {/* Difficulty Level */}
        {difficulty && (
          <div className="quick-info-item quick-info-item--difficulty">
            <div className="quick-info-item__header">
              <span className="quick-info-item__icon" aria-hidden="true">
                ⭐
              </span>
              <span className="quick-info-item__label">Difficulty</span>
            </div>
            <div className="quick-info-item__content">
              <span
                className="quick-info-item__difficulty-badge"
                style={{ borderColor: getDifficultyColor(difficulty) }}
              >
                {difficulty}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuickInfoPanel;
