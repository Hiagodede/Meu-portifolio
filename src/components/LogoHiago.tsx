import { SVGProps } from 'react';

export function LogoHiago(props: SVGProps<SVGSVGElement>) {
  return (
    <svg 
      viewBox="0 0 200 200" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      {...props}
    >
      <defs>
        <linearGradient id="grad_blue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>
      </defs>

      <path 
        d="M100 20 L170 60 V140 L100 180 L30 140 V60 L100 20Z" 
        stroke="url(#grad_blue)" 
        strokeWidth="4" 
        fill="rgba(59, 130, 246, 0.05)"
      />

      <g fill="url(#grad_blue)">
        <path d="M65 65 H80 V135 H65 V65Z" />
        <path d="M120 65 H135 V135 H120 V65Z" />
        <path d="M80 95 L120 95 L120 105 L80 105 Z" />
      </g>

      <path d="M100 92 L108 100 L100 108 L92 100 Z" fill="#FFFFFF" />
    </svg>
  );
}