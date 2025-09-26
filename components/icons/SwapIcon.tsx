import React from 'react';

const SwapIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        {...props}
    >
        <path d="M12 22a7 7 0 0 0 7-7h-2a5 5 0 0 1-5 5v2z"></path>
        <path d="M12 2a7 7 0 0 0-7 7h2a5 5 0 0 1 5-5V2z"></path>
        <path d="M13 16l-4-4 4-4"></path>
        <path d="M11 8l4 4-4 4"></path>
    </svg>
);

export default SwapIcon;
