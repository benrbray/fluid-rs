use wasm_bindgen::prelude::*;

// js functions callable by rust
#[wasm_bindgen]
extern "C" {
  pub fn alert(s: &str);
}

// rust functions callable by javascript
#[wasm_bindgen]
pub fn greet(name: &str) {
  alert(&format!("Hello, {}!", name));
}
