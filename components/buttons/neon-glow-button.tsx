import React from 'react';
import { cn } from '../../lib/cn';

interface NeonGlowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  glowColor?: string;
}

export const NeonGlowButton: React.FC<NeonGlowButtonProps> = ({
  children,
  className,
  glowColor = 'cyan',
  ...props
}) => {
  const glowStyles = {
    cyan: 'shadow-[0_0_15px_rgba(0,255,255,0.7)] hover:shadow-[0_0_25px_rgba(0,255,255,0.9)]',
    purple: 'shadow-[0_0_15px_rgba(138,43,226,0.7)] hover:shadow-[0_0_25px_rgba(138,43,226,0.9)]',
    pink: 'shadow-[0_0_15px_rgba(255,20,147,0.7)] hover:shadow-[0_0_25px_rgba(255,20,147,0.9)]',
  };

  return (
    <button
      className={cn(
        'relative px-6 py-3 rounded-lg font-semibold text-white bg-black border-2 border-current transition-all duration-300',
        glowStyles[glowColor as keyof typeof glowStyles] || glowStyles.cyan,
        'before:absolute before:inset-0 before:rounded-lg before:opacity-0 before:transition-opacity hover:before:opacity-20',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default NeonGlowButton;
