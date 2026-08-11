import React from 'react';

interface UserAvatarProps {
  name: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

// Subtle, high-end neutral and sapphire color variants
const AVATAR_PALETTES = [
  { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/20' },
  { bg: 'bg-sky-500/10', text: 'text-sky-400', border: 'border-sky-500/20' },
  { bg: 'bg-cyan-500/10', text: 'text-cyan-400', border: 'border-cyan-500/20' },
  { bg: 'bg-teal-500/10', text: 'text-teal-400', border: 'border-teal-500/20' },
  { bg: 'bg-indigo-500/10', text: 'text-indigo-400', border: 'border-indigo-500/20' },
  { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20' },
];

export const UserAvatar: React.FC<UserAvatarProps> = ({ name, size = 'md', className = '' }) => {
  const getInitials = (str: string): string => {
    if (!str) return 'U';
    const parts = str.trim().split(' ').filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return str.substring(0, 2).toUpperCase();
  };

  const getPaletteIndex = (str: string): number => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash) % AVATAR_PALETTES.length;
  };

  const palette = AVATAR_PALETTES[getPaletteIndex(name)];

  const sizeClasses = {
    sm: 'w-8 h-8 text-[11px] font-semibold rounded-lg',
    md: 'w-10 h-10 text-xs font-bold rounded-xl',
    lg: 'w-13 h-13 text-sm font-bold rounded-xl',
    xl: 'w-18 h-18 text-xl font-black rounded-2xl',
  };

  return (
    <div
      className={`inline-flex items-center justify-center border shrink-0 font-mono tracking-tight transition-transform duration-150 ${palette.bg} ${palette.text} ${palette.border} ${sizeClasses[size]} ${className}`}
      aria-hidden="true"
    >
      {getInitials(name)}
    </div>
  );
};

export default UserAvatar;
