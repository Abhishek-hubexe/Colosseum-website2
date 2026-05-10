import React from 'react';
import './SkeletonLoader.scss';

const SkeletonLoader: React.FC = () => {
  return (
    <div className="skeleton-loader">
      <div className="skeleton-bar" style={{ height: '48px', width: '60%' }} />
      <div className="skeleton-bar" style={{ height: '16px', width: '40%', marginTop: '8px' }} />
      
      <div style={{ marginTop: '24px' }}>
        <div className="skeleton-bar" style={{ height: '14px', width: '100%', marginBottom: '8px' }} />
        <div className="skeleton-bar" style={{ height: '14px', width: '90%', marginBottom: '8px' }} />
        <div className="skeleton-bar" style={{ height: '14px', width: '95%' }} />
      </div>
      
      <div style={{ marginTop: '24px' }}>
        <div className="skeleton-bar" style={{ height: '60px', width: '100%', marginBottom: '12px', borderRadius: '6px' }} />
        <div className="skeleton-bar" style={{ height: '60px', width: '100%', marginBottom: '12px', borderRadius: '6px' }} />
        <div className="skeleton-bar" style={{ height: '60px', width: '100%', marginBottom: '12px', borderRadius: '6px' }} />
      </div>
    </div>
  );
};

export default SkeletonLoader;
