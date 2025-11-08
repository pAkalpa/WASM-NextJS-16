#![allow(special_module_name)]
mod render;
use std::sync::Mutex;

static GLOBAL_TEXT: Mutex<String> = Mutex::new(String::new());

#[cfg(target_arch = "wasm32")]
use wasm_bindgen::prelude::*;

#[cfg(target_arch = "wasm32")]
#[wasm_bindgen]
pub fn set_global_text(text: &str) {
    let mut global_text = GLOBAL_TEXT.lock().unwrap();
    *global_text = text.to_string();
}

#[cfg(target_arch = "wasm32")]
#[wasm_bindgen]
pub fn get_global_text() -> String {
    let global_text = GLOBAL_TEXT.lock().unwrap();
    global_text.to_string()
}

#[cfg(target_arch = "wasm32")]
#[wasm_bindgen(start)]
pub fn start() -> Result<(), JsValue> {
    console_log::init_with_level(log::Level::Debug).unwrap();

    use log::info;
    info!("Logging works!");

    std::panic::set_hook(Box::new(console_error_panic_hook::hook));
    render::run_rendering();

    Ok(())
}
