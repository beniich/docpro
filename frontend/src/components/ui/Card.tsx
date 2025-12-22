import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
}

export const Card = ({ children, className = '', onClick }: CardProps) => (
    <div
        className={`bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700/50 ${onClick ? 'cursor-pointer hover:bg-gray-800/70 transition-all' : ''} ${className}`}
        onClick={onClick}
    >
        {children}
    </div>
);
