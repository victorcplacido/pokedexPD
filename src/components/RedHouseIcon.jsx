import React from 'react';

const RedHouseIcon = ({ size = 24 }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 32 32" 
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'inline-block' }}
    >
      {/* Background/Base Wall */}
      <rect x="4" y="14" width="24" height="16" fill="#f0e6d2" stroke="#2a2a2a" strokeWidth="1.5" />
      
      {/* Roof */}
      <polygon points="2,14 16,4 30,14" fill="#d13030" stroke="#2a2a2a" strokeWidth="1.5" strokeLinejoin="round" />
      
      {/* Roof detail/Highlight */}
      <polygon points="4,13.5 16,5.5 28,13.5" fill="#e54a4a" />

      {/* Door */}
      <rect x="13" y="20" width="6" height="10" fill="#8c5a3c" stroke="#2a2a2a" strokeWidth="1.5" />
      {/* Doorknob */}
      <circle cx="17.5" cy="25" r="1" fill="#fcdb03" />

      {/* Left Window */}
      <rect x="6" y="17" width="4" height="4" fill="#8cbde5" stroke="#2a2a2a" strokeWidth="1" />
      <line x1="8" y1="17" x2="8" y2="21" stroke="#2a2a2a" strokeWidth="1" />
      <line x1="6" y1="19" x2="10" y2="19" stroke="#2a2a2a" strokeWidth="1" />

      {/* Right Window */}
      <rect x="22" y="17" width="4" height="4" fill="#8cbde5" stroke="#2a2a2a" strokeWidth="1" />
      <line x1="24" y1="17" x2="24" y2="21" stroke="#2a2a2a" strokeWidth="1" />
      <line x1="22" y1="19" x2="26" y2="19" stroke="#2a2a2a" strokeWidth="1" />
    </svg>
  );
};

export default RedHouseIcon;
