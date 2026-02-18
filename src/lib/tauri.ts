import { invoke } from '@tauri-apps/api/core';
import type {
  CpuInfo,
  MemoryInfo,
  DiskInfo,
  NetworkInfo,
  ProcessInfo,
  SystemOverview,
} from '../types/system';

export const getCpuInfo = () => invoke<CpuInfo>('get_cpu_info');
export const getMemoryInfo = () => invoke<MemoryInfo>('get_memory_info');
export const getDiskInfo = () => invoke<DiskInfo[]>('get_disk_info');
export const getNetworkInfo = () => invoke<NetworkInfo>('get_network_info');
export const getProcesses = () => invoke<ProcessInfo[]>('get_processes');
export const killProcess = (pid: number) => invoke<boolean>('kill_process', { pid });
export const getSystemInfo = () => invoke<SystemOverview>('get_system_info');
