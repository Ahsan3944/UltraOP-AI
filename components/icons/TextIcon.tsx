import React from 'react';

const TextIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
        <path d="M17 6.1H7a1 1 0 0 0-1 1v11.8a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7.1a1 1 0 0 0-1-1Z"></path>
        <path d="M12 18V6"></path>
        <path d="M9 6h6"></path>
    </svg>
);

export default TextIcon;
