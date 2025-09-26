import React from 'react';

const GamingIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
        <path d="M2.78 17.5a9 9 0 0 1-1.3-8.15 9 9 0 0 1 15.42-7.4 9 9 0 0 1 6.3 8.15 9 9 0 0 1-15.42 7.4"></path>
        <path d="M12 12a4 4 0 0 1 4 4"></path>
        <path d="M12 12a4 4 0 0 0-4 4"></path>
        <path d="M12 12a4 4 0 0 0-4-4"></path>
        <path d="M12 12a4 4 0 0 1 4-4"></path>
    </svg>
);

export default GamingIcon;
