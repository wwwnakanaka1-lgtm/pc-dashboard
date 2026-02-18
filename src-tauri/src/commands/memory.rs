use tauri::State;

use crate::models::memory::MemoryInfo;
use crate::state::AppState;

#[tauri::command]
pub fn get_memory_info(state: State<'_, AppState>) -> MemoryInfo {
    let mut sys = state.system.lock().unwrap();
    sys.refresh_memory();

    let total = sys.total_memory();
    let used = sys.used_memory();
    let swap_total = sys.total_swap();
    let swap_used = sys.used_swap();

    MemoryInfo {
        total_bytes: total,
        used_bytes: used,
        available_bytes: sys.available_memory(),
        usage_percent: if total > 0 {
            (used as f32 / total as f32) * 100.0
        } else {
            0.0
        },
        swap_total_bytes: swap_total,
        swap_used_bytes: swap_used,
        swap_usage_percent: if swap_total > 0 {
            (swap_used as f32 / swap_total as f32) * 100.0
        } else {
            0.0
        },
    }
}
