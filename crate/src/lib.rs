use std::{cell::RefCell};

use wasm_bindgen::{prelude::*};
use faer::{prelude::*};

// https://users.rust-lang.org/t/game-of-life-in-pure-rust-wasm-avoiding-refcell/45836
extern crate alloc;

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

#[wasm_bindgen]
pub fn get_matrix(nrows: usize, ncols: usize) -> js_sys::Float64Array {
  // create faer matrix
  let a_mat = Mat::from_fn(nrows, ncols, |i, j| (i + j) as f64);
  return array_from_mat(&a_mat);
}

fn array_from_mat(mat: &Mat::<f64>) -> js_sys::Float64Array {
  let mat = mat.try_as_col_major().expect("expected column major");

  // convert to vec
  let a_size = mat.nrows() * mat.ncols();
  let a_vec = &mut Vec::with_capacity(a_size);

  // convert to js
  mat.col_iter().for_each(|col| {
    a_vec.extend_from_slice(col.as_slice());
  });
  
  let result = js_sys::Float64Array::new_from_slice(a_vec);
  return result;
}

#[wasm_bindgen]
pub struct VectorField {
  vx : Mat::<f64>,
  vy : Mat::<f64>
}

#[wasm_bindgen]
pub struct GameState {
  number: RefCell<i32>,
  nrows: usize,
  ncols: usize,
  vector_field: RefCell<VectorField>,
}

#[wasm_bindgen]
impl GameState {
  #[wasm_bindgen(constructor)]
  pub fn new(nrows: usize, ncols: usize) -> Result<GameState, JsValue> {
    return Ok(GameState {
      nrows,
      ncols,
      number: RefCell::new(5),
      vector_field: RefCell::new(
        VectorField {
          vx : Mat::from_fn(nrows, ncols, |i, j| f64::cos((i + j) as f64)),
          vy : Mat::from_fn(nrows, ncols, |i, j| f64::sin((i + j) as f64)),
        }
      ),
    });
  }

  #[wasm_bindgen]
  /** Returns a 2xN matrix containing vector field data. */
  pub fn get_vector_field(&self) -> js_sys::Float64Array {
    return array_from_mat(&self.vector_field.borrow().vx);
  }

  #[wasm_bindgen]
  pub fn get_number(&self) -> i32 {
    let mut x = self.number.borrow_mut();
    *x += 1;
    return *x;
  }

}