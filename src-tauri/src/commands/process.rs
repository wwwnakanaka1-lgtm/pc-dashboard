use sysinfo::ProcessesToUpdate;
use tauri::State;

use crate::models::process::ProcessInfo;
use crate::state::AppState;

#[tauri::command]
pub fn get_processes(state: State<'_, AppState>) -> Vec<ProcessInfo> {
    let mut sys = state.system.lock().unwrap();
    sys.refresh_processes(ProcessesToUpdate::All, true);

    let mut processes: Vec<ProcessInfo> = sys
        .processes()
        .iter()
        .map(|(pid, proc_)| ProcessInfo {
            pid: pid.as_u32(),
            name: proc_.name().to_string_lossy().to_string(),
            cpu_usage: proc_.cpu_usage(),
            memory_bytes: proc_.memory(),
            status: format!("{:?}", proc_.status()),
        })
        .collect();

    processes.sort_by(|a, b| {
        b.cpu_usage
            .partial_cmp(&a.cpu_usage)
            .unwrap_or(std::cmp::Ordering::Equal)
    });
    processes.truncate(100);

    processes
}

#[tauri::command]
pub fn kill_process(pid: u32, state: State<'_, AppState>) -> Result<bool, String> {
    let sys = state.system.lock().unwrap();
    let pid = sysinfo::Pid::from_u32(pid);

    if let Some(process) = sys.process(pid) {
        Ok(process.kill())
    } else {
        Err(format!("Process {} not found", pid))
    }
}
