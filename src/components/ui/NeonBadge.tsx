import { type ReactNode } from 'react';

interface NeonBadgeProps {
  children: ReactNode;
  color: string;
}

export function NeonBadge({ children, color }: NeonBadgeProps) {
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded text-xs font-mono"
      style={{
        color,
        backgroundColor: `${color}15`,
        border: `1px solid ${color}33`,
      }}
    >
      {children}
    </span>
  );
}
