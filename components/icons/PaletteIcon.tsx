import React from 'react';

const PaletteIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
        <circle cx="12" cy="12" r="10"></circle>
        <path d="M12 2a7 7 0 1 0 10 10"></path>
        <path d="M12 12a2 2 0 1 0 4 0 2 2 0 0 0-4 0"></path>
        <path d="M12 12a6 6 0 0 0-6 6"></path>
    </svg>
);

export default PaletteIcon;
