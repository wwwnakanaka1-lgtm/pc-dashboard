export interface CpuInfo {
  globalUsage: number;
  coreCount: number;
  cores: CpuCore[];
  brand: string;
  frequencyMhz: number;
}

export interface CpuCore {
  index: number;
  usage: number;
  frequencyMhz: number;
}

export interface MemoryInfo {
  totalBytes: number;
  usedBytes: number;
  availableBytes: number;
  usagePercent: number;
  swapTotalBytes: number;
  swapUsedBytes: number;
  swapUsagePercent: number;
}

export interface DiskInfo {
  name: string;
  mountPoint: string;
  fileSystem: string;
  totalBytes: number;
  availableBytes: number;
  usedBytes: number;
  usagePercent: number;
  isRemovable: boolean;
}

export interface NetworkInfo {
  interfaces: NetworkInterface[];
  totalReceivedBytes: number;
  totalTransmittedBytes: number;
}

export interface NetworkInterface {
  name: string;
  receivedBytes: number;
  transmittedBytes: number;
  totalReceivedBytes: number;
  totalTransmittedBytes: number;
  macAddress: string;
}

export interface ProcessInfo {
  pid: number;
  name: string;
  cpuUsage: number;
  memoryBytes: number;
  status: string;
}

export interface SystemOverview {
  osName: string;
  osVersion: string;
  kernelVersion: string;
  hostname: string;
  uptimeSecs: number;
  cpuBrand: string;
  cpuCoreCount: number;
  totalMemoryBytes: number;
}
