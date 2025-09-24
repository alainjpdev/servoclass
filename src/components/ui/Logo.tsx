import React from 'react';
import logohappy from '../../assets/images/logohappy.png';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ 
  size = 'md', 
  className = '' 
}) => {
  const sizeClasses = {
    sm: 'h-8 w-auto',
    md: 'h-16 w-auto',
    lg: 'h-24 w-auto',
    xl: 'h-32 w-auto'
  };

  return (
    <img 
      src={logohappy} 
      alt="Happy Tribe Logo" 
      className={`${sizeClasses[size]} ${className}`}
    />
  );
};
