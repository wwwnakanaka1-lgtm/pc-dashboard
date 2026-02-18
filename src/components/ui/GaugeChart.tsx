interface GaugeChartProps {
  value: number;
  maxValue?: number;
  label: string;
  color: string;
  size?: number;
}

export function GaugeChart({ value, maxValue = 100, label, color, size = 140 }: GaugeChartProps) {
  const percentage = Math.min((value / maxValue) * 100, 100);
  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference * 0.75;
  const center = size / 2;

  return (
    <div className="flex flex-col items-center gap-1">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <filter id={`glow-${color.replace('#', '')}`}>
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* Background arc */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#1a1a2e"
          strokeWidth="8"
          strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`}
          strokeLinecap="round"
          transform={`rotate(135, ${center}, ${center})`}
        />
        {/* Value arc */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(135, ${center}, ${center})`}
          filter={`url(#glow-${color.replace('#', '')})`}
          style={{ transition: 'stroke-dashoffset 0.8s ease-out' }}
        />
        {/* Center text */}
        <text
          x={center}
          y={center - 5}
          textAnchor="middle"
          dominantBaseline="middle"
          fill={color}
          fontSize="24"
          fontWeight="700"
          fontFamily="'JetBrains Mono', monospace"
          style={{ filter: `drop-shadow(0 0 6px ${color}66)` }}
        >
          {Math.round(percentage)}%
        </text>
        <text
          x={center}
          y={center + 18}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#8888aa"
          fontSize="10"
          fontFamily="'JetBrains Mono', monospace"
        >
          {label}
        </text>
      </svg>
    </div>
  );
}
