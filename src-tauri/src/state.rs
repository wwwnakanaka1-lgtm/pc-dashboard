use std::sync::Mutex;
use sysinfo::{Disks, Networks, System};

pub struct AppState {
    pub system: Mutex<System>,
    pub networks: Mutex<Networks>,
    pub disks: Mutex<Disks>,
}

impl AppState {
    pub fn new() -> Self {
        let mut sys = System::new_all();
        sys.refresh_all();

        let networks = Networks::new_with_refreshed_list();
        let disks = Disks::new_with_refreshed_list();

        Self {
            system: Mutex::new(sys),
            networks: Mutex::new(networks),
            disks: Mutex::new(disks),
        }
    }
}
