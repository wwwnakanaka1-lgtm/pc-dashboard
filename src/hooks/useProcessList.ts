import { useEffect, useRef } from 'react';
import { useProcessStore } from '../store/processStore';
import { getProcesses } from '../lib/tauri';
import { POLLING } from '../lib/constants';

export function useProcessList() {
  const { setProcesses } = useProcessStore();
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;

    const poll = () => {
      getProcesses().then((data) => { if (mountedRef.current) setProcesses(data); }).catch(() => {});
    };

    poll();
    const timer = setInterval(poll, POLLING.PROCESS_MS);

    return () => {
      mountedRef.current = false;
      clearInterval(timer);
    };
  }, [setProcesses]);
}
