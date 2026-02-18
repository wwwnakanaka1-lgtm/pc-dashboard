use serde::Serialize;

#[derive(Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct CpuInfo {
    pub global_usage: f32,
    pub core_count: usize,
    pub cores: Vec<CpuCore>,
    pub brand: String,
    pub frequency_mhz: u64,
}

#[derive(Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct CpuCore {
    pub index: usize,
    pub usage: f32,
    pub frequency_mhz: u64,
}
