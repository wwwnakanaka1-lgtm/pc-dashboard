interface NeonProgressProps {
  value: number;
  maxValue?: number;
  color: string;
  label?: string;
  showPercent?: boolean;
  height?: number;
}

export function NeonProgress({
  value,
  maxValue = 100,
  color,
  label,
  showPercent = true,
  height = 6,
}: NeonProgressProps) {
  const percentage = Math.min((value / maxValue) * 100, 100);

  return (
    <div className="w-full">
      {(label || showPercent) && (
        <div className="flex justify-between items-center mb-1">
          {label && <span className="text-xs" style={{ color: '#8888aa' }}>{label}</span>}
          {showPercent && (
            <span className="text-xs font-mono" style={{ color }}>
              {percentage.toFixed(1)}%
            </span>
          )}
        </div>
      )}
      <div
        className="w-full rounded-full overflow-hidden"
        style={{ backgroundColor: '#1a1a2e', height }}
      >
        <div
          className="rounded-full"
          style={{
            width: `${percentage}%`,
            height: '100%',
            backgroundColor: color,
            boxShadow: `0 0 8px ${color}66`,
            transition: 'width 0.6s ease-out',
          }}
        />
      </div>
    </div>
  );
}
