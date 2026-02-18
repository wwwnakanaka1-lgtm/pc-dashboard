import { type ReactNode } from 'react';

interface Column<T> {
  key: string;
  header: string;
  width?: string;
  render?: (item: T) => ReactNode;
  align?: 'left' | 'right' | 'center';
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  sortField?: string;
  sortDirection?: 'asc' | 'desc';
  onSort?: (field: string) => void;
  onRowClick?: (item: T) => void;
}

export function DataTable<T>({
  columns,
  data,
  sortField,
  sortDirection,
  onSort,
  onRowClick,
}: DataTableProps<T>) {
  return (
    <div className="overflow-auto" style={{ maxHeight: 'calc(100vh - 250px)' }}>
      <table className="w-full text-xs">
        <thead>
          <tr style={{ borderBottom: '1px solid #1a1a2e' }}>
            {columns.map((col) => (
              <th
                key={col.key}
                className="px-3 py-2 font-semibold uppercase tracking-wider cursor-pointer select-none"
                style={{
                  color: '#8888aa',
                  textAlign: col.align || 'left',
                  width: col.width,
                }}
                onClick={() => onSort?.(col.key)}
              >
                {col.header}
                {sortField === col.key && (
                  <span className="ml-1" style={{ color: '#00f0ff' }}>
                    {sortDirection === 'asc' ? '\u25B2' : '\u25BC'}
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((item, idx) => (
            <tr
              key={idx}
              className="cursor-pointer"
              style={{ borderBottom: '1px solid #1a1a2e11' }}
              onClick={() => onRowClick?.(item)}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = '#1a1a24';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
              }}
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className="px-3 py-1.5"
                  style={{ textAlign: col.align || 'left' }}
                >
                  {col.render
                    ? col.render(item)
                    : String((item as Record<string, unknown>)[col.key] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
