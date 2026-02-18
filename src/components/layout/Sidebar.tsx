interface SidebarProps {
  activePage: string;
  onPageChange: (page: string) => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: '\u2B21' },
  { id: 'processes', label: 'Processes', icon: '\u2630' },
];

export function Sidebar({ activePage, onPageChange }: SidebarProps) {
  return (
    <aside
      className="flex flex-col h-full py-4 px-2"
      style={{
        backgroundColor: 'var(--bg-sidebar)',
        borderRight: '1px solid var(--border-default)',
        width: '60px',
      }}
    >
      <div
        className="text-center text-lg font-bold mb-6"
        style={{ color: 'var(--cyber-cyan)' }}
      >
        {'\u2B21'}
      </div>
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onPageChange(item.id)}
            className="flex flex-col items-center gap-0.5 py-2 px-1 rounded transition-colors"
            style={{
              backgroundColor: activePage === item.id ? '#00f0ff11' : 'transparent',
              color: activePage === item.id ? '#00f0ff' : '#8888aa',
              border: activePage === item.id ? '1px solid #00f0ff33' : '1px solid transparent',
              fontSize: '10px',
            }}
            title={item.label}
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
