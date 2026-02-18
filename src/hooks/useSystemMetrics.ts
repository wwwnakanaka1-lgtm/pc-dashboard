import { useEffect, useRef } from 'react';
import { useSystemStore } from '../store/systemStore';
import { getCpuInfo, getMemoryInfo, getNetworkInfo, getDiskInfo, getSystemInfo } from '../lib/tauri';
import { POLLING } from '../lib/constants';

export function useSystemMetrics() {
  const { setCpu, setMemory, setNetwork, setDisks, setSystemInfo } = useSystemStore();
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;

    const pollCpu = () => {
      getCpuInfo().then((data) => { if (mountedRef.current) setCpu(data); }).catch(() => {});
    };
    const pollMemory = () => {
      getMemoryInfo().then((data) => { if (mountedRef.current) setMemory(data); }).catch(() => {});
    };
    const pollNetwork = () => {
      getNetworkInfo().then((data) => { if (mountedRef.current) setNetwork(data); }).catch(() => {});
    };
    const pollDisks = () => {
      getDiskInfo().then((data) => { if (mountedRef.current) setDisks(data); }).catch(() => {});
    };
    const pollSystem = () => {
      getSystemInfo().then((data) => { if (mountedRef.current) setSystemInfo(data); }).catch(() => {});
    };

    pollCpu(); pollMemory(); pollNetwork(); pollDisks(); pollSystem();

    const cpuTimer = setInterval(pollCpu, POLLING.CPU_MS);
    const memTimer = setInterval(pollMemory, POLLING.MEMORY_MS);
    const netTimer = setInterval(pollNetwork, POLLING.NETWORK_MS);
    const diskTimer = setInterval(pollDisks, POLLING.DISK_MS);
    const sysTimer = setInterval(pollSystem, POLLING.SYSTEM_MS);

    return () => {
      mountedRef.current = false;
      clearInterval(cpuTimer);
      clearInterval(memTimer);
      clearInterval(netTimer);
      clearInterval(diskTimer);
      clearInterval(sysTimer);
    };
  }, [setCpu, setMemory, setNetwork, setDisks, setSystemInfo]);
}
