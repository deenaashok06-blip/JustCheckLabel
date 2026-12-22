/**
 * Copyright (c) 2026 Deena Ashok. All Rights Reserved.
 */
import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'full' | 'icon' | 'horizontal-light' | 'horizontal-dark';
}

export default function Logo({ className = "", variant = 'full' }: LogoProps) {
  if (variant === 'icon') {
    return (
      <svg width="80" height="80" viewBox="0 0 80 80" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="80" height="80" rx="22" fill="#1DB954"/>
        <circle cx="40" cy="43" r="20" stroke="white" strokeWidth="2.5" fill="none"/>
        <circle cx="40" cy="43" r="13" fill="white" fillOpacity="0.1"/>
        <polyline points="31,43 38,51 53,34" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <line x1="53" y1="55" x2="64" y2="68" stroke="white" strokeWidth="3" strokeLinecap="round"/>
        <ellipse cx="64" cy="19" rx="6" ry="4" fill="#17A348" transform="rotate(-35,64,19)"/>
      </svg>
    );
  }

  if (variant === 'horizontal-light') {
    return (
      <svg width="240" height="56" viewBox="0 0 240 56" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="240" height="56" rx="14" fill="#E8F8EE"/>
        <rect x="10" y="8" width="40" height="40" rx="11" fill="#1DB954"/>
        <circle cx="30" cy="26" r="10" stroke="white" strokeWidth="2" fill="none"/>
        <polyline points="24,26 29,32 38,18" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <line x1="38" y1="32" x2="44" y2="39" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        <text x="60" y="34" fontFamily="Inter, sans-serif, system-ui" fontWeight="900" fontSize="22">
          <tspan fill="#0F172A">Just</tspan>
          <tspan fill="#1DB954">Check</tspan>
        </text>
      </svg>
    );
  }

  if (variant === 'horizontal-dark') {
    return (
      <svg width="240" height="56" viewBox="0 0 240 56" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="240" height="56" rx="14" fill="#1C2B1F"/>
        <rect x="10" y="8" width="40" height="40" rx="11" fill="#1DB954"/>
        <circle cx="30" cy="26" r="10" stroke="white" strokeWidth="2" fill="none"/>
        <polyline points="24,26 29,32 38,18" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <line x1="38" y1="32" x2="44" y2="39" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        <text x="60" y="34" fontFamily="Inter, sans-serif, system-ui" fontWeight="900" fontSize="22">
          <tspan fill="white">Just</tspan>
          <tspan fill="#1DB954">Check</tspan>
        </text>
      </svg>
    );
  }

  return (
    <svg width="450" height="150" viewBox="0 0 450 150" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="20" width="110" height="110" rx="28" fill="#1DB954"/>
      <circle cx="52" cy="68" r="28" stroke="white" strokeWidth="3.5" fill="none"/>
      <circle cx="52" cy="68" r="18" fill="white" fillOpacity="0.1"/>
      <polyline points="40,68 49,78 68,58" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <line x1="73" y1="89" x2="88" y2="107" stroke="white" strokeWidth="4" strokeLinecap="round"/>
      <ellipse cx="88" cy="33" rx="8" ry="5" fill="#17A348" transform="rotate(-35,88,33)"/>
      
      <text x="128" y="78" fontFamily="Inter, sans-serif, system-ui" fontWeight="900" fontSize="54" letterSpacing="-1">
        <tspan fill="#0F172A">Just</tspan>
        <tspan fill="#1DB954">Check</tspan>
      </text>
      <text x="128" y="108" fontFamily="Inter, sans-serif, system-ui" fontWeight="600" fontSize="13" fill="#64748B" letterSpacing="3">KNOW WHAT'S INSIDE</text>
    </svg>
  );
}
