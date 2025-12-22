import React from 'react';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
}

export const Badge = ({ children, variant = 'default' }: BadgeProps) => {
    const variants = {
        default: 'bg-purple-600',
        success: 'bg-green-600',
        warning: 'bg-orange-600',
        danger: 'bg-red-600',
        info: 'bg-blue-600'
    };

    return (
        <span className={`${variants[variant]} text-white text-xs px-2 py-1 rounded-full font-medium`}>
            {children}
        </span>
    );
};
