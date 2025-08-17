import React from 'react';

interface PixelCardProps {
  children: React.ReactNode;
  className?: string;
  glowing?: boolean;
}

export const PixelCard: React.FC<PixelCardProps> = ({ 
  children, 
  className = '', 
  glowing = false 
}) => {
  return (
    <div className={`
      pixel-card relative overflow-hidden
      bg-white/90 dark:bg-gray-900/90 
      backdrop-blur-sm
      border-4 border-gray-800 dark:border-cyan-400
      ${glowing ? 'shadow-lg shadow-purple-500/25 dark:shadow-cyan-500/25' : ''}
      transition-all duration-300
      ${className}
    `}>
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 dark:from-cyan-500/5 dark:to-blue-500/5" />
      <div className="relative z-10">
        {children}
      </div>
      {/* Pixel corners */}
      <div className="absolute top-0 left-0 w-2 h-2 bg-gray-800 dark:bg-cyan-400" />
      <div className="absolute top-0 right-0 w-2 h-2 bg-gray-800 dark:bg-cyan-400" />
      <div className="absolute bottom-0 left-0 w-2 h-2 bg-gray-800 dark:bg-cyan-400" />
      <div className="absolute bottom-0 right-0 w-2 h-2 bg-gray-800 dark:bg-cyan-400" />
    </div>
  );
};