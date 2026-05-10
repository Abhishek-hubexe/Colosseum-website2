import React from 'react';

interface PrizeBreakdownProps {
  breakdown: { position: string; amount: string }[];
}

const PrizeBreakdownDisplay: React.FC<PrizeBreakdownProps> = ({ breakdown }) => {
  return (
    <div className="prize-breakdown" style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.1)', animation: 'expandContent 300ms ease-out' }}>
      {breakdown.map((prize, idx) => (
        <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
          <span style={{ color: 'var(--color-text-secondary)' }}>{prize.position}</span>
          <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>{prize.amount}</span>
        </div>
      ))}
    </div>
  );
};

export default PrizeBreakdownDisplay;
