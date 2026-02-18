use tauri::State;

use crate::models::disk::DiskInfo;
use crate::state::AppState;

#[tauri::command]
pub fn get_disk_info(state: State<'_, AppState>) -> Vec<DiskInfo> {
    let mut disks = state.disks.lock().unwrap();
    disks.refresh(true);

    disks
        .iter()
        .map(|d| {
            let total = d.total_space();
            let available = d.available_space();
            let used = total.saturating_sub(available);

            DiskInfo {
                name: d.name().to_string_lossy().to_string(),
                mount_point: d.mount_point().to_string_lossy().to_string(),
                file_system: d.file_system().to_string_lossy().to_string(),
                total_bytes: total,
                available_bytes: available,
                used_bytes: used,
                usage_percent: if total > 0 {
                    (used as f32 / total as f32) * 100.0
                } else {
                    0.0
                },
                is_removable: d.is_removable(),
            }
        })
        .collect()
}
