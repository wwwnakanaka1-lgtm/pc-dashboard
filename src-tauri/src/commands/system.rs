use sysinfo::System;
use tauri::State;

use crate::models::system::SystemOverview;
use crate::state::AppState;

#[tauri::command]
pub fn get_system_info(state: State<'_, AppState>) -> SystemOverview {
    let sys = state.system.lock().unwrap();

    SystemOverview {
        os_name: System::name().unwrap_or_default(),
        os_version: System::os_version().unwrap_or_default(),
        kernel_version: System::kernel_version().unwrap_or_default(),
        hostname: System::host_name().unwrap_or_default(),
        uptime_secs: System::uptime(),
        cpu_brand: sys
            .cpus()
            .first()
            .map(|c| c.brand().to_string())
            .unwrap_or_default(),
        cpu_core_count: sys.cpus().len(),
        total_memory_bytes: sys.total_memory(),
    }
}
