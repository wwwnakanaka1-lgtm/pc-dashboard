import { useMemo } from 'react';
import { NeonCard } from '../ui/NeonCard';
import { DataTable } from '../ui/DataTable';
import { NeonBadge } from '../ui/NeonBadge';
import { useProcessStore } from '../../store/processStore';
import { useProcessList } from '../../hooks/useProcessList';
import { formatBytes } from '../../lib/format';
import { killProcess } from '../../lib/tauri';
import type { ProcessInfo } from '../../types/system';

export function ProcessPage() {
  useProcessList();

  const processes = useProcessStore((s) => s.processes);
  const searchQuery = useProcessStore((s) => s.searchQuery);
  const sortField = useProcessStore((s) => s.sortField);
  const sortDirection = useProcessStore((s) => s.sortDirection);
  const setSearchQuery = useProcessStore((s) => s.setSearchQuery);
  const setSortField = useProcessStore((s) => s.setSortField);

  const filteredProcesses = useMemo(() => {
    let filtered = processes;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) => p.name.toLowerCase().includes(q) || String(p.pid).includes(q)
      );
    }
    return [...filtered].sort((a, b) => {
      const aVal = a[sortField as keyof ProcessInfo];
      const bVal = b[sortField as keyof ProcessInfo];
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
      }
      return sortDirection === 'asc'
        ? String(aVal).localeCompare(String(bVal))
        : String(bVal).localeCompare(String(aVal));
    });
  }, [processes, searchQuery, sortField, sortDirection]);

  const handleKill = async (pid: number) => {
    try {
      await killProcess(pid);
    } catch {
      // Process may require admin privileges
    }
  };

  const columns = [
    { key: 'pid', header: 'PID', width: '80px', align: 'right' as const },
    { key: 'name', header: 'Name', width: '200px' },
    {
      key: 'cpuUsage',
      header: 'CPU %',
      width: '100px',
      align: 'right' as const,
      render: (p: ProcessInfo) => (
        <span style={{ color: p.cpuUsage > 50 ? '#ff0040' : p.cpuUsage > 10 ? '#ffff00' : '#e0e0f0' }}>
          {p.cpuUsage.toFixed(1)}%
        </span>
      ),
    },
    {
      key: 'memoryBytes',
      header: 'Memory',
      width: '100px',
      align: 'right' as const,
      render: (p: ProcessInfo) => formatBytes(p.memoryBytes),
    },
    {
      key: 'status',
      header: 'Status',
      width: '80px',
      render: (p: ProcessInfo) => (
        <NeonBadge color={p.status === 'Run' ? '#39ff14' : '#8888aa'}>
          {p.status}
        </NeonBadge>
      ),
    },
    {
      key: 'actions',
      header: '',
      width: '60px',
      render: (p: ProcessInfo) => (
        <button
          onClick={(e) => { e.stopPropagation(); handleKill(p.pid); }}
          className="px-2 py-0.5 rounded text-xs"
          style={{
            color: '#ff0040',
            border: '1px solid #ff004033',
            backgroundColor: '#ff004011',
          }}
        >
          Kill
        </button>
      ),
    },
  ];

  return (
    <NeonCard title={`Processes (${filteredProcesses.length})`} color="cyan">
      <div className="mb-3">
        <input
          type="text"
          placeholder="Search by name or PID..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-3 py-1.5 rounded text-xs font-mono outline-none"
          style={{
            backgroundColor: '#0a0a0f',
            border: '1px solid #1a1a2e',
            color: '#e0e0f0',
          }}
          onFocus={(e) => { e.currentTarget.style.borderColor = '#00f0ff55'; }}
          onBlur={(e) => { e.currentTarget.style.borderColor = '#1a1a2e'; }}
        />
      </div>
      <DataTable<ProcessInfo>
        columns={columns}
        data={filteredProcesses}
        sortField={sortField}
        sortDirection={sortDirection}
        onSort={(field) => setSortField(field as 'name' | 'pid' | 'cpuUsage' | 'memoryBytes')}
      />
    </NeonCard>
  );
}
