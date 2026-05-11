import React from 'react';

const PokeballIcon = ({ size = 24, active = false }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      xmlns="http://www.w3.org/2000/svg"
      style={{
        filter: active ? 'drop-shadow(0 0 5px rgba(255,0,0,0.5))' : 'none',
        transition: 'all 0.3s ease'
      }}
    >
      {/* Upper Half (Red if active, else gray/white) */}
      <path 
        d="M 50 5 A 45 45 0 0 1 95 50 L 5 50 A 45 45 0 0 1 50 5" 
        fill={active ? "#ff3333" : "#d9d9d9"} 
        stroke="#333" 
        strokeWidth="6" 
      />
      {/* Lower Half (White) */}
      <path 
        d="M 5 50 L 95 50 A 45 45 0 0 1 50 95 A 45 45 0 0 1 5 50" 
        fill={active ? "#ffffff" : "#f0f0f0"} 
        stroke="#333" 
        strokeWidth="6" 
      />
      {/* Center Button Background */}
      <circle cx="50" cy="50" r="16" fill="#333" />
      {/* Center Button Foreground */}
      <circle cx="50" cy="50" r="10" fill={active ? "#ffffff" : "#cccccc"} stroke="#333" strokeWidth="3" />
    </svg>
  );
};

export default PokeballIcon;
