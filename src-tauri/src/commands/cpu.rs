use tauri::State;

use crate::models::cpu::{CpuCore, CpuInfo};
use crate::state::AppState;

#[tauri::command]
pub fn get_cpu_info(state: State<'_, AppState>) -> CpuInfo {
    let mut sys = state.system.lock().unwrap();
    sys.refresh_cpu_usage();

    let cores: Vec<CpuCore> = sys
        .cpus()
        .iter()
        .enumerate()
        .map(|(i, cpu)| CpuCore {
            index: i,
            usage: cpu.cpu_usage(),
            frequency_mhz: cpu.frequency(),
        })
        .collect();

    CpuInfo {
        global_usage: sys.global_cpu_usage(),
        core_count: sys.cpus().len(),
        cores,
        brand: sys
            .cpus()
            .first()
            .map(|c| c.brand().to_string())
            .unwrap_or_default(),
        frequency_mhz: sys.cpus().first().map(|c| c.frequency()).unwrap_or(0),
    }
}
