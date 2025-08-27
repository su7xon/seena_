import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-8 h-10',
    md: 'w-12 h-14',
    lg: 'w-16 h-20'
  };

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <img src="/public/logo.jpg" alt="Logo" />
    </div>
  );
};

export default Logo;