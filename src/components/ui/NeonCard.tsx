import { type ReactNode } from 'react';

interface NeonCardProps {
  title: string;
  color?: 'cyan' | 'magenta' | 'green' | 'yellow' | 'orange';
  children: ReactNode;
  className?: string;
}

const colorMap = {
  cyan: { border: '#00f0ff', glow: '0 0 10px #00f0ff44, 0 0 20px #00f0ff22' },
  magenta: { border: '#ff00ff', glow: '0 0 10px #ff00ff44, 0 0 20px #ff00ff22' },
  green: { border: '#39ff14', glow: '0 0 10px #39ff1444, 0 0 20px #39ff1422' },
  yellow: { border: '#ffff00', glow: '0 0 10px #ffff0044, 0 0 20px #ffff0022' },
  orange: { border: '#ff6600', glow: '0 0 10px #ff660044, 0 0 20px #ff660022' },
};

export function NeonCard({ title, color = 'cyan', children, className = '' }: NeonCardProps) {
  const { border, glow } = colorMap[color];

  return (
    <div
      className={`relative rounded-lg overflow-hidden flex flex-col ${className}`}
      style={{
        backgroundColor: '#12121a',
        border: `1px solid ${border}33`,
        boxShadow: glow,
        animation: 'fade-in-up 0.4s ease-out forwards',
      }}
    >
      <div
        className="px-4 py-2 text-xs font-semibold uppercase tracking-wider"
        style={{
          borderBottom: `1px solid ${border}33`,
          color: border,
          background: `linear-gradient(90deg, ${border}11, transparent)`,
        }}
      >
        {title}
      </div>
      <div className="p-4 flex-1 min-h-0">
        {children}
      </div>
    </div>
  );
}
