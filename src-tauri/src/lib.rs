mod commands;
mod models;
mod state;
mod tray;

use state::AppState;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .manage(AppState::new())
        .setup(|app| {
            tray::setup_tray(app)?;
            Ok(())
        })
        .on_window_event(|window, event| {
            if let tauri::WindowEvent::CloseRequested { api, .. } = event {
                api.prevent_close();
                let _ = window.hide();
            }
        })
        .invoke_handler(tauri::generate_handler![
            commands::cpu::get_cpu_info,
            commands::memory::get_memory_info,
            commands::disk::get_disk_info,
            commands::network::get_network_info,
            commands::process::get_processes,
            commands::process::kill_process,
            commands::system::get_system_info,
        ])
        .run(tauri::generate_context!())
        .expect("error while running pc-dashboard");
}
