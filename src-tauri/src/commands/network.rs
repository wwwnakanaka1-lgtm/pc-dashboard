use tauri::State;

use crate::models::network::{NetworkInfo, NetworkInterface};
use crate::state::AppState;

#[tauri::command]
pub fn get_network_info(state: State<'_, AppState>) -> NetworkInfo {
    let mut networks = state.networks.lock().unwrap();
    networks.refresh(true);

    let interfaces: Vec<NetworkInterface> = networks
        .iter()
        .map(|(name, data)| NetworkInterface {
            name: name.clone(),
            received_bytes: data.received(),
            transmitted_bytes: data.transmitted(),
            total_received_bytes: data.total_received(),
            total_transmitted_bytes: data.total_transmitted(),
            mac_address: data.mac_address().to_string(),
        })
        .collect();

    let total_rx: u64 = interfaces.iter().map(|i| i.received_bytes).sum();
    let total_tx: u64 = interfaces.iter().map(|i| i.transmitted_bytes).sum();

    NetworkInfo {
        interfaces,
        total_received_bytes: total_rx,
        total_transmitted_bytes: total_tx,
    }
}
