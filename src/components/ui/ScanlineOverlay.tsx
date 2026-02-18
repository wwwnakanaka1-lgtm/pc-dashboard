export function ScanlineOverlay() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      style={{ opacity: 0.03 }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: 'linear-gradient(90deg, transparent 0%, rgba(0, 240, 255, 0.5) 50%, transparent 100%)',
          animation: 'scanline 8s linear infinite',
        }}
      />
    </div>
  );
}
